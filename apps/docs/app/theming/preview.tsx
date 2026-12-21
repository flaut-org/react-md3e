import { useState } from 'react';
import {
  AppBar,
  Button,
  Card,
  Chip,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  IconButton,
  Shape,
  Switch,
  TextField,
  Typography,
} from '@flaut-travel/react-md3e';
import { Icon } from '@/ui/icon';
import styles from './theming.module.css';

export function TripPreview() {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState('Weekend in Lisbon');
  const [remind, setRemind] = useState(true);
  const [saved, setSaved] = useState(false);
  const [activities, setActivities] = useState(['Food']);

  return (
    <div className={styles.demo}>
      <AppBar
        position="static"
        title="My trips"
        navigationIcon={<Icon name="flight_takeoff" size={24} />}
        actions={
          <IconButton
            selected={saved}
            variant="tonal"
            slotProps={{ root: { 'aria-label': 'Save trip', 'onClick': () => setSaved(!saved) } }}
          >
            <Icon name={saved ? 'bookmark_added' : 'bookmark'} />
          </IconButton>
        }
      />
      <div className={styles.stage}>
        <Card variant="filled" shape="large" slotProps={{ root: { className: styles.trip } }}>
          <div className={styles.scene} aria-hidden="true">
            <Shape color="tertiaryContainer" variant={saved ? 'heart' : 'sunny'} />
            <Shape color="secondary" variant="arch" />
            <Shape color="primary" variant="arch" />
            <Shape color="tertiary" variant="cookie9Sided" />
          </div>
          <div className={styles.tripInfo}>
            <Typography component="h3" variant="titleLarge">
              {name.trim() || 'Untitled trip'}
            </Typography>
            <Typography component="p" variant="bodyMedium" color="onSurfaceVariant">
              3 days · 2 travelers
            </Typography>
          </div>
        </Card>
        <div className={styles.details}>
          <TextField
            label="Trip name"
            value={name}
            fullWidth
            onChange={(event) => setName(event.target.value)}
            slotProps={{ htmlInput: { maxLength: 60 } }}
          />
          <div className={styles.chips}>
            {['Food', 'Culture', 'Beaches'].map((activity) => (
              <Chip
                key={activity}
                label={activity}
                kind="filter"
                selected={activities.includes(activity)}
                onSelectedChange={(_, active) =>
                  setActivities(active ? [...activities, activity] : activities.filter((a) => a !== activity))
                }
              />
            ))}
          </div>
          <label className={styles.line}>
            <Typography variant="bodyMedium">Trip reminders</Typography>
            <Switch checked={remind} onChange={(_, next) => setRemind(next)} />
          </label>
          <Button startIcon={<Icon name="map" />} slotProps={{ root: { onClick: () => setOpen(true) } }}>
            View itinerary
          </Button>
        </div>
      </div>
      <Dialog open={open} onClose={() => setOpen(false)} role="dialog">
        <DialogTitle>{name.trim() || 'Untitled trip'}</DialogTitle>
        <DialogContent>
          <DialogContentText>3 days · 2 travelers</DialogContentText>
          <ol className={styles.plan}>
            <li>{activities.includes('Food') ? 'Visit the Mercado da Ribeira' : 'Explore Alfama'}</li>
            <li>{activities.includes('Culture') ? 'Tour the National Tile Museum' : 'Take tram 28'}</li>
            <li>{activities.includes('Beaches') ? 'Spend the afternoon in Cascais' : 'Walk along the Tagus'}</li>
          </ol>
          <Typography variant="bodyMedium">Trip reminders are {remind ? 'on' : 'off'}.</Typography>
        </DialogContent>
        <DialogActions>
          <Button variant="text" slotProps={{ root: { onClick: () => setOpen(false) } }}>
            Close
          </Button>
        </DialogActions>
      </Dialog>
    </div>
  );
}
