'use client';

import { useRef, useState } from 'react';
import { Button, List, ListItem } from '@flaut-travel/react-md3e';

export function SelectionDemo() {
  const [currency, setCurrency] = useState('EUR');
  const [interests, setInterests] = useState<string[]>(['nature']);
  const [query, setQuery] = useState('');
  const list = useRef<HTMLUListElement>(null);
  const item = useRef<HTMLLIElement>(null);
  const currencies = [
    { value: 'EUR', primary: 'Euro', secondary: 'EUR' },
    { value: 'USD', primary: 'US dollar', secondary: 'USD' },
    { value: 'UAH', primary: 'Ukrainian hryvnia', secondary: 'UAH' },
    { value: 'JPY', primary: 'Japanese yen', secondary: 'JPY', disabled: true },
  ];

  return (
    <>
      <section>
        <h2>Currencies</h2>
        <label htmlFor="currency-filter">
          Filter currency
          <input id="currency-filter" value={query} onChange={(event) => setQuery(event.target.value)} />
        </label>
        <List
          selectionMode="single"
          value={currency}
          onValueChange={setCurrency}
          selectionIndicator="checkmark"
          slotProps={{
            root: {
              'ref': list,
              'aria-label': 'Currency',
              'data-testid': 'currency-list',
            },
          }}
        >
          {currencies
            .filter((entry) => `${entry.primary} ${entry.secondary}`.toLowerCase().includes(query.toLowerCase()))
            .map((entry) => (
              <ListItem
                key={entry.value}
                value={entry.value}
                primary={entry.primary}
                secondary={entry.secondary}
                disabled={entry.disabled ?? false}
                slotProps={{
                  root: {
                    ref: entry.value === 'EUR' ? item : undefined,
                  },
                }}
              />
            ))}
        </List>
        <p>
          Currency: <span data-testid="selected-currency">{currency}</span>
        </p>
        <Button
          slotProps={{
            root: {
              onClick: () => setCurrency('USD'),
            },
          }}
        >
          Select USD from code
        </Button>
        <Button
          slotProps={{
            root: {
              onClick: () => {
                list.current?.setAttribute('data-ref-checked', 'true');
                item.current?.setAttribute('data-ref-checked', 'true');
              },
            },
          }}
        >
          Check list refs
        </Button>
      </section>
      <section>
        <h2>Interests</h2>
        <List
          selectionMode="multiple"
          value={interests}
          onValueChange={setInterests}
          controlPosition="start"
          slotProps={{
            root: {
              'aria-label': 'Interests',
              'data-testid': 'interests-list',
            },
          }}
        >
          <ListItem value="nature" primary="Nature" />
          <ListItem value="food" primary="Food" />
          <ListItem value="museums" primary="Museums" />
          <ListItem value="disabled" primary="Disabled interest" disabled />
        </List>
        <p>
          Interests: <span data-testid="selected-interests">{interests.join(',')}</span>
        </p>
      </section>
      <section>
        <h2>Radio indicator and locked states</h2>
        <Button>Before language list</Button>
        <List
          selectionMode="single"
          defaultValue="fr"
          slotProps={{
            root: {
              'aria-label': 'Default language',
              'data-testid': 'radio-list',
            },
          }}
        >
          <ListItem value="en" primary="English" />
          <ListItem value="es" primary="Español" />
          <ListItem value="fr" primary="Français" />
          <ListItem value="de" primary="Deutsch" disabled />
        </List>
        <List
          selectionMode="single"
          defaultValue="fr"
          readOnly
          slotProps={{
            root: {
              'aria-label': 'Read-only language',
              'data-testid': 'readonly-list',
            },
          }}
        >
          <ListItem value="en" primary="English" />
          <ListItem value="fr" primary="Français" />
        </List>
        <List
          selectionMode="multiple"
          defaultValue={['one']}
          disabled
          slotProps={{
            root: {
              'aria-label': 'Disabled group',
            },
          }}
        >
          <ListItem value="one" primary="Selected disabled row" />
          <ListItem value="two" primary="Unselected disabled row" />
        </List>
        <List
          selectionMode="multiple"
          defaultValue={['one']}
          slotProps={{
            root: {
              'aria-label': 'Locked row',
            },
          }}
        >
          <ListItem value="one" primary="Read-only row" readOnly />
          <ListItem value="two" primary="Without ripple" disableRipple />
        </List>
        <List
          selectionMode="single"
          defaultValue="ar"
          slotProps={{
            root: {
              'aria-label': 'RTL language',
              'dir': 'rtl',
              'data-testid': 'rtl-list',
            },
          }}
        >
          <ListItem value="ar" primary="العربية" leading="ع" />
          <ListItem value="en" primary="English" leading="E" />
        </List>
      </section>
    </>
  );
}
