import { describe, expect, it } from 'vitest';
import { auditText } from '../scripts/design-audit.mjs';

describe('design audit', () => {
  it('flags local paths and credential-like literals', () => {
    const findings = auditText(`const home = '/home/example/project'; const ${'api_key'} = 'example-value-123';`);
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
});
