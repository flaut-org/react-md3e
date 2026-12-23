import { readFileSync } from 'node:fs';
import { searchExamples } from '@/lib/search-examples';
import { Example } from '../example';
import styles from '../examples.module.css';
import { FilterFlights } from './filter-flights';
import { InlineSearch } from './inline-search';
import { StationSearch } from './station-search';

const samples = {
  'filter-flights': <FilterFlights />,
  'station-search': <StationSearch />,
  'inline-search': <InlineSearch />,
};

export function SearchExamples() {
  return (
    <div className={styles.examples}>
      {searchExamples.map(({ id, title, description }) => (
        <Example
          key={id}
          expandable={false}
          id={id}
          title={title}
          description={description}
          code={readFileSync(`ui/search-examples/${id}.tsx`, 'utf8').trim()}
        >
          {samples[id]}
        </Example>
      ))}
    </div>
  );
}
