import { describe, expect, it } from 'vitest';
import locations from '../data/locations.json';
import {
  AMBIANCE_LIEUX,
  AMBIANCE_TEXTURES,
  MAX_DENSITY_FACTOR,
  MOTIFS,
  REFERENCE_VIEW_AREA,
  TOUCH_FACTOR,
  aliveCount,
  ambianceOf,
  cssToNumber,
  emitInterval,
  nightFactor,
} from './ambiance';
import { fondOf } from './fonds';

const LOCATIONS = locations as { id: string; place?: string }[];

describe('ambiances.json', () => {
  it('only names places that exist, and motifs that are defined', () => {
    for (const [id, motifs] of Object.entries(AMBIANCE_LIEUX)) {
      expect(LOCATIONS.some((l) => l.id === id), `lieu ${id}`).toBe(true);
      expect(motifs.length, id).toBeGreaterThan(0);
      for (const motif of motifs) expect(MOTIFS[motif], `motif ${motif} (${id})`).toBeDefined();
    }
  });

  it('keeps the effects to open-air places: a painted backdrop, never underground', () => {
    for (const id of Object.keys(AMBIANCE_LIEUX)) {
      const fond = fondOf(id);
      expect(fond, `${id} sans fond peint`).not.toBeNull();
      expect(fond, `${id} est souterrain`).not.toBe('souterrain');
    }
  });

  it('gives every motif sane values', () => {
    for (const [id, m] of Object.entries(MOTIFS)) {
      expect(AMBIANCE_TEXTURES, id).toContain(m.texture);
      expect(m.tint.length, id).toBeGreaterThan(0);
      for (const c of m.tint) expect(c, id).toMatch(/^#[0-9a-f]{6}$/i);
      expect(m.count, id).toBeGreaterThan(0);
      expect(m.count, id).toBeLessThanOrEqual(80);
      expect(m.lifespan[0], id).toBeGreaterThan(0);
      expect(m.lifespan[0], id).toBeLessThanOrEqual(m.lifespan[1]);
      expect(m.speedX[0], id).toBeLessThanOrEqual(m.speedX[1]);
      expect(m.speedY[0], id).toBeLessThanOrEqual(m.speedY[1]);
      expect(m.scale.length, id).toBeGreaterThanOrEqual(2);
      expect(m.alpha.length, id).toBeGreaterThanOrEqual(2);
      for (const a of m.alpha) {
        expect(a, id).toBeGreaterThanOrEqual(0);
        expect(a, id).toBeLessThanOrEqual(1);
      }
      // A particle is born and dies unseen: no pop in, no pop out.
      expect(m.alpha[0], id).toBe(0);
      expect(m.alpha[m.alpha.length - 1], id).toBe(0);
    }
  });

  it('covers the six towns of the roadmap', () => {
    const places = ['canopee', 'ironheart', 'aetherhaven', 'coralia', 'marche-mere', 'khrysos'];
    for (const place of places) {
      const withEffects = LOCATIONS.filter((l) => l.place === place && AMBIANCE_LIEUX[l.id]);
      expect(withEffects.length, place).toBeGreaterThan(0);
    }
  });

  it('puts the matching weather in each town', () => {
    const motifsOf = (id: string) => ambianceOf(id).map((a) => a.id);
    expect(motifsOf('canopee-nacelle')).toContain('spores');
    expect(motifsOf('ironheart-forges')).toEqual(expect.arrayContaining(['suie', 'braises']));
    expect(motifsOf('aetherhaven-quai')).toEqual(expect.arrayContaining(['nuees', 'rafales']));
    expect(motifsOf('coralia-port')).toContain('embruns');
    expect(motifsOf('marche-coeur')).toContain('sable');
    expect(motifsOf('khrysos-portes')).toContain('givre');
  });

  it('has nothing for an interior or an unknown place', () => {
    expect(ambianceOf('canopee-auberge')).toEqual([]);
    expect(ambianceOf('nulle-part')).toEqual([]);
  });
});

describe('density', () => {
  const motif = { count: 20, lifespan: [4000, 6000] as [number, number] };

  it('gives the written count over the reference screen', () => {
    expect(aliveCount(motif, REFERENCE_VIEW_AREA, false)).toBe(20);
  });

  it('thins out when zoomed far out, but never beyond the cap', () => {
    expect(aliveCount(motif, REFERENCE_VIEW_AREA * 2, false)).toBe(40);
    expect(aliveCount(motif, REFERENCE_VIEW_AREA * 20, false)).toBe(20 * MAX_DENSITY_FACTOR);
  });

  it('halves on a touch screen', () => {
    expect(aliveCount(motif, REFERENCE_VIEW_AREA, true)).toBe(Math.round(20 * TOUCH_FACTOR));
  });

  it('emits often enough to keep that many alive (mean life / count)', () => {
    expect(emitInterval(motif, REFERENCE_VIEW_AREA, false)).toBe(250);
    expect(emitInterval(motif, REFERENCE_VIEW_AREA, true)).toBe(500);
  });

  it('never asks for more than one emission per frame', () => {
    expect(emitInterval({ count: 80, lifespan: [100, 100] }, REFERENCE_VIEW_AREA * 3, false)).toBeGreaterThanOrEqual(16);
  });
});

describe('night and colours', () => {
  it('brightens the glowing motifs at night only', () => {
    expect(nightFactor({ nuit: 1.4 }, 'nuit')).toBe(1.4);
    expect(nightFactor({ nuit: 1.4 }, 'matin')).toBe(1);
    expect(nightFactor({}, 'nuit')).toBe(1);
  });

  it('reads a CSS colour', () => {
    expect(cssToNumber('#ff8a3c')).toBe(0xff8a3c);
    expect(cssToNumber('#000000')).toBe(0);
  });
});
