import { RouterLink as Link } from '@/ui/router-link';

export default function NotFound() {
  return (
    <main id="main" className="article">
      <h1>Page not found</h1>
      <p>
        Find a <Link href="/components/">component</Link> or browse the <Link href="/guides/">guides</Link>.
      </p>
    </main>
  );
}
