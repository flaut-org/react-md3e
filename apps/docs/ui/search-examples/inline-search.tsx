'use client';

import { useState } from 'react';
import { SearchBar } from '@flaut-travel/react-md3e';

export function InlineSearch() {
  const [submitted, setSubmitted] = useState('');

  return (
    <div style={{ maxWidth: '100%', display: 'grid', gap: 16 }}>
      <SearchBar label="Search trips" onSearch={(_, value) => setSubmitted(value.trim())} />
      <output style={{ overflowWrap: 'anywhere' }}>
        {submitted ? `Last search: ${submitted}` : 'Press Enter to search'}
      </output>
    </div>
  );
}
