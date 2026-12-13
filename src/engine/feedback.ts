import type { AttackResult } from '../rules/combat';

/**
 * Retours de combat (chantier « game feel », 2026-12-13) : ce que l'écran fait quand un coup porte (éclair, recul,
 * secousse) et la couleur de chaque statut. Pur (aucune dépendance à Phaser) pour être testé ; le dessin est dans
 * `src/scenes/CombatScene.ts`. Les nombres flottants (dégâts, soins) existaient déjà.
 */

export type StatusKey = 'brulure' | 'saignement' | 'ralenti' | 'etourdi' | 'desarme';

/** The colour a fighter takes for a moment when it suffers a status (the palette of the game's own colours). */
export const STATUS_COLORS: Record<StatusKey, number> = {
  brulure: 0xff8a3c,
  saignement: 0xc0392b,
  ralenti: 0x7aa8ff,
  etourdi: 0xffe066,
  desarme: 0xbfb5a5,
};

/** White, at the instant of a blow. */
export const HIT_FLASH = 0xffffff;
/** A healed fighter greens for a moment (the colour of the « +n » that rises above it). */
export const HEAL_FLASH = 0x9fe0a0;

/** How long the white flash lasts, and then each colour that follows (ms). */
export const FLASH_WHITE_MS = 70;
export const FLASH_COLOR_MS = 220;

/** A blow this share of the target's PV or more shakes the screen a little, even without a critical. */
export const HEAVY_BLOW_SHARE = 0.4;

/** The statuses a blow has just left, in a stable order, without repeats (a zone effect and an on-hit effect can match). */
export function statusesOf(result: Pick<AttackResult, 'zoneEffect' | 'inflicted'>): StatusKey[] {
  const found: StatusKey[] = [];
  const add = (key: StatusKey | null): void => {
    if (key && !found.includes(key)) found.push(key);
  };
  add(result.inflicted === 'brulure' ? 'brulure' : null);
  add(result.inflicted === 'saignement' ? 'saignement' : null);
  add(result.zoneEffect === 'slowed' || result.inflicted === 'ralenti' ? 'ralenti' : null);
  add(result.zoneEffect === 'stunned' || result.inflicted === 'etourdi' ? 'etourdi' : null);
  add(result.zoneEffect === 'disarmed' ? 'desarme' : null);
  return found;
}

/** The colour of what hurts a fighter at the start of its turn: the burn first, else the bleeding. */
export function lingeringColor(taken: { brulure: number; saignement: number }): number | null {
  if (taken.brulure > 0) return STATUS_COLORS.brulure;
  if (taken.saignement > 0) return STATUS_COLORS.saignement;
  return null;
}

/** The screen shake of a blow, or null for an ordinary one (« micro-secousse sur coup critique »). */
export function shakeOf(
  result: Pick<AttackResult, 'hit' | 'critical' | 'defeated' | 'damage'>,
  targetMaxHp: number,
): { duration: number; intensity: number } | null {
  if (!result.hit) return null;
  if (result.critical) return { duration: 200, intensity: 0.005 };
  if (result.defeated) return { duration: 140, intensity: 0.003 };
  if (targetMaxHp > 0 && result.damage / targetMaxHp >= HEAVY_BLOW_SHARE) return { duration: 110, intensity: 0.0025 };
  return null;
}

/** How far a struck fighter is pushed back, in px: 2 for a scratch, 8 for a blow that takes half its PV. */
export function recoilOf(damage: number, targetMaxHp: number): number {
  if (damage <= 0 || targetMaxHp <= 0) return 0;
  const share = Math.min(1, damage / targetMaxHp);
  return Math.round(2 + Math.min(1, share / 0.5) * 6);
}
