// One-off setup for M0.3 and M0.4. Safe to re-run: existing items are skipped.
// Usage: node scripts/setup-github.mjs   (needs: gh auth refresh -s project)
import { execFileSync } from 'node:child_process';

const NAME = 'Grid Mini-App Lab';
const gh = (...a) => execFileSync('gh', a, { encoding: 'utf8', maxBuffer: 1e7 }).trim();
const json = (...a) => JSON.parse(gh(...a));
const pause = () => new Promise((r) => setTimeout(r, 1000));

const milestones = [
  ['M0 - Delivery setup', 'infra', 'Checklist review of scope, repository and board.'],
  ['M1 - Technical foundation', 'infra', 'Clean-clone install, lint, type-check, test and build in CI.'],
  ['M2 - Shell and Grid simulator', 'simulator', 'Unit tests for layout and persistence; browser and keyboard tests.'],
  ['M3 - Preview and isolation', 'web', 'Hostile payload, origin, sandbox and failure-state tests.'],
  ['M4 - Mock UP Provider', 'provider', 'State, event order, invalid request and reset tests.'],
  ['M5 - Diagnostics', 'diagnostics', 'Clean and broken fixtures with expected findings.'],
  ['M6 - AI assistant', 'ai', 'Mocked Workers AI: validation, limits, timeouts and injection cases.'],
  ['M7 - Gallery, UX and docs', 'docs', 'Walkthroughs, keyboard and screen-reader review.'],
  ['M8 - Release', 'infra', 'Full regression, browser, accessibility, security and smoke tests.'],
];

// id | outcome | priority (c/h) | depends on | acceptance criteria
const tasks = `
M0.1|Confirm scope baseline|c|None|Scope register approved; nothing deferred is pulled in.
M0.2|Create GitHub repository|h|M0.1|Public, MIT licensed, states independent status.
M0.3|Set up GitHub Projects|h|M0.2|Board, milestones, labels and saved views work end to end.
M0.4|Convert roadmap into issues|c|M0.1, M0.3|Every release capability has traceable tasks and an owner.
M0.5|Record project constraints|c|M0.1|Budget, privacy, database, browser and release rules are visible.
M1.1|Initialise pnpm monorepo|c|M0|apps/web, apps/api and shared packages install and run from a clean clone.
M1.2|Configure web application|c|M1.1|React, strict TS, Vite, Tailwind, shadcn/ui and Router build without errors.
M1.3|Configure Worker (API and static assets)|c|M1.1|One Worker runs locally, serves the web build and a health endpoint; no secrets committed.
M1.4|Create shared contracts|c|M1.1|Web and API share types and runtime schemas without duplication.
M1.5|Add state and persistence foundations|h|M1.2, M1.4|Zustand boundaries documented; versioned storage can validate, migrate and reset.
M1.6|Add code quality and test tooling|c|M1.2, M1.3|Lint, format, type-check, unit, browser and accessibility tooling run.
M1.7|Add CI and environment validation|c|M1.3, M1.6|Pull requests are checked; invalid configuration fails clearly.
M1.8|Document architecture and conventions|h|M1.1-M1.7|A new contributor can run the project from the docs.
M2.1|Define Grid behaviour reference|c|M1|Confirmed behaviour and approximations documented, starting from LSP28.
M2.2|Build application shell and navigation|h|M1|Routes, empty states and error boundaries work on desktop and mobile.
M2.3|Implement Grid layout model|c|M2.1, M1.4|Valid layouts are deterministic; invalid ones are rejected or normalised.
M2.4|Build Grid canvas and tiles|c|M2.2, M2.3|Tiles, boundaries, labels and placeholders are clear.
M2.5|Add layout editing interactions|h|M2.4|Add, remove, resize and rearrange; overlaps handled consistently.
M2.6|Add viewport presets and responsive preview|c|M2.2, M2.4|Presets change the preview; controls stay accessible.
M2.7|Add local layout save, load, rename and delete|h|M1.5, M2.3, M2.5|Layouts survive reload; rename, delete and reset work; bad data does not crash.
M2.8|Add simulator test coverage|c|M2.3-M2.7|Critical layout paths and keyboard access are tested.
M3.1|Define URL validation and loading states|c|M1|Unsafe schemes and the Lab's own origin rejected; each state explained.
M3.2|Implement sandboxed iframe preview|c|M3.1, M2.4|Minimum sandbox permissions, reviewed and documented.
M3.3|Implement controlled postMessage bridge|c|M1.4, M3.2|Unexpected origins and malformed messages are ignored and logged safely.
M3.4|Add preview controls|h|M3.2, M2.6|Reload, replace and reset do not leak state between URLs.
M3.5|Handle embedding restrictions|c|M3.2|Honest blocked, failed and timeout messages; no bypass.
M3.6|Add preview diagnostics|h|M3.2, M3.3|Observable facts are separated from browser visibility limits.
M3.7|Security and compatibility tests|c|M3.2-M3.6|Security checks pass; browser limitations documented.
M4.1|Map supported provider interface|c|M1|Versioned matrix of supported, partial and unsupported behaviour, including signing.
M4.2|Implement mock provider core|c|M4.1, M1.4|Deterministic, documented behaviour only, labelled as simulated.
M4.3|Add account and context switching|c|M4.2|Switches update state and emit correct events.
M4.4|Add chain-change simulation|h|M4.2|Supported chain IDs give consistent state and events.
M4.5|Add provider event console|h|M4.2-M4.4|Ordered, timestamped events can be inspected and cleared.
M4.6|Connect mock provider to preview|c|M3.3, M4.2|An unmodified test mini-app receives context and events without parent privileges.
M4.7|Create repeatable provider scenarios|h|M4.3-M4.6|Scenarios reset and repeat predictably.
M4.8|Provider conformance tests|c|M4.2-M4.7|Every advertised capability is tested.
M5.1|Define diagnostic contract|c|M1.4|All modules return one validated result schema.
M5.2|Build diagnostics manager|c|M5.1|Modules run and cancel independently; one failure does not crash others.
M5.3|Implement general web checks|c|M3.6, M5.2|Only observable evidence is reported.
M5.4|Implement UP Provider checks|c|M4, M5.2|Defined failures detected; unknowns not called defects.
M5.5|Implement Grid and LSP pattern checks|h|M2.1, M4.1, M5.2|Each rule has a documented basis or is marked advisory.
M5.6|Build diagnostic interface|h|M5.1-M5.5|Severity, evidence, filters and remediation are clear.
M5.7|Add deterministic fixtures|c|M5.3-M5.5|Expected findings reproduce in automated tests.
M5.8|Validate false-positive handling|c|M5.3-M5.7|Uncertainty and unsupported cases are documented.
M6.1|Confirm AI request and privacy contract|c|M0, M5|Nothing is sent without an explicit request.
M6.2|Implement Workers AI service|c|M1.3|Model access and configuration stay server-side.
M6.3|Add request validation and abuse controls|c|M6.2|Size, rate and time limits reject safely and are communicated.
M6.4|Design diagnostic-context prompts|h|M5, M6.2|Output cites supplied evidence and labels uncertainty.
M6.5|Build explicit submission UI|c|M6.1, M6.4|Exact content is visible before sending.
M6.6|Present recommendations safely|h|M6.4, M6.5|Never edits, executes or deploys code.
M6.7|Handle failure and quality cases|c|M6.3-M6.6|Failures degrade gracefully; submitted content is treated as data.
M6.8|Document AI limits and data handling|h|M6.1-M6.7|Users know what is sent and what is not guaranteed.
M7.1|Create sample mini-app gallery|h|M2-M5|Each sample has purpose and limitations, served from a separate origin.
M7.2|Build guided sample experiences|h|M7.1, M4.7|A first-time user reaches a working example without a URL.
M7.3|Polish empty, loading and error states|h|M2-M6|Core flows are understandable without developer tools.
M7.4|Complete user documentation|c|M2-M6|Common workflows can be completed from the docs.
M7.5|Complete developer documentation|c|M1-M6|A contributor can set up, test and deploy.
M7.6|Document supported behaviour and limitations|c|M3-M6|Claims match implemented behaviour.
M7.7|Accessibility and content review|c|M2-M7.6|WCAG 2.2 AA met or remediation tracked.
M7.8|Review open-source contribution path|h|M0.2, M7.5|Reporting, proposing and security routes are clear.
M8.1|Run full regression suite|c|M2-M7|Release-blocking tests pass; failures triaged.
M8.2|Complete browser compatibility testing|c|M8.1|Chrome, Edge, Firefox and real Safari pass critical flows.
M8.3|Complete accessibility validation|c|M7.7, M8.1|No critical blocker remains.
M8.4|Complete security review|c|M3, M4, M6, M8.1|No critical or high issue remains.
M8.5|Performance and reliability checks|h|M8.1|Core usability issues fixed or documented.
M8.6|Configure production environment|c|M1.3, M6.2, M8.4|Worker configuration reproducible; secrets protected.
M8.7|Deploy release candidate and smoke test|c|M8.2-M8.6|Smoke tests pass; rollback documented.
M8.8|Prepare release materials|h|M7, M8.7|Version, changelog and notes match what shipped.
M8.9|Final release sign-off|c|M8.1-M8.8|Checklist complete and approval recorded.
M8.10|Post-release observation|h|M8.9|Issue triage and usage review are active.
P.1|Prototype: unmodified up-provider mini-app in sandboxed iframe|c|M1.1|ADR-0001 is accepted or revised based on evidence.`.trim().split('\n').map((l) => l.split('|'));

const repo = json('repo', 'view', '--json', 'nameWithOwner,owner');
const slug = repo.nameWithOwner;
const owner = repo.owner.login;

const labels = [
  ...['feature', 'bug', 'docs', 'chore', 'security', 'testing'].map((x) => `type:${x}`),
  ...['critical', 'high', 'medium', 'low'].map((x) => `priority:${x}`),
  ...['web', 'api', 'provider', 'simulator', 'diagnostics', 'ai', 'docs', 'infra'].map((x) => `area:${x}`),
  'status:blocked', 'good first issue', 'help wanted', 'needs decision',
];
for (const l of labels) gh('label', 'create', l, '--force');

const haveMs = json('api', `repos/${slug}/milestones?state=all&per_page=100`).map((m) => m.title);
for (const [title, , tests] of milestones)
  if (!haveMs.includes(title))
    gh('api', `repos/${slug}/milestones`, '-f', `title=${title}`, '-f', `description=Tests: ${tests}`);

let project = json('project', 'list', '--owner', owner, '--format', 'json').projects.find((p) => p.title === NAME);
project ??= json('project', 'create', '--owner', owner, '--title', NAME, '--format', 'json');
try { gh('project', 'link', String(project.number), '--owner', owner, '--repo', slug); }
catch { console.log('Project not linked automatically (it may be linked already).'); }

const existing = json('issue', 'list', '--state', 'all', '--limit', '500', '--json', 'title,url');
for (const [id, name, pri, deps, accept] of tasks) {
  const title = `${id} ${name}`;
  let url = existing.find((i) => i.title.startsWith(`${id} `))?.url;
  if (!url) {
    const [ms, area, tests] = milestones[id === 'P.1' ? 1 : Number(id[1])];
    const type = /document|docs/i.test(name) ? 'docs' : /test|validat.*(access|false)/i.test(name) ? 'testing'
      : /security/i.test(name) ? 'security' : /^M[018]/.test(id) ? 'chore' : 'feature';
    const body = `**Outcome:** ${name}\n\n**Depends on:** ${deps}\n\n**Acceptance criteria**\n- [ ] ${accept}\n\n**Tests:** ${tests}`;
    url = gh('issue', 'create', '--title', title, '--body', body, '--milestone', ms, '--assignee', '@me',
      '--label', `type:${type},area:${area},priority:${pri === 'c' ? 'critical' : 'high'}`);
    if (['M0.1', 'M0.2', 'M0.5'].includes(id)) gh('issue', 'close', url);
    console.log(title);
    await pause();
  }
  gh('project', 'item-add', String(project.number), '--owner', owner, '--url', url);
}
console.log(`Done: ${tasks.length} tasks in project "${NAME}".`);
