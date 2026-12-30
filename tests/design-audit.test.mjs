import { readFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { auditText } from '../scripts/design-audit.mjs';

describe('design audit', () => {
  it('flags local paths and credential-like literals', () => {
    const findings = auditText(`const home = '${join(homedir(), 'private', 'project').replaceAll('\\', '/')}'; const ${'api_key'} = 'example-value-123';`);
    expect(findings.map((finding) => finding.code)).toEqual(expect.arrayContaining(['local-path', 'credential-like']));
  });

  it('accepts a restrained motion-aware stylesheet', () => {
    const findings = auditText(':root { --ink: #17202a; --accent: #e96b5b; }\n@media (prefers-reduced-motion: reduce) { * { animation: none; } }');
    expect(findings).toEqual([]);
  });

  it('warns about decorative glass and color entropy', () => {
    const findings = auditText('backdrop-filter: blur(12px); #111111 #222222 #333333 #444444 #555555 #666666 #777777 #888888 #999999 #aaaaaa #bbbbbb #cccccc #dddddd #eeeeee #ffffff #123456');
    expect(findings.map((finding) => finding.code)).toEqual(expect.arrayContaining(['decorative-glass', 'color-entropy']));
  });

  it('reports every repeated issue and distinguishes scoped motion and focus fallbacks', () => {
    const repeated = auditText('a { transition: all 1s; }\nb { transition: all 2s; }');
    expect(repeated.filter((finding) => finding.code === 'transition-all')).toHaveLength(2);

    const scoped = auditText(`
      button { transition: transform 100ms; animation: pulse 1s; }
      @media (prefers-reduced-motion: reduce) { * { transition: none; } }
    `);
    expect(scoped.map((finding) => finding.code)).toContain('reduced-motion');

    expect(auditText('button { outline: none; }')).toHaveLength(1);
    expect(auditText('button:focus-visible { outline: none; box-shadow: 0 0 0 3px #000; }')).toEqual([]);
    expect(auditText(`const config = { api_key: process.env.API_KEY }; const home = '/home/example/project';`)).toEqual([]);
  });

  it('keeps the review exercise audit-clean with live match status feedback', () => {
    const html = readFileSync('examples/review.html', 'utf8');
    expect(auditText(html)).toEqual([]);
    expect(html).toContain('<select id="answer"><option>Robotics</option>');
    expect(html).toContain('<span id="match-status" class="match-status" aria-live="polite"></span>');
    expect(html).toContain('Matched · Paper says Design');
    expect(html).toContain('Mismatch · Paper says Design');
    expect(html).toContain('.match-status[data-state="matched"]');
    expect(html).toContain('.match-status[data-state="mismatch"]');
    expect(html).toContain('<button>Download CSV</button>');
  });
});
