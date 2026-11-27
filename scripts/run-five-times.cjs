const fs = require('node:fs');
const path = require('node:path');
const { spawnSync } = require('node:child_process');

const projectRoot = path.resolve(__dirname, '..');
const reportsRoot = path.join(projectRoot, 'reports', 'five-runs');
const playwrightCli = path.join(projectRoot, 'node_modules', 'playwright', 'cli.js');
const runCount = 5;

function collectTests(suite) {
  const file = suite.file
    ? path.relative(projectRoot, path.resolve(projectRoot, suite.file))
    : 'unknown-file';
  const collected = [];

  for (const spec of suite.specs || []) {
    for (const test of spec.tests || []) {
      const result = test.results && test.results.length
        ? test.results[test.results.length - 1].status
        : test.status;
      collected.push({
        key: `${file} :: ${spec.title}`,
        status: result || 'unknown',
      });
    }
  }

  for (const child of suite.suites || []) {
    collected.push(...collectTests(child));
  }

  return collected;
}

function runSuite(runNumber) {
  const runDirectory = path.join(reportsRoot, `run-${runNumber}`);
  fs.mkdirSync(runDirectory, { recursive: true });

  const env = {
    ...process.env,
    PLAYWRIGHT_HTML_OUTPUT_DIR: path.join(runDirectory, 'html-report'),
    PLAYWRIGHT_HTML_OPEN: 'never',
    PLAYWRIGHT_JSON_OUTPUT_NAME: path.join(runDirectory, 'results.json'),
  };
  const result = spawnSync(
    process.execPath,
    [playwrightCli, 'test', '--project=chromium', '--reporter=json,html'],
    { cwd: projectRoot, env, encoding: 'utf8', maxBuffer: 20 * 1024 * 1024 },
  );

  if (result.error) {
    throw result.error;
  }

  const resultsPath = path.join(runDirectory, 'results.json');
  if (!fs.existsSync(resultsPath)) {
    throw new Error(
      `Run ${runNumber} did not produce JSON results.\n${result.stderr || result.stdout}`,
    );
  }

  const report = JSON.parse(fs.readFileSync(resultsPath, 'utf8'));
  const tests = (report.suites || []).flatMap((suite) => collectTests(suite));
  const passed = tests.filter((test) => test.status === 'passed').length;
  const failed = tests.filter((test) =>
    ['failed', 'timedOut', 'interrupted'].includes(test.status)).length;
  const skipped = tests.filter((test) => test.status === 'skipped').length;

  console.log(`Run ${runNumber}: ${passed} passed, ${failed} failed, ${skipped} skipped.`);
  if (result.status !== 0) {
    console.error((result.stderr || result.stdout).trim());
  }

  return { tests, exitCode: result.status === null ? 1 : result.status };
}

function createFlakinessLog(runs) {
  const outcomes = new Map();
  for (const run of runs) {
    for (const test of run.tests) {
      if (!outcomes.has(test.key)) outcomes.set(test.key, []);
      outcomes.get(test.key).push(test.status);
    }
  }

  const failedTests = [];
  const flakyTests = [];
  for (const [key, statuses] of outcomes.entries()) {
    const hasPass = statuses.includes('passed');
    const hasFailure = statuses.some((status) =>
      ['failed', 'timedOut', 'interrupted'].includes(status));
    if (hasFailure && hasPass) flakyTests.push(key);
    if (hasFailure && !hasPass) failedTests.push(key);
  }

  const lines = [
    '# Five-run flakiness log',
    '',
    `- Date: ${new Date().toISOString()}`,
    `- Runs: ${runs.length}`,
    `- Unique tests observed: ${outcomes.size}`,
    `- Flaky tests (both pass and fail across runs): ${flakyTests.length}`,
    `- Consistently failing tests: ${failedTests.length}`,
    '',
    '| Test | Run 1 | Run 2 | Run 3 | Run 4 | Run 5 |',
    '| --- | --- | --- | --- | --- | --- |',
  ];

  for (const [key, statuses] of outcomes.entries()) {
    const cells = Array.from({ length: runCount }, (_, index) => {
      const status = statuses[index] || 'not-run';
      if (status === 'passed') return 'PASS';
      if (status === 'skipped') return 'SKIP';
      if (status === 'not-run') return 'NOT RUN';
      return `FAIL (${status})`;
    });
    lines.push(`| ${key.replace(/\|/g, '\\|')} | ${cells.join(' | ')} |`);
  }

  lines.push('', '## Flaky tests', '');
  lines.push(...(flakyTests.length ? flakyTests.map((test) => `- ${test}`) : ['None observed.']));
  lines.push('', '## Consistently failing tests', '');
  lines.push(...(failedTests.length ? failedTests.map((test) => `- ${test}`) : ['None observed.']));
  lines.push('', 'Each run has a separate HTML report and JSON result file under `reports/five-runs/`.');
  fs.writeFileSync(path.join(projectRoot, 'reports', 'flakiness-log.md'), `${lines.join('\n')}\n`);
}

function main() {
  fs.mkdirSync(reportsRoot, { recursive: true });
  const runs = [];
  for (let runNumber = 1; runNumber <= runCount; runNumber += 1) {
    runs.push(runSuite(runNumber));
  }
  createFlakinessLog(runs);

  const hasFailures = runs.some((run) => run.exitCode !== 0);
  console.log(`Flakiness log: ${path.join(projectRoot, 'reports', 'flakiness-log.md')}`);
  process.exitCode = hasFailures ? 1 : 0;
}

try {
  main();
} catch (error) {
  console.error(error instanceof Error ? error.message : String(error));
  process.exitCode = 1;
}