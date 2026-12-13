import Phaser from 'phaser';
import { COLORS } from './theme';

/**
 * Le cadre des panneaux (chantier « game feel », 2026-12-13) : un trait de cuivre, un filet plus fin à l'intérieur,
 * des équerres aux quatre coins et un petit losange de parchemin à chaque angle. Palette du sceau de Cyril
 * (CLAUDE.md §5) ; aucune image, tout est tracé.
 */

export interface Point {
  x: number;
  y: number;
}

export interface Box {
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface FrameGeometry {
  /** The copper line round the panel. */
  outer: Box;
  /** The thinner line inside it. */
  inner: Box;
  /** Four corner brackets, each three points (end, corner, end), on the inner line. */
  brackets: [Point, Point, Point][];
  /** The four corners of the inner line, where the small diamonds sit. */
  corners: Point[];
  /** Half-diagonal of a diamond. */
  diamond: number;
}

/** Pure, for tests: where everything of a frame of this size goes (relative to its top-left corner). */
export function frameGeometry(width: number, height: number, gap = 6, corner = 22): FrameGeometry {
  // A bracket never runs further than a quarter of the shortest side, so a small panel does not get a cross.
  const arm = Math.max(4, Math.min(corner, Math.min(width, height) / 4));
  const inner: Box = { x: gap, y: gap, width: Math.max(0, width - 2 * gap), height: Math.max(0, height - 2 * gap) };
  const left = inner.x;
  const top = inner.y;
  const right = inner.x + inner.width;
  const bottom = inner.y + inner.height;
  return {
    outer: { x: 0, y: 0, width, height },
    inner,
    brackets: [
      [{ x: left, y: top + arm }, { x: left, y: top }, { x: left + arm, y: top }],
      [{ x: right - arm, y: top }, { x: right, y: top }, { x: right, y: top + arm }],
      [{ x: right, y: bottom - arm }, { x: right, y: bottom }, { x: right - arm, y: bottom }],
      [{ x: left + arm, y: bottom }, { x: left, y: bottom }, { x: left, y: bottom - arm }],
    ],
    corners: [
      { x: left, y: top },
      { x: right, y: top },
      { x: right, y: bottom },
      { x: left, y: bottom },
    ],
    diamond: Math.max(2, Math.min(4, gap - 1)),
  };
}

export interface FrameOptions {
  /** Fill of the panel; without it only the lines are drawn (over a panel that already has its fill). */
  fill?: { color: number; alpha: number };
  /** Space between the copper line and the thin line inside it. */
  gap?: number;
  /** Length of the corner brackets. */
  corner?: number;
  depth?: number;
}

/** Draws the frame of a panel whose top-left corner is at (x, y). */
export function addFrame(scene: Phaser.Scene, x: number, y: number, width: number, height: number, options: FrameOptions = {}): Phaser.GameObjects.Graphics {
  const { fill, gap = 6, corner = 22, depth } = options;
  const geometry = frameGeometry(width, height, gap, corner);
  const g = scene.add.graphics({ x, y });
  if (depth !== undefined) g.setDepth(depth);
  if (fill) g.fillStyle(fill.color, fill.alpha).fillRect(0, 0, width, height);
  g.lineStyle(2, COLORS.copper, 0.85).strokeRect(geometry.outer.x, geometry.outer.y, geometry.outer.width, geometry.outer.height);
  g.lineStyle(1, COLORS.copper, 0.4).strokeRect(geometry.inner.x, geometry.inner.y, geometry.inner.width, geometry.inner.height);
  g.lineStyle(3, COLORS.copper, 1);
  for (const [a, b, c] of geometry.brackets) {
    g.beginPath().moveTo(a.x, a.y).lineTo(b.x, b.y).lineTo(c.x, c.y).strokePath();
  }
  g.fillStyle(COLORS.parchment, 0.9);
  const r = geometry.diamond;
  for (const p of geometry.corners) g.fillPoints([new Phaser.Geom.Point(p.x, p.y - r), new Phaser.Geom.Point(p.x + r, p.y), new Phaser.Geom.Point(p.x, p.y + r), new Phaser.Geom.Point(p.x - r, p.y)], true);
  return g;
}

/** A thin rule with a small diamond at its centre: under a title. */
export function addDivider(scene: Phaser.Scene, cx: number, y: number, width = 220): Phaser.GameObjects.Graphics {
  const g = scene.add.graphics({ x: cx, y });
  const half = width / 2;
  g.lineStyle(1, COLORS.copper, 0.9).lineBetween(-half, 0, -10, 0).lineBetween(10, 0, half, 0);
  g.fillStyle(COLORS.copper, 1).fillPoints([new Phaser.Geom.Point(0, -5), new Phaser.Geom.Point(5, 0), new Phaser.Geom.Point(0, 5), new Phaser.Geom.Point(-5, 0)], true);
  g.fillStyle(COLORS.parchment, 0.9).fillCircle(-half, 0, 1.5).fillCircle(half, 0, 1.5);
  return g;
}
