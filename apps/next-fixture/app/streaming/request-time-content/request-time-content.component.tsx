import { connection } from 'next/server';
import {
  LoadingIndicator,
  ProgressIndicator,
  Search,
  SearchBar,
  Skeleton,
  Divider,
  Tooltip,
  ButtonGroup,
  SplitButton,
  Fab,
  ExtendedFab,
  FabMenu,
  FabMenuItem,
  ButtonGroupButton,
  Collapsible,
  BottomSheet,
  SideSheet,
  Snackbar,
  Typography,
  Surface,
  Shape,
  Card,
  CardContent,
  Menu,
  MenuItem,
  Popover,
  PopoverClose,
  TextField,
  Autocomplete,
  Avatar,
  Badge,
  Checkbox,
  Switch,
  Slider,
  Radio,
  RadioGroup,
  AppBar,
  List,
  ListItem,
  Button,
  IconButton,
  Toolbar,
  Calendar,
  RangeCalendar,
  DatePicker,
  DateRangePicker,
} from '@flaut-travel/react-md3e';
import { ButtonTrigger } from '../../../components/button-trigger/button-trigger.component';
import { ScopedDialogDemo } from '../../../components/scoped-dialog-demo/scoped-dialog-demo.component';

export async function RequestTimeContent() {
  await connection();
  await new Promise<void>((resolve) => {
    setTimeout(resolve, 750);
  });

  return (
    <div data-fixture="streaming-ready">
      <Toolbar
        variant="floating"
        slotProps={{
          root: {
            'aria-label': 'Streamed tools',
            'data-testid': 'streamed-toolbar',
          },
        }}
      >
        <Button variant="text">Streamed edit</Button>
        <Button variant="text">Streamed share</Button>
        <Button variant="text">Streamed export</Button>
      </Toolbar>
      <SplitButton menuButtonLabel="More streamed options" menu={<MenuItem>Streamed split action</MenuItem>}>
        Streamed split button
      </SplitButton>
      <Fab
        slotProps={{
          root: {
            'aria-label': 'Streamed floating action',
          },
        }}
      >
        +
      </Fab>
      <ExtendedFab startIcon="+">Streamed extended action</ExtendedFab>
      <FabMenu label="Streamed create actions" icon="+">
        <FabMenuItem>Streamed document</FabMenuItem>
        <FabMenuItem>Streamed folder</FabMenuItem>
      </FabMenu>
      <Menu
        trigger={<ButtonTrigger>Streamed menu</ButtonTrigger>}
        slotProps={{
          paper: {
            'data-testid': 'streamed-menu',
          },
        }}
      >
        <MenuItem>Streamed command</MenuItem>
      </Menu>
      <p>
        Streamed inbox, 12 unread messages{' '}
        <Badge
          badgeContent={12}
          slotProps={{
            root: {
              'data-testid': 'streamed-badge',
            },
          }}
        />
      </p>
      <Slider
        label="Streamed volume"
        defaultValue={35}
        slotProps={{
          root: {
            'data-testid': 'streamed-slider',
          },
        }}
      />
      <Calendar
        defaultValue="2024-02-29"
        today="2024-02-29"
        slotProps={{
          root: {
            'aria-label': 'Streamed calendar',
          },
        }}
      />
      <DatePicker label="Streamed date picker" defaultValue="2024-02-29" today="2024-02-29" />
      <DateRangePicker label="Streamed date range picker" today="2024-02-29" />
      <RangeCalendar
        defaultValue={['2024-02-27', '2024-03-04']}
        today="2024-02-29"
        slotProps={{
          root: {
            'aria-label': 'Streamed range calendar',
          },
        }}
      />
      <LoadingIndicator
        variant="contained"
        slotProps={{
          root: {
            'aria-label': 'Streamed loading',
            'data-testid': 'streamed-loading-indicator',
          },
        }}
      />
      <ProgressIndicator
        value={65}
        appearance="wavy"
        slotProps={{
          root: {
            'aria-label': 'Streamed progress',
            'data-testid': 'streamed-progress-indicator',
          },
        }}
      />
      <Skeleton
        width={160}
        slotProps={{
          root: {
            'data-testid': 'streamed-skeleton',
          },
        }}
      />
      <Divider
        slotProps={{
          root: {
            'data-testid': 'streamed-divider',
          },
        }}
      />
      <Tooltip title="Streamed tooltip">
        <ButtonTrigger>Streamed tooltip action</ButtonTrigger>
      </Tooltip>
      <Collapsible trigger={<ButtonTrigger>Streamed disclosure</ButtonTrigger>}>
        <p>Streamed details</p>
      </Collapsible>
      <ButtonGroup
        slotProps={{
          root: {
            'aria-label': 'Streamed choices',
          },
        }}
      >
        <ButtonGroupButton value="one">Choice one</ButtonGroupButton>
      </ButtonGroup>
      <BottomSheet
        trigger={<ButtonTrigger>Streamed bottom sheet</ButtonTrigger>}
        slotProps={{
          paper: {
            'aria-label': 'Streamed bottom sheet',
          },
        }}
      >
        <p>Streamed sheet content</p>
      </BottomSheet>
      <SideSheet
        trigger={<ButtonTrigger>Streamed side sheet</ButtonTrigger>}
        slotProps={{
          paper: {
            'aria-label': 'Streamed side sheet',
          },
        }}
      >
        <p>Streamed side content</p>
      </SideSheet>
      <Snackbar message="Streamed notification" />
      <Typography
        component="h2"
        variant="headlineSmall"
        emphasized
        slotProps={{
          root: {
            'data-testid': 'streamed-typography',
          },
        }}
      >
        Streamed typography
      </Typography>
      <SearchBar label="Streamed search bar" defaultValue="Streamed query" />
      <Search label="Streamed search">
        <p>Streamed search results</p>
      </Search>
      <AppBar
        variant="search"
        position="static"
        slotProps={{
          root: {
            'data-testid': 'streamed-search-app-bar',
          },
        }}
      >
        <Search label="Streamed app bar search">
          <p>Streamed app bar results</p>
        </Search>
      </AppBar>
      <AppBar
        variant="mediumFlexible"
        title="Streamed automatic app bar"
        position="static"
        scrollBehavior="pinned"
        slotProps={{
          root: {
            'data-testid': 'streamed-auto-app-bar',
          },
        }}
      />
      <AppBar
        title="Streamed collection"
        position="static"
        actions={
          <IconButton
            variant="standard"
            slotProps={{
              root: {
                'aria-label': 'Streamed icon',
              },
            }}
          >
            <svg viewBox="0 0 24 24" focusable="false">
              <path d="M11 5h2v14h-2zM5 11h14v2H5z" />
            </svg>
          </IconButton>
        }
      />
      <List
        slotProps={{
          root: {
            'data-testid': 'streamed-list',
          },
        }}
      >
        <ListItem primary="Streamed list row" secondary="Server-created content" />
      </List>
      <List
        slotProps={{
          root: {
            'aria-label': 'Streamed list actions',
            'data-testid': 'streamed-list-actions',
          },
        }}
      >
        <ListItem primary="Streamed list link" action={{ href: '#streamed-destination' }} />
        <ListItem
          primary="Streamed list folder"
          expansion={{ defaultOpen: true, content: <p id="streamed-destination">Streamed folder content</p> }}
        />
      </List>
      <Avatar
        alt="Streamed avatar"
        slotProps={{
          root: {
            'data-testid': 'streamed-avatar',
          },
        }}
      >
        SA
      </Avatar>
      <label>
        <Checkbox defaultChecked /> Streamed checkbox
      </label>
      <label>
        <Switch
          defaultChecked
          slotProps={{
            root: {
              'aria-label': 'Streamed notifications',
            },
          }}
        />{' '}
        Streamed notifications
      </label>
      <RadioGroup
        defaultValue="one"
        slotProps={{
          root: {
            'aria-label': 'Streamed radios',
          },
        }}
      >
        <label>
          <Radio value="one" /> Streamed radio
        </label>
      </RadioGroup>
      <TextField label="Streamed name" defaultValue="Alex" />
      <Autocomplete label="Streamed destination" options={['Paris', 'Rome']} defaultValue="Rome" />
      <Popover
        trigger={<ButtonTrigger>Streamed popover</ButtonTrigger>}
        slotProps={{
          paper: {
            'aria-label': 'Streamed options',
          },
        }}
      >
        <TextField label="Streamed popover note" />
        <PopoverClose variant="text">Done</PopoverClose>
      </Popover>
      <Surface
        color="secondaryContainer"
        slotProps={{
          root: {
            'data-testid': 'streamed-surface',
          },
        }}
      >
        <Card
          variant="outlined"
          slotProps={{
            root: {
              'data-testid': 'streamed-card',
            },
          }}
        >
          <CardContent>Streamed card content</CardContent>
        </Card>
        <Shape
          variant="flower"
          slotProps={{
            root: {
              'aria-label': 'Streamed illustration',
            },
          }}
        />
      </Surface>
      <Button>Streamed action</Button>
      <ScopedDialogDemo />
    </div>
  );
}
