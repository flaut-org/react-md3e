'use client';

import { forwardRef, useState } from 'react';
import type { ComponentPropsWithoutRef, ReactElement } from 'react';
import { Button, Collapsible } from '@flaut-travel/react-md3e';

const ForwardedDiv = forwardRef<HTMLDivElement, ComponentPropsWithoutRef<'div'>>((props, ref) => (
  <div {...props} ref={ref} />
));
const ForwardedButton = forwardRef<HTMLButtonElement, ComponentPropsWithoutRef<'button'>>((props, ref) => (
  <button type="button" {...props} ref={ref} />
));

export function DisclosureControls({ trigger }: { readonly trigger: ReactElement }) {
  const [changes, setChanges] = useState(0);
  const [submits, setSubmits] = useState(0);
  const record = () => setChanges((count) => count + 1);

  return (
    <form
      aria-label="Disclosure controls"
      onSubmit={(event) => {
        event.preventDefault();
        setSubmits((count) => count + 1);
      }}
    >
      <button type="button">Before disclosures</button>
      <Collapsible trigger={trigger} onOpenChange={record}>
        Server details
      </Collapsible>
      <Collapsible trigger={<ForwardedDiv>Forwarded div</ForwardedDiv>} onOpenChange={record}>
        Custom details
      </Collapsible>
      <Collapsible trigger={<ForwardedButton type="submit">Forwarded button</ForwardedButton>} onOpenChange={record}>
        Native details
      </Collapsible>
      <Collapsible disabled trigger={<ForwardedDiv onClick={record}>Locked div</ForwardedDiv>} onOpenChange={record}>
        Disabled details
      </Collapsible>
      <Collapsible
        disabled
        trigger={
          <Button component="div" slotProps={{ root: { onClick: record } }}>
            Locked action
          </Button>
        }
        onOpenChange={record}
      >
        Disabled action details
      </Collapsible>
      <Collapsible disabled trigger={<ForwardedButton>Locked button</ForwardedButton>} onOpenChange={record}>
        Disabled details
      </Collapsible>
      <button type="button">After disclosures</button>
      <output dir="ltr">
        {changes} changes, {submits} submits
      </output>
    </form>
  );
}
