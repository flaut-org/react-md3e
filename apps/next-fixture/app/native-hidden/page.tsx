'use client';

import { useState } from 'react';
import {
  AppBar,
  Autocomplete,
  Avatar,
  Badge,
  Button,
  ButtonGroup,
  ButtonGroupButton,
  ButtonSegment,
  Calendar,
  CalendarDay,
  Card,
  CardActionArea,
  CardActions,
  CardMedia,
  Checkbox,
  Chip,
  ChipSet,
  DateField,
  Dialog,
  DialogActions,
  DialogTitle,
  ExtendedFab,
  Fab,
  IconButton,
  List,
  ListItem,
  LoadingIndicator,
  Menu,
  MenuGroup,
  MenuItem,
  MenuRadioGroup,
  MenuRadioItem,
  Popover,
  PopoverClose,
  ProgressIndicator,
  Radio,
  RadioGroup,
  RangeCalendar,
  SearchBar,
  SegmentedButton,
  Shape,
  Skeleton,
  Snackbar,
  SplitButton,
  Surface,
  Switch,
  Tab,
  TabList,
  Tabs,
  TextField,
  Toolbar,
  ToolbarOverflow,
} from '@flaut-travel/react-md3e';

const date = '2024-02-29';
const image =
  'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" width="26" height="26"><circle cx="13" cy="13" r="12"/></svg>';

export default function NativeHiddenPage() {
  const [hidden, setHidden] = useState(true);
  const [dialog, setDialog] = useState(false);
  const native = (name: string) => ({ hidden, 'data-case': name });
  const slots = (name: string) => ({ root: { ...native(name), 'aria-label': name } });
  const toggle = (
    <button type="button" onClick={() => setHidden(!hidden)}>
      Toggle visibility
    </button>
  );

  return (
    <main>
      {toggle}
      <section aria-label="Controls">
        <button type="button" {...native('Native button')}>
          Native
        </button>
        <Surface color="errorContainer" slotProps={slots('Surface')}>
          <button type="button">Nested action</button>
        </Surface>
        <Button slotProps={slots('Button')}>Save</Button>
        <Button href="#target" slotProps={slots('Button link')}>
          Go
        </Button>
        <Fab slotProps={slots('Fab')}>+</Fab>
        <Fab href="#target" slotProps={slots('Fab link')}>
          +
        </Fab>
        <ExtendedFab slotProps={slots('ExtendedFab')}>Compose</ExtendedFab>
        <ExtendedFab href="#target" slotProps={slots('ExtendedFab link')}>
          Send
        </ExtendedFab>
        <SplitButton
          menuButtonLabel="More"
          menu={<MenuItem>Print</MenuItem>}
          slotProps={{ button: native('Primary'), menuButton: native('Split menu') }}
        >
          Print
        </SplitButton>
        <SplitButton
          fullWidth
          menuButtonLabel="More options"
          menu={<MenuItem>Email</MenuItem>}
          slotProps={slots('Split group')}
        >
          Email
        </SplitButton>
        <IconButton slotProps={slots('IconButton')}>+</IconButton>
        <Checkbox slotProps={slots('Checkbox')} />
        <Switch slotProps={slots('Switch')} />
        <RadioGroup slotProps={slots('RadioGroup')}>
          <Radio value="one" slotProps={{ root: { 'aria-label': 'Seat' } }} />
        </RadioGroup>
        <RadioGroup slotProps={{ root: { 'aria-label': 'Seating' } }}>
          <Radio value="two" slotProps={slots('Radio')} />
        </RadioGroup>
        <Chip kind="filter" label="Nonstop" slotProps={slots('Chip')} />
        <Chip kind="input" label="Passive" slotProps={slots('Passive chip')} />
        <ChipSet slotProps={slots('ChipSet')}>
          <Chip kind="filter" label="Bags" />
        </ChipSet>
      </section>
      <input aria-label="After controls" id="target" />
      <AppBar position="static" title="Home" slotProps={slots('AppBar')} />
      <Avatar slotProps={slots('Initials')}>AB</Avatar>
      <Avatar src={image} alt="Profile" slotProps={slots('Image')} />
      <Badge badgeContent={5} slotProps={slots('Badge')}>
        Orders
      </Badge>
      <Badge badgeContent={6} slotProps={{ badge: native('Badge indicator') }}>
        Inbox
      </Badge>
      <Shape variant="flower" slotProps={slots('Shape')} />
      <Skeleton width={60} height={40} slotProps={slots('Skeleton')} />
      <Card slotProps={slots('Card')}>Trip</Card>
      <CardActions slotProps={slots('CardActions')}>
        <button type="button">Share</button>
      </CardActions>
      <CardMedia src={image} alt="Scenery" slotProps={slots('CardMedia')} />
      <CardActionArea slotProps={slots('Card action')}>Details</CardActionArea>
      <CardActionArea href="#target" slotProps={slots('Card link')}>
        Details
      </CardActionArea>
      <List slotProps={slots('List')}>
        <ListItem primary="Item" />
      </List>
      <List>
        <ListItem primary="Static" slotProps={slots('Static row')} />
        <ListItem primary="Link" action={{ href: '#target' }} slotProps={slots('Action row')} />
      </List>
      <List selectionMode="single" slotProps={slots('Selectable list')}>
        <ListItem primary="Choice" value="one" />
      </List>
      <List selectionMode="single" slotProps={{ root: { 'aria-label': 'Choices' } }}>
        <ListItem primary="Choice" value="one" slotProps={slots('Selectable row')} />
      </List>
      <TextField label="Text" slotProps={{ htmlInput: native('Input') }} />
      <TextField multiline label="Message" slotProps={{ htmlInput: native('Textarea') }} />
      <TextField label="Field" slotProps={slots('TextField')} />
      <TextField label="Container" slotProps={{ input: native('Container') }} />
      <DateField label="Date" slotProps={{ textField: { slotProps: { htmlInput: native('Date') } } }} />
      <Autocomplete label="City" options={['Kyiv']} slotProps={slots('Autocomplete')} />
      <SearchBar label="Places" slotProps={slots('SearchBar')} />
      <ButtonGroup fullWidth slotProps={slots('ButtonGroup')}>
        <ButtonGroupButton value="a">A</ButtonGroupButton>
      </ButtonGroup>
      <ButtonGroup slotProps={{ root: { 'aria-label': 'Actions' } }}>
        <ButtonGroupButton value="b" slotProps={slots('ButtonGroupButton')}>
          B
        </ButtonGroupButton>
      </ButtonGroup>
      <SegmentedButton fullWidth slotProps={slots('Segments')}>
        <ButtonSegment value="day">Day</ButtonSegment>
      </SegmentedButton>
      <SegmentedButton slotProps={{ root: { 'aria-label': 'Views' } }}>
        <ButtonSegment value="week" slotProps={slots('Segment')}>
          Week
        </ButtonSegment>
      </SegmentedButton>
      <LoadingIndicator slotProps={slots('Loading')} />
      <ProgressIndicator value={35} slotProps={slots('Linear')} />
      <ProgressIndicator type="circular" slotProps={slots('Circular')} />
      <Tabs defaultValue="a">
        <TabList slotProps={slots('TabList')}>
          <Tab value="a">A</Tab>
        </TabList>
      </Tabs>
      <Tabs defaultValue="a">
        <TabList slotProps={{ root: { 'aria-label': 'Pages' } }}>
          <Tab value="a">A</Tab>
          <Tab value="b" slotProps={slots('Tab')}>
            B
          </Tab>
        </TabList>
      </Tabs>
      <Toolbar slotProps={{ root: { 'aria-label': 'Commands' } }}>
        <ToolbarOverflow
          label="More"
          actions={[{ id: 'add', control: <Button>Add</Button>, menuItem: <MenuItem>Add</MenuItem> }]}
          slotProps={slots('Overflow')}
        />
      </Toolbar>
      <CalendarDay
        day={Temporal.PlainDate.from(date)}
        selected
        today
        outsideCurrentMonth={false}
        disabled={false}
        slotProps={slots('CalendarDay')}
      >
        29
      </CalendarDay>
      <Calendar
        defaultValue={date}
        today={date}
        slotProps={{ day: ({ day }) => (day.toString() === date ? native('Calendar day') : {}) }}
      />
      <RangeCalendar today={date} slotProps={slots('RangeCalendar')} />
      <RangeCalendar
        today={date}
        calendars={1}
        defaultValue={[date, null]}
        slotProps={{ day: ({ day }) => (day.toString() === date ? native('Range day') : {}) }}
      />
      <Snackbar defaultOpen message="Saved" autoHideDuration={null} slotProps={{ content: native('Snackbar') }} />
      <button type="button" onClick={() => setDialog(true)}>
        Open dialog
      </button>
      <Dialog
        fullScreen
        open={dialog}
        onClose={() => setDialog(false)}
        slotProps={{ paper: { 'aria-label': 'Details' } }}
      >
        <DialogTitle slotProps={slots('DialogTitle')}>My trip</DialogTitle>
        {toggle}
        <DialogActions slotProps={slots('DialogActions')}>
          <button type="button">OK</button>
        </DialogActions>
      </Dialog>
      <Menu trigger={<button type="button">Open menu</button>}>
        <MenuItem>Always shown</MenuItem>
        <MenuGroup label="File" slotProps={slots('MenuGroup')}>
          <MenuItem>Print</MenuItem>
        </MenuGroup>
        <MenuRadioGroup slotProps={slots('MenuRadioGroup')}>
          <MenuRadioItem value="fr">French</MenuRadioItem>
        </MenuRadioGroup>
      </Menu>
      <Popover trigger={<button type="button">Open popover</button>} slotProps={{ paper: { 'aria-label': 'Actions' } }}>
        {toggle}
        <PopoverClose slotProps={slots('PopoverClose')}>Close</PopoverClose>
      </Popover>
    </main>
  );
}
