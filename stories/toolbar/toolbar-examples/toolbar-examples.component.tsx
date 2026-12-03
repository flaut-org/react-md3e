import { useRef, useState } from 'react';
import { Toolbar, ToolbarOverflow, Button, IconButton, Fab, MenuItem } from '@flaut-travel/react-md3e';

export function ExpandableToolbarExample({ fab = false }: { readonly fab?: boolean }) {
  const [expanded, setExpanded] = useState(true);

  return (
    <div>
      <Button
        variant="text"
        slotProps={{
          root: {
            onClick: () => setExpanded((value) => !value),
          },
        }}
      >
        Toggle toolbar
      </Button>
      <Toolbar
        variant="floating"
        color="vibrant"
        expanded={expanded}
        onExpandedChange={setExpanded}
        fab={
          fab ? (
            <Fab
              slotProps={{
                root: {
                  'aria-label': 'Create',
                },
              }}
            >
              +
            </Fab>
          ) : undefined
        }
        primaryAction={
          fab ? undefined : (
            <IconButton
              slotProps={{
                root: {
                  'aria-label': 'Toggle commands',
                  'aria-expanded': expanded,
                  'onClick': () => setExpanded((value) => !value),
                },
              }}
            >
              +
            </IconButton>
          )
        }
        slotProps={{
          root: {
            'aria-label': 'Canvas commands',
          },
        }}
      >
        <IconButton
          variant="standard"
          slotProps={{
            root: {
              'aria-label': 'Edit',
            },
          }}
        >
          E
        </IconButton>
        <IconButton
          variant="tonal"
          selected
          slotProps={{
            root: {
              'aria-label': 'Draw',
            },
          }}
        >
          D
        </IconButton>
        <Button variant="text">Share</Button>
      </Toolbar>
    </div>
  );
}

export function OverflowToolbarExample() {
  const [wide, setWide] = useState(false);
  const [message, setMessage] = useState('Choose an action');
  const actions = ['Copy', 'Paste', 'Share', 'Download', 'Archive'].map((label) => ({
    id: label,
    control: (
      <Button
        variant="text"
        slotProps={{
          root: {
            onClick: () => setMessage(label),
          },
        }}
      >
        {label}
      </Button>
    ),
    menuItem: <MenuItem onClick={() => setMessage(label)}>{label}</MenuItem>,
  }));

  return (
    <div>
      <Button
        variant="text"
        slotProps={{
          root: {
            onClick: () => setWide((value) => !value),
          },
        }}
      >
        Resize parent
      </Button>
      <div style={{ width: wide ? 680 : 300, maxWidth: '100%', border: '1px dashed currentColor' }}>
        <Toolbar
          variant="floating"
          slotProps={{
            root: {
              'aria-label': 'Responsive commands',
            },
          }}
        >
          <ToolbarOverflow label="More commands" actions={actions} />
        </Toolbar>
      </div>
      <p role="status">{message}</p>
    </div>
  );
}

export function ScrollToolbarExample({ behavior }: { readonly behavior: 'hide' | 'collapse' }) {
  const scrollRef = useRef<HTMLDivElement>(null);

  return (
    <div style={{ position: 'relative', height: 340, overflow: 'clip', border: '1px solid currentColor' }}>
      <div ref={scrollRef} style={{ height: '100%', overflow: 'auto' }}>
        <div style={{ height: 1400, padding: 24 }}>Scroll down to {behavior} the toolbar, then up to reveal it.</div>
      </div>
      <Toolbar
        variant="floating"
        position="absolute"
        color="vibrant"
        scrollBehavior={behavior}
        scrollTarget={() => scrollRef.current}
        fab={
          behavior === 'collapse' ? (
            <Fab
              slotProps={{
                root: {
                  'aria-label': 'Create',
                },
              }}
            >
              +
            </Fab>
          ) : undefined
        }
        slotProps={{
          root: {
            'aria-label': 'Scroll commands',
          },
        }}
      >
        <IconButton
          variant="standard"
          slotProps={{
            root: {
              'aria-label': 'Edit',
            },
          }}
        >
          E
        </IconButton>
        <IconButton
          variant="tonal"
          selected
          slotProps={{
            root: {
              'aria-label': 'Draw',
            },
          }}
        >
          D
        </IconButton>
        <IconButton
          variant="standard"
          slotProps={{
            root: {
              'aria-label': 'Share',
            },
          }}
        >
          S
        </IconButton>
      </Toolbar>
    </div>
  );
}
