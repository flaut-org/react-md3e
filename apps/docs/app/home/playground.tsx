'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  Button,
  ButtonSegment,
  Chip,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  ExtendedFab,
  IconButton,
  MenuItem,
  ProgressIndicator,
  SegmentedButton,
  Shape,
  Slider,
  SplitButton,
  Switch,
} from '@flaut-travel/react-md3e';
import { CopyButton } from '@/ui/copy-button';
import { Icon } from '@/ui/icon';
import s from './home.module.css';

interface PreviewProps {
  palettes: { seed: string; colors: Record<string, string> }[];
  standardMotion: Record<string, string>;
}

export function ThemePreview({ palettes, standardMotion }: PreviewProps) {
  const [motion, setMotion] = useState('expressive');
  const [paletteIndex, setPaletteIndex] = useState(0);
  const [dynamic, setDynamic] = useState(true);
  const [radius, setRadius] = useState(24);
  const [favorite, setFavorite] = useState(true);
  const [exporting, setExporting] = useState(false);
  const palette = palettes[paletteIndex]!;
  const progress = Math.round((radius / 32) * 100);
  const themeCode = `import { createTheme } from '@flaut-travel/react-md3e/theme';

export const theme = createTheme({
${dynamic ? `  sourceColor: '${palette.seed}',\n` : ''}  motionScheme: '${motion === 'standard' ? 'standard' : 'expressive'}',
  shape: { extraLarge: ${radius} },
});`;

  function nextToken() {
    setDynamic(true);
    setPaletteIndex((index) => (index + 1) % palettes.length);
  }

  return (
    <div
      className={s.playground}
      data-motion={motion}
      style={{ ...(dynamic ? palette.colors : {}), ...(motion === 'standard' ? standardMotion : {}) }}
    >
      <Shape variant="cookie7Sided" color="primaryContainer" slotProps={{ root: { className: s.flower } }} />
      <div className={s.dots} aria-hidden="true">
        <i />
        <i />
        <i />
        <i />
      </div>
      <div className={s.controls}>
        <div className={s.actions}>
          <SegmentedButton
            value={motion}
            onChange={(_event, next) => setMotion(next ?? 'expressive')}
            hideSelectionIndicator
            slotProps={{ root: { 'aria-label': 'Motion preset', 'className': s.motion } }}
          >
            <ButtonSegment value="expressive">Expressive</ButtonSegment>
            <ButtonSegment value="standard">Standard</ButtonSegment>
            <ButtonSegment value="reduced">Reduced</ButtonSegment>
          </SegmentedButton>
          <ExtendedFab
            color="tertiaryContainer"
            lowered
            startIcon={<Icon name="add" size={22} />}
            slotProps={{ root: { onClick: nextToken, title: 'Try another seed color' } }}
          >
            New token
          </ExtendedFab>
        </div>
        <div className={s.settings} style={{ borderRadius: radius }}>
          <div className={s.colorRow}>
            <span className={s.tune}>
              <Icon name="tune" size={20} />
            </span>
            <div>
              <strong>Dynamic color roles</strong>
              <p aria-live="polite">{dynamic ? `Seed ${palette.seed} · Tonal Spot` : 'Use site colors'}</p>
            </div>
            <Switch
              checked={dynamic}
              checkedIcon={<Icon name="check" size={16} />}
              onChange={(_event, next) => setDynamic(next)}
              slotProps={{ root: { 'aria-label': 'Enable dynamic color roles' } }}
            />
          </div>
          <div>
            <div className={s.rangeTitle}>
              Corner roundness <code>{radius}px</code>
            </div>
            <Slider
              min={8}
              max={32}
              value={radius}
              getAriaValueText={(value) => `${value} pixels`}
              onChange={(_event, next) => setRadius(next)}
              slotProps={{ root: { 'aria-label': 'Corner roundness' } }}
            />
          </div>
          <div className={s.progress}>
            <ProgressIndicator
              value={progress}
              type="linear"
              color="tertiary"
              slotProps={{ root: { 'aria-label': 'Corner radius relative to maximum' } }}
            />
            <code>{progress}% of 32px</code>
          </div>
        </div>
        <div className={s.actions}>
          <div className={s.group}>
            <Chip kind="filter" defaultSelected label="RSC Ready" />
            <Chip kind="filter" label="Zero Runtime CSS" />
          </div>
          <div className={s.group}>
            <IconButton
              variant="tonal"
              selected={favorite}
              slotProps={{ root: { 'aria-label': 'Favorite component', 'onClick': () => setFavorite(!favorite) } }}
            >
              <Icon name="favorite" size={20} />
            </IconButton>
            <Button
              endIcon={<Icon name="arrow_forward" size={18} />}
              slotProps={{ root: { onClick: () => setExporting(true) } }}
            >
              Export
            </Button>
          </div>
        </div>
      </div>
      <Dialog role="dialog" open={exporting} onClose={() => setExporting(false)}>
        <DialogTitle>Export theme</DialogTitle>
        <DialogContent>
          <DialogContentText>
            Use this configuration on the server or at build time.
            {motion === 'reduced' &&
              ' Reduced motion is a preview setting. Both motion schemes respect the operating system preference.'}
          </DialogContentText>
          <pre className={s.config}>
            <code>{themeCode}</code>
          </pre>
        </DialogContent>
        <DialogActions>
          <Button variant="text" slotProps={{ root: { onClick: () => setExporting(false) } }}>
            Close
          </Button>
          <CopyButton label="Copy code" text={themeCode} />
        </DialogActions>
      </Dialog>
    </div>
  );
}

export function ComposeExample() {
  const router = useRouter();

  return (
    <SplitButton
      menuButtonLabel="Related components"
      startIcon={<Icon name="edit" size={18} />}
      onClick={() => router.push('/components/split-button/')}
      menu={
        <>
          <MenuItem onClick={() => router.push('/components/button-group/')}>Button group</MenuItem>
          <MenuItem onClick={() => router.push('/components/menu/')}>Menu</MenuItem>
        </>
      }
    >
      Compose
    </SplitButton>
  );
}
