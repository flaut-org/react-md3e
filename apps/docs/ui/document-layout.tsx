import type { ReactNode } from 'react';
import { RouterLink as Link } from '@/ui/router-link';
import { Sidebar } from './sidebar';
import { Contents } from './contents';
import { Icon } from './icon';
import styles from './document.module.css';

interface Destination {
  title: string;
  href: string;
}
interface DocumentProps {
  headings: { id: string; title: string; href?: string }[];
  children: ReactNode;
  previous?: Destination | undefined;
  next?: Destination | undefined;
}

export function DocumentLayout({ headings, children, previous, next }: DocumentProps) {
  return (
    <div className={styles.grid}>
      <aside aria-label="Documentation sidebar" className={styles.rail}>
        <Sidebar />
      </aside>
      <Contents headings={headings} />
      <main id="main" className={styles.article}>
        {children}
        {(previous || next) && (
          <nav aria-label="Pagination" className={styles.pagination}>
            {previous && (
              <Link href={previous.href}>
                <small>Previous</small>
                <span>
                  <Icon name="arrow_back" size={18} />
                  {previous.title}
                </span>
              </Link>
            )}
            {next && (
              <Link className={styles.next} href={next.href}>
                <small>Next</small>
                <span>
                  {next.title}
                  <Icon name="arrow_forward" size={18} />
                </span>
              </Link>
            )}
          </nav>
        )}
      </main>
    </div>
  );
}
