'use client';

import { useId, useState } from 'react';
import { Button, Checkbox } from '@flaut-travel/react-md3e';
import type { ButtonShape, ButtonSize, ButtonVariant } from '@flaut-travel/react-md3e';
import { CopyButton } from '@/ui/copy-button';
import { iconSource, paths, sizes, variants } from './samples';
import styles from '../examples.module.css';

export function Playground() {
  const shapeName = useId();
  const [variant, setVariant] = useState<ButtonVariant>('filled');
  const [size, setSize] = useState<ButtonSize>('medium');
  const [shape, setShape] = useState<ButtonShape>('round');
  const [disabled, setDisabled] = useState(false);
  const [selected, setSelected] = useState(false);
  const [loading, setLoading] = useState(false);
  const [presses, setPresses] = useState(0);
  const icon = selected ? 'check' : 'send';
  const action = size === 'large' || size === 'extraLarge' ? 'Send' : 'Send message';
  const label = selected ? 'Sent' : action;
  const flags = [disabled && ' disabled', selected && ' selected', loading && ' loading'].filter(Boolean).join('');
  const snippet = `<Button variant="${variant}" size="${size}" shape="${shape}"${flags} startIcon={icon}>${label}</Button>`;
  const code = `import { Button } from '@flaut-travel/react-md3e';

const icon = ${iconSource(icon)};

${snippet};`;
  const appearance = variant !== 'text' && selected ? { variant, selected } : { variant };

  return (
    <section id="playground" aria-labelledby="playground-title" className={styles.section}>
      <div className={styles.heading}>
        <h2 id="playground-title">Interactive playground</h2>
        <span role="status">Live preview{presses > 0 && ` · ${presses} ${presses === 1 ? 'press' : 'presses'}`}</span>
      </div>
      <div className={styles.card}>
        <div className={styles.playground}>
          <div className={styles.stage}>
            <Button
              {...appearance}
              size={size}
              shape={shape}
              disabled={disabled}
              loading={loading}
              startIcon={
                <svg viewBox="0 0 24 24">
                  <path d={paths[icon]} />
                </svg>
              }
              slotProps={{ root: { onClick: () => setPresses((count) => count + 1) } }}
            >
              {label}
            </Button>
          </div>
          <div className={styles.controls}>
            <label className={styles.field}>
              Variant
              <select
                value={variant}
                onChange={(event) => {
                  const next = event.target.value as ButtonVariant;

                  setVariant(next);

                  if (next === 'text') {
                    setSelected(false);
                  }
                }}
              >
                {variants.map(([value]) => (
                  <option key={value}>{value}</option>
                ))}
              </select>
            </label>
            <label className={styles.field}>
              Size
              <select value={size} onChange={(event) => setSize(event.target.value as ButtonSize)}>
                {sizes.map(([value]) => (
                  <option key={value}>{value}</option>
                ))}
              </select>
            </label>
            <fieldset className={styles.shape}>
              <legend>Shape</legend>
              {(['round', 'square'] as const).map((value) => (
                <label key={value}>
                  <input
                    type="radio"
                    name={shapeName}
                    value={value}
                    checked={shape === value}
                    onChange={() => setShape(value)}
                  />
                  <span>{value}</span>
                </label>
              ))}
            </fieldset>
            <div className={styles.toggles}>
              <label>
                Disabled
                <Checkbox checked={disabled} onChange={(_, checked) => setDisabled(checked)} />
              </label>
              <label>
                Selected
                <Checkbox
                  disabled={variant === 'text'}
                  checked={selected}
                  onChange={(_, checked) => setSelected(checked)}
                />
              </label>
              <label>
                Loading
                <Checkbox checked={loading} onChange={(_, checked) => setLoading(checked)} />
              </label>
            </div>
            {variant === 'text' && <span>Text buttons do not support selection.</span>}
          </div>
        </div>
        <div className={styles.codeBar}>
          <code>{snippet}</code>
          <CopyButton text={code} label="Copy" />
        </div>
      </div>
    </section>
  );
}
