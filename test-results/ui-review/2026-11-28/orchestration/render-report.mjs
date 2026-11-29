import fs from 'node:fs';

const root = 'test-results/ui-review/2026-11-28';
const read = (file, fallback) => fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, 'utf8')) : fallback;
const state = read(`${root}/catalog/audit-state.json`);
const findings = read(`${root}/catalog/consolidated-findings.json`, []);
const dispositions = read(`${root}/catalog/finding-dispositions.json`, []);
const journal = read(`${root}/catalog/created-issues.json`, []);
const publication = read(`${root}/catalog/asset-publication.json`, {});
const methods = read(`${root}/catalog/qa-methodology-observations.json`, []);
const canonical = read(`${root}/catalog/canonical-checkout.json`, {});
const environment = read(`${root}/catalog/environment.json`, {});
const integrationLinks = read(`${root}/catalog/integration-issue-links.json`, {});
const draft = process.argv.includes('--draft');
const completed = state.components.filter((component) => component.status === 'reported');

if (!draft && (completed.length !== state.components.length || journal.length !== findings.length || journal.some((issue) => !issue.verified))) {
  throw new Error('The final report requires every catalog audit and every consolidated Issue to be completed and verified.');
}

const clean = (value) => String(value ?? '').replaceAll('|', '\\|').replaceAll('\n', ' ');
const localLink = (file) => file.startsWith(`${root}/`) ? file.slice(root.length + 1) : `../../../${file}`;
const blob = (file) => draft && !publication.commit ? localLink(file) : `https://github.com/flaut-org/react-md3e/blob/${publication.commit ?? 'qa-audit-evidence/2026-11-28'}/${file}`;
const metadataBlob = (file) => draft && !publication.commit ? localLink(file) : `https://github.com/flaut-org/react-md3e/blob/${publication.finalReportCommit ?? publication.branch ?? 'qa-audit-evidence/2026-11-28'}/${file}`;
const issues = new Map(journal.map((issue) => [issue.id, issue]));
const findingLink = (id) => issues.has(id) ? `[#${issues.get(id).number}](${issues.get(id).url})` : `${id} (не опубликован)`;
const summaries = completed.map((component) => ({ component, summary: read(`${root}/${component.slug}/summary.json`), findings: read(`${root}/${component.slug}/findings.json`, []) }));
const raw = summaries.flatMap((item) => item.findings);
const declared = {
  category: ['bug', 'visual defect', 'specification deviation', 'accessibility', 'API inconsistency', 'performance', 'improvement', 'missing feature', 'nice-to-have', 'investigation'],
  severity: ['critical', 'high', 'medium', 'low'],
  confidence: ['confirmed', 'investigation', 'proposal'],
};
const count = (items, property) => items.reduce((result, item) => ({ ...result, [item[property]]: (result[item[property]] ?? 0) + 1 }), Object.fromEntries((declared[property] ?? []).map((key) => [key, 0])));
const table = (items, property, label) => `| ${label} | Первичные находки | После консолидации |\n| --- | ---: | ---: |\n` + Object.keys({ ...count(raw, property), ...count(items, property) }).map((key) => `| ${clean(key)} | ${count(raw, property)[key] ?? 0} | ${count(items, property)[key] ?? 0} |`).join('\n');
const imageCount = new Set(summaries.flatMap((item) => item.summary.imagesViewed ?? [])).size;
const agents = new Set(completed.map((component) => component.agent));

const componentRows = summaries.map(({ component, summary, findings: own }) => {
  const checklist = Array.isArray(summary.checklist) ? summary.checklist : Object.values(summary.checklist ?? {});
  const statuses = count(checklist, 'status');
  const linked = [...new Set([
    ...dispositions.filter((item) => item.key.startsWith(`${component.component}:`) && item.issueFinding).map((item) => item.issueFinding),
    ...findings.filter((finding) => finding.affectedComponents?.includes(component.component)).map((finding) => finding.id),
    ...findings.filter((finding) => finding.sourceFindings?.some((key) => integrationLinks[component.component]?.sourceFindings?.includes(key))).map((finding) => finding.id),
  ])];
  const result = summary.overallResult ?? summary.overall ?? summary.result ?? summary.status ?? 'UNVERIFIED';
  const confirmed = own.filter((finding) => finding.confidence === 'confirmed').length;
  const investigations = own.filter((finding) => finding.confidence === 'investigation').length;
  const proposals = own.filter((finding) => finding.confidence === 'proposal').length;
  const outcome = `${result}; C${confirmed}/I${investigations}/P${proposals}`;
  const coverage = Object.entries(statuses).map(([status, total]) => `${status}: ${total}`).join('; ');

  return `| [${component.component}](${blob(`${root}/${component.slug}/report.md`)}) | ${clean(component.agent)} | ${clean(outcome)} | ${clean(coverage)} | ${linked.map(findingLink).join(', ') || 'Нет actionable-находок'} |`;
});

const allIssueRows = findings.map((finding) => `| ${findingLink(finding.id)} | ${clean(finding.title)} | ${clean(finding.category)}; ${clean(finding.confidence)} | ${finding.severity}/${finding.priority} | ${issues.get(finding.id)?.verified ? 'Проверены' : 'НЕ ПРОВЕРЕНЫ'} |`);
const individualLimits = summaries.map(({ component, summary }) => {
  const items = Array.isArray(summary.unverified) ? summary.unverified : Object.values(summary.unverified ?? {});

  return `- **[${component.component}](${blob(`${root}/${component.slug}/report.md`)})**: ${items.length} явно записанных ограничений; подробные сценарии и доказательства приведены в индивидуальном отчёте.`;
});
const methodRows = methods.map((item) => `- **${item.id}: ${item.title}.** ${item.scope} Следующий шаг: ${item.next}`);
const body = `# Независимый QA-аудит react-md3e\n\n${draft ? '**Промежуточный рабочий отчёт; аудит не завершён.**\n\n' : ''}Аудит начат 28 ноября 2026 года на коммите [${state.head.slice(0, 12)}](https://github.com/flaut-org/react-md3e/commit/${state.head}). Проверено **${completed.length}/${state.components.length} публичных React-компонентов**, задействовано **${agents.size} отдельных UI QA subagents** и основной агент-оркестратор. Повторные адресные проверки выполняли исходные владельцы аудита. Каталог сверен по исходникам, корневым и типизированным подмодульным экспортам, а также Component Support.\n\nНайдено **${raw.length} первичных actionable-находок**; после консолидации **${findings.length} самостоятельных backlog-проблем**, создано **${journal.length} Issues**. Просмотрено **${imageCount} уникальных изображений и contact sheets**. Наличие файла само по себе не считалось визуальной проверкой.\n\nКаждый агент сохранял исходный UI Invariant Discovery до UI-наблюдений. Изменения критериев, неверные исходные оракулы и диагностические ошибки сохранены с объяснениями. FAIL означает подтверждённое нарушение, UNVERIFIED — нерешённую аномалию или недостаточное доказательство; PASS относится только к реально выполненному ограниченному сценарию. Полный Figma parity не заявлен.\n\n## Результаты по компонентам\n\nC — подтверждённые находки собственного отчёта, I — investigations, P — предложения. Один общий Issue может присутствовать у нескольких компонентов. Итог отдельного отчёта не заменяет его ограничений и таблицы инвариантов. Интеграционный FAIL может ссылаться на уже подтверждённую проблему другого владельца при отсутствии собственной находки; такие связи отмечены в реестре integration-issue-links.json.\n\n| Компонент и полный отчёт | Независимый агент | Результат и находки | Диспозиции 15 пунктов workflow | Issues |\n| --- | --- | --- | --- | --- |\n${componentRows.join('\n')}\n\n## Категории и severity\n\n${table(findings, 'category', 'Категория')}\n\n${table(findings, 'severity', 'Severity')}\n\n${table(findings, 'confidence', 'Доказательность')}\n\nПервичные оценки сохраняются в отчётах; severity объединённой проблемы следует доказанному совокупному воздействию, с обоснованием в [реестре консолидации](${blob(`${root}/catalog/consolidated-findings.json`)}). Предложения и investigations не представлены как установленные дефекты. [Диспозиции всех первичных находок](${blob(`${root}/catalog/finding-dispositions.json`)}) позволяют проверить устранение дублей.\n\n## ${draft ? 'Черновики backlog; Issues ещё не созданы' : 'Все созданные Issues'}\n\n${draft ? 'GitHub Issues пока не создавались. Ниже перечислены локальные черновики backlog; окончательная дедупликация, публикация доказательств и создание Issues выполняются после завершения всего каталога. Заголовки и тела подготовлены на английском по созданному шаблону; будущим Issues предназначены существующие labels и milestone 1.' : `Все Issues сформированы по [повторно используемому шаблону](${blob('.github/ISSUE_TEMPLATE/ui-qa-audit.md')}), на английском языке, с существующими labels и milestone [1.0.0 stable release](https://github.com/flaut-org/react-md3e/milestone/1). Для каждого перечитаны body/title/labels/milestone и проверены точные байты публичных inline-изображений. [Журнал создания и проверки](${metadataBlob(`${root}/catalog/created-issues.json`)}).`}\n\n| Issue | Заголовок | Категория и confidence | Severity/Priority | Metadata и изображения |\n| --- | --- | --- | --- | --- |\n${allIssueRows.join('\n')}\n\n## Недостатки QA-методологии и инфраструктуры\n\n${methodRows.join('\n\n')}\n\nЭти наблюдения различают недостающее регрессионное покрытие, уже предусмотренные workflow требования, ограничения инструментов и исправленные временные диагностические ошибки. Они не являются автоматическим списком дефектов библиотеки.\n\n## Среда и общие проверки\n\nОсновные независимые прогоны: macOS27.2.1 arm64, Node26.13.1, Playwright1.64.1, Chromium156.0.8078.4, Firefox157.0 и WebKit27.2. Использованы собранный публичный пакет, отдельные диагностические consumers, built Storybook и production Next fixture. Firefox использовал задокументированный изолированный CFFIXED_USER_HOME; реальный пользовательский профиль не менялся. Эмуляция touch, forced colors и viewport обозначена как эмуляция.\n\nОбщие выполненные проверки: сборки пакета/Storybook/production Next; проверка1715 файлов упакованного пакета и границ модулей;14 HTTP/RSC tests;8 QA-contract tests.${environment.checks?.unit?.result === 'PASS' ? ` Дополнительно после возобновления выполнен существующий Node unit suite: ${environment.checks.unit.passed}/${environment.checks.unit.tests} PASS, без skipped/cancelled; это не заменяет UI-проверки.` : ''} Сохранены исходный отказ npm cache и успешный безопасный повтор с отдельным cache. Каноническое сравнение неизменённых Linux baselines: **${canonical.comparison ?? 'UNVERIFIED'}**; [метаданные](${blob(`${root}/catalog/canonical-checkout.json`)}). Baselines не обновлялись и не одобрялись. Полный npm run check не заявлен как выполненный; отсутствие изменения реализации не заменяет фактического исполнения отдельной проверки.\n\n## Непроверенные сценарии и ограничения\n\nРеальные screen readers, физические touch/pen/клавиатуры, actual Safari/iOS/Android, другие версии ОС/браузеров, полный Cartesian product всех prop/theme/input/state вариантов и формальные performance/bundle budgets не объявлялись пройденными. Первоначальные JS-shell/cache-miss ограничения источников перепроверены реальным браузером и HTTPS: все17 ранних владельцев завершили сверку. Неразрешённые конкретные revision/media/платформенные пробелы и отсутствие Figma сравнения отмечены по месту. Доказательства движения с пропусками, усечением или нерешёнными paint-артефактами остаются UNVERIFIED для затронутой области. Индивидуальные ограничения:\n\n${individualLimits.join('\n')}\n\nДефекты не исправлялись; независимая повторная проверка будущих исправлений и human baseline signoff остаются последующей работой. ${draft ? `Доказательства сохранены локально; сведения о публикации и GitHub Issues приведены выше. Текущая фаза: ${state.phase}; незавершённых компонентов: ${state.components.length - completed.length}. Сохранён отдельный исторический checkpoint первых 40 отчётов. Новые файлы рабочего дерева — Issue Template и документация точки продолжения.` : 'Диагностические артефакты размещены в отдельной GitHub evidence branch; основная ветка не содержит диагностических изображений. Изменение рабочего дерева продукта ограничено новым Issue Template и документацией точки продолжения.'}\n`;

fs.writeFileSync(`${root}/consolidated-report.ru.md`, body);
fs.writeFileSync(`${root}/catalog/final-statistics.json`, `${JSON.stringify({ generatedAt: new Date().toISOString(), draft, expectedComponents: state.components.length, completedComponents: completed.length, independentAgents: agents.size, rawFindings: raw.length, consolidatedProblems: findings.length, createdIssues: journal.length, verifiedIssues: journal.filter((issue) => issue.verified).length, independentlyViewedImages: imageCount, categoryCounts: count(findings, 'category'), severityCounts: count(findings, 'severity'), confidenceCounts: count(findings, 'confidence') }, null, 2)}\n`);
console.log(`Rendered ${draft ? 'draft' : 'final'} report: ${completed.length} component rows, ${findings.length} backlog problems, ${journal.length} Issues.`);
