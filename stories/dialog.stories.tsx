import type { Meta, StoryObj } from '@storybook/react-vite';
import { useArgs } from 'storybook/preview-api';
import { useId, useRef, useState } from 'react';
import {
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogContentText,
  DialogActions,
  IconButton,
} from '@flaut-travel/react-md3e';
import type { DialogProps } from '@flaut-travel/react-md3e';
import { starIcon } from './example-icons';

interface ExampleOptions {
  readonly withIcon?: boolean;
  readonly longContent?: boolean;
  readonly form?: boolean;
  readonly stacked?: boolean;
  readonly nested?: boolean;
  readonly vetoDismissal?: boolean;
}
type ExampleProps = DialogProps &
  ExampleOptions & {
    readonly onOpen: () => void;
    readonly onDismiss: () => void;
  };

function DialogExample({
  withIcon = false,
  longContent = false,
  form = false,
  stacked = false,
  nested = false,
  vetoDismissal = false,
  onOpen,
  onDismiss,
  ...args
}: ExampleProps) {
  const fieldId = useId();
  const field = useRef<HTMLInputElement>(null);
  const [nestedOpen, setNestedOpen] = useState(false);
  const close = onDismiss;

  return (
    <>
      <Button
        slotProps={{
          root: {
            onClick: onOpen,
          },
        }}
      >
        Open dialog
      </Button>
      <Dialog
        {...args}
        onClose={() => {
          if (!vetoDismissal) {
            close();
          }
        }}
        initialFocus={form ? field : undefined}
      >
        <DialogTitle icon={withIcon ? starIcon : undefined}>
          {args.fullScreen && (
            <IconButton
              variant="standard"
              slotProps={{
                root: {
                  'aria-label': 'Close dialog',
                  'onClick': close,
                },
              }}
            >
              ×
            </IconButton>
          )}
          Save this collection?
        </DialogTitle>
        <DialogContent dividers={longContent}>
          <DialogContentText>Keep your favorite journeys together so you can find them later.</DialogContentText>
          {form && (
            <label className="story-dialog-field" htmlFor={fieldId}>
              Collection name
              <input id={fieldId} ref={field} defaultValue="Summer journeys" />
            </label>
          )}
          {longContent &&
            Array.from({ length: 20 }, (_, index) => (
              <p key={index}>
                Journey {index + 1}: dialog content can scroll while the title and actions remain available.
              </p>
            ))}
          {(args.fullScreen || nested) && (
            <>
              <Button
                variant="text"
                slotProps={{
                  root: {
                    onClick: () => setNestedOpen(true),
                  },
                }}
              >
                Review discard confirmation
              </Button>
              <Dialog open={nestedOpen} onClose={() => setNestedOpen(false)}>
                <DialogTitle>Discard changes?</DialogTitle>
                <DialogContent>
                  <DialogContentText>Your collection has unsaved changes.</DialogContentText>
                </DialogContent>
                <DialogActions>
                  <Button
                    variant="text"
                    slotProps={{
                      root: {
                        onClick: () => setNestedOpen(false),
                      },
                    }}
                  >
                    Keep editing
                  </Button>
                  <Button
                    variant="text"
                    slotProps={{
                      root: {
                        onClick: () => {
                          setNestedOpen(false);
                          close();
                        },
                      },
                    }}
                  >
                    Discard
                  </Button>
                </DialogActions>
              </Dialog>
            </>
          )}
        </DialogContent>
        <DialogActions stacked={stacked}>
          <Button
            variant="text"
            slotProps={{
              root: {
                onClick: close,
              },
            }}
          >
            Cancel
          </Button>
          <Button
            variant="text"
            slotProps={{
              root: {
                onClick: close,
              },
            }}
          >
            Save collection
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
}

const meta = {
  title: 'Components/Dialog',
  component: Dialog,
  tags: ['autodocs'],
  args: {
    open: false,
    fullScreen: false,
    fullWidth: false,
    scroll: 'paper',
    keepMounted: false,
    disableEscapeKeyDown: false,
  },
  argTypes: {
    maxWidth: { control: 'select', options: [undefined, 'xs', 'sm', 'md', 'lg', 'xl', false] },
    scroll: { control: 'inline-radio', options: ['paper', 'body'] },
    role: { control: 'select', options: ['alertdialog', 'dialog'] },
    children: { control: false },
    container: { control: false },
    initialFocus: { control: false },
    finalFocus: { control: false },
  },
  render: function Render(args, context) {
    const [, updateArgs] = useArgs<DialogProps>();
    const options = context.parameters.dialogExample as ExampleOptions | undefined;

    return (
      <DialogExample
        {...args}
        {...options}
        onOpen={() => updateArgs({ open: true })}
        onDismiss={() => updateArgs({ open: false })}
      />
    );
  },
  parameters: {
    docs: {
      description: {
        component:
          'Controlled MD3 modal built on Base UI. Basic dialogs use alertdialog; full-screen tasks use dialog. Includes focus containment/restoration, background scroll lock, Escape and outside-press dismissal, compiled motion and CSS theme inheritance through the portal. Compose DialogTitle, DialogContent, DialogContentText and DialogActions.',
      },
    },
  },
} satisfies Meta<typeof Dialog>;

export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {};
export const WithIcon: Story = { parameters: { dialogExample: { withIcon: true } } };
export const FullWidth: Story = { args: { fullWidth: true } };
export const FullScreen: Story = {
  args: { fullScreen: true, fullWidth: true },
  parameters: { dialogExample: { longContent: true } },
};
export const LongContent: Story = { parameters: { dialogExample: { longContent: true } } };
export const OutsideScroll: Story = {
  args: { scroll: 'body' },
  parameters: { dialogExample: { longContent: true } },
};
export const Form: Story = { args: { role: 'dialog' }, parameters: { dialogExample: { form: true } } };
export const StackedActions: Story = { parameters: { dialogExample: { stacked: true } } };
export const NestedDialogs: Story = {
  parameters: {
    dialogExample: { nested: true },
    docs: {
      description: {
        story:
          'Open the collection dialog, then its discard confirmation. Each modal has its own scrim. Closing the confirmation restores focus inside the still-open parent; closing the parent restores its opener.',
      },
    },
  },
};
export const VetoedDismissal: Story = {
  args: { role: 'dialog' },
  parameters: {
    dialogExample: { form: true, vetoDismissal: true },
    docs: {
      description: {
        story:
          'Escape and outside presses leave this controlled dialog open. Editing focus is retained after an outside press; Cancel and Save collection still close it explicitly.',
      },
    },
  },
};
export const KeepMounted: Story = { args: { keepMounted: true }, parameters: { dialogExample: { form: true } } };
export const RightToLeft: Story = {
  args: {
    slotProps: {
      paper: {
        dir: 'rtl',
      },
    },
  },
};
export const MediumWidth: Story = { args: { fullWidth: true, maxWidth: 'md' } };
export const UnrestrictedWidth: Story = { args: { fullWidth: true, maxWidth: false } };
