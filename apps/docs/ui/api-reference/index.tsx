import { RouterLink as Link } from '@/ui/router-link';
import { getParts } from '@/lib/content';
import { components } from '@/lib/catalog';
import { CodeBlock } from '@/ui/code-block';
import { TableArea } from '../scroll-area';
import { propData } from './data';
import type { PropInfo } from './data';
import { description } from './descriptions';
import styles from './reference.module.css';

function PropsTable({ name, slug, rows }: { name: string; slug: string; rows: PropInfo[] }) {
  return (
    <section className={styles.part}>
      <h3 id={`${slug}-props`}>{name}</h3>
      <TableArea>
        <table className={styles.properties} aria-label={`${name} props`}>
          <thead>
            <tr>
              <th scope="col">Name</th>
              <th scope="col">Type</th>
              <th scope="col">Default</th>
              <th scope="col">Description</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((prop) => (
              <tr key={prop.name} id={`${slug}-${prop.name}`}>
                <th scope="row">
                  <a href={`#${slug}-${prop.name}`}>
                    <code>{prop.name}</code>
                  </a>
                  {prop.required && <span className={styles.required}>Required</span>}
                </th>
                <td>
                  <code>{prop.type}</code>
                </td>
                <td>{prop.defaultValue && <code>{prop.defaultValue}</code>}</td>
                <td>
                  {description(name, prop.name, prop.description)}
                  {(prop.name === 'slotProps' || prop.name === 'slots') && (
                    <>
                      {' '}
                      <Link href={`/slots/${slug}/`}>Slot details</Link>
                    </>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </TableArea>
    </section>
  );
}

export function ApiReference({ slug }: { slug: string }) {
  const parts = getParts(slug);
  const primary = components.find((entry) => entry.slug === slug)?.name;
  const ordered = [...parts].sort((a, b) => Number(b.name === primary) - Number(a.name === primary));
  const api = propData();
  const names = ordered.map((part) => part.name).join(', ');

  return (
    <div className="prose">
      <h2 id="import">Import</h2>
      <CodeBlock code={`import { ${names} } from '@flaut-travel/react-md3e';`} language="ts" />
      {slug === 'button' && (
        <CodeBlock
          title="Submit a form"
          code={
            '<Button variant="filled" size="medium" slotProps={{ root: { type: \'submit\' } }}>\n  Save changes\n</Button>'
          }
        />
      )}
      <h2 id="props">Props</h2>
      <p>
        The table marks props required in every variant. A blank default means the function signature sets no fixed
        value. Check the component guide for variant-specific requirements and defaults.
      </p>
      {ordered.length > 1 && (
        <nav className={styles.jump} aria-label="Component props">
          {ordered.map((part) => (
            <a href={`#${part.slug}-props`} key={part.name}>
              {part.name}
            </a>
          ))}
        </nav>
      )}
      {ordered.map((part) => (
        <PropsTable key={part.name} name={part.name} slug={part.slug} rows={api[part.name]!} />
      ))}
    </div>
  );
}
