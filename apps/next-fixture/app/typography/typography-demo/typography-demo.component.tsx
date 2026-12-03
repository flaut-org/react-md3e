'use client';

import { useRef, useState } from 'react';
import { Button, Typography } from '@flaut-travel/react-md3e';

export function TypographyDemo() {
  const [emphasized, setEmphasized] = useState(false);
  const [followed, setFollowed] = useState(false);
  const textRef = useRef<HTMLSpanElement>(null);
  const linkRef = useRef<HTMLAnchorElement>(null);

  return (
    <section>
      <Typography component="h2" variant="titleLarge">
        Client composition
      </Typography>
      <Typography
        variant="labelLarge"
        emphasized={emphasized}
        slotProps={{
          root: {
            'ref': textRef,
            'data-testid': 'toggled-type',
          },
        }}
      >
        Updated through attributes
      </Typography>
      <Typography
        component="a"
        color="primary"
        slotProps={{
          root: {
            'href': '#typography-target',
            'ref': linkRef,
            'data-testid': 'typed-link',
            'onClick': (event) => {
              event.preventDefault();
              setFollowed(true);
            },
          },
        }}
      >
        Native link action
      </Typography>
      <Button
        slotProps={{
          root: {
            onClick: () => {
              setEmphasized((value) => !value);
              textRef.current?.setAttribute('data-ref-checked', 'true');
              linkRef.current?.setAttribute('data-ref-checked', 'true');
            },
          },
        }}
      >
        Toggle emphasis
      </Button>
      <p data-testid="typography-followed">{String(followed)}</p>
    </section>
  );
}
