'use client';

import { useState } from 'react';
import { FabMenu, FabMenuItem, Switch } from '@flaut-travel/react-md3e';

export function CreateMenu() {
  const [open, setOpen] = useState(false);
  const [rtl, setRtl] = useState(false);
  const [items, setItems] = useState<string[]>([]);
  const dir = rtl ? 'rtl' : 'ltr';

  return (
    <div style={{ width: '100%', display: 'grid', gap: 12 }}>
      <label style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <Switch checked={rtl} onChange={(_, value) => setRtl(value)} />
        Right to left
      </label>
      <div
        dir={dir}
        style={{
          display: 'grid',
          minHeight: 340,
          alignContent: 'space-between',
          padding: 16,
          borderRadius: 24,
          background: 'var(--md-sys-color-surface-container-low)',
        }}
      >
        <output dir="auto">
          {items.length ? `Last created: ${items.at(-1)} · Total: ${items.length}` : 'No files or folders yet'}
        </output>
        <FabMenu
          size="medium"
          color="secondary"
          label="Create"
          closeLabel="Close create menu"
          open={open}
          onOpenChange={setOpen}
          slotProps={{ root: { dir, style: { justifySelf: 'end' } } }}
          icon={
            <svg viewBox="0 0 24 24">
              <path d="M11 4h2v7h7v2h-7v7h-2v-7H4v-2h7z" />
            </svg>
          }
        >
          <FabMenuItem
            disabled={!items.length}
            onClick={() => setItems(items.slice(0, -1))}
            icon={
              <svg viewBox="0 0 24 24">
                <path d="M9 4 2 10l7 6v-5h5a5 5 0 0 1 5 5v3h2v-3a7 7 0 0 0-7-7H9Z" />
              </svg>
            }
          >
            Undo
          </FabMenuItem>
          <FabMenuItem
            onClick={() => setItems([...items, 'Folder'])}
            icon={
              <svg viewBox="0 0 24 24">
                <path d="M2 4h8l2 2h10v14H2Z" />
              </svg>
            }
          >
            New folder
          </FabMenuItem>
          <FabMenuItem
            onClick={() => setItems([...items, 'File'])}
            icon={
              <svg viewBox="0 0 24 24">
                <path d="M5 2h9l5 5v15H5Zm8 2v5h5Z" />
              </svg>
            }
          >
            New file
          </FabMenuItem>
        </FabMenu>
      </div>
    </div>
  );
}
