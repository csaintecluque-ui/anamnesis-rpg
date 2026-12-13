import ambianceData from '../data/ambiances.json';

/**
 * Effets d'ambiance des lieux en plein air (chantier « game feel », 2026-12-13) : des particules légères (spores à
 * Canopéa, suie à Ironheart, nuées à Aetherhaven, embruns à Coralia, sable à Marche-Mère, givre à Khrysos).
 * Tout est piloté par `src/data/ambiances.json` ; ce fichier ne contient aucune dépendance à Phaser (testable seul),
 * le dessin est dans `src/scenes/Ambiance.ts`.
 */

/** The shapes drawn by code for the particles (src/scenes/Ambiance.ts). */
export type AmbianceTexture = 'lueur' | 'flocon' | 'volute' | 'trait' | 'goutte' | 'grain' | 'etoile';

export const AMBIANCE_TEXTURES: readonly AmbianceTexture[] = ['lueur', 'flocon', 'volute', 'trait', 'goutte', 'grain', 'etoile'];

export interface AmbianceMotif {
  texture: AmbianceTexture;
  /** CSS colours, taken in turn by the particles. */
  tint: string[];
  /** Light that adds up (glow) rather than paint that covers. */
  additive?: boolean;
  /** Over the veil of the moment (so it keeps shining at night), rather than under it. */
  above?: boolean;
  /** About how many particles are alive at once over a reference screen. */
  count: number;
  /** Life of a particle in ms: [shortest, longest]. */
  lifespan: [number, number];
  /** World units per second: [min, max]. */
  speedX: [number, number];
  speedY: [number, number];
  gravityY?: number;
  /** Scale over the life of a particle (interpolated through the values). */
  scale: number[];
  /** Opacity over the life of a particle (interpolated through the values). */
  alpha: number[];
  /** Opacity factor at night, when the glow should show more. */
  nuit?: number;
}

interface AmbianceFile {
  motifs: Record<string, AmbianceMotif>;
  lieux: Record<string, string[]>;
}

const FILE = ambianceData as unknown as AmbianceFile;

export const MOTIFS: Record<string, AmbianceMotif> = FILE.motifs;
export const AMBIANCE_LIEUX: Record<string, string[]> = FILE.lieux;

/** The motifs of a location (none for an interior or a place without effects). */
export function ambianceOf(locationId: string): { id: string; motif: AmbianceMotif }[] {
  return (AMBIANCE_LIEUX[locationId] ?? []).flatMap((id) => (MOTIFS[id] ? [{ id, motif: MOTIFS[id] }] : []));
}

/** The screen the counts are given for: the map at its usual zoom (1.5 on 1280 × 720). */
export const REFERENCE_VIEW_AREA = (1280 / 1.5) * (720 / 1.5);

/** Zoomed far out the view is several screens wide: particles thin out, but never past this many times the count. */
export const MAX_DENSITY_FACTOR = 3;

/** On a touch screen (and a phone's battery) the effects are halved. */
export const TOUCH_FACTOR = 0.5;

/** The number of particles alive at once over a view of this area (world units²). */
export function aliveCount(motif: Pick<AmbianceMotif, 'count'>, viewArea: number, touch: boolean): number {
  const density = Math.min(MAX_DENSITY_FACTOR, Math.max(0.25, viewArea / REFERENCE_VIEW_AREA));
  return Math.max(1, Math.round(motif.count * density * (touch ? TOUCH_FACTOR : 1)));
}

/** Milliseconds between two emissions that keep `aliveCount` particles alive (a particle lives the mean lifespan). */
export function emitInterval(motif: Pick<AmbianceMotif, 'count' | 'lifespan'>, viewArea: number, touch: boolean): number {
  const mean = (motif.lifespan[0] + motif.lifespan[1]) / 2;
  return Math.max(16, Math.round(mean / aliveCount(motif, viewArea, touch)));
}

/** The opacity factor of a motif at this moment of the day (the glow shows more at night). */
export function nightFactor(motif: Pick<AmbianceMotif, 'nuit'>, moment: string): number {
  return moment === 'nuit' ? (motif.nuit ?? 1) : 1;
}

/** « #rrggbb » to the number Phaser wants. */
export function cssToNumber(css: string): number {
  return Number.parseInt(css.replace('#', ''), 16);
}
