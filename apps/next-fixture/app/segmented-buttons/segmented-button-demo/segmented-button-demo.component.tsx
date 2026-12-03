'use client';

import { useRef, useState } from 'react';
import { ButtonSegment, SegmentedButton } from '@flaut-travel/react-md3e/segmented-button';
import { ThemeProvider } from '@flaut-travel/react-md3e';

export function SegmentedButtonDemo() {
  const [trip, setTrip] = useState<string | null>('return');
  const [changes, setChanges] = useState(0);
  const [amenities, setAmenities] = useState<string[]>([]);
  const [submitted, setSubmitted] = useState('');
  const [refs, setRefs] = useState(false);
  const groupRef = useRef<HTMLDivElement>(null);
  const segmentRef = useRef<HTMLButtonElement>(null);

  return (
    <>
      <section>
        <h2>Controlled selection</h2>
        <SegmentedButton
          value={trip}
          onChange={(_event, next) => {
            setTrip(next);
            setChanges((count) => count + 1);
          }}
          form="segment-form"
          name="trip"
          slotProps={{
            root: {
              'aria-label': 'Trip type',
              'ref': groupRef,
            },
          }}
        >
          <ButtonSegment
            value="return"
            slotProps={{
              root: {
                ref: segmentRef,
              },
            }}
          >
            Return
          </ButtonSegment>
          <ButtonSegment value="one-way">One way</ButtonSegment>
          <ButtonSegment value="unavailable" disabled>
            Multi-city
          </ButtonSegment>
        </SegmentedButton>
        <p data-testid="trip-value">{trip}</p>
        <p data-testid="trip-changes">{changes}</p>
        <button type="button" onClick={() => setTrip('one-way')}>
          Set one way
        </button>
        <button
          type="button"
          onClick={() =>
            setRefs(groupRef.current instanceof HTMLDivElement && segmentRef.current instanceof HTMLButtonElement)
          }
        >
          Check segment refs
        </button>
        <p data-testid="segment-refs">{String(refs)}</p>
      </section>
      <section>
        <h2>Multiple selection and icons</h2>
        <SegmentedButton
          selectionMode="multiple"
          value={amenities}
          onChange={(_event, next) => setAmenities(next)}
          slotProps={{
            root: {
              'aria-label': 'Amenities',
            },
          }}
        >
          <ButtonSegment value="wifi" icon={<span>◎</span>}>
            Wi-Fi
          </ButtonSegment>
          <ButtonSegment value="meal" icon={<span>◇</span>}>
            Meal
          </ButtonSegment>
          <ButtonSegment value="seat" icon={<span>□</span>}>
            Seat
          </ButtonSegment>
        </SegmentedButton>
        <p data-testid="amenity-values">{amenities.join(',')}</p>
        <SegmentedButton
          defaultValue="left"
          slotProps={{
            root: {
              'aria-label': 'Alignment',
            },
          }}
        >
          <ButtonSegment
            value="left"
            icon="≡"
            slotProps={{
              root: {
                'aria-label': 'Align left',
              },
            }}
          />
          <ButtonSegment
            value="center"
            icon="≡"
            slotProps={{
              root: {
                'aria-label': 'Align center',
              },
            }}
          />
          <ButtonSegment
            value="right"
            icon="≡"
            slotProps={{
              root: {
                'aria-label': 'Align right',
              },
            }}
          />
        </SegmentedButton>
        <SegmentedButton
          defaultValue="first"
          hideSelectionIndicator
          slotProps={{
            root: {
              'aria-label': 'Hidden indicators',
            },
          }}
        >
          <ButtonSegment value="first" icon="◇">
            First
          </ButtonSegment>
          <ButtonSegment value="second" icon="□">
            Second
          </ButtonSegment>
        </SegmentedButton>
      </section>
      <section>
        <h2>Form submission and reset</h2>
        <form
          id="segment-form"
          onSubmit={(event) => {
            event.preventDefault();

            const data = new FormData(event.currentTarget);

            setSubmitted(JSON.stringify({ cabin: data.get('cabin'), filters: data.getAll('filters') }));
          }}
        >
          <SegmentedButton
            name="cabin"
            defaultValue="economy"
            slotProps={{
              root: {
                'aria-label': 'Cabin',
              },
            }}
          >
            <ButtonSegment value="economy">Economy</ButtonSegment>
            <ButtonSegment value="business">Business</ButtonSegment>
          </SegmentedButton>
          <button type="submit">Submit segments</button>
          <button type="reset">Reset segments</button>
        </form>
        <SegmentedButton
          selectionMode="multiple"
          name="filters"
          form="segment-form"
          defaultValue={['direct', 'locked']}
          slotProps={{
            root: {
              'aria-label': 'Fare filters',
            },
          }}
        >
          <ButtonSegment value="direct">Direct</ButtonSegment>
          <ButtonSegment value="baggage">Baggage</ButtonSegment>
          <ButtonSegment value="locked" disabled>
            Unavailable fare
          </ButtonSegment>
        </SegmentedButton>
        <p data-testid="submitted-segments">{submitted}</p>
      </section>
      <section>
        <h2>State constraints</h2>
        <SegmentedButton
          defaultValue="one"
          allowEmpty
          slotProps={{
            root: {
              'aria-label': 'Optional choice',
            },
          }}
        >
          <ButtonSegment value="one">Optional one</ButtonSegment>
          <ButtonSegment value="two">Optional two</ButtonSegment>
        </SegmentedButton>
        <SegmentedButton
          defaultValue="one"
          onChange={() => false}
          slotProps={{
            root: {
              'aria-label': 'Vetoed choice',
            },
          }}
        >
          <ButtonSegment value="one">Veto one</ButtonSegment>
          <ButtonSegment value="two">Veto two</ButtonSegment>
        </SegmentedButton>
        <SegmentedButton
          defaultValue="one"
          onChange={(event) => event.preventDefault()}
          slotProps={{
            root: {
              'aria-label': 'Prevented choice',
            },
          }}
        >
          <ButtonSegment value="one">Prevent one</ButtonSegment>
          <ButtonSegment value="two">Prevent two</ButtonSegment>
        </SegmentedButton>
        <SegmentedButton
          defaultValue="one"
          slotProps={{
            root: {
              'aria-label': 'Prevented segment',
            },
          }}
        >
          <ButtonSegment value="one">Click one</ButtonSegment>
          <ButtonSegment
            value="two"
            slotProps={{
              root: {
                onClick: (event) => event.preventDefault(),
              },
            }}
          >
            Click two
          </ButtonSegment>
        </SegmentedButton>
        <SegmentedButton
          defaultValue="one"
          readOnly
          slotProps={{
            root: {
              'aria-label': 'Read only choice',
            },
          }}
        >
          <ButtonSegment value="one">Read one</ButtonSegment>
          <ButtonSegment value="two">Read two</ButtonSegment>
        </SegmentedButton>
        <SegmentedButton
          defaultValue="one"
          disabled
          slotProps={{
            root: {
              'aria-label': 'Disabled choice',
            },
          }}
        >
          <ButtonSegment value="one">Disabled one</ButtonSegment>
          <ButtonSegment value="two">Disabled two</ButtonSegment>
        </SegmentedButton>
        <SegmentedButton
          selectionMode="multiple"
          defaultValue={['one']}
          readOnly
          slotProps={{
            root: {
              'aria-label': 'Read only filters',
            },
          }}
        >
          <ButtonSegment value="one">Read filter one</ButtonSegment>
          <ButtonSegment value="two">Read filter two</ButtonSegment>
        </SegmentedButton>
        <SegmentedButton
          selectionMode="multiple"
          defaultValue={['one']}
          onChange={() => false}
          slotProps={{
            root: {
              'aria-label': 'Vetoed filters',
            },
          }}
        >
          <ButtonSegment value="one">Veto filter one</ButtonSegment>
          <ButtonSegment value="two">Veto filter two</ButtonSegment>
        </SegmentedButton>
      </section>
      <section>
        <h2>Direction and width</h2>
        <div dir="rtl">
          <SegmentedButton
            defaultValue="one"
            slotProps={{
              root: {
                'aria-label': 'Inherited RTL',
              },
            }}
          >
            <ButtonSegment value="one">RTL one</ButtonSegment>
            <ButtonSegment value="disabled" disabled>
              RTL disabled
            </ButtonSegment>
            <ButtonSegment value="two">RTL two</ButtonSegment>
          </SegmentedButton>
        </div>
        <SegmentedButton
          fullWidth
          defaultValue="short"
          slotProps={{
            root: {
              'aria-label': 'Full width',
            },
          }}
        >
          <ButtonSegment value="short">Short</ButtonSegment>
          <ButtonSegment value="long">A longer label</ButtonSegment>
          <ButtonSegment value="last" disableRipple>
            Last
          </ButtonSegment>
        </SegmentedButton>
        <ThemeProvider colorScheme="dark">
          <SegmentedButton
            defaultValue="one"
            slotProps={{
              root: {
                'aria-label': 'Dark choice',
              },
            }}
          >
            <ButtonSegment value="one">Dark one</ButtonSegment>
            <ButtonSegment value="two">Dark two</ButtonSegment>
          </SegmentedButton>
        </ThemeProvider>
      </section>
    </>
  );
}
