import { describe, expect, it } from 'vitest';
import enemyData from '../data/enemies.json';
import itemData from '../data/items.json';
import npcData from '../data/npcs.json';
import recetteData from '../data/recettes.json';
import weaponData from '../data/weapons.json';
import { createNewGame } from '../state/gameState';
import { offers, TABLEAUX } from './contrats';
import { testCharacter } from './questTestKit';

/** Le chantier 2 (docs/gdd/vide-mecanique-5-8.md) : les armes, les recettes et les tableaux de la fin de jeu. */
interface Weapon { id: string; name: string; skill: string; range: number; damage: { count: number; sides: number }; munition?: string; apCost?: number; bonus?: number }
const WEAPONS = weaponData as Weapon[];
const ITEMS = itemData as { id: string; slot?: string; price?: number }[];
const RECETTES = recetteData as { id: string; produit: { item: string }; ingredients: { item: string; count: number }[]; fers: number }[];
const ENEMIES = enemyData as { id: string; butin?: { item?: string }[] }[];
const NPCS = npcData as { sells?: string[] }[];

const LATE = ['dague-abysse', 'lame-mante', 'lame-givre', 'maillet-cristal', 'arc-zephyr', 'arbalete-veuve'];
const average = (w: Weapon) => (w.damage.sides + 1) / 2 * w.damage.count + (w.bonus ?? 0);
const weapon = (id: string) => WEAPONS.find((w) => w.id === id)!;

const sold = new Set(NPCS.flatMap((n) => n.sells ?? []));
const looted = new Set(ENEMIES.flatMap((e) => (e.butin ?? []).flatMap((l) => (l.item ? [l.item] : []))));
const crafted = new Set(RECETTES.map((r) => r.produit.item));
const obtainable = (id: string) => sold.has(id) || looted.has(id) || crafted.has(id);

describe('the weapons of the end of the game', () => {
  it('each is an item to hold, with its profile, and a way to get it', () => {
    for (const id of LATE) {
      const item = ITEMS.find((i) => i.id === id);
      expect(item?.slot, id).toBe('main');
      expect(item?.price, id).toBeGreaterThan(100);
      expect(weapon(id), id).toBeDefined();
      expect(obtainable(id), `${id} : ni vendue, ni en butin, ni forgée`).toBe(true);
    }
    // Every weapon profile has its item (but the bare hands), and a shooting weapon its ammunition.
    for (const w of WEAPONS) {
      if (w.id !== 'mains-nues') expect(ITEMS.some((i) => i.id === w.id), w.id).toBe(true);
      if (w.munition) expect(ITEMS.some((i) => i.id === w.munition), w.id).toBe(true);
    }
  });

  it('beat what the first four chapters give, each in its own line', () => {
    const best = Math.max(...['epee-trempee', 'marteau-forge', 'arbalete-ferros', 'arc'].map((id) => average(weapon(id))));
    const line: Record<string, string> = { 'lame-mante': 'epee-trempee', 'lame-givre': 'epee-trempee', 'maillet-cristal': 'marteau-forge', 'arc-zephyr': 'arc', 'arbalete-veuve': 'arbalete-ferros' };
    for (const [id, from] of Object.entries(line)) expect(average(weapon(id)), id).toBeGreaterThan(average(weapon(from)));
    expect(average(weapon('maillet-cristal'))).toBeGreaterThan(best);
    // The quick line stays quick and does not become the best weapon of the game.
    expect(weapon('dague-abysse').apCost).toBe(2);
    expect(average(weapon('dague-abysse'))).toBeGreaterThan(average(weapon('dague-dentelee')));
    expect(average(weapon('dague-abysse'))).toBeLessThan(average(weapon('lame-mante')));
    // A late weapon never costs fewer Points of Action than the line it comes from, except the quick one.
    for (const id of ['lame-mante', 'lame-givre', 'maillet-cristal', 'arc-zephyr', 'arbalete-veuve']) expect(weapon(id).apCost ?? 3, id).toBe(3);
  });

  it('are forged from a weapon of the line and materials that a beast gives', () => {
    const late = RECETTES.filter((r) => ['lame-mante', 'dague-abysse', 'maillet-cristal', 'arc-zephyr'].includes(r.id));
    expect(late).toHaveLength(4);
    for (const r of late) {
      const [base, ...materials] = r.ingredients;
      expect(WEAPONS.some((w) => w.id === base.item), `${r.id} : ${base.item} n’est pas une arme`).toBe(true);
      expect(average(weapon(r.produit.item)), r.id).toBeGreaterThan(average(weapon(base.item)));
      for (const m of materials) expect(looted.has(m.item), `${r.id} : ${m.item} n’est le butin d’aucune bête`).toBe(true);
      expect(r.fers).toBeGreaterThan(30);
    }
  });

  it('turn every material of the late beasts into something', () => {
    const used = new Set(RECETTES.flatMap((r) => r.ingredients.map((i) => i.item)));
    for (const id of ['aile-mante', 'croc-abyssal', 'eclats-cristal']) expect(used.has(id), id).toBe(true);
  });
});

describe('the boards of the far towns', () => {
  const known = (...flags: string[]) => {
    const state = createNewGame(testCharacter());
    for (const f of flags) state.flags[f] = true;
    return state;
  };

  it('offer a letter only, to a town the hero knows, never to themselves', () => {
    const far = TABLEAUX.filter((t) => t.sansVoie);
    expect(far.map((t) => t.id)).toEqual(['aetherhaven', 'coralia', 'marche-mere', 'khrysos']);
    const state = known('connait-aetherhaven', 'connait-coralia', 'connait-marche-mere', 'connait-khrysos');
    for (const t of far) {
      const seen = new Set<string>();
      for (let period = 0; period < 40; period++) {
        state.time.day = 1 + 3 * period;
        const list = offers(state, t.id);
        expect(list.map((c) => c.kind), t.id).toEqual(['pli']);
        expect(list[0].cible).not.toBe(t.id);
        seen.add(list[0].cible);
      }
      expect(seen.size, t.id).toBeGreaterThan(2);
    }
  });

  it('are written to from the relays once the town is known, and not before', () => {
    const before = known();
    const targets = (state: ReturnType<typeof known>) => {
      const out = new Set<string>();
      for (let period = 0; period < 60; period++) {
        state.time.day = 1 + 3 * period;
        for (const c of offers(state, 'gardebois')) if (c.kind === 'pli') out.add(c.cible);
      }
      return out;
    };
    expect(targets(before).has('khrysos')).toBe(false);
    expect(targets(known('connait-khrysos', 'connait-aetherhaven')).has('khrysos')).toBe(true);
    expect(targets(known('connait-aetherhaven')).has('aetherhaven')).toBe(true);
  });
});
