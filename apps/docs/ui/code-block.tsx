import { createLowlight } from 'lowlight';
import { toJsxRuntime } from 'hast-util-to-jsx-runtime';
import { Fragment, jsx, jsxs } from 'react/jsx-runtime';
import ts from 'highlight.js/lib/languages/typescript';
import css from 'highlight.js/lib/languages/css';
import bash from 'highlight.js/lib/languages/bash';
import json from 'highlight.js/lib/languages/json';
import xml from 'highlight.js/lib/languages/xml';
import { CodeArea } from './scroll-area';
import { CopyButton } from './copy-button';

const highlighter = createLowlight({ typescript: ts, xml, css, bash, json });

highlighter.registerAlias({ typescript: ['tsx', 'jsx', 'js', 'mjs'] });

interface CodeProps {
  code: string;
  language?: string;
}

export function Highlight({ code, language = 'tsx' }: CodeProps) {
  if (!highlighter.registered(language)) {
    return <code>{code}</code>;
  }

  const tree = highlighter.highlight(language, code);

  return <code className="hljs">{toJsxRuntime(tree, { Fragment, jsx, jsxs })}</code>;
}

export function CodeBlock({ code, language = 'tsx', title }: CodeProps & { title?: string }) {
  return (
    <div className="code-block">
      <div className="code-toolbar">
        <span>{title || language.toUpperCase()}</span>
        <CopyButton text={code} label="Copy" />
      </div>
      <CodeArea>
        <Highlight code={code} language={language} />
      </CodeArea>
    </div>
  );
}
