# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: src/components/navigation-drawer/tests/navigation-drawer.quality.spec.ts >> [ND-001] drawer entry and exit remain attached to the viewport edge
- Location: packages/react-md3e/src/components/navigation-drawer/tests/navigation-drawer.quality.spec.ts:45:1

# Error details

```
Error: rAF gaps must fit the component sampling contract; inspect video if they do not

expect(received).toBeLessThanOrEqual(expected)

Expected: <= 100
Received:    253
```

# Page snapshot

```yaml
- generic [ref=e3]:
  - main [ref=e7]:
    - heading [level=1] [ref=e8]: Navigation drawer
    - button [expanded] [ref=e10] [cursor=pointer]:
      - generic: Open navigation drawer
  - dialog "Mail navigation" [ref=e13]:
    - navigation "Mail navigation" [ref=e15]:
      - generic [ref=e16]: Mail
      - generic [ref=e17]:
        - button "Inbox 24" [active] [ref=e18] [cursor=pointer]:
          - generic [ref=e19]:
            - generic [ref=e23]: Inbox
            - generic [ref=e25]: "24"
        - button "Saved" [ref=e26] [cursor=pointer]
        - button "Explore" [ref=e33] [cursor=pointer]
        - separator [ref=e40]
        - button "Settings" [ref=e41] [cursor=pointer]
        - button "Unavailable" [disabled] [ref=e45]
```

# Test source

```ts
  105 |       0,
  106 |     );
  107 | 
  108 |     return { value: excess, excess };
  109 |   }
  110 | 
  111 |   const coordinate = edgeMetric(rule.edge);
  112 |   const delta = metric(target, coordinate) - metric(boundary, coordinate);
  113 |   const outward = rule.edge === 'left' || rule.edge === 'top' ? -delta : delta;
  114 |   const excess = rule.allowOutside ? Math.max(-outward, 0) : Math.abs(delta);
  115 | 
  116 |   return { value: delta, excess };
  117 | }
  118 | 
  119 | /** Contracts opt into bounds; overshoot is allowed wherever the supplied envelope allows it. */
  120 | export function analyzeSpatialConstraints(
  121 |   recording: SpatialRecording,
  122 |   rules: readonly SpatialConstraint[],
  123 |   options: SpatialOptions = {},
  124 | ) {
  125 |   const tolerance = options.tolerancePx ?? 0.5;
  126 |   const minSamples = options.minSamples ?? 2;
  127 | 
  128 |   if (rules.length === 0 || new Set(rules.map((rule) => rule.id)).size !== rules.length) {
  129 |     throw new TypeError('Spatial contracts require nonempty rules with unique IDs.');
  130 |   }
  131 | 
  132 |   if (
  133 |     rules.some(
  134 |       (rule) => 'min' in rule && (!Number.isFinite(rule.min) || !Number.isFinite(rule.max) || rule.min > rule.max),
  135 |     )
  136 |   ) {
  137 |     throw new TypeError('Spatial envelopes require finite, ordered bounds.');
  138 |   }
  139 | 
  140 |   if (
  141 |     !Number.isFinite(tolerance) ||
  142 |     tolerance < 0 ||
  143 |     !Number.isInteger(minSamples) ||
  144 |     minSamples < 2 ||
  145 |     !Number.isFinite(options.maxFrameGapMs ?? 100) ||
  146 |     (options.maxFrameGapMs ?? 100) <= 0
  147 |   ) {
  148 |     throw new TypeError('Spatial sampling and pixel tolerances must be finite, with at least two samples.');
  149 |   }
  150 | 
  151 |   const violations: { rule: string; time: number; value: number; excess: number }[] = [];
  152 |   const coverage = rules.map((rule) => ({ rule: rule.id, samples: 0 }));
  153 |   const gaps = recording.frames.slice(1).map((frame, index) => frame.time - recording.frames[index]!.time);
  154 | 
  155 |   for (const frame of recording.frames) {
  156 |     for (const [index, rule] of rules.entries()) {
  157 |       const result = violation(frame, rule);
  158 | 
  159 |       if (result) {
  160 |         coverage[index]!.samples += 1;
  161 | 
  162 |         if (!Number.isFinite(result.value) || result.excess > tolerance) {
  163 |           violations.push({ rule: rule.id, time: frame.time, ...result });
  164 |         }
  165 |       }
  166 |     }
  167 |   }
  168 | 
  169 |   const maxFrameGapMs = Math.max(0, ...gaps);
  170 |   const insufficient = coverage.filter((row) => row.samples < minSamples);
  171 | 
  172 |   return {
  173 |     violations,
  174 |     coverage,
  175 |     insufficient,
  176 |     maxFrameGapMs,
  177 |     truncated: recording.truncated,
  178 |     samplingAdequate:
  179 |       !recording.truncated &&
  180 |       insufficient.length === 0 &&
  181 |       gaps.every((gap) => Number.isFinite(gap) && gap >= 0) &&
  182 |       maxFrameGapMs <= (options.maxFrameGapMs ?? 100),
  183 |   };
  184 | }
  185 | 
  186 | /** Fails on intermediate violations AND inadequate evidence, not merely the final rectangle. */
  187 | export function expectSpatialConstraints(
  188 |   recording: SpatialRecording,
  189 |   rules: readonly SpatialConstraint[],
  190 |   options: SpatialOptions = {},
  191 | ) {
  192 |   const result = analyzeSpatialConstraints(recording, rules, options);
  193 | 
  194 |   expect(result.truncated, 'Spatial recording must not be truncated').toBe(false);
  195 |   expect(result.insufficient, 'Each spatial relationship needs actual paired geometry samples').toEqual([]);
  196 |   expect(
  197 |     recording.frames.every(
  198 |       (frame, index) => Number.isFinite(frame.time) && (index === 0 || frame.time >= recording.frames[index - 1]!.time),
  199 |     ),
  200 |     'Spatial recording timestamps must be finite and monotonic',
  201 |   ).toBe(true);
  202 |   expect(
  203 |     result.maxFrameGapMs,
  204 |     'rAF gaps must fit the component sampling contract; inspect video if they do not',
> 205 |   ).toBeLessThanOrEqual(options.maxFrameGapMs ?? 100);
      |     ^ Error: rAF gaps must fit the component sampling contract; inspect video if they do not
  206 |   expect(result.violations, 'Actual intermediate geometry must satisfy the component spatial contract').toEqual([]);
  207 | 
  208 |   return result;
  209 | }
  210 | 
```