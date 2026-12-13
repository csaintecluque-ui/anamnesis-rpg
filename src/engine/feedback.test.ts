import { describe, expect, it } from 'vitest';
import { HEAVY_BLOW_SHARE, STATUS_COLORS, lingeringColor, recoilOf, shakeOf, statusesOf } from './feedback';

const base = { hit: true, critical: false, defeated: false, damage: 3 };

describe('shakeOf', () => {
  it('shakes on a critical hit, hardest of all', () => {
    const crit = shakeOf({ ...base, critical: true }, 40);
    expect(crit).not.toBeNull();
    expect(crit!.intensity).toBeGreaterThan(shakeOf({ ...base, defeated: true }, 40)!.intensity);
  });

  it('shakes a little when a blow fells a fighter, or takes a big share of its PV', () => {
    expect(shakeOf({ ...base, defeated: true }, 40)).not.toBeNull();
    expect(shakeOf({ ...base, damage: Math.ceil(40 * HEAVY_BLOW_SHARE) }, 40)).not.toBeNull();
  });

  it('keeps still for an ordinary blow and for a miss', () => {
    expect(shakeOf(base, 40)).toBeNull();
    expect(shakeOf({ ...base, hit: false, critical: false }, 40)).toBeNull();
    // A miss never shakes, whatever the other fields say.
    expect(shakeOf({ hit: false, critical: true, defeated: true, damage: 99 }, 40)).toBeNull();
  });

  it('stays a micro-shake: under one percent of the screen, a fifth of a second at most', () => {
    const crit = shakeOf({ ...base, critical: true }, 40)!;
    expect(crit.intensity).toBeLessThan(0.01);
    expect(crit.duration).toBeLessThanOrEqual(250);
  });
});

describe('statusesOf', () => {
  const none = { zoneEffect: null, inflicted: null } as const;

  it('is empty when the blow left nothing', () => {
    expect(statusesOf(none)).toEqual([]);
  });

  it('names what an on-hit effect left', () => {
    expect(statusesOf({ ...none, inflicted: 'brulure' })).toEqual(['brulure']);
    expect(statusesOf({ ...none, inflicted: 'saignement' })).toEqual(['saignement']);
    expect(statusesOf({ ...none, inflicted: 'ralenti' })).toEqual(['ralenti']);
    expect(statusesOf({ ...none, inflicted: 'etourdi' })).toEqual(['etourdi']);
  });

  it('names what an aimed zone left', () => {
    expect(statusesOf({ ...none, zoneEffect: 'stunned' })).toEqual(['etourdi']);
    expect(statusesOf({ ...none, zoneEffect: 'disarmed' })).toEqual(['desarme']);
    expect(statusesOf({ ...none, zoneEffect: 'slowed' })).toEqual(['ralenti']);
  });

  it('does not repeat a status the zone and the weapon both left, and keeps a stable order', () => {
    expect(statusesOf({ zoneEffect: 'slowed', inflicted: 'ralenti' })).toEqual(['ralenti']);
    expect(statusesOf({ zoneEffect: 'stunned', inflicted: 'brulure' })).toEqual(['brulure', 'etourdi']);
  });

  it('has a distinct colour for every status', () => {
    const colours = Object.values(STATUS_COLORS);
    expect(new Set(colours).size).toBe(colours.length);
  });
});

describe('lingeringColor', () => {
  it('prefers the burn, then the bleeding', () => {
    expect(lingeringColor({ brulure: 2, saignement: 1 })).toBe(STATUS_COLORS.brulure);
    expect(lingeringColor({ brulure: 0, saignement: 1 })).toBe(STATUS_COLORS.saignement);
    expect(lingeringColor({ brulure: 0, saignement: 0 })).toBeNull();
  });
});

describe('recoilOf', () => {
  it('grows with the share of PV the blow takes, between 2 and 8 px', () => {
    expect(recoilOf(1, 100)).toBe(2 + Math.round((0.01 / 0.5) * 6));
    expect(recoilOf(20, 40)).toBe(8);
    expect(recoilOf(100, 40)).toBe(8);
    expect(recoilOf(5, 40)).toBeLessThan(recoilOf(15, 40));
  });

  it('is nothing without damage or without PV to measure by', () => {
    expect(recoilOf(0, 40)).toBe(0);
    expect(recoilOf(5, 0)).toBe(0);
  });
});
