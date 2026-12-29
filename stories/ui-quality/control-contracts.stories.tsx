import { useState } from 'react';
import { createPortal } from 'react-dom';
import type { Meta } from '@storybook/react-vite';
import {
  Autocomplete,
  DateField,
  DateRangeField,
  TextField,
  BottomSheet,
  ButtonGroup,
  ButtonGroupButton,
  CalendarDay,
  Card,
  CardActionArea,
  Checkbox,
  Collapsible,
  Divider,
  ExtendedFab,
  Fab,
  LoadingIndicator,
  Menu,
  MenuItem,
  MenuSubmenu,
  TabPanel,
  Popover,
  PopoverClose,
  ProgressIndicator,
  Radio,
  RadioGroup,
  Tab,
  TabList,
  Tabs,
  Toolbar,
  ToolbarOverflow,
} from '@flaut-travel/react-md3e';

export default { title: 'QA/Control contracts' } satisfies Meta;

export function Actions() {
  const [events, setEvents] = useState<string[]>([]);
  const report = (name: string) => setEvents((previous) => [...previous, name]);
  const [vetoSubmenu, setVetoSubmenu] = useState(false);
  const [veto, setVeto] = useState(false);
  const [host, setHost] = useState<Element | null>(null);
  const log = (name: string) => (event: React.MouseEvent) => {
    if ((event.target as Element).closest('[role=menuitem], [data-plain]')) {
      report(name);
    }
  };
  const [actions] = useState(() => [
    {
      id: 'copy',
      control: <button type="button">Copy</button>,
      menuItem: <MenuItem onClick={log('item')}>Copy</MenuItem>,
      overflow: 'always' as const,
    },
  ]);

  return (
    <div>
      <label>
        <input type="checkbox" checked={veto} onChange={(event) => setVeto(event.target.checked)} />
        Veto Tab
      </label>
      <label>
        <input type="checkbox" checked={vetoSubmenu} onChange={(event) => setVetoSubmenu(event.target.checked)} />
        Veto submenu
      </label>
      <div role="presentation" onClick={log('outer')}>
        <button type="button">Before</button>
        <Menu
          modal={false}
          trigger={<button type="button">Commands</button>}
          onClose={(_, reason) => {
            report(reason);

            return !(veto && reason === 'tabKeyDown');
          }}
        >
          <MenuItem onClick={log('item')}>Paste</MenuItem>
          <MenuSubmenu
            label="More"
            onClose={(_, reason) => {
              report(`child-${reason}`);

              return !(vetoSubmenu && reason === 'tabKeyDown');
            }}
          >
            <MenuItem>Run</MenuItem>
          </MenuSubmenu>
        </Menu>
        <button type="button">After</button>
        <Toolbar variant="floating" slotProps={{ root: { 'aria-label': 'Tools' } }}>
          <ToolbarOverflow actions={actions} label="Overflow" slotProps={{ root: { onClick: log('overflow') } }} />
        </Toolbar>
        <button type="button" onClick={(event) => setHost(event.currentTarget.closest('[data-md3-theme]'))}>
          Open portal
        </button>
        {host &&
          createPortal(
            <button type="button" data-plain="" onClick={log('item')}>
              Plain
            </button>,
            host,
          )}
      </div>
      <Popover
        trigger={<button type="button">Edit</button>}
        slotProps={{ paper: { 'aria-label': 'Editor' } }}
        onClose={(_, reason) => {
          report(reason);
        }}
      >
        <PopoverClose slotProps={{ root: { onClick: (event) => event.preventDefault() } }}>Stay</PopoverClose>
        <PopoverClose>Done</PopoverClose>
      </Popover>
      <Collapsible
        trigger={
          <button type="button" id="details-trigger">
            Details
          </button>
        }
      >
        Content
      </Collapsible>
      <output>{events.join(' ')}</output>
    </div>
  );
}

export function Forms() {
  const [events, setEvents] = useState<string[]>([]);

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();

        const button = event.nativeEvent.submitter;
        const data = new FormData(event.currentTarget, button);

        setEvents((previous) => [...previous, String(data.get('operation'))]);
      }}
      onReset={() => setEvents((previous) => [...previous, 'reset'])}
    >
      {(['none', 'single', 'multiple'] as const).map((selectionMode) => (
        <ButtonGroup
          key={selectionMode}
          selectionMode={selectionMode}
          slotProps={{ root: { 'aria-label': selectionMode } }}
        >
          <ButtonGroupButton value="save" slotProps={{ root: { type: 'submit', name: 'operation' } }}>
            Save
          </ButtonGroupButton>
          <ButtonGroupButton value="cancel">Cancel</ButtonGroupButton>
        </ButtonGroup>
      ))}
      <CalendarDay
        day={Temporal.PlainDate.from('2024-02-29')}
        selected={false}
        today={false}
        disabled={false}
        outsideCurrentMonth={false}
        slotProps={{ root: { 'aria-label': 'Date', 'name': 'operation', 'value': 'date' } }}
      />
      <output>{events.join(' ')}</output>
    </form>
  );
}

export function Sheets() {
  return (
    <>
      <BottomSheet variant="standard" defaultOpen slotProps={{ paper: { 'aria-label': 'Inline' } }}>
        Details
      </BottomSheet>
      <BottomSheet trigger={<button type="button">Show sheet</button>} slotProps={{ paper: { 'aria-label': 'Modal' } }}>
        Details
      </BottomSheet>
      <BottomSheet
        showDragHandle={false}
        trigger={<button type="button">No handle</button>}
        slotProps={{ paper: { 'aria-label': 'Hidden handle' } }}
      >
        Details
      </BottomSheet>
    </>
  );
}

export function Selection() {
  return (
    <>
      {[false, true].map((disabled) => (
        <div key={String(disabled)}>
          {[false, true].map((error) => (
            <div key={String(error)}>
              {(['unchecked', 'checked', 'mixed'] as const).map((state) => (
                <Checkbox
                  key={state}
                  disabled={disabled}
                  error={error}
                  defaultChecked={state === 'checked'}
                  indeterminate={state === 'mixed'}
                  slotProps={{ root: { 'aria-label': state, 'aria-describedby': 'note' } }}
                />
              ))}
            </div>
          ))}
        </div>
      ))}
      <span id="note">Choose an option</span>
      <RadioGroup defaultValue="a" slotProps={{ root: { 'aria-label': 'Seat' } }}>
        <label>
          <Radio value="a" />A
        </label>
        <label>
          <Radio value="b" />B
        </label>
      </RadioGroup>
    </>
  );
}

export function PressSequence() {
  return (
    <div style={{ width: 800 }}>
      <ButtonGroup
        fullWidth
        variant="standard"
        defaultValue="C"
        slotProps={{ root: { 'aria-label': 'Press sequence' } }}
      >
        {['A', 'B', 'C', 'D'].map((value) => (
          <ButtonGroupButton key={value} value={value}>
            {value}
          </ButtonGroupButton>
        ))}
      </ButtonGroup>
    </div>
  );
}

export function Groups() {
  return (
    <div style={{ width: 800 }}>
      {(['horizontal', 'vertical'] as const).map((orientation) =>
        (['round', 'square'] as const).map((shape) =>
          (['standard', 'connected'] as const).map((variant) =>
            (['extraSmall', 'small', 'medium', 'large', 'extraLarge'] as const).map((size) => {
              const name = [orientation, shape, variant, size].join(' ');

              return (
                <ButtonGroup
                  key={name}
                  orientation={orientation}
                  variant={variant}
                  size={size}
                  fullWidth
                  defaultValue="C"
                  slotProps={{ root: { 'aria-label': name } }}
                >
                  {['A', 'B', 'C', 'D'].map((value) => (
                    <ButtonGroupButton shape={shape} key={value} value={value}>
                      {value}
                    </ButtonGroupButton>
                  ))}
                </ButtonGroup>
              );
            }),
          ),
        ),
      )}
    </div>
  );
}

function NavigationTabs() {
  return (
    <Tabs variant="secondary" defaultValue="A">
      <div>
        <TabList slotProps={{ root: { 'aria-label': 'Views' } }}>
          <Tab value="A">A</Tab>
          <Tab value="B">B</Tab>
          <Tab value="D" disabled>
            D
          </Tab>
          <Tab value="C">C</Tab>
        </TabList>
      </div>
    </Tabs>
  );
}

export function Navigation() {
  return (
    <div style={{ width: '75vw', marginInline: 'auto' }}>
      <NavigationTabs />
      <fieldset disabled>
        <legend>
          <NavigationTabs />
        </legend>
        <NavigationTabs />
      </fieldset>
    </div>
  );
}

export function Elevations() {
  const [count, setCount] = useState(0);
  const click = () => setCount((n) => n + 1);

  return (
    <>
      <div className="story-row">
        {[false, true].map((lowered) => (
          <div key={String(lowered)}>
            <Fab lowered={lowered} slotProps={{ root: { 'aria-label': 'Add' } }}>
              +
            </Fab>
            <ExtendedFab lowered={lowered}>Create</ExtendedFab>
          </div>
        ))}
      </div>
      <fieldset disabled>
        <legend>
          <Fab slotProps={{ root: { 'aria-label': 'Legend', 'onClick': click } }}>+</Fab>
        </legend>
        <Fab slotProps={{ root: { 'aria-label': 'Inherited', 'onClick': click } }}>+</Fab>
        <Fab href="#ok" slotProps={{ root: { 'aria-label': 'Link', 'onClick': click } }}>
          +
        </Fab>
      </fieldset>
      <output>{count}</output>
      {(['filled', 'elevated', 'outlined'] as const).map((variant) => (
        <Card variant={variant} key={variant}>
          <CardActionArea>{variant}</CardActionArea>
        </Card>
      ))}
    </>
  );
}

export function Dividers() {
  return (
    <>
      {[16, 32].map((fontSize) =>
        [false, true].map((flexItem) => (
          <div
            key={fontSize + String(flexItem)}
            style={{ fontSize, height: 24, display: flexItem ? 'flex' : 'flow-root' }}
          >
            <Divider orientation="vertical" flexItem={flexItem} />
          </div>
        )),
      )}
      {(['inset', 'middle'] as const).map((variant) => (
        <div
          key={variant}
          style={{ height: 64, display: 'flow-root', padding: 4, overflow: 'hidden', boxSizing: 'content-box' }}
        >
          <Divider variant={variant} orientation="vertical" />
        </div>
      ))}
    </>
  );
}

export function Indicators() {
  return (
    <>
      {(['primary', 'secondary', 'tertiary'] as const).map((color) =>
        (['contained', 'uncontained'] as const).map((variant) => (
          <LoadingIndicator
            key={color + variant}
            color={color}
            variant={variant}
            slotProps={{ root: { 'aria-label': color } }}
          />
        )),
      )}
      {(['ltr', 'rtl'] as const).map((dir) =>
        (['flat', 'wavy'] as const).map((appearance) =>
          ([4, 8] as const).map((thickness) => (
            <div dir={dir} key={dir + appearance + thickness} style={{ width: 40, margin: 8 }}>
              {[0, 0.1, 1, 99, 100].map((value) => (
                <ProgressIndicator
                  key={value}
                  type="linear"
                  appearance={appearance}
                  thickness={thickness}
                  value={value}
                  slotProps={{ root: { 'aria-label': 'Upload' } }}
                />
              ))}
            </div>
          )),
        ),
      )}
    </>
  );
}

export function Floating() {
  const [expanded, setExpanded] = useState(true);

  return (
    <>
      <button type="button" onClick={() => setExpanded(!expanded)}>
        Toggle
      </button>
      <Toolbar
        variant="floating"
        position="static"
        expanded={expanded}
        slotProps={{ root: { 'aria-label': 'Commands' } }}
        fab={<Fab slotProps={{ root: { 'aria-label': 'Add' } }}>+</Fab>}
      >
        <button type="button">Edit</button>
      </Toolbar>
      <div id="next">Next</div>
    </>
  );
}

export function Validation() {
  const [error, setError] = useState(true);

  return (
    <>
      <button type="button" onMouseDown={(event) => event.preventDefault()} onClick={() => setError(!error)}>
        Toggle error
      </button>
      {(['filled', 'outlined'] as const).map((variant) => (
        <div key={variant}>
          <TextField error={error} variant={variant} label="Name" />
          <Autocomplete error={error} variant={variant} label="City" options={['Kyiv', 'Paris']} />
          <DateField error={error} variant={variant} label="Departure" />
          <DateRangeField error={error} variant={variant} label="Trip" />
          <DateRangeField error={error} variant={variant} fieldType="multi-input" startLabel="From" endLabel="To" />
        </div>
      ))}
    </>
  );
}

function PanelPair({ scope, children }: { scope: string; children?: React.ReactNode }) {
  return (
    <Tabs defaultValue="one">
      <TabList slotProps={{ root: { 'aria-label': scope } }}>
        <Tab value="one">First {scope}</Tab>
        <Tab value="two" slotProps={{ root: { id: `${scope}-tab` } }}>
          Second {scope}
        </Tab>
      </TabList>
      <TabPanel value="one" keepMounted slotProps={{ root: { id: `${scope}-panel` } }}>
        {children ?? 'First'}
      </TabPanel>
      <TabPanel value="two" keepMounted slotProps={{ root: { id: scope === 'inner' ? undefined : 'second-panel' } }}>
        Second
      </TabPanel>
    </Tabs>
  );
}

export function PanelAssociations() {
  return (
    <PanelPair scope="outer">
      <PanelPair scope="inner" />
    </PanelPair>
  );
}
