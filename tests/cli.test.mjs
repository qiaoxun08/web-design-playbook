import { spawnSync } from 'node:child_process';
import { copyFileSync, mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterEach, beforeEach, expect, it } from 'vitest';
import { auditText } from '../scripts/design-audit.mjs';

let dir;
beforeEach(() => {
  dir = mkdtempSync(join(tmpdir(), '首页 review '));
  copyFileSync('scripts/design-audit.mjs', join(dir, 'audit.mjs'));
});
afterEach(() => rmSync(dir, { recursive: true, force: true }));
const run = (...args) => spawnSync(process.execPath, ['audit.mjs', ...args], { cwd: dir, encoding: 'utf8' });

it('checks paths with spaces and Unicode, skips build output and reports relative locations', () => {
  mkdirSync(join(dir, '.next'));
  writeFileSync(join(dir, '.next', 'generated.css'), 'button { outline: 0; }');
  writeFileSync(join(dir, 'home.vue'), '<style>\nbutton { transition: all 1s; }\n</style>');
  const result = run('.', '--json');
  expect(result.status).toBe(0);
  expect(result.stdout).not.toContain(dir);
  const report = JSON.parse(result.stdout);
  expect(report).toMatchObject({ files: 1, errors: 0, warnings: 2 });
  expect(report.findings.every(f => f.file === 'home.vue' && f.line === 2)).toBe(true);
  expect(run('--strict').status).toBe(1);
});

it('leaves static pages and explicitly disabled motion alone', () => {
  expect(auditText('<main>Report</main>')).toEqual([]);
  expect(auditText('button { transition: none; animation: none; }')).toEqual([]);
  expect(auditText('button { outline: none; }')[0].code).toBe('focus-removed');
});

it('distinguishes input errors from findings and omits source excerpts', () => {
  expect(run('.').status).toBe(2);
  expect(run('--typo').status).toBe(2);
  writeFileSync(join(dir, 'sample.js'), 'const path = "/home/person/private";');
  const result = run('sample.js', '--json');
  expect(result.status).toBe(1);
  expect(result.stdout).not.toContain('person');
  expect(JSON.parse(result.stdout).findings[0].code).toBe('local-path');
});
