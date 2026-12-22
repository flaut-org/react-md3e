import { writeFileSync } from 'node:fs';
import type { Profiler } from 'node:inspector';
import { join } from 'node:path';
import { mergeScriptCovs } from '@bcoe/v8-coverage';
import type { BrowserContext, BrowserContextOptions, Page } from 'playwright/test';
import { test as base } from 'playwright/test';
import { stopCoverageBeforeMotion } from './ui-quality/motion';

export { devices, expect } from 'playwright/test';

type Scripts = Map<string, Profiler.ScriptCoverage>;

function mergeScripts(scripts: Scripts, entries: Profiler.ScriptCoverage[]) {
  for (const { url, functions, scriptId } of entries) {
    if (url.startsWith('md3e://inline/') || /^http:\/\/127\.0\.0\.1:(3100|3200|6106)\/.*\.js(?:[?#]|$)/.test(url)) {
      const key = url.replace(/[?#].*$/, '');
      const previous = scripts.get(key);
      const current = { url: key, functions, scriptId };

      scripts.set(key, previous ? mergeScriptCovs([previous, current]) : current);
    }
  }
}

// Tests can close pages and custom touch contexts before fixture teardown. The close event is too late to read V8 counters.
function beforeClose(target: Page | BrowserContext, flush: () => Promise<unknown>) {
  const close = target.close.bind(target);

  Object.assign(target, {
    async close(options?: Parameters<Page['close']>[0]) {
      try {
        await flush();
      } finally {
        await close(options);
      }
    },
  });
}

function trackContext(context: BrowserContext, scripts: Scripts) {
  const pages = new Map<Page, () => Promise<void>>();

  context.on('page', (page) => {
    const started = page.coverage.startJSCoverage({ resetOnNavigation: false });
    const flush = async () => {
      if (pages.delete(page) && !page.isClosed()) {
        stopCoverageBeforeMotion.delete(page);
        await started;
        mergeScripts(scripts, await page.coverage.stopJSCoverage());
      }
    };

    pages.set(page, flush);
    stopCoverageBeforeMotion.set(page, flush);
    beforeClose(page, flush);
  });
  beforeClose(context, () => Promise.all([...pages.values()].map((flush) => flush())));
}

export const test = base.extend({
  browser: async ({ browser }, provide, worker) => {
    const scripts: Scripts = new Map();
    const newContext = browser.newContext.bind(browser);

    Object.assign(browser, {
      async newContext(options?: BrowserContextOptions) {
        const context = await newContext(options);

        if (options?.javaScriptEnabled !== false) {
          trackContext(context, scripts);
        }

        return context;
      },
    });

    await provide(browser);
    Object.assign(browser, { newContext });
    writeFileSync(
      join(worker.project.outputDir, `worker-${worker.config.shard?.current ?? 1}-${worker.workerIndex}.json`),
      JSON.stringify([...scripts.values()]),
    );
  },
});
