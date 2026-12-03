'use client';

import { useRef, useState } from 'react';
import {
  Autocomplete,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Popover,
  PopoverClose,
  TextField,
} from '@flaut-travel/react-md3e';
import type { TextFieldControl } from '@flaut-travel/react-md3e';

export function PopoverDemo() {
  const [open, setOpen] = useState(false);
  const [reason, setReason] = useState('');
  const [veto, setVeto] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [mountNote, setMountNote] = useState(true);
  const popupRef = useRef<HTMLDivElement>(null);
  const fieldRef = useRef<TextFieldControl>(null);
  const finalRef = useRef<HTMLButtonElement>(null);
  const targetRef = useRef<HTMLDivElement>(null);
  const anchorRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  return (
    <>
      <section data-testid="controlled-popover">
        <h2>Controlled state and refs</h2>
        <Popover
          trigger={
            <Button
              slotProps={{
                root: {
                  id: 'controlled-trigger',
                  ref: triggerRef,
                },
              }}
            >
              Controlled popover
            </Button>
          }
          open={open}
          onOpenChange={(next) => setOpen(next)}
          onClose={(_event, next) => setReason(next)}
          slotProps={{
            paper: {
              'id': 'controlled-options',
              'aria-label': 'Controlled options',
              'ref': popupRef,
            },
          }}
        >
          <p>Selection changes keep this panel open.</p>
          <Button
            slotProps={{
              root: {
                onClick: () => {
                  popupRef.current?.setAttribute('data-ref-checked', 'true');
                  triggerRef.current?.setAttribute('data-ref-checked', 'true');
                },
              },
            }}
          >
            Check popover refs
          </Button>
          <PopoverClose variant="text">Close controlled</PopoverClose>
        </Popover>
        <Button
          slotProps={{
            root: {
              onClick: () => setOpen(true),
            },
          }}
        >
          Open from code
        </Button>
        <p data-testid="popover-reason">{reason}</p>
      </section>
      <section>
        <h2>Dismissal policy</h2>
        <Popover
          trigger={<Button>Protected popover</Button>}
          disableEscapeKeyDown
          onClose={(event, next) => {
            if (veto && next === 'clickAway') {
              event.preventDefault();
            }

            return veto && next === 'focusOut' ? false : undefined;
          }}
          slotProps={{
            paper: {
              'aria-label': 'Protected options',
            },
          }}
        >
          <Button
            slotProps={{
              root: {
                onClick: () => setVeto(false),
              },
            }}
          >
            Allow outside close
          </Button>
          <PopoverClose variant="text">Close protected</PopoverClose>
        </Popover>
        <Button>Outside action</Button>
      </section>
      <section>
        <h2>Retained state and explicit focus</h2>
        <Popover
          trigger={<Button>Retained popover</Button>}
          keepMounted
          initialFocus={fieldRef}
          finalFocus={finalRef}
          slotProps={{
            paper: {
              'aria-label': 'Retained options',
            },
          }}
        >
          {mountNote && <TextField inputRef={fieldRef} label="Retained note" defaultValue="Initial" fullWidth />}
          <Button
            slotProps={{
              root: {
                onClick: () => setMountNote((shown) => !shown),
              },
            }}
          >
            Toggle note
          </Button>
          <PopoverClose variant="text">Close retained</PopoverClose>
        </Popover>
        <Button
          slotProps={{
            root: {
              ref: finalRef,
            },
          }}
        >
          Final focus target
        </Button>
      </section>
      <section>
        <h2>Width, anchors and containers</h2>
        <Popover
          trigger={
            <Button
              slotProps={{
                root: {
                  className: 'popover-match-trigger',
                },
              }}
            >
              Matched popover
            </Button>
          }
          matchAnchorWidth
          slotProps={{
            paper: {
              'aria-label': 'Matched options',
            },
          }}
        >
          <p>Matches the trigger width.</p>
          <PopoverClose variant="text">Done</PopoverClose>
        </Popover>
        <div ref={anchorRef} className="popover-custom-anchor">
          Separate positioning anchor
        </div>
        <Popover
          trigger={<Button>Custom anchor popover</Button>}
          anchorEl={anchorRef}
          placement="right-start"
          slotProps={{
            paper: {
              'aria-label': 'Custom anchor options',
            },
          }}
        >
          <p>Positioned against the separate anchor.</p>
          <PopoverClose variant="text">Done</PopoverClose>
        </Popover>
        <div ref={targetRef} data-testid="popover-custom-container" />
        <Popover
          trigger={<Button>Custom container popover</Button>}
          container={() => targetRef.current}
          slotProps={{
            paper: {
              'aria-label': 'Custom container options',
            },
          }}
        >
          <p>Scoped custom portal target.</p>
          <PopoverClose variant="text">Done</PopoverClose>
        </Popover>
        <Popover
          trigger={<Button>Disabled popover</Button>}
          disabled
          slotProps={{
            paper: {
              'aria-label': 'Disabled options',
            },
          }}
        >
          <p>Unavailable.</p>
        </Popover>
        <Popover
          trigger={<Button disabled>Disabled child popover</Button>}
          slotProps={{
            paper: {
              'aria-label': 'Disabled child options',
            },
          }}
        >
          <p>Unavailable.</p>
        </Popover>
        <Popover
          trigger={<Button>RTL popover</Button>}
          slotProps={{
            paper: {
              'aria-label': 'RTL options',
              'dir': 'rtl',
            },
          }}
        >
          <TextField label="الاسم" />
          <PopoverClose variant="text">إغلاق</PopoverClose>
        </Popover>
      </section>
      <section>
        <h2>Nested interactions</h2>
        <Popover
          trigger={<Button>Nested popover</Button>}
          slotProps={{
            paper: {
              'aria-label': 'Outer options',
            },
          }}
        >
          <TextField label="Outer note" fullWidth />
          <Popover
            trigger={<Button>Inner popover</Button>}
            placement="right-start"
            slotProps={{
              paper: {
                'aria-label': 'Inner options',
              },
            }}
          >
            <TextField label="Inner note" fullWidth />
            <PopoverClose variant="text">Close inner</PopoverClose>
          </Popover>
          <Autocomplete label="Popover destination" options={['Paris', 'Rome']} fullWidth />
          <PopoverClose variant="text">Close outer</PopoverClose>
        </Popover>
        <Button
          slotProps={{
            root: {
              onClick: () => setDialogOpen(true),
            },
          }}
        >
          Open parent dialog
        </Button>
        <Dialog open={dialogOpen} onClose={() => setDialogOpen(false)} role="dialog">
          <DialogTitle>Parent dialog</DialogTitle>
          <DialogContent>
            <Popover
              trigger={<Button>Dialog popover</Button>}
              slotProps={{
                paper: {
                  'aria-label': 'Dialog popover options',
                },
              }}
            >
              <TextField label="Dialog popover note" fullWidth />
              <PopoverClose variant="text">Close child</PopoverClose>
            </Popover>
          </DialogContent>
          <DialogActions>
            <Button
              slotProps={{
                root: {
                  onClick: () => setDialogOpen(false),
                },
              }}
            >
              Close parent dialog
            </Button>
          </DialogActions>
        </Dialog>
        <Popover
          trigger={<Button>Modal popover</Button>}
          modal
          slotProps={{
            paper: {
              'aria-label': 'Modal options',
            },
          }}
        >
          <TextField label="Modal note" fullWidth />
          <PopoverClose variant="text">Close modal</PopoverClose>
        </Popover>
      </section>
    </>
  );
}
