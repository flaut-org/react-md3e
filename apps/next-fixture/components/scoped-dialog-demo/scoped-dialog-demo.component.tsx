'use client';

import { useState } from 'react';
import { Button, Dialog, DialogTitle, DialogContent, DialogContentText, DialogActions } from '@flaut-travel/react-md3e';

export function ScopedDialogDemo() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button
        slotProps={{
          root: {
            onClick: () => setOpen(true),
          },
        }}
      >
        Open dark scoped dialog
      </Button>
      <Dialog
        open={open}
        onClose={() => setOpen(false)}
        slotProps={{
          paper: {
            'data-testid': 'scoped-dialog',
          },
        }}
      >
        <DialogTitle>Dark collection</DialogTitle>
        <DialogContent>
          <DialogContentText>The portal inherits the enclosing server-created theme.</DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button
            variant="text"
            slotProps={{
              root: {
                onClick: () => setOpen(false),
              },
            }}
          >
            Close dark dialog
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
}
