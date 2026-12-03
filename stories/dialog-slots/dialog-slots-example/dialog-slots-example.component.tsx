import { useCallback, useRef, useState } from 'react';
import type { ComponentPropsWithRef } from 'react';
import { Button, Dialog, DialogActions, DialogContent, DialogContentText, DialogTitle } from '@flaut-travel/react-md3e';

function Root(props: ComponentPropsWithRef<'div'>) {
  return <div {...props} data-custom-dialog-root="" />;
}

function Backdrop(props: ComponentPropsWithRef<'div'>) {
  return <div {...props} data-custom-dialog-backdrop="" />;
}

function Container(props: ComponentPropsWithRef<'div'>) {
  return <div {...props} data-custom-dialog-container="" />;
}

function Paper(props: ComponentPropsWithRef<'div'>) {
  return <div {...props} data-custom-dialog-paper="" />;
}

export function DialogSlotsExample({ rightToLeft = false }: { readonly rightToLeft?: boolean }) {
  const [open, setOpen] = useState(false);
  const [reason, setReason] = useState('none');
  const [rootClicks, setRootClicks] = useState(0);
  const [slotClicks, setSlotClicks] = useState(0);
  const [attached, setAttached] = useState(false);
  const paper = useRef<HTMLDivElement>(null);
  const [matchingRefs, setMatchingRefs] = useState(false);
  const slotRef = useCallback((node: HTMLDivElement | null) => {
    paper.current = node;
    setAttached(node !== null);

    return () => {
      paper.current = null;
      setAttached(false);
    };
  }, []);

  return (
    <>
      <Button
        slotProps={{
          root: {
            onClick: () => setOpen(true),
          },
        }}
      >
        Open custom slot dialog
      </Button>
      <p data-testid="dialog-slot-reason">{reason}</p>
      <p data-testid="dialog-root-clicks">{rootClicks}</p>
      <p data-testid="dialog-slot-clicks">{slotClicks}</p>
      <p data-testid="dialog-slot-attached">{String(attached)}</p>
      <p data-testid="dialog-refs-match">{String(matchingRefs)}</p>
      <Dialog
        open={open}
        onClose={(_event, closeReason) => {
          setReason(closeReason);
          setOpen(false);
        }}
        slots={{ root: Root, backdrop: Backdrop, container: Container, paper: Paper }}
        slotProps={{
          root: {
            'className': 'slot-root-class',
            'dir': rightToLeft ? 'rtl' : 'ltr',
            'onClick': () => setRootClicks((count) => count + 1),
            'data-testid': 'dialog-slot-root',
          },
          backdrop: { 'className': 'slot-backdrop-class', 'data-testid': 'dialog-slot-backdrop' },
          container: { 'className': 'slot-container-class', 'data-testid': 'dialog-slot-container' },
          paper: (ownerState) => ({
            'className': 'slot-paper-class',
            'style': { outlineOffset: 2 },
            'ref': slotRef,
            'onClick': () => setSlotClicks((count) => count + 1),
            'data-owner-open': ownerState.open,
            'data-owner-fullscreen': ownerState.fullScreen,
            'data-owner-scroll': ownerState.scroll,
            'data-md3-dialog': 'consumer-override',
            'data-testid': 'dialog-slot-paper',
          }),
        }}
      >
        <DialogTitle>Custom slot dialog</DialogTitle>
        <DialogContent>
          <DialogContentText>Forwarding parts retain the accessible modal and native events.</DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button
            variant="text"
            slotProps={{
              root: {
                onClick: () => setMatchingRefs(paper.current?.hasAttribute('data-custom-dialog-paper') ?? false),
              },
            }}
          >
            Check slot refs
          </Button>
          <Button
            variant="text"
            slotProps={{
              root: {
                onClick: () => setOpen(false),
              },
            }}
          >
            Close custom slot dialog
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
}
