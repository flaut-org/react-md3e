import { RouterLink as Link } from '@/ui/router-link';
import { Button, buttonTokens } from '@flaut-travel/react-md3e/button';
import { components } from '@/lib/catalog';
import { getParts, splitGuide } from '@/lib/content';
import { CodeBlock } from './code-block';
import { Icon } from './icon';
import { MarkdownArticle } from './markdown';
import styles from './guide.module.css';

function ButtonExample() {
  return (
    <>
      <p>
        Set the height and label spacing on one button through <code>slotProps.root.style</code>. The other buttons keep
        their theme defaults.
      </p>
      <Button
        slotProps={{ root: { style: { [buttonTokens.height]: '52px', [buttonTokens.labelLetterSpacing]: '0.08em' } } }}
      >
        Continue
      </Button>
      <CodeBlock
        code={`import { Button, buttonTokens } from '@flaut-travel/react-md3e/button';

<Button
  slotProps={{
    root: {
      style: {
        [buttonTokens.height]: '52px',
        [buttonTokens.labelLetterSpacing]: '0.08em',
      },
    },
  }}
>
  Continue
</Button>`}
      />
    </>
  );
}

export function Customization({ slug }: { slug: string }) {
  const { file, customization } = splitGuide(slug);
  const parts = getParts(slug);
  const { name } = components.find((component) => component.slug === slug)!;
  const prefix = name[0]!.toLowerCase() + name.slice(1);
  const hasTokens = customization.includes(`\`${prefix}Tokens\``);
  const imports = hasTokens ? `${prefix}Classes, ${prefix}Tokens` : `${prefix}Classes`;
  const tokenNames = hasTokens ? `\nexport const tokenNames = Object.values(${prefix}Tokens);` : '';

  return (
    <>
      <section className="prose">
        <h2 id="customization">CSS customization</h2>
        <p>
          Target the root with <code>.md3e-{name}-root</code>. Use a{' '}
          <Link href="/guides/customization/">component token</Link> to override a design value without changing the
          element. Declare the layer order before importing library styles.
        </p>
        <CodeBlock language="css" code="@layer reset, md3e, app;" />
        {slug === 'button' ? (
          <ButtonExample />
        ) : (
          <CodeBlock
            language="ts"
            code={`import { ${imports} } from '@flaut-travel/react-md3e';

export const rootSelector = '.' + ${prefix}Classes.root;${tokenNames}`}
          />
        )}
        <p>For native attributes, refs, and replacement elements, see the slot guides:</p>
        <nav aria-label="Slot guides" className={styles.parts}>
          {parts.map((part) => (
            <Link key={part.slug} prefetch={false} href={`/slots/${part.slug}/`}>
              {part.name} slots <Icon name="arrow_forward" size={16} />
            </Link>
          ))}
        </nav>
      </section>
      <MarkdownArticle file={file} source={customization} />
    </>
  );
}
