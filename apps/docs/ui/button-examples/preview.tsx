'use client';

import { useState } from 'react';
import type { ReactNode } from 'react';
import {
  Button,
  ButtonGroup,
  ButtonGroupButton,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  ThemeProvider,
} from '@flaut-travel/react-md3e';
import { CopyButton } from '@/ui/copy-button';
import { Icon } from '@/ui/icon';
import { paths } from './samples';
import styles from './examples.module.css';

export function ButtonStates() {
  const [saved, setSaved] = useState(true);

  return (
    <>
      <Button
        selected={saved}
        startIcon={
          <svg viewBox="0 0 24 24">
            <path d={paths.bookmark} />
          </svg>
        }
        slotProps={{ root: { onClick: () => setSaved(!saved) } }}
      >
        {saved ? 'Saved' : 'Save'}
      </Button>
      <Button variant="tonal" loading>
        Saving…
      </Button>
      <Button disabled>Disabled</Button>
      <ButtonGroup defaultValue="center" slotProps={{ root: { 'aria-label': 'Text alignment' } }}>
        <ButtonGroupButton value="left">Left</ButtonGroupButton>
        <ButtonGroupButton value="center">Center</ButtonGroupButton>
        <ButtonGroupButton value="right">Right</ButtonGroupButton>
      </ButtonGroup>
    </>
  );
}

function oppositeScheme(node: HTMLElement) {
  const scheme = getComputedStyle(node).colorScheme;
  const dark = scheme === 'dark' || (scheme !== 'light' && window.matchMedia('(prefers-color-scheme: dark)').matches);

  return dark ? 'light' : 'dark';
}

export function Preview({ title, code, children }: { title: string; code: string; children: ReactNode }) {
  const [expanded, setExpanded] = useState(false);
  const [scheme, setScheme] = useState<'light' | 'dark' | undefined>();
  const stage = (
    <ThemeProvider colorScheme={scheme ?? 'inherit'} slotProps={{ root: { className: styles.samples } }}>
      {children}
    </ThemeProvider>
  );

  return (
    <>
      <div className={styles.toolbar}>
        <span>Preview</span>
        <div>
          <button
            type="button"
            aria-label="Toggle preview theme"
            title="Toggle preview theme"
            aria-pressed={Boolean(scheme)}
            onClick={(event) => setScheme(scheme ? undefined : oppositeScheme(event.currentTarget))}
          >
            <Icon name="contrast" size={18} />
          </button>
          <button type="button" aria-label="Expand preview" title="Expand preview" onClick={() => setExpanded(true)}>
            <Icon name="open_in_full" size={18} />
          </button>
          <CopyButton text={code} />
        </div>
      </div>
      {stage}
      <Dialog role="dialog" open={expanded} onClose={() => setExpanded(false)} maxWidth="lg" fullWidth>
        <DialogTitle>{title}</DialogTitle>
        <DialogContent>
          <div className={styles.expanded}>{stage}</div>
        </DialogContent>
        <DialogActions>
          <Button variant="text" slotProps={{ root: { onClick: () => setExpanded(false) } }}>
            Close
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
}
