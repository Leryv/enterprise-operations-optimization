import { describe, expect, it } from 'vitest';
import { project01Id, UI_COPY } from '../src/data/i18n';
import { profile } from '../src/data/profile';
import { project01 } from '../src/data/project01';
import {
  getVisibleChannels,
  getVisibleContribution,
  getVisibleStatus,
  isLinkValid,
  isMetricVisible,
} from '../src/lib/visibility';

const BANNED_WORDS = [
  'expert',
  'guru',
  'ninja',
  'rockstar',
  '10x',
  'world-class',
  'revolutionary',
  'cutting-edge',
  'best-in-class',
  'the best',
  'passionate',
  'synergy',
  'ahli',
  'terbaik',
  'revolusioner',
  '100% satisfaction',
  'years of experience',
];

const CONFIDENTIAL_NAMES = /\b(enesis|loginusa|taspen|digisign|ark\s*tms|arkfe|arkservice)\b/i;

describe('Project 01 content and visibility rules', () => {
  it('uses a valid kebab-case slug and concise summary <= 160 chars', () => {
    expect(project01.slug).toBe('enterprise-operations-optimization');
    expect(project01.slug).toMatch(/^[a-z0-9-]+$/);
    expect(project01.summary.length).toBeLessThanOrEqual(160);
    expect(project01Id.summary.length).toBeLessThanOrEqual(160);
  });

  it('contains no banned hype words, confidential names, or banned P01 percentage figure', () => {
    const serialized = JSON.stringify({ profile, project01, project01Id, UI_COPY });
    for (const word of BANNED_WORDS) {
      expect(serialized.toLowerCase()).not.toMatch(
        new RegExp(`\\b${word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`, 'i'),
      );
    }
    expect(serialized).not.toMatch(/\b30\s*%/i);
    expect(serialized).not.toMatch(CONFIDENTIAL_NAMES);
  });

  it('hides unconfirmed status and contribution badges', () => {
    expect(project01.statusConfirmed).toBe(false);
    expect(project01.contributionConfirmed).toBe(false);
    expect(getVisibleStatus(project01)).toBeNull();
    expect(getVisibleContribution(project01)).toBeNull();
  });

  it('hides unknown metrics and flags reported metrics for qualifier display', () => {
    expect(
      isMetricVisible({
        id: 'hidden',
        label: 'Unknown',
        value: 'N/A',
        detail: 'Unknown metric',
        evidence: 'unknown',
      }),
    ).toEqual({ visible: false, needsQualifier: false });

    const cmoMetric = project01.metrics.find((m) => m.id === 'metric-cmo');
    expect(cmoMetric).toBeDefined();
    if (cmoMetric) {
      expect(isMetricVisible(cmoMetric)).toEqual({
        visible: true,
        needsQualifier: true,
      });
    }
  });

  it('validates contact channel schemes and keeps GitHub hidden by default', () => {
    expect(profile.showGithub).toBe(false);
    const visible = getVisibleChannels(profile);
    expect(visible.map((c) => c.id)).toEqual([
      'email',
      'whatsapp',
      'linkedin',
      'instagram',
    ]);
    expect(isLinkValid('mailto:andikaibnumubarok1@gmail.com', 'email')).toBe(true);
    expect(isLinkValid('https://wa.me/6281384271014', 'whatsapp')).toBe(true);
    expect(isLinkValid('https://wa.me/+6281384271014', 'whatsapp')).toBe(false);
    expect(isLinkValid('https://www.linkedin.com/in/andika-ibnu-mubarok', 'web')).toBe(true);
    expect(isLinkValid('https://example.com', 'web')).toBe(false);
  });
});
