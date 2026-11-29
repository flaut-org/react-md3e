import fs from 'node:fs';
import { execFileSync } from 'node:child_process';

const root = 'test-results/ui-review/2026-11-28/catalog';
const gh = (args) => JSON.parse(execFileSync('gh', args, { encoding: 'utf8', maxBuffer: 30 * 1024 * 1024 }));
const issues = gh(['api', '--paginate', '--slurp', 'repos/flaut-org/react-md3e/issues?state=all&per_page=100'])
  .flat().filter((issue) => !issue.pull_request);
const labels = gh(['label', 'list', '--repo', 'flaut-org/react-md3e', '--limit', '1000', '--json', 'name,color,description']);
const milestone = gh(['api', 'repos/flaut-org/react-md3e/milestones/1']);

for (const [name, value] of [['github-issues-final-review', issues], ['github-labels-final', labels], ['github-milestone-final', milestone]]) {
  fs.writeFileSync(`${root}/${name}.json`, `${JSON.stringify(value, null, 2)}\n`);
}

console.log(JSON.stringify({ at: new Date().toISOString(), issues: issues.map((issue) => ({ number: issue.number, title: issue.title, state: issue.state })), labelCount: labels.length, milestone: { number: milestone.number, title: milestone.title, state: milestone.state } }, null, 2));
