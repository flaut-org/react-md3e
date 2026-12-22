'use client';

import { useRef, useState } from 'react';
import { Avatar, Button, Checkbox, Radio, RadioGroup } from '@flaut-travel/react-md3e';

export function ControlsDemo() {
  const [checked, setChecked] = useState(false);
  const [mixed, setMixed] = useState(true);
  const [choice, setChoice] = useState('economy');
  const [radioChanges, setRadioChanges] = useState(0);
  const [submitted, setSubmitted] = useState('');
  const [source, setSource] = useState('/missing-avatar.png');
  const [imageEvent, setImageEvent] = useState('');
  const checkRef = useRef<HTMLSpanElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const radioRef = useRef<HTMLSpanElement>(null);
  const radioInput = useRef<HTMLInputElement>(null);

  return (
    <>
      <section>
        <h2>Form controls</h2>
        <form
          aria-label="Travel preferences"
          onSubmit={(event) => {
            event.preventDefault();
            setSubmitted(JSON.stringify(Object.fromEntries(new FormData(event.currentTarget))));
          }}
        >
          <div className="fixture-row">
            <label>
              <Checkbox
                inputRef={inputRef}
                checked={checked}
                onChange={(_event, next) => setChecked(next)}
                name="newsletter"
                value="yes"
                slotProps={{
                  root: {
                    ref: checkRef,
                  },
                }}
              />{' '}
              Travel updates
            </label>
            <label>
              <Checkbox
                checked={checked}
                indeterminate={mixed}
                onChange={(_event, next) => {
                  setMixed(false);
                  setChecked(next);
                }}
              />{' '}
              Select all
            </label>
            <label htmlFor="terms">
              <Checkbox
                name="terms"
                value="accepted"
                required
                slotProps={{
                  input: {
                    id: 'terms',
                  },
                }}
              />{' '}
              Accept terms
            </label>
            <label>
              <Checkbox disabled defaultChecked /> Disabled checkbox
            </label>
            <label>
              <Checkbox readOnly defaultChecked /> Read-only checkbox
            </label>
            <label>
              <Checkbox
                error
                slotProps={{
                  root: {
                    'aria-describedby': 'error-help',
                  },
                }}
              />{' '}
              Error checkbox
            </label>
            <label>
              <Checkbox disableRipple /> Without ripple
            </label>
            <label>
              <Checkbox onChange={(event) => event.preventDefault()} /> Veto checkbox
            </label>
          </div>
          <p id="error-help">Review this selection.</p>
          <RadioGroup
            value={choice}
            onChange={(_event, next) => setChoice(next)}
            name="cabin"
            required
            slotProps={{
              root: {
                'aria-label': 'Cabin',
              },
            }}
          >
            <label>
              <Radio
                value="economy"
                inputRef={radioInput}
                slotProps={{
                  root: {
                    ref: radioRef,
                  },
                }}
              />{' '}
              Economy
            </label>
            <label>
              <Radio value="business" /> Business
            </label>
            <label>
              <Radio value="first" disabled /> First class
            </label>
          </RadioGroup>
          <Button
            slotProps={{
              root: {
                type: 'submit',
              },
            }}
          >
            Submit preferences
          </Button>
        </form>
        <p data-testid="control-state">
          {String(checked)} / {choice}
        </p>
        <p data-testid="submitted-preferences">{submitted}</p>
        <Button
          slotProps={{
            root: {
              onClick: () => {
                setChecked(true);
                setChoice('business');
              },
            },
          }}
        >
          Change controls from code
        </Button>
        <Button
          slotProps={{
            root: {
              onClick: () => {
                checkRef.current?.setAttribute('data-ref-checked', String(inputRef.current?.type === 'checkbox'));
                radioRef.current?.setAttribute('data-ref-checked', String(radioInput.current?.type === 'radio'));
              },
            },
          }}
        >
          Check control refs
        </Button>
      </section>
      <section>
        <h2>Radio restrictions and direction</h2>
        <form aria-label="Meal preference">
          <input aria-label="Before meals" />
          <RadioGroup
            name="meal"
            defaultValue="standard"
            onChange={() => setRadioChanges((count) => count + 1)}
            slotProps={{ root: { 'aria-label': 'Meal' } }}
          >
            <label>
              <Radio value="standard" /> Standard
            </label>
            <label>
              <Radio value="vegetarian" /> Vegetarian
            </label>
            <label>
              <Radio value="special" readOnly /> Special
            </label>
            <label>
              <Radio value="unavailable" disabled /> Unavailable
            </label>
          </RadioGroup>
          <input aria-label="After meals" />
          <output aria-label="Meal changes">{radioChanges}</output>
        </form>
        <RadioGroup
          disabled
          defaultValue="a"
          slotProps={{
            root: {
              'aria-label': 'Disabled radios',
            },
          }}
        >
          <label>
            <Radio value="a" /> Disabled A
          </label>
          <label>
            <Radio value="b" /> Disabled B
          </label>
        </RadioGroup>
        <RadioGroup
          readOnly
          defaultValue="a"
          slotProps={{
            root: {
              'aria-label': 'Read-only radios',
            },
          }}
        >
          <label>
            <Radio value="a" /> Read-only A
          </label>
          <label>
            <Radio value="b" /> Read-only B
          </label>
        </RadioGroup>
        <RadioGroup
          row
          defaultValue="a"
          slotProps={{
            root: {
              'aria-label': 'RTL radios',
              'dir': 'rtl',
            },
          }}
        >
          <label>
            <Radio value="a" /> RTL A
          </label>
          <label>
            <Radio value="b" /> RTL B
          </label>
          <label>
            <Radio value="c" /> RTL C
          </label>
        </RadioGroup>
      </section>
      <section>
        <h2>Image fallback</h2>
        <Avatar
          src={source}
          alt="Sam Rivers"
          imgProps={{ loading: 'lazy', onLoad: () => setImageEvent('loaded'), onError: () => setImageEvent('error') }}
          slotProps={{
            root: {
              'data-testid': 'changing-avatar',
            },
          }}
        >
          SR
        </Avatar>
        <p data-testid="avatar-event">{imageEvent}</p>
        <Button
          slotProps={{
            root: {
              onClick: () => setSource('/avatar.svg'),
            },
          }}
        >
          Load avatar image
        </Button>
        <Button
          slotProps={{
            root: {
              onClick: () => setSource('/missing-again.png'),
            },
          }}
        >
          Break avatar image
        </Button>
        <Avatar
          slotProps={{
            root: {
              'data-testid': 'decorative-avatar',
            },
          }}
        >
          AB
        </Avatar>
        <Avatar
          alt="Zoë Hart"
          slotProps={{
            root: {
              'data-testid': 'automatic-initial-avatar',
            },
          }}
        />
      </section>
    </>
  );
}
