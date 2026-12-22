'use client';

import { useState } from 'react';
import type { ComponentPropsWithRef } from 'react';
import { Button, Fab, IconButton, Toolbar } from '@flaut-travel/react-md3e';
import type { ToolbarSlots } from '@flaut-travel/react-md3e';

function ForwardedPart(props: ComponentPropsWithRef<'div'>) {
  return <div {...props} />;
}

const forwardingSlots = {
  root: ForwardedPart,
  controls: ForwardedPart,
  surface: ForwardedPart,
  leading: ForwardedPart,
  middle: ForwardedPart,
  primaryAction: ForwardedPart,
  trailing: ForwardedPart,
  fab: ForwardedPart,
} satisfies ToolbarSlots;
const initialCounts = { Undo: 0, Save: 0, Publish: 0, Preview: 0, Add: 0 };

export function ToolbarNarrowDemo() {
  const [forwarding, setForwarding] = useState(false);
  const [direction, setDirection] = useState<'ltr' | 'rtl'>('rtl');
  const [parentWidth, setParentWidth] = useState(320);
  const [expanded, setExpanded] = useState(true);
  const [counts, setCounts] = useState(initialCounts);
  const activate = (action: keyof typeof initialCounts) => () => {
    setCounts((previous) => ({ ...previous, [action]: previous[action] + 1 }));
  };

  return (
    <section>
      <h2>Short vertical toolbar</h2>
      <div data-testid="short-toolbar-pane" style={{ position: 'relative', width: 180, height: 260 }}>
        <Toolbar
          variant="floating"
          orientation="vertical"
          position="absolute"
          placement="end"
          slotProps={{ root: { 'aria-label': 'Vertical document actions' } }}
        >
          {(['Undo', 'Save', 'Publish', 'Preview'] as const).map((action) => (
            <IconButton
              key={action}
              disabled={action === 'Save'}
              slotProps={{ root: { 'aria-label': action, 'onClick': activate(action) } }}
            >
              {action.charAt(0)}
            </IconButton>
          ))}
        </Toolbar>
      </div>
      <h2>Narrow floating toolbar</h2>
      <label>
        Native hosts
        <select
          data-testid="narrow-toolbar-hosts"
          value={forwarding ? 'forwarding' : 'default'}
          onChange={(event) => setForwarding(event.target.value === 'forwarding')}
        >
          <option value="default">Default</option>
          <option value="forwarding">Forwarding slots</option>
        </select>
      </label>
      <label>
        Direction
        <select
          data-testid="narrow-toolbar-direction"
          value={direction}
          onChange={(event) => setDirection(event.target.value === 'rtl' ? 'rtl' : 'ltr')}
        >
          <option value="ltr">LTR</option>
          <option value="rtl">RTL</option>
        </select>
      </label>
      <label>
        Parent width
        <select
          data-testid="narrow-toolbar-width"
          value={parentWidth}
          onChange={(event) => setParentWidth(Number(event.target.value))}
        >
          <option value={240}>240px</option>
          <option value={320}>320px</option>
          <option value={800}>800px</option>
        </select>
      </label>
      <button data-testid="narrow-toolbar-expanded" type="button" onClick={() => setExpanded((value) => !value)}>
        Toggle narrow toolbar
      </button>
      <div data-testid="narrow-toolbar-frame" dir={direction} style={{ width: parentWidth, maxWidth: '100%' }}>
        <Toolbar
          variant="floating"
          expanded={expanded}
          slots={forwarding ? forwardingSlots : {}}
          slotProps={{ root: { 'aria-label': 'Narrow document actions', 'data-testid': 'narrow-toolbar' } }}
          leading={
            <IconButton slotProps={{ root: { 'aria-label': 'Undo', 'onClick': activate('Undo') } }}>U</IconButton>
          }
          primaryAction={<Button slotProps={{ root: { onClick: activate('Publish') } }}>Publish</Button>}
          trailing={<Button slotProps={{ root: { onClick: activate('Preview') } }}>Preview</Button>}
          fab={<Fab slotProps={{ root: { 'aria-label': 'Add', 'onClick': activate('Add') } }}>+</Fab>}
        >
          <Button slotProps={{ root: { onClick: activate('Save') } }}>Save</Button>
        </Toolbar>
      </div>
      <output data-testid="narrow-toolbar-counts">{JSON.stringify(counts)}</output>
    </section>
  );
}
