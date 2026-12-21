import type { ReactNode } from 'react';
import { RouterLink as Link } from '@/ui/router-link';
import Markdown from 'react-markdown';
import type { Components } from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { documentUrl, sections } from '@/lib/content';
import { TableArea } from './scroll-area';
import { CodeBlock } from './code-block';

function articleElements(source: string, file: string) {
  const headings = sections(source);

  function heading(tag: 'h2' | 'h3' | 'h4' | 'h5' | 'h6') {
    const Heading = tag;

    return function ArticleHeading({
      node,
      children,
    }: {
      node?: { position?: { start: { line: number } } | undefined } | undefined;
      children?: ReactNode;
    }) {
      const entry = headings.find((item) => item.line === node?.position?.start.line);

      return (
        <Heading id={entry?.id}>
          {children}
          {entry && (
            <a className="permalink" aria-label={`Link to ${entry.title}`} href={`#${entry.id}`}>
              #
            </a>
          )}
        </Heading>
      );
    };
  }

  const elements: Components = {
    h2: heading('h2'),
    h3: heading('h3'),
    h4: heading('h4'),
    h5: heading('h5'),
    h6: heading('h6'),
    a({ href, children }) {
      if (!href) {
        return <>{children}</>;
      }

      const url = documentUrl(file, href);

      if (url.startsWith('/') && !url.startsWith('//')) {
        return (
          <Link prefetch={false} href={url}>
            {children}
          </Link>
        );
      }

      return <a href={url}>{children}</a>;
    },
    table({ children }) {
      return (
        <TableArea>
          <table>{children}</table>
        </TableArea>
      );
    },
    pre({ node, children }) {
      const block = node?.children[0];

      if (block?.type === 'element' && block.tagName === 'code' && block.children[0]?.type === 'text') {
        const language = String(block.properties.className ?? '').replace('language-', '');

        return <CodeBlock code={block.children[0].value.trimEnd()} language={language || 'text'} />;
      }

      return <pre>{children}</pre>;
    },
  };

  return elements;
}

export function MarkdownArticle({ source, file }: { source: string; file: string }) {
  return (
    <div className="prose">
      <Markdown remarkPlugins={[remarkGfm]} skipHtml components={articleElements(source, file)}>
        {source}
      </Markdown>
    </div>
  );
}
