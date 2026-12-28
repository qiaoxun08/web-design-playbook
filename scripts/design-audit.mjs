#!/usr/bin/env node
import { readdir, readFile, stat } from 'node:fs/promises';
import { extname, join, resolve } from 'node:path';

const textExtensions = new Set(['.html', '.css', '.scss', '.ts', '.tsx', '.js', '.jsx']);

export function auditText(source) {
  const findings = [];
  const add = (level, code, message) => findings.push({ level, code, message });

  if (/backdrop-filter\s*:|glassmorphism/i.test(source)) {
    add('warn', 'decorative-glass', 'Glass/blur styling found; verify it has a functional purpose and solid fallback.');
  }
  if (!/prefers-reduced-motion/i.test(source)) {
    add('warn', 'reduced-motion', 'No prefers-reduced-motion handling found in the reviewed text.');
  }
  const colors = source.match(/#[0-9a-f]{3,8}\b/gi) ?? [];
  if (new Set(colors.map((value) => value.toLowerCase())).size > 14) {
    add('warn', 'color-entropy', 'More than 14 unique hex colors; consider consolidating the palette.');
  }
  if (/\/(?:Users|home)\/[^\s"']+|[A-Z]:\\Users\\/i.test(source)) {
    add('error', 'local-path', 'Local absolute path found; replace it with a relative path or placeholder.');
  }
  if (/(?:api[_-]?key|access[_-]?token|secret|password)\s*[:=]\s*["'][^"']{6,}/i.test(source)) {
    add('error', 'credential-like', 'Credential-like literal found; move it to environment configuration.');
  }
  const fontFamilies = source.match(/font-family\s*:/gi) ?? [];
  if (fontFamilies.length > 12) {
    add('warn', 'type-fragmentation', 'Many font-family declarations found; keep the type system to one or two families.');
  }
  return findings;
}

async function collectFiles(root) {
  const files = [];
  async function walk(directory) {
    for (const entry of await readdir(directory, { withFileTypes: true })) {
      if (entry.name === 'node_modules' || entry.name === '.git' || entry.name === 'dist') continue;
      const path = join(directory, entry.name);
      if (entry.isDirectory()) await walk(path);
      else if (textExtensions.has(extname(entry.name).toLowerCase())) files.push(path);
    }
  }
  await walk(root);
  return files;
}

async function main() {
  const root = resolve(process.argv[2] ?? '.');
  const info = await stat(root);
  const files = info.isDirectory() ? await collectFiles(root) : [root];
  const findings = [];
  for (const file of files) {
    const source = await readFile(file, 'utf8');
    for (const finding of auditText(source)) findings.push({ ...finding, file });
  }

  if (findings.length === 0) {
    console.log(`Design audit passed: ${files.length} files checked.`);
    return;
  }

  for (const finding of findings) {
    console.log(`${finding.level.toUpperCase()} ${finding.code} ${finding.file ?? '<text>'}`);
    console.log(`  ${finding.message}`);
  }
  if (findings.some((finding) => finding.level === 'error')) process.exitCode = 1;
}

if (import.meta.url === `file://${process.argv[1]}`) await main();
