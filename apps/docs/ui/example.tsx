import type { ReactNode } from 'react';
import { Highlight } from '@/ui/code-block';
import { Icon } from '@/ui/icon';
import { CodeArea } from './scroll-area';
import styles from './examples.module.css';
import { Preview } from './example-preview';

interface ExampleProps {
  expandable?: boolean;
  showCode?: boolean;
  id: string;
  title: string;
  description: ReactNode;
  code: string;
  children: ReactNode;
}

export function Example({ expandable = true, showCode, id, title, description, code, children }: ExampleProps) {
  return (
    <section id={id} className={styles.section} aria-labelledby={`${id}-title`}>
      <h2 id={`${id}-title`}>{title}</h2>
      <p>{description}</p>
      <div className={styles.card}>
        <Preview title={title} code={code} expandable={expandable}>
          {children}
        </Preview>
        <details open={showCode}>
          <summary>
            TSX code
            <Icon name="keyboard_arrow_down" size={18} />
          </summary>
          <CodeArea>
            <Highlight code={code} />
          </CodeArea>
        </details>
      </div>
    </section>
  );
}
