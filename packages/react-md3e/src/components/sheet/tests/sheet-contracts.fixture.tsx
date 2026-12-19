import { useCallback, useRef, useState } from 'react';
import type { ComponentPropsWithRef } from 'react';
import { createRoot } from 'react-dom/client';
import { BottomSheet, Button, SideSheet, ThemeProvider } from '@flaut-travel/react-md3e';
import type { BottomSheetSlots } from '@flaut-travel/react-md3e';

type Family = 'bottom' | 'right' | 'left';
type Replacement = 'default' | 'intrinsic' | 'forwarding';

function CloseRoot({ children, ...props }: ComponentPropsWithRef<'button'>) {
  return (
    <button type="button" {...props} data-forwarded-close="">
      {children}
    </button>
  );
}

function CloseIcon({ children, ...props }: ComponentPropsWithRef<'svg'>) {
  return (
    <svg {...props} data-forwarded-close-icon="">
      {children}
    </svg>
  );
}

function Example({
  family,
  replacement,
  autoHeight = false,
}: {
  readonly family: Family;
  readonly replacement: Replacement;
  readonly autoHeight?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const [veto, setVeto] = useState(false);
  const [clicks, setClicks] = useState(0);
  const [submits, setSubmits] = useState(0);
  const [refResult, setRefResult] = useState('uninspected');
  const reference = useRef({ node: null as HTMLButtonElement | null, attached: 0, cleaned: 0 });
  const closeRef = useCallback((node: HTMLButtonElement | null) => {
    if (node) {
      reference.current.node = node;
      reference.current.attached += 1;

      return () => {
        reference.current.node = null;
        reference.current.cleaned += 1;
      };
    }

    return undefined;
  }, []);
  const inspectRef = () => {
    const { node, attached, cleaned } = reference.current;

    setRefResult(`${node?.tagName ?? 'null'}:${attached}:${cleaned}`);
  };
  const id = `${family}${autoHeight ? '-auto' : ''}-${replacement}`;
  const slots: BottomSheetSlots =
    replacement === 'default'
      ? {}
      : {
          closeButton: replacement === 'intrinsic' ? 'button' : CloseRoot,
          closeIcon: replacement === 'intrinsic' ? 'svg' : CloseIcon,
        };
  const Panel = family === 'bottom' ? BottomSheet : SideSheet;

  return (
    <section aria-label={id}>
      <form
        id={`form-${id}`}
        onSubmit={(event) => {
          event.preventDefault();
          setSubmits((count) => count + 1);
        }}
      >
        <span>Associated form</span>
      </form>
      <button type="button" onClick={inspectRef}>
        Inspect closed {id}
      </button>
      <output data-testid={`refs-${id}`}>{refResult}</output>
      <output data-testid={`clicks-${id}`}>{clicks}</output>
      <output data-testid={`submits-${id}`}>{submits}</output>
      <Panel
        open={open}
        onOpenChange={setOpen}
        trigger={<Button>Open {id}</Button>}
        header="Sheet options"
        closeText={`Close ${id}`}
        slots={slots}
        slotProps={{
          paper: {
            'aria-label': id,
            'data-testid': `paper-${id}`,
            'dir': family === 'left' ? 'rtl' : 'ltr',
            ...(family === 'bottom' && !autoHeight ? { style: { blockSize: 256 } } : {}),
          },
          viewport: { 'data-testid': `viewport-${id}` },
          closeButton: {
            type: 'submit',
            form: `form-${id}`,
            ref: closeRef,
            onClick: (event) => {
              setClicks((count) => count + 1);

              if (veto) {
                event.preventDefault();
              }
            },
          },
        }}
      >
        <p>Real sheet content</p>
        <label>
          <input type="checkbox" checked={veto} onChange={(event) => setVeto(event.currentTarget.checked)} />
          Prevent close {id}
        </label>
        <button type="button" onClick={inspectRef}>
          Inspect open {id}
        </button>
      </Panel>
    </section>
  );
}

function FocusExamples() {
  const [skipFocus, setSkipFocus] = useState(false);

  return (
    <section aria-label="Modal focus">
      <label>
        <input type="checkbox" checked={skipFocus} onChange={(event) => setSkipFocus(event.currentTarget.checked)} />
        Disable initial focus
      </label>
      {(['bottom', 'start', 'end'] as const).map((edge) => {
        const Panel = edge === 'bottom' ? BottomSheet : SideSheet;

        return (
          <Panel
            key={edge}
            {...(edge === 'bottom' ? {} : { anchor: edge })}
            trigger={<Button>Focus {edge}</Button>}
            initialFocus={skipFocus ? false : undefined}
            header="Trip details"
            slotProps={{
              paper: { 'aria-label': 'Trip details', 'data-testid': 'paper' },
              viewport: { 'data-testid': 'viewport' },
              backdrop: { 'data-testid': 'scrim' },
              header: { 'data-testid': 'header' },
              content: { 'data-testid': 'content' },
              closeButton: { 'data-testid': 'close' },
            }}
          >
            <p style={{ blockSize: 1000 }}>Scrollable itinerary</p>
            <input aria-label="Last stop" />
          </Panel>
        );
      })}
    </section>
  );
}

function Fixture() {
  return (
    <ThemeProvider colorScheme="light">
      <main style={{ padding: 24 }}>
        <h1>Sheet anchor and close-root contracts</h1>
        {(['bottom', 'right', 'left'] as const).flatMap((family) =>
          (['default', 'intrinsic', 'forwarding'] as const).map((replacement) => (
            <Example key={`${family}-${replacement}`} family={family} replacement={replacement} />
          )),
        )}
        {(['default', 'forwarding'] as const).map((replacement) => (
          <Example key={`bottom-auto-${replacement}`} family="bottom" replacement={replacement} autoHeight />
        ))}
        <FocusExamples />
      </main>
    </ThemeProvider>
  );
}

createRoot(document.getElementById('root')!).render(<Fixture />);
