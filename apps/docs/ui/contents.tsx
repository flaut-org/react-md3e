'use client';

import { useEffect, useState } from 'react';
import { RouterLink as Link } from '@/ui/router-link';
import { BottomSheet } from '@flaut-travel/react-md3e/bottom-sheet';
import { Icon } from './icon';
import styles from './document.module.css';

export function Contents({ headings }: { headings: { id: string; title: string; href?: string }[] }) {
  const [current, setCurrent] = useState(headings[0]?.id);
  const [open, setOpen] = useState(false);
  const [following, setFollowing] = useState(false);

  const follow = () => {
    setFollowing(true);
    setOpen(false);
  };

  useEffect(() => {
    const targets = headings.map((h) => document.getElementById(h.id)).filter((item) => item !== null);

    function update() {
      const offset = Number.parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop);
      const visible = targets.filter((item) => item.getBoundingClientRect().top <= offset + 8);
      const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 1;
      const target = targets.find((item) => item.id === window.location.hash.slice(1));

      if (atEnd && target && target.getBoundingClientRect().top >= offset - 1) {
        setCurrent(target.id);

        return;
      }

      setCurrent((visible.at(-1) ?? targets[0])?.id);
    }

    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('hashchange', update);
    window.addEventListener('resize', update);

    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('hashchange', update);
      window.removeEventListener('resize', update);
    };
  }, [headings]);

  if (!headings.length) {
    return null;
  }

  const links = (
    <nav className={styles.index} aria-label="On this page">
      {headings.map(({ id, title, href }) =>
        href ? (
          <Link key={id} href={href} onClick={follow}>
            {title}
          </Link>
        ) : (
          <a key={id} href={`#${id}`} onClick={follow} aria-current={current === id ? 'location' : undefined}>
            {title}
          </a>
        ),
      )}
    </nav>
  );

  return (
    <>
      <aside aria-label="Table of contents" className={styles.toc}>
        <h2>On this page</h2>
        {links}
      </aside>
      <div className={styles.mobileToc}>
        <BottomSheet
          open={open}
          onOpenChange={(next) => {
            setFollowing(false);
            setOpen(next);
          }}
          header="On this page"
          finalFocus={!following}
          trigger={
            <button type="button" className={styles.indexButton}>
              <Icon name="toc" /> On this page <Icon name="expand_more" />
            </button>
          }
          slotProps={{ paper: { 'aria-label': 'On this page' } }}
        >
          {links}
        </BottomSheet>
      </div>
    </>
  );
}
