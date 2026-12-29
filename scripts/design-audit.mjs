#!/usr/bin/env node
import { readdir, readFile, stat } from 'node:fs/promises';
import { basename, extname, join, relative, resolve, sep } from 'node:path';
import { pathToFileURL } from 'node:url';

const textExtensions = new Set(['.html', '.css', '.scss', '.ts', '.tsx', '.js', '.jsx', '.vue', '.svelte', '.astro']);
const ignored = new Set(['node_modules', '.git', 'dist', '.next', '.nuxt', 'build', 'coverage']);
const usage = 'Usage: node scripts/design-audit.mjs [path] [--json] [--strict]';

export function auditText(source) {
  const findings = [];
  function flag(match, level, code, message) {
    if (!match) return;
    const line = source.slice(0, match.index).split('\n').length;
    findings.push({ level, code, message, line });
  }

  flag(/backdrop-filter\s*:|glassmorphism/i.exec(source), 'warn', 'decorative-glass',
    'Check text against the busiest background and provide an opaque fallback.');
  const motion = /@keyframes\b|\b(?:animation(?:-name)?|transition(?:-property)?)\s*:\s*(?!\s|none\b|initial\b|unset\b)[^;{}]+|\b(?:requestAnimationFrame|\.animate)\s*\(/i.exec(source);
  if (!/prefers-reduced-motion/i.test(source)) {
    flag(motion, 'warn', 'reduced-motion', 'Check for a reduced-motion alternative here or in shared styles.');
  }
  if (!/:focus-visible\b|:focus-within\b/i.test(source)) {
    flag(/\boutline\s*:\s*(?:none|0(?:px)?)\s*(?:!important\s*)?[;}]/i.exec(source), 'warn',
      'focus-removed', 'Tab to this control. Keep the native outline or supply a visible replacement.');
  }
  flag(/\btransition\s*:\s*all\b/i.exec(source), 'warn', 'transition-all',
    'Limit the transition to the properties that convey the state change.');

  const colors = new Set();
  for (const match of source.matchAll(/#[0-9a-f]{3,8}\b/gi)) {
    colors.add(match[0].toLowerCase());
    if (colors.size > 14) {
      flag(match, 'warn', 'color-entropy', 'More than 14 unique hex colors. Check for redundant shades.');
      break;
    }
  }
  flag(/\/(?:Users|home)\/[^\s"']+|[A-Z]:\\Users\\/i.exec(source), 'error', 'local-path',
    'Replace the local absolute path with a relative path or placeholder.');
  flag(/(?:api[_-]?key|access[_-]?token|secret|password)\s*[:=]\s*["'][^"']{6,}/i.exec(source),
    'error', 'credential-like', 'Check the literal and move any credentials to environment configuration.');
  flag([...source.matchAll(/font-family\s*:/gi)][12], 'warn', 'type-fragmentation',
    'Many font declarations. Check whether shared type styles could replace repeated rules.');
  return findings.sort((a, b) => a.line - b.line);
}

async function collectFiles(root) {
  const files = [];
  async function walk(directory) {
    for (const entry of await readdir(directory, { withFileTypes: true })) {
      if (ignored.has(entry.name)) continue;
      const path = join(directory, entry.name);
      if (entry.isDirectory()) await walk(path);
      else if (entry.isFile() && textExtensions.has(extname(entry.name).toLowerCase())) files.push(path);
    }
  }
  await walk(root);
  return files.sort();
}

async function main(args) {
  if (args.includes('--help') || args.includes('-h')) return console.log(usage);
  const paths = args.filter(arg => arg !== '--strict' && arg !== '--json');
  if (paths.length > 1 || paths[0]?.startsWith('-')) throw new Error(usage);
  const root = resolve(paths[0] ?? '.');
  const directory = (await stat(root)).isDirectory();
  const files = directory ? await collectFiles(root) : [root];
  if (!files.length) throw new Error('No supported source files found. Pass a frontend directory or a single file.');
  const findings = [];
  for (const file of files) {
    const source = await readFile(file, 'utf8');
    const name = directory ? relative(root, file).split(sep).join('/') : basename(file);
    for (const finding of auditText(source)) findings.push({ ...finding, file: name });
  }

  const errors = findings.filter(item => item.level === 'error').length;
  const warnings = findings.length - errors;
  if (args.includes('--json')) {
    console.log(JSON.stringify({ files: files.length, errors, warnings, findings }, null, 2));
  } else {
    for (const item of findings) {
      console.log(`${item.file}:${item.line}  ${item.level.toUpperCase()} ${item.code}\n  ${item.message}`);
    }
    console.log(`Checked ${files.length} files · ${errors} errors · ${warnings} warnings`);
  }
  if (errors || (warnings && args.includes('--strict'))) process.exitCode = 1;
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  try {
    await main(process.argv.slice(2));
  } catch (error) {
    console.error(error.message);
    process.exitCode = 2;
  }
}
