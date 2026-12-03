import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import ts from 'typescript';

const root = new URL('../../../../', import.meta.url);
const inventory = JSON.parse(readFileSync(new URL('docs/slots/components.json', root), 'utf8'));
const source = fileURLToPath(new URL('packages/react-md3e/dist/index.d.ts', root));
const program = ts.createProgram([source], {
  target: ts.ScriptTarget.ESNext,
  module: ts.ModuleKind.ESNext,
  moduleResolution: ts.ModuleResolutionKind.Bundler,
  jsx: ts.JsxEmit.ReactJSX,
  strict: true,
  skipLibCheck: false,
});
const checker = program.getTypeChecker();
const entry = program.getSourceFile(source);
const publicExports = new Map(
  checker.getExportsOfModule(checker.getSymbolAtLocation(entry)).map((item) => [item.name, item]),
);

for (const component of inventory) {
  test(`${component.name} publishes slots/slotProps and explicit own props without generic DOM inheritance`, () => {
    const exported = publicExports.get(component.name);

    assert.ok(exported, `${component.name}: missing package export`);

    for (const suffix of ['Slots', 'SlotProps']) {
      assert.ok(publicExports.has(`${component.name}${suffix}`), `${component.name}: missing public ${suffix} type`);
    }

    const symbol = exported.flags === ts.SymbolFlags.Alias ? checker.getAliasedSymbol(exported) : exported;
    const type = checker.getTypeOfSymbolAtLocation(symbol, symbol.valueDeclaration ?? symbol.declarations[0]);
    const signatures = type.getCallSignatures();

    assert.ok(signatures.length > 0, `${component.name}: missing callable public declaration`);

    for (const signature of signatures) {
      const parameter = signature.getParameters()[0];

      assert.ok(parameter, `${component.name}: missing props parameter`);

      const props = checker.getTypeOfSymbolAtLocation(parameter, parameter.valueDeclaration);
      const branches = props.isUnion() ? props.types : [props];

      for (const branch of branches) {
        for (const name of ['slots', 'slotProps']) {
          assert.ok(checker.getPropertyOfType(branch, name), `${component.name}: missing ${name}`);
        }

        for (const name of [
          'className',
          'style',
          'ref',
          'id',
          'dir',
          'tabIndex',
          'onPointerDown',
          'onKeyDown',
          'onFocus',
          'onBlur',
          'aria-label',
          'aria-labelledby',
        ]) {
          assert.equal(
            checker.getPropertyOfType(branch, name),
            undefined,
            `${component.name}: move ${name} to slotProps`,
          );
        }

        assert.equal(checker.getIndexInfosOfType(branch).length, 0, `${component.name}: no top-level prop indexes`);
      }
    }

    assert.ok(
      readFileSync(new URL(component.document, root), 'utf8').includes('https://mui.com/'),
      `${component.name}: document the official MUI slot reference and adaptations`,
    );
  });
}
