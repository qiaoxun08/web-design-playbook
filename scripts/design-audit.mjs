#!/usr/bin/env node
import { readdir, readFile, stat } from 'node:fs/promises';
import { homedir } from 'node:os';
import { basename, extname, join, relative, resolve, sep } from 'node:path';
import { pathToFileURL } from 'node:url';

const textExtensions = new Set(['.html', '.css', '.scss', '.ts', '.tsx', '.js', '.jsx', '.vue', '.svelte', '.astro']);
const ignored = new Set(['node_modules', '.git', 'dist', '.next', '.nuxt', 'build', 'coverage']);
const usage = 'Usage: node scripts/design-audit.mjs [path] [--json] [--strict]';
const MAX_FILE_BYTES = 2 * 1024 * 1024;
const MAX_DEPTH = 32;

function lineNumber(source, index) {
  return source.slice(0, index).split('\n').length;
}

function globalMatches(source, pattern) {
  const flags = pattern.flags.includes('g') ? pattern.flags : `${pattern.flags}g`;
  return [...source.matchAll(new RegExp(pattern.source, flags))];
}

function enclosingCssContexts(source, index) {
  const contexts = [];
  const stack = [];
  let quote = null;
  let escaped = false;
  for (let i = 0; i < index; i += 1) {
    const char = source[i];
    if (quote) {
      if (escaped) escaped = false;
      else if (char === '\\') escaped = true;
      else if (char === quote) quote = null;
      continue;
    }
    if (char === '"' || char === "'") quote = char;
    else if (char === '{') {
      const start = stack.length ? stack[stack.length - 1].end + 1 : 0;
      stack.push({ selector: source.slice(start, i).trim(), end: i });
    } else if (char === '}') stack.pop();
  }
  for (const frame of stack) contexts.push(frame.selector);
  return contexts;
}

function blockAt(source, braceIndex) {
  let depth = 0;
  for (let i = braceIndex; i < source.length; i += 1) {
    if (source[i] === '{') depth += 1;
    else if (source[i] === '}') {
      depth -= 1;
      if (depth === 0) return source.slice(braceIndex + 1, i);
    }
  }
  return source.slice(braceIndex + 1);
}

function selectorCoversMotionRule(resetSelector, motionSelectors) {
  const resetParts = resetSelector.split(',').map((part) => part.trim()).filter(Boolean);
  const motionParts = motionSelectors.flatMap((selector) => selector.split(',').map((part) => part.trim()));
  return resetParts.some((reset) => reset === '*' || motionParts.some((motion) => {
    if (reset === ':root' || reset === 'html' || reset === 'body') return true;
    return reset === motion || reset.endsWith(motion) || motion.endsWith(reset);
  }));
}

function hasGlobalMotionReset(source, kind, motionSelectors = []) {
  const mediaPattern = /@media[^{]*prefers-reduced-motion[^{]*\{/gi;
  for (const match of globalMatches(source, mediaPattern)) {
    const body = blockAt(source, match.index + match[0].length - 1);
    for (const rule of body.matchAll(/([^{}]+)\{([^{}]*)\}/g)) {
      const reset = kind === 'animation'
        ? /\banimation(?:-name)?\s*:\s*none\b/i.test(rule[2])
        : /\btransition(?:-property)?\s*:\s*none\b/i.test(rule[2]);
      if (reset && selectorCoversMotionRule(rule[1], motionSelectors)) return true;
    }
  }
  return false;
}

function hasJavaScriptMotionFallback(source) {
  return /matchMedia\s*\(\s*['"`][^'"`]*prefers-reduced-motion[^'"`]*['"`]\s*\)/i.test(source)
    && /\bmatches\b/i.test(source);
}

function hasSameRuleFocusReplacement(source, braceIndex) {
  const body = blockAt(source, braceIndex);
  return /\boutline\s*:\s*(?!none\b|0(?:px)?\b)[^;]+/i.test(body)
    || /\bbox-shadow\s*:\s*(?!none\b|transparent\b)[^;]+/i.test(body);
}

function isSensitiveAbsolutePath(source, match) {
  const value = match[0];
  const placeholder = /(?:^|[\\/])(?:example|sample|user|username)(?:[\\/]|$)/i.test(value);
  if (placeholder) return false;
  const home = homedir().replaceAll('\\', '/');
  const normalized = value.replaceAll('\\', '/');
  return normalized.startsWith(`${home}/`)
    || normalized.startsWith(`${resolve('.').replaceAll('\\', '/')}/`)
    || /^\/(?:Users|home)\/[^/]+\//i.test(normalized);
}

export function auditText(source) {
  const findings = [];
  function flag(match, level, code, message) {
    if (!match) return;
    findings.push({ level, code, message, line: lineNumber(source, match.index ?? 0) });
  }
  function flagAll(pattern, level, code, message) {
    for (const match of globalMatches(source, pattern)) flag(match, level, code, message);
  }

  flagAll(/backdrop-filter\s*:/i, 'warn', 'decorative-glass',
    'Check text against the busiest background and provide an opaque fallback.');

  const motionPattern = /@keyframes\b|\b(?:animation(?:-name)?|transition(?:-property)?)\s*:\s*(?!\s|none\b|initial\b|unset\b)[^;{}]+|\b(?:requestAnimationFrame|\.animate)\s*\(/i;
  for (const match of globalMatches(source, motionPattern)) {
    const contexts = enclosingCssContexts(source, match.index);
    if (contexts.some((selector) => /prefers-reduced-motion/i.test(selector))) continue;
    const isAnimation = /@keyframes|\banimation|\brequestAnimationFrame|\.animate\s*\(/i.test(match[0]);
    const isTransition = /\btransition/i.test(match[0]);
    const cssReset = (isAnimation && hasGlobalMotionReset(source, 'animation', contexts))
      || (isTransition && hasGlobalMotionReset(source, 'transition', contexts));
    const jsFallback = /\brequestAnimationFrame|\.animate\s*\(/i.test(match[0]) && hasJavaScriptMotionFallback(source);
    if (!cssReset && !jsFallback) {
      flag(match, 'warn', 'reduced-motion', 'Check for a reduced-motion alternative here or in shared styles.');
    }
  }

  for (const match of globalMatches(source, /\boutline\s*:\s*(?:none|0(?:px)?)\s*(?:!important\s*)?[;}]/i)) {
    const braceIndex = source.lastIndexOf('{', match.index);
    const selector = braceIndex >= 0 ? source.slice(source.lastIndexOf('}', braceIndex - 1) + 1, braceIndex) : '';
    if (/:focus(?:-visible|-within)?\b/i.test(selector) && hasSameRuleFocusReplacement(source, braceIndex)) continue;
    flag(match, 'warn', 'focus-removed', 'Tab to this control. Keep the native outline or supply a visible replacement.');
  }

  flagAll(/\btransition\s*:\s*all\b/i, 'warn', 'transition-all',
    'Limit the transition to the properties that convey the state change.');

  const colors = new Set();
  const colorMatches = globalMatches(source, /#[0-9a-f]{3,8}\b/gi);
  for (const match of colorMatches) colors.add(match[0].toLowerCase());
  if (colors.size > 14) flag(colorMatches[colors.size > 14 ? 14 : colorMatches.length - 1], 'warn', 'color-entropy',
    'More than 14 unique hex colors. Check for redundant shades.');

  for (const match of globalMatches(source, /\/(?:Users|home)\/[^\s"']+|[A-Z]:\\Users\\/i)) {
    if (isSensitiveAbsolutePath(source, match)) {
      flag(match, 'error', 'local-path', 'Replace the local absolute path with a relative path or placeholder.');
    }
  }

  const credentialPattern = /(?:api[_-]?key|access[_-]?token|secret|password)\s*[:=]\s*(?:(?:"[^"\n]{6,}")|(?:'[^'\n]{6,}')|(?:`[^`\n]{6,}`)|(?!process\.env\b)[^\s;,#][^\n;,#]{5,})/i;
  flagAll(credentialPattern, 'error', 'credential-like',
    'Check the literal and move any credentials to environment configuration.');

  flag([...globalMatches(source, /font-family\s*:/gi)][12], 'warn', 'type-fragmentation',
    'Many font declarations. Check whether shared type styles could replace repeated rules.');
  return findings.sort((a, b) => a.line - b.line);
}

async function collectFiles(root) {
  const files = [];
  async function walk(directory, depth) {
    if (depth > MAX_DEPTH) throw new Error(`Directory depth exceeds ${MAX_DEPTH}: ${directory}`);
    for (const entry of await readdir(directory, { withFileTypes: true })) {
      if (ignored.has(entry.name) || entry.isSymbolicLink()) continue;
      const path = join(directory, entry.name);
      if (entry.isDirectory()) await walk(path, depth + 1);
      else if (entry.isFile() && textExtensions.has(extname(entry.name).toLowerCase())) {
        const info = await stat(path);
        if (info.size > MAX_FILE_BYTES) throw new Error(`Source file exceeds ${MAX_FILE_BYTES} bytes: ${path}`);
        files.push(path);
      }
    }
  }
  await walk(root, 0);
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
    const info = await stat(file);
    if (!directory && info.size > MAX_FILE_BYTES) throw new Error(`Source file exceeds ${MAX_FILE_BYTES} bytes: ${file}`);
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
