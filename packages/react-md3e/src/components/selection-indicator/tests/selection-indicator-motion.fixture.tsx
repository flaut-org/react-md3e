import { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { SelectionIndicator } from '../selection-indicator.component';

function Fixture() {
  const [selected, setSelected] = useState('first');

  return (
    <main>
      <h1>Radio presentation</h1>
      {['first', 'second'].map((value) => (
        <button key={value} type="button" onClick={() => setSelected(value)} aria-pressed={selected === value}>
          <SelectionIndicator variant="radio" checked={selected === value} rootProps={{ 'data-value': value }} />
          {value}
        </button>
      ))}
    </main>
  );
}

createRoot(document.getElementById('root')!).render(<Fixture />);
