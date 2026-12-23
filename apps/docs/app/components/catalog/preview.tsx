import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  AppBar,
  Autocomplete,
  Avatar,
  Badge,
  Breadcrumbs,
  Button,
  ButtonGroup,
  ButtonGroupButton,
  ButtonSegment,
  Card,
  CardContent,
  Checkbox,
  Chip,
  Divider,
  Link as MaterialLink,
  List,
  ListItem,
  LoadingIndicator,
  NavigationBar,
  NavigationItem,
  ProgressIndicator,
  Radio,
  RadioGroup,
  SearchBar,
  SegmentedButton,
  Shape,
  Skeleton,
  Slider,
  Surface,
  Switch,
  Tab,
  TabList,
  TabPanel,
  Tabs,
  TextField,
  Timeline,
  TimelineConnector,
  TimelineContent,
  TimelineDot,
  TimelineItem,
  TimelineSeparator,
  Typography,
} from '@flaut-travel/react-md3e';
import { Icon } from '@/ui/icon';
import { ActionPreview, DatePreview, OverlayPreview, SearchPreview } from './interactive';
import styles from './preview.module.css';

interface PreviewProps {
  slug: string;
  compact?: boolean;
}

function PanelArt({ slug }: { slug: string }) {
  switch (slug) {
    case 'calendar':
      return (
        <div className={styles.calendar}>
          <strong>May</strong>
          <div className={styles.days}>
            {[12, 13, 14, 15, 16, 17, 18].map((day) => (
              <span key={day}>{day}</span>
            ))}
          </div>
        </div>
      );
    case 'date-pickers':
      return (
        <TextField
          label="Departure"
          defaultValue="05/15/2027"
          InputProps={{ endAdornment: <Icon name="calendar_today" /> }}
        />
      );
    case 'bottom-sheet':
      return (
        <div className={styles.sheet}>
          <span />
          <strong>Share</strong>
          <div className={styles.row}>
            <Icon name="link" />
            <Icon name="mail" />
            <Icon name="chat" />
          </div>
        </div>
      );
    case 'side-sheet':
      return (
        <div className={styles.side}>
          <strong>Settings</strong>
          <Icon name="close" size={18} />
          <span>Notifications</span>
          <Switch defaultChecked />
        </div>
      );
    case 'dialog':
      return (
        <div className={styles.dialog}>
          <strong>Save changes?</strong>
          <div>
            <span>Cancel</span>Save
          </div>
        </div>
      );
    case 'menu':
      return (
        <div className={styles.menu}>
          <span>
            <Icon name="edit" size={18} />
            Edit
          </span>
          <span>
            <Icon name="content_copy" size={18} />
            Duplicate
          </span>
        </div>
      );
    case 'popover':
      return (
        <div className={styles.column}>
          <div className={styles.panel}>Travel preferences</div>
          <Button variant="tonal" size="extraSmall">
            Options
          </Button>
        </div>
      );
    case 'snackbar':
      return (
        <div className={styles.snackbar}>
          Changes saved <span>Undo</span>
        </div>
      );
    case 'tooltip':
      return (
        <div className={styles.column}>
          <span className={styles.tip}>Add to favorites</span>
          <Icon name="favorite" />
        </div>
      );
    default:
      return null;
  }
}

function Sample({ slug, compact }: PreviewProps) {
  switch (slug) {
    case 'button':
      return (
        <>
          <Button>Filled</Button>
          <Button variant="tonal">Tonal</Button>
          <Button variant="outlined">Outlined</Button>
        </>
      );
    case 'button-group':
      return (
        <ButtonGroup variant="connected" defaultValue="center" slotProps={{ root: { 'aria-label': 'Alignment' } }}>
          <ButtonGroupButton value="left">Left</ButtonGroupButton>
          <ButtonGroupButton value="center">Center</ButtonGroupButton>
          <ButtonGroupButton value="right">Right</ButtonGroupButton>
        </ButtonGroup>
      );
    case 'segmented-button':
      return (
        <SegmentedButton defaultValue="week" slotProps={{ root: { 'aria-label': 'View' } }}>
          <ButtonSegment value="day">Day</ButtonSegment>
          <ButtonSegment value="week">Week</ButtonSegment>
        </SegmentedButton>
      );
    case 'split-button':
    case 'icon-button':
    case 'toolbar':
    case 'fab':
      return <ActionPreview slug={slug} compact={compact ?? false} />;
    case 'accordion':
      return (
        <div className={styles.control}>
          <Accordion>
            <AccordionSummary expandIcon={<Icon name="expand_more" />}>Baggage allowance</AccordionSummary>
            <AccordionDetails>One cabin bag per ticket.</AccordionDetails>
          </Accordion>
        </div>
      );
    case 'app-bar':
      return (
        <AppBar
          position="static"
          navigationIcon={<Icon name="menu" />}
          actions={<Icon name="search" />}
          title="Journeys"
          scrolled
        />
      );
    case 'autocomplete':
      return (
        <Autocomplete options={['Barcelona', 'Kyiv', 'Lisbon', 'Vienna']} label="Destination" defaultValue="Lisbon" />
      );
    case 'avatar':
      return (
        <>
          <Avatar size="large">AK</Avatar>
          <Avatar variant="rounded">JL</Avatar>
          <Avatar size="small">ST</Avatar>
        </>
      );
    case 'badge':
      return (
        <div className={styles.badges}>
          <Badge variant="small">
            <Icon name="notifications" size={28} />
          </Badge>
          <Badge badgeContent={4}>
            <Icon name="mail" size={28} />
          </Badge>
          <Badge badgeContent={173}>
            <Icon name="chat" size={28} />
          </Badge>
        </div>
      );
    case 'breadcrumbs':
      return (
        <Breadcrumbs>
          <Button variant="text" href="https://github.com/flaut-org/react-md3e">
            GitHub
          </Button>
          <span aria-current="page">react-md3e</span>
        </Breadcrumbs>
      );
    case 'calendar':
    case 'date-pickers':
      return compact ? <PanelArt slug={slug} /> : <DatePreview slug={slug} />;
    case 'card':
      return (
        <Card variant="elevated">
          <CardContent>
            <div className={styles.row}>
              <Shape color="tertiaryContainer" size="small" variant="flower" />
              <div>
                <strong>Weekend in Lisbon</strong>
                <br />
                May 15 – 18
              </div>
            </div>
          </CardContent>
        </Card>
      );
    case 'checkbox':
      return (
        <>
          <Checkbox defaultChecked slotProps={{ root: { 'aria-label': 'First choice' } }} />
          {compact && <Checkbox indeterminate />}
          <Checkbox slotProps={{ root: { 'aria-label': 'Second choice' } }} />
        </>
      );
    case 'chip':
      return (
        <>
          <Chip kind="filter" defaultSelected label="Actions" />
          <Chip kind="filter" label="Inputs" />
          <Chip kind="filter" label="Display" />
        </>
      );
    case 'collapsible':
      return <OverlayPreview slug={slug} />;
    case 'divider':
      return (
        <div className={styles.control}>
          <div className={styles.column}>
            Yesterday
            <Divider />
            Today
          </div>
        </div>
      );
    case 'link':
      return (
        <MaterialLink slotProps={{ root: { href: 'https://github.com/flaut-org/react-md3e' } }}>
          react-md3e on GitHub
        </MaterialLink>
      );
    case 'list':
      return (
        <div className={styles.control}>
          <List disablePadding>
            <ListItem leading={<Icon name="inbox" />} primary="Inbox" trailing="3" />
            <ListItem leading={<Icon name="star" />} primary="Starred" />
          </List>
        </div>
      );
    case 'loading-indicator':
      return (
        <>
          <LoadingIndicator size={56} slotProps={{ root: { 'aria-label': 'Loading' } }} />
          <LoadingIndicator size={56} variant="contained" slotProps={{ root: { 'aria-label': 'Updating' } }} />
        </>
      );
    case 'navigation':
      return (
        <NavigationBar
          defaultValue="home"
          iconPosition="top"
          slotProps={{ root: { 'aria-label': 'Example destinations' } }}
        >
          <NavigationItem value="home" icon={<Icon name="home" />}>
            Home
          </NavigationItem>
          <NavigationItem value="components" icon={<Icon name="widgets" />}>
            Catalog
          </NavigationItem>
          <NavigationItem value="themes" icon={<Icon name="palette" />}>
            Themes
          </NavigationItem>
        </NavigationBar>
      );
    case 'progress-indicator':
      return (
        <div className={styles.control}>
          <div className={styles.column}>
            <ProgressIndicator
              type="circular"
              appearance="wavy"
              value={75}
              slotProps={{ root: { 'aria-label': 'Loading' } }}
            />
            <ProgressIndicator value={55} slotProps={{ root: { 'aria-label': 'Saving' } }} />
          </div>
        </div>
      );
    case 'radio':
      return (
        <RadioGroup row defaultValue="train" slotProps={{ root: { 'aria-label': 'Travel by' } }}>
          <label>
            <Radio value="train" /> Train
          </label>
          <label>
            <Radio value="plane" /> Plane
          </label>
        </RadioGroup>
      );
    case 'search':
      return compact ? <SearchBar label="Search" placeholder="Search destinations" fullWidth /> : <SearchPreview />;
    case 'shape':
      return (
        <>
          <Shape color="primary" size="small" variant="cookie9Sided" />
          <Shape color="tertiary" size="small" variant="clover4Leaf" />
          <Shape color="secondary" size="small" variant="arch" />
          <Shape color="primaryContainer" size="small" variant="softBurst" />
        </>
      );
    case 'skeleton':
      return (
        <>
          <Skeleton width={48} height={48} variant="circular" />
          <div>
            <Skeleton width={150} height={20} />
            <Skeleton width={92} height={20} />
          </div>
        </>
      );
    case 'slider':
      return <Slider label="Volume" defaultValue={60} valueLabelDisplay="auto" />;
    case 'surface':
      return (
        <>
          <Surface shape="medium" color="surfaceContainerHighest" slotProps={{ root: { className: styles.swatch } }} />
          <Surface
            shape="large"
            color="primaryContainer"
            elevation={1}
            slotProps={{ root: { className: styles.swatch } }}
          />
          <Surface
            shape="extraLarge"
            color="primary"
            elevation={3}
            slotProps={{ root: { className: styles.swatch } }}
          />
        </>
      );
    case 'switch':
      return (
        <>
          <Switch
            defaultChecked
            checkedIcon={<Icon name="check" size={16} />}
            slotProps={{ root: { 'aria-label': 'Notifications' } }}
          />
          <Switch slotProps={{ root: { 'aria-label': 'Reminders' } }} />
        </>
      );
    case 'tabs':
      return (
        <div className={styles.control}>
          <Tabs defaultValue="flights">
            <TabList slotProps={{ root: { 'aria-label': 'Trip' } }}>
              <Tab value="flights" label="Flights" />
              <Tab value="hotels" label="Hotels" />
            </TabList>
            {!compact && <TabPanel value="flights">Upcoming flights</TabPanel>}
            {!compact && <TabPanel value="hotels">Hotel reservations</TabPanel>}
          </Tabs>
        </div>
      );
    case 'text-field':
      return (
        <>
          <TextField label="Your name" defaultValue="Alex Morgan" />
          {!compact && <TextField variant="filled" label="City" defaultValue="Lisbon" />}
        </>
      );
    case 'timeline':
      return (
        <Timeline aria-label="Journey">
          <TimelineItem>
            <TimelineSeparator>
              <TimelineDot color="primary" />
              <TimelineConnector />
            </TimelineSeparator>
            <TimelineContent>Boarding</TimelineContent>
          </TimelineItem>
          <TimelineItem>
            <TimelineSeparator>
              <TimelineDot variant="outlined" />
            </TimelineSeparator>
            <TimelineContent>Departure</TimelineContent>
          </TimelineItem>
        </Timeline>
      );
    case 'typography':
      return (
        <>
          <Typography variant="displayLarge" color="primary">
            Aa
          </Typography>
          <Typography variant="headlineMedium">Aa</Typography>
          <Typography variant="bodyLarge">Aa</Typography>
        </>
      );
    default:
      return compact ? <PanelArt slug={slug} /> : <OverlayPreview slug={slug} />;
  }
}

export function Preview({ slug, compact = false }: PreviewProps) {
  return (
    <div className={styles.preview} data-compact={compact || undefined} data-preview={slug}>
      <Sample slug={slug} compact={compact} />
    </div>
  );
}
