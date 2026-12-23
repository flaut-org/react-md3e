export const searchExamples = [
  {
    id: 'filter-flights',
    title: 'Full-screen search with a filter',
    description:
      'Turn on Nonstop to hide connecting flights. Choose a flight to fill the bar with its destination and close the search.',
  },
  {
    id: 'station-search',
    title: 'Docked search with loading and empty states',
    description:
      'Type London to find two stations, or Paris to see the empty state. This example waits 600 ms after each edit to simulate a request.',
  },
  {
    id: 'inline-search',
    title: 'Standalone search bar',
    description:
      'Press Enter to submit a query. SearchBar keeps the input on the page without opening a results panel.',
  },
] as const;
