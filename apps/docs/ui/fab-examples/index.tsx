import { readFileSync } from 'node:fs';
import { fabExamples } from '@/lib/fab-examples';
import { Example } from '../example';
import styles from '../examples.module.css';
import { CreateMenu } from './create-menu';
import { ExtendedSizes } from './extended-sizes';
import { FabColors } from './fab-colors';
import { FabSizes } from './fab-sizes';
import { ScrollToTop } from './scroll-to-top';

const samples = {
  'fab-sizes': <FabSizes />,
  'fab-colors': <FabColors />,
  'extended-sizes': <ExtendedSizes />,
  'scroll-to-top': <ScrollToTop />,
  'create-menu': <CreateMenu />,
};

export function FabExamples() {
  return (
    <div className={styles.examples}>
      {fabExamples.map(({ id, title, description }) => (
        <Example
          key={id}
          expandable={id !== 'create-menu'}
          id={id}
          title={title}
          description={description}
          code={readFileSync(`ui/fab-examples/${id}.tsx`, 'utf8').trim()}
        >
          {samples[id]}
        </Example>
      ))}
    </div>
  );
}
