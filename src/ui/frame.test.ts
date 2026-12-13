import { describe, expect, it, vi } from 'vitest';
import { frameGeometry } from './frame';

// The helper imports Phaser only for drawing; the geometry is pure. Phaser needs a browser to load, so the test
// stubs it (the drawing itself is checked on screen).
vi.mock('phaser', () => ({ default: {} }));

describe('frameGeometry', () => {
  it('puts the thin line a gap inside the outer line', () => {
    const g = frameGeometry(400, 200, 6, 22);
    expect(g.outer).toEqual({ x: 0, y: 0, width: 400, height: 200 });
    expect(g.inner).toEqual({ x: 6, y: 6, width: 388, height: 188 });
  });

  it('has four corner brackets, each following the inner line from one side to the next', () => {
    const g = frameGeometry(400, 200, 6, 22);
    expect(g.brackets).toHaveLength(4);
    expect(g.corners).toHaveLength(4);
    g.brackets.forEach(([a, corner, b], i) => {
      expect(corner).toEqual(g.corners[i]);
      // One arm runs along a side, the other along the next one: a right angle.
      const horizontal = (a.y === corner.y ? 1 : 0) + (b.y === corner.y ? 1 : 0);
      const vertical = (a.x === corner.x ? 1 : 0) + (b.x === corner.x ? 1 : 0);
      expect(horizontal).toBe(1);
      expect(vertical).toBe(1);
    });
  });

  it('keeps every bracket inside the frame', () => {
    for (const [w, h] of [[400, 200], [1280, 720], [60, 40]] as const) {
      const g = frameGeometry(w, h, 6, 22);
      for (const point of g.brackets.flat()) {
        expect(point.x).toBeGreaterThanOrEqual(0);
        expect(point.x).toBeLessThanOrEqual(w);
        expect(point.y).toBeGreaterThanOrEqual(0);
        expect(point.y).toBeLessThanOrEqual(h);
      }
    }
  });

  it('shortens the brackets on a small panel so they never cross', () => {
    const g = frameGeometry(60, 40, 6, 22);
    const [a, corner, b] = g.brackets[0];
    const arm = Math.max(Math.abs(a.y - corner.y), Math.abs(b.x - corner.x));
    expect(arm).toBeLessThanOrEqual(40 / 4);
  });

  it('survives a panel smaller than its gap', () => {
    const g = frameGeometry(8, 8, 6, 22);
    expect(g.inner.width).toBe(0);
    expect(g.inner.height).toBe(0);
  });
});
