# L'artisanat (jalon 3, étape 7 ; construit le 2026-11-03, validé et mis en ligne par Cyril le 2026-11-03)

Plan : `docs/gdd/jalon-3.md` ; idée validée dans `docs/gdd/jeu-complet.md` (activité 8 : « la forge d'Ironheart, l'herboristerie
de Canopéa »). Code : `src/rules/artisanat.ts`, écran `src/scenes/AtelierScene.ts` ; données : `src/data/recettes.json`.

## Le principe

- **Deux ateliers** : **la forge de l'atelier Cendrefer**, à Ironheart (Ragna : « Qu'as-tu de plus que ton frère ? »,
  puis « Améliorer une arme ou une armure ») ; **les herbes du Comptoir de la Sève**, à Canopéa (Sévane : « D'où viennent
  tes herbes ? », puis « Préparer des remèdes »).
- **Les matières viennent du butin des bêtes** (`docs/gdd/combat.md`) : jusqu'ici elles ne servaient qu'à être vendues.
  Chaque recette coûte aussi quelques Fers.
- **L'écran de l'atelier** : une ligne par recette, ce qu'elle donne, ce qu'il faut (ce qu'on a sur ce qu'il faut),
  et le bouton « Forger » ou « Préparer », grisé tant qu'il manque quelque chose. Une arme ou une armure portée,
  améliorée, reste portée.

## La compétence (chantier 2, 2026-11-03)

Chaque recette demande une compétence (`competence` dans `recettes.json`) : **Artisanat** à la forge, **Médecine** aux
herbes, d'un seuil de 1 à 4 (rang + modificateur d'Intellect). Sans elle, l'hôte fait le travail : **le double des
Fers**, et le bouton devient « Faire forger » ou « Faire préparer ». La ligne de la recette le dit : « Artisanat 3 : tu
as 2, Ragna le fait ».

| Recette | Seuil |
|---|---|
| 10 carreaux · 3 bandages | 1 |
| Dague dentelée · Armure de cuir clouté · 2 baumes de mousse | 2 |
| Épée trempée · Fiole de sève · Sève de Résonance | 3 |
| Cuirasse au cœur de ferraille | 4 |

## Les recettes

| Atelier | Donne | Il faut | Fers | Effet |
|---|---|---|---|---|
| Forge | Épée trempée | une épée longue, 2 crocs de Loup de Rouille | 30 | 1d10 au lieu de 1d8 |
| Forge | Dague dentelée | une dague, 3 dards de Guêpe-Rouille | 15 | 1d6 au lieu de 1d4 |
| Forge | Armure de cuir clouté | une armure de cuir, 2 crocs, une fourrure d'Ours-Mousse | 25 | armure +2 au lieu de +1 |
| Forge | Cuirasse au cœur de ferraille | une cuirasse rivetée, un cœur de ferraille | 50 | armure +4 au lieu de +3 |
| Forge | 10 carreaux d'arbalète | 2 dards de Guêpe-Rouille | 5 | |
| Forge | Lame de mante | une épée trempée, 2 ailes de Mante | 45 | 1d10 +5 (Artisanat 4) |
| Forge | Dague d'abysse | une dague dentelée, 3 crocs d'Abyssal | 35 | 1d8 +2, 2 PA (Artisanat 4) |
| Forge | Maillet de cristal | un marteau de forge, 4 éclats de cristal | 60 | 1d12 +5, la taille du cristal (Artisanat 4) |
| Forge | Arc de Zephyria | un arc, 2 ailes de Mante | 40 | 1d10 +3, portée 7 (Artisanat 4) |
| Herbes | 2 baumes de mousse | une fourrure d'Ours-Mousse | 4 | 12 PV chacun |
| Herbes | Fiole de sève | 2 épines de Rôdeur | 6 | 20 PV |
| Herbes | **Sève de Résonance** | des griffes de Griffe-Sylve, une épine de Rôdeur | 12 | rend 3 Points de Résonance (inventaire : « Boire ») |
| Herbes | 3 bandages | une glande de Gecko-Soudeur | 3 | 8 PV chacun |

Toutes les matières du butin servent à quelque chose.

## Plus tard

La taille des cristaux (la tailleuse du Marché des Cendres) ; des plantes à cueillir sur les routes (le canon en compte
soixante-dix) ; des recettes réservées aux rangs des guildes.

## Recettes de fin de jeu (2026-12-13, branche `claude/chantier-2-fin-de-jeu`)

Quatre recettes de plus à la forge de Ragna, avec les matières des bêtes des chapitres 5 à 8 (aile de Mante, croc d'Abyssal,
éclats de cristal des pilleurs des sables) : voir `docs/gdd/vide-mecanique-5-8.md`.
