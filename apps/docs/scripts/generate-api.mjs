import assert from 'node:assert/strict';
import { readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import ts from 'typescript';

const root = fileURLToPath(new URL('../../../', import.meta.url));
const manifest = fileURLToPath(import.meta.resolve('@flaut-travel/react-md3e/package.json'));
const entry = path.resolve(path.dirname(manifest), JSON.parse(readFileSync(manifest, 'utf8')).exports['.'].types);
const inventory = JSON.parse(readFileSync(path.join(root, 'docs/slots/components.json'), 'utf8'));
const program = ts.createProgram([entry], {
  target: ts.ScriptTarget.ESNext,
  module: ts.ModuleKind.ESNext,
  moduleResolution: ts.ModuleResolutionKind.Bundler,
  strict: true,
  exactOptionalPropertyTypes: true,
  skipLibCheck: true,
});
const checker = program.getTypeChecker();
const source = program.getSourceFile(entry);

assert.ok(source, 'Build @flaut-travel/react-md3e before generating the API reference.');

const symbols = new Map(
  checker.getExportsOfModule(checker.getSymbolAtLocation(source)).map((symbol) => [symbol.name, symbol]),
);
const format = ts.TypeFormatFlags.NoTruncation | ts.TypeFormatFlags.UseSingleQuotesForStringLiteralType;

function literalDefaults({ file, name }) {
  const sourceFile = ts.createSourceFile(
    file,
    readFileSync(path.join(root, file), 'utf8'),
    ts.ScriptTarget.Latest,
    true,
  );
  const fn = sourceFile.statements.find(
    (node) => ts.isFunctionDeclaration(node) && node.body && node.name?.text === name,
  );
  const binding = fn?.parameters[0]?.name;
  const values = new Map();

  if (binding && ts.isObjectBindingPattern(binding)) {
    for (const field of binding.elements) {
      const value = field.initializer;

      if (
        value &&
        (ts.isStringLiteral(value) ||
          ts.isNumericLiteral(value) ||
          [ts.SyntaxKind.TrueKeyword, ts.SyntaxKind.FalseKeyword, ts.SyntaxKind.NullKeyword].includes(value.kind))
      ) {
        values.set((field.propertyName ?? field.name).getText(sourceFile), value.getText(sourceFile));
      }
    }
  }

  return values;
}

function displayTypes(prop) {
  const type = checker.getTypeOfSymbol(prop);
  const parts = type.isUnion() ? type.types.filter((value) => value.flags !== ts.TypeFlags.Undefined) : [type];

  if (parts.length <= 16 && parts.every((value) => value.isStringLiteral() || value.isNumberLiteral())) {
    return parts.map((value) => checker.typeToString(value, undefined, format));
  }

  if (type.flags === ts.TypeFlags.Undefined || type.flags === ts.TypeFlags.Never) {
    return [];
  }

  return [checker.typeToString(type, undefined, format).replace(/ \| undefined$/, '')];
}

function properties(part) {
  const symbol = symbols.get(`${part.name}Props`);

  assert.ok(symbol, `Missing public props type for ${part.name}`);

  const props = checker.getDeclaredTypeOfSymbol(symbol);
  const variants = props.isUnion() ? props.types : [props];
  const keys = new Set(variants.flatMap((variant) => variant.getProperties().map((prop) => prop.name)));
  const defaults = literalDefaults(part);

  assert.ok(keys.size > 0, `No public properties found for ${part.name}`);

  return [...keys]
    .map((name) => {
      const members = variants.map((variant) => variant.getProperty(name)).filter(Boolean);
      const types = new Set(members.flatMap(displayTypes));
      const description =
        members.map((member) => ts.displayPartsToString(member.getDocumentationComment(checker))).find(Boolean) ?? '';

      return {
        name,
        type: [...types].join(' | '),
        required:
          members.length === variants.length && members.every((member) => !(member.flags & ts.SymbolFlags.Optional)),
        defaultValue: defaults.get(name) ?? '',
        description,
      };
    })
    .filter((item) => item.type);
}

const api = Object.fromEntries(inventory.map((part) => [part.name, properties(part)]));

writeFileSync(new URL('../lib/api.generated.json', import.meta.url), JSON.stringify(api));
process.stdout.write(`Generated API reference for ${inventory.length} components.\n`);
