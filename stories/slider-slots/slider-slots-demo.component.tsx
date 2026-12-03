'use client';

import { useCallback, useRef, useState } from 'react';
import type { ComponentPropsWithRef, RefCallback, RefObject } from 'react';
import { Slider } from '@flaut-travel/react-md3e/slider';

function Root(props: ComponentPropsWithRef<'div'>) {
  return <section {...props} data-slot-root="" />;
}

function Rail(props: ComponentPropsWithRef<'span'>) {
  return <span {...props} data-slot-rail="" />;
}

function Track(props: ComponentPropsWithRef<'span'>) {
  return <span {...props} data-slot-track="" />;
}

function Thumb(props: ComponentPropsWithRef<'div'>) {
  return <div {...props} data-slot-thumb="" />;
}

function Input(props: ComponentPropsWithRef<'input'>) {
  return <input {...props} data-slot-input="" />;
}

function Mark(props: ComponentPropsWithRef<'span'>) {
  return <span {...props} data-slot-mark="" />;
}

function MarkLabel(props: ComponentPropsWithRef<'span'>) {
  return <span {...props} data-slot-mark-label="" />;
}

function ValueLabel(props: ComponentPropsWithRef<'span'>) {
  return <span {...props} data-slot-value-label="" />;
}

function useInputSlotRef(
  index: number,
  inputs: RefObject<Map<number, HTMLInputElement>>,
  cleanupCount: RefObject<number>,
): RefCallback<HTMLInputElement> {
  const counter = cleanupCount;

  return useCallback(
    (node) => {
      if (node) {
        inputs.current.set(index, node);

        return () => {
          inputs.current.delete(index);
          counter.current += 1;
        };
      }

      return undefined;
    },
    [counter, index, inputs],
  );
}

export function SliderSlotsDemo() {
  const [visible, setVisible] = useState(true);
  const [value, setValue] = useState<[number, number]>([20, 80]);
  const [changes, setChanges] = useState(0);
  const [commits, setCommits] = useState(0);
  const [nativeKeys, setNativeKeys] = useState(0);
  const [refStatus, setRefStatus] = useState('unread');
  const [submitted, setSubmitted] = useState('');
  const firstInput = useRef<HTMLInputElement>(null);
  const root = useRef<HTMLDivElement | null>(null);
  const inputs = useRef(new Map<number, HTMLInputElement>());
  const cleanupCount = useRef(0);
  const minimumRef = useInputSlotRef(0, inputs, cleanupCount);
  const maximumRef = useInputSlotRef(1, inputs, cleanupCount);

  return (
    <div style={{ width: 360, maxWidth: '100%', padding: 40 }}>
      <form
        id="slider-slots-form"
        onSubmit={(event) => {
          event.preventDefault();
          setSubmitted(new FormData(event.currentTarget).getAll('price').join(','));
        }}
      >
        <button type="submit">Read form values</button>
      </form>
      {visible && (
        <Slider
          label="Slotted price"
          variant="range"
          value={value}
          name="price"
          form="slider-slots-form"
          getAriaLabel={(index) => (index === 0 ? 'Slotted minimum' : 'Slotted maximum')}
          inputRef={firstInput}
          valueLabelDisplay="auto"
          marks={[
            { value: 0, label: 'Low' },
            { value: 50, label: 'Middle' },
            { value: 100, label: 'High' },
          ]}
          onChange={(_event, next) => {
            setChanges((count) => count + 1);
            setValue(next);
          }}
          onChangeCommitted={() => setCommits((count) => count + 1)}
          slots={{
            root: Root,
            rail: Rail,
            track: Track,
            thumb: Thumb,
            input: Input,
            mark: Mark,
            markLabel: MarkLabel,
            valueLabel: ValueLabel,
          }}
          slotProps={{
            root: (state) => ({
              'ref': root,
              'data-testid': 'slider-slot-root',
              'data-values': state.values.join(','),
              'className': 'slider-slot-root',
            }),
            rail: (state) => ({ 'data-slot-part': state.part }),
            track: (state) => ({ 'data-slot-interval': `${state.from},${state.to}` }),
            thumb: (state) => ({ 'data-slot-index': state.index }),
            input: (state) => ({
              'ref': state.index === 0 ? minimumRef : maximumRef,
              'data-slot-value': state.value,
              'data-slot-index': state.index,
              'onKeyDown': () => setNativeKeys((count) => count + 1),
            }),
            mark: (state) => ({ 'data-slot-mark-value': state.value }),
            markLabel: (state) => ({ 'data-slot-label-value': state.value }),
            valueLabel: (state) => ({ 'data-slot-open': state.open }),
          }}
        />
      )}
      <button
        type="button"
        onClick={() => {
          const attached =
            root.current?.contains(firstInput.current) &&
            firstInput.current === inputs.current.get(0) &&
            inputs.current.size === 2;
          const detached =
            !root.current && !firstInput.current && inputs.current.size === 0 && cleanupCount.current >= 2;

          let nextStatus = 'invalid';

          if (attached) {
            nextStatus = 'registered';
          } else if (detached) {
            nextStatus = 'cleaned';
          }

          setRefStatus(nextStatus);
        }}
      >
        Read slider refs
      </button>
      <button type="button" onClick={() => setVisible((current) => !current)}>
        Toggle slider
      </button>
      <output data-testid="slider-slot-counts">{`${changes}:${commits}:${nativeKeys}`}</output>
      <output data-testid="slider-slot-refs">{refStatus}</output>
      <output data-testid="slider-slot-form">{submitted}</output>
    </div>
  );
}
