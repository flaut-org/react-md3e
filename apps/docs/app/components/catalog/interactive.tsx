'use client';

import { useState, useSyncExternalStore } from 'react';
import {
  BottomSheet,
  Button,
  Calendar,
  Collapsible,
  DatePicker,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  ExtendedFab,
  Fab,
  FabMenu,
  FabMenuItem,
  IconButton,
  Menu,
  MenuItem,
  Popover,
  PopoverClose,
  Search,
  SideSheet,
  Snackbar,
  SplitButton,
  Switch,
  TextField,
  Toolbar,
  Tooltip,
} from '@flaut-travel/react-md3e';
import { Icon } from '@/ui/icon';
import styles from './preview.module.css';

const destinations = ['Barcelona', 'Kyiv', 'Lisbon', 'Prague', 'Rome', 'Vienna'];

export function SearchPreview() {
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(false);
  const cities = destinations.filter((city) => city.toLowerCase().includes(query.toLowerCase()));

  return (
    <Search
      label="Search destinations"
      placeholder="Search destinations"
      fullWidth
      value={query}
      onChange={(_event, next) => setQuery(next)}
      open={open}
      onOpenChange={setOpen}
      statusText={`${cities.length} destinations`}
    >
      <div className={styles.column}>
        {!cities.length && 'No matching destinations'}
        {cities.map((city) => (
          <Button
            variant="text"
            key={city}
            slotProps={{
              root: {
                onClick: () => {
                  setQuery(city);
                  setOpen(false);
                },
              },
            }}
          >
            {city}
          </Button>
        ))}
      </div>
    </Search>
  );
}

const subscribe = () => () => {};
const supportsDates = () => typeof Temporal !== 'undefined' && typeof Temporal.PlainDate === 'function';
const serverSnapshot = () => null;

export function DatePreview({ slug }: { slug: string }) {
  const supported = useSyncExternalStore(subscribe, supportsDates, serverSnapshot);

  if (supported === null) {
    return <span>Loading date controls…</span>;
  }

  if (!supported) {
    return <p>This example requires a browser with Temporal support.</p>;
  }

  if (slug === 'calendar') {
    return (
      <div className={styles.scroll}>
        <Calendar defaultValue="2027-05-15" locale="en-US" />
      </div>
    );
  }

  return <DatePicker label="Departure" defaultValue="2027-05-15" locale="en-US" />;
}

function ToggleIcon({
  name,
  label,
  variant = 'standard',
}: {
  name: string;
  label: string;
  variant?: 'standard' | 'filled' | 'tonal' | 'outlined';
}) {
  const [selected, setSelected] = useState(false);

  return (
    <IconButton
      variant={variant}
      selected={selected}
      slotProps={{ root: { 'aria-label': label, 'onClick': () => setSelected(!selected) } }}
    >
      <Icon name={name} />
    </IconButton>
  );
}

export function ActionPreview({ slug, compact = false }: { slug: string; compact?: boolean }) {
  const [message, setMessage] = useState('');

  if (slug === 'toolbar') {
    return (
      <Toolbar variant="floating" color="vibrant" slotProps={{ root: { 'aria-label': 'Text formatting' } }}>
        <ToggleIcon name="format_bold" label="Bold" />
        <ToggleIcon name="format_italic" label="Italic" />
        <ToggleIcon name="format_underlined" label="Underline" />
      </Toolbar>
    );
  }

  if (slug === 'icon-button') {
    return (
      <>
        <ToggleIcon name="favorite" label="Favorite" variant="filled" />
        <ToggleIcon name="bookmark" label="Bookmark" variant="tonal" />
        <ToggleIcon name="star" label="Star" variant="outlined" />
      </>
    );
  }

  return (
    <>
      {slug === 'fab' ? (
        <>
          <Fab
            color="tertiaryContainer"
            slotProps={{ root: { 'aria-label': 'Add a note', 'onClick': () => setMessage('Note added') } }}
          >
            <Icon name="add" />
          </Fab>
          <ExtendedFab
            startIcon={<Icon name="edit" />}
            slotProps={{ root: { onClick: () => setMessage('Draft created') } }}
          >
            Compose
          </ExtendedFab>
          {!compact && (
            <FabMenu
              label="Add to trip"
              closeLabel="Close trip menu"
              color="secondary"
              icon={<Icon name="map" size={24} />}
            >
              <FabMenuItem onClick={() => setMessage('Flight added')}>Flight</FabMenuItem>
              <FabMenuItem onClick={() => setMessage('Hotel added')}>Hotel</FabMenuItem>
              <FabMenuItem onClick={() => setMessage('Activity added')}>Activity</FabMenuItem>
            </FabMenu>
          )}
        </>
      ) : (
        <SplitButton
          startIcon={<Icon name="edit" size={18} />}
          onClick={() => setMessage('Draft created')}
          menuButtonLabel="More creation options"
          menu={
            <>
              <MenuItem onClick={() => setMessage('Note created')}>New note</MenuItem>
              <MenuItem onClick={() => setMessage('Reminder created')}>New reminder</MenuItem>
            </>
          }
        >
          Compose
        </SplitButton>
      )}
      {message && (
        <Snackbar key={message} defaultOpen message={message} autoHideDuration={3000} onClose={() => setMessage('')} />
      )}
    </>
  );
}

function SheetSettings({ slug }: { slug: string }) {
  const Sheet = slug === 'bottom-sheet' ? BottomSheet : SideSheet;

  return (
    <Sheet
      header="Settings"
      trigger={<Button startIcon={<Icon name="tune" size={18} />}>Open settings</Button>}
      slotProps={{ paper: { 'aria-label': 'Settings' } }}
      keepMounted
    >
      <label>
        <Switch defaultChecked /> Flight alerts
      </label>
    </Sheet>
  );
}

export function OverlayPreview({ slug }: { slug: string }) {
  const [open, setOpen] = useState(false);
  const [saved, setSaved] = useState(false);

  switch (slug) {
    case 'menu':
      return (
        <Menu trigger={<Button endIcon={<Icon name="expand_more" size={18} />}>{saved ? 'Saved' : 'Actions'}</Button>}>
          <MenuItem onClick={() => setSaved(true)} leading={<Icon name="bookmark" />}>
            Save
          </MenuItem>
          <MenuItem onClick={() => setSaved(false)} leading={<Icon name="delete" />}>
            Remove
          </MenuItem>
        </Menu>
      );
    case 'dialog':
      return (
        <>
          <Button slotProps={{ root: { onClick: () => setOpen(true) } }}>{saved ? 'Saved' : 'Save trip'}</Button>
          <Dialog open={open} onClose={() => setOpen(false)}>
            <DialogTitle>Save changes?</DialogTitle>
            <DialogContent>Keep your latest itinerary.</DialogContent>
            <DialogActions>
              <Button variant="text" slotProps={{ root: { onClick: () => setOpen(false) } }}>
                Cancel
              </Button>
              <Button
                variant="text"
                slotProps={{
                  root: {
                    onClick: () => {
                      setSaved(true);
                      setOpen(false);
                    },
                  },
                }}
              >
                Save
              </Button>
            </DialogActions>
          </Dialog>
        </>
      );
    case 'side-sheet':
    case 'bottom-sheet':
      return <SheetSettings slug={slug} />;
    case 'snackbar':
      return (
        <>
          <Button slotProps={{ root: { onClick: () => setOpen(true) } }}>Show notification</Button>
          <Snackbar
            message="Changes saved"
            showCloseButton
            autoHideDuration={4500}
            open={open}
            onClose={() => setOpen(false)}
          />
        </>
      );
    case 'popover':
      return (
        <Popover
          trigger={<Button>Options</Button>}
          keepMounted
          slotProps={{ paper: { 'aria-label': 'Travel preferences' } }}
        >
          <div className={styles.column}>
            <TextField label="Seat preference" />
            <PopoverClose variant="text">Done</PopoverClose>
          </div>
        </Popover>
      );
    case 'tooltip':
      return (
        <Tooltip title={saved ? 'Remove from favorites' : 'Add to favorites'}>
          <IconButton
            selected={saved}
            slotProps={{ root: { 'aria-label': 'Favorite', 'onClick': () => setSaved(!saved) } }}
          >
            <Icon name="favorite" />
          </IconButton>
        </Tooltip>
      );
    case 'collapsible':
      return (
        <Collapsible
          trigger={
            <Button variant="tonal" endIcon={<Icon name={open ? 'expand_less' : 'expand_more'} />}>
              Flight details
            </Button>
          }
          open={open}
          onOpenChange={setOpen}
        >
          <p>Lisbon to Rome · 2 h 55 min</p>
        </Collapsible>
      );
    default:
      return null;
  }
}
