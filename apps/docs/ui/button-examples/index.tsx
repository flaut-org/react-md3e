import type { ReactNode } from 'react';
import { Button } from '@flaut-travel/react-md3e';
import { Highlight } from '@/ui/code-block';
import { Icon } from '@/ui/icon';
import { CodeArea } from '../scroll-area';
import { Playground } from './playground';
import { ButtonStates, Preview } from './preview';
import { iconSource, paths, sizes, variants } from './samples';
import styles from './examples.module.css';

function exampleCode(name: string, rows: readonly string[]) {
  return `import { Button } from '@flaut-travel/react-md3e';

export function ${name}() {
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 16 }}>
      ${rows.join('\n      ')}
    </div>
  );
}`;
}

const variantCode = exampleCode(
  'ButtonVariants',
  variants.map(([variant, label]) => `<Button variant="${variant}">${label}</Button>`),
);
const sizeCode = exampleCode(
  'ButtonSizes',
  sizes.map(([size, label]) => `<Button size="${size}">${label}</Button>`),
);
const shapeCode = exampleCode('ButtonShapes', [
  `<Button shape="round" startIcon={${iconSource('add')}}>Round leading</Button>`,
  `<Button variant="tonal" shape="square" endIcon={${iconSource('forward')}}>Square trailing</Button>`,
]);
const stateCode = `'use client';

import { useState } from 'react';
import { Button, ButtonGroup, ButtonGroupButton } from '@flaut-travel/react-md3e';

export function ButtonStates() {
  const [saved, setSaved] = useState(true);

  return (
    <>
      <Button
        selected={saved}
        startIcon={${iconSource('bookmark')}}
        slotProps={{ root: { onClick: () => setSaved(!saved) } }}
      >
        {saved ? 'Saved' : 'Save'}
      </Button>
      <Button variant="tonal" loading>Saving…</Button>
      <Button disabled>Disabled</Button>
      <ButtonGroup defaultValue="center" slotProps={{ root: { 'aria-label': 'Text alignment' } }}>
        <ButtonGroupButton value="left">Left</ButtonGroupButton>
        <ButtonGroupButton value="center">Center</ButtonGroupButton>
        <ButtonGroupButton value="right">Right</ButtonGroupButton>
      </ButtonGroup>
    </>
  );
}`;

interface ExampleProps {
  id: string;
  title: string;
  description: ReactNode;
  code: string;
  children: ReactNode;
}

function Example({ id, title, description, code, children }: ExampleProps) {
  return (
    <section id={id} className={styles.section} aria-labelledby={`${id}-title`}>
      <h2 id={`${id}-title`}>{title}</h2>
      <p>{description}</p>
      <div className={styles.card}>
        <Preview title={title} code={code}>
          {children}
        </Preview>
        <details open={id === 'variants'}>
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

export function ButtonExamples() {
  return (
    <div className={styles.examples}>
      <Playground />
      <Example
        id="variants"
        title="Variants"
        description="Use filled buttons for primary actions. Choose tonal, elevated, outlined, or text buttons for actions that need less emphasis."
        code={variantCode}
      >
        {variants.map(([variant, label]) => (
          <Button key={variant} variant={variant}>
            {label}
          </Button>
        ))}
      </Example>
      <Example
        id="sizes"
        title="Sizes"
        description="Choose one of five sizes. The default is small, with a 40px visual height and a 48px touch target."
        code={sizeCode}
      >
        {sizes.map(([size, label]) => (
          <Button size={size} key={size}>
            {label}
          </Button>
        ))}
      </Example>
      <Example
        id="shapes"
        title="Shapes & icons"
        description={
          <span id="icons">
            Choose a round or square shape. Use <code>startIcon</code> or <code>endIcon</code> to place an icon before
            or after the label.
          </span>
        }
        code={shapeCode}
      >
        <Button
          shape="round"
          startIcon={
            <svg viewBox="0 0 24 24">
              <path d={paths.add} />
            </svg>
          }
        >
          Round leading
        </Button>
        <Button
          shape="square"
          variant="tonal"
          endIcon={
            <svg viewBox="0 0 24 24">
              <path d={paths.forward} />
            </svg>
          }
        >
          Square trailing
        </Button>
      </Example>
      <Example
        id="toggle-buttons"
        title="Toggle, loading & connected groups"
        description={
          <>
            Toggle the bookmark or choose an alignment.{' '}
            <span id="loading">Loading buttons show a progress indicator.</span>{' '}
            <span id="disabled">Both loading and disabled buttons ignore presses.</span>
          </>
        }
        code={stateCode}
      >
        <ButtonStates />
      </Example>
    </div>
  );
}
