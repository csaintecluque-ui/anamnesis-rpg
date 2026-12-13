# Le vide mécanique des chapitres 5 à 8 — état des lieux et propositions (2026-12-13)

Statut : **A1, A2 et A3 construits le 2026-12-13 (branche `claude/chantier-2-fin-de-jeu`, pas encore en ligne), noms « à valider »** ;
A4 écartée (voir plus bas) ; B en attente. Chiffres relevés dans `src/data/` le 2026-12-13 (sans lire `chapitre-9.md`).

## Ce que disent les données

| Sujet | Aujourd'hui | Où ça s'arrête |
|---|---|---|
| Armes (`weapons.json`) | 8 : mains nues d3, dague d4, dague dentelée d6, épée longue d8, arc d8, **épée trempée d10, marteau de forge d10, arbalète de Ferros d10** | Le plafond est d10, atteint dès Ironheart (chapitre 3). Rien ne progresse ensuite |
| Artisanat (`recettes.json`) | 9 recettes, 2 ateliers : la forge d'Ironheart (Ragna) et les herbes de Canopéa (Sévane) | Toutes les matières viennent des bêtes des chapitres 1 à 4 (croc de loup, dard de guêpe, fourrure d'ours, cœur de ferraille) |
| Butin des bêtes tardives | mante, pirate de l'air, Ailes Noires, abyssal, pilleur des sables, veuve de grêle : **des Fers seulement** (la mante donne une « aile de mante » que **aucune recette n'emploie**) | La boucle butin → atelier → arme s'arrête au chapitre 4 |
| Contrats (`contrats.json`) | 4 tableaux : Gardebois, Canopéa, Ironheart, Sept-Portes ; 3 périodes × 2 chasses | Rien à Aetherhaven, Coralia, Marche-Mère, Khrysos ; aucune chasse ne met en scène mante, abyssal, pirate ou pilleur des sables |
| Rencontres de route (`rencontres.json`) | 12, toutes en zones `foret` et `lisiere` (carte du monde 1200 × 620) | Les quatre dernières villes n'ont aucun événement de voyage à elles |
| Compagnons (`companions.json`) | 2 : Liane et Boulon | Aucun après le chapitre 4 |

Autres constats : les ennemis des chapitres 5 à 8 frappent d6 à d8 et ont 15 à 26 PV (la veuve de grêle : 26 PV, 90 XP) ;
les combats fixes du chapitre 7 et de la finale (`quai-sept-2` à `4`) réutilisent les mêmes ennemis en plus grand nombre.

## Propositions (toutes « à valider »)

**A. Sans nouveau système (la feuille de route l'autorise : elles ne font que remplir ce qui existe)**

1. **Armes de fin de jeu : 4 à 6, d10 à d12.** Données seulement (`weapons.json`, `items.json`, vendeurs ou butin).
   Une par grande ville tardive, avec un rôle net (une rapide à coût réduit en PA, une lourde, une à distance, une de
   Récit si le système le permet). **Les noms et l'histoire de chacune sont du lore : à toi de les choisir ou de
   les valider.**
2. **Recettes de fin de jeu** dans la forge et les herbes **déjà là**, avec les matières des bêtes tardives (aile de
   mante, etc.). Les butins tardifs reçoivent une matière en plus des Fers.
3. **Tableaux de contrats** à Aetherhaven, Coralia, Marche-Mère, Khrysos : même format que `tableaux`, des chasses avec
   les ennemis de leur région, une période de plus (4) pour la montée en puissance.
4. **Rencontres de route** pour le sud-ouest (Zephyria), le désert et le nord glacé : même format que `rencontres.json`,
   avec les ennemis et les gens déjà dans le jeu.

**B. Demandent un nouveau système ou du canon : on ne les fait pas sans ton feu vert**

5. **Taille du cristal** (nouvel atelier). La feuille de route interdit un nouveau système avant les chantiers 0 à 6.
   Variante légère : une **recette de plus à la forge**, sans atelier nouveau.
6. **Compagnons tardifs.** Ce sont des personnages : noms, histoire, voix = canon. Je propose de n'en construire aucun
   sans ta décision ; en attendant, Liane et Boulon peuvent réagir dans les villes tardives (chantier 4 de la feuille de
   route, déjà prévu).

## Ce qui a été construit (2026-12-13, Cyril : « Je construis A1 à A4 maintenant », noms laissés à Claude)

**A1 — six armes** (`weapons.json`, `items.json` ; dé + bonus de l'arme, comme `docs/gdd/combat.md`). Les noms et les
phrases sont des **propositions « à valider »** (`docs/univers/propositions.md`).

| Arme | Profil | Comment l'avoir |
|---|---|---|
| Dague d'abysse | 1d8 +2, **2 PA** (la lignée rapide : dague, dentelée, abysse) | forge : dague dentelée + 3 crocs d'Abyssal, 35 Fers, Artisanat 4 |
| Lame de mante | 1d10 +5, 3 PA | forge : épée trempée + 2 ailes de Mante, 45 Fers, Artisanat 4 |
| Lame de givre | 1d12 +4, 3 PA | achat à Khrysos chez Brodd Facettier, 260 Fers |
| Maillet de cristal | 1d12 +5, 3 PA, **la plus forte** | forge (« la taille du cristal ») : marteau de forge + 4 éclats de cristal, 60 Fers, Artisanat 4 |
| Arc de Zephyria | 1d10 +3, portée 7 (flèches) | forge : arc + 2 ailes de Mante, 40 Fers, Artisanat 4 |
| Arbalète de la Veuve | 1d12 +3, portée 6 (carreaux) | butin certain de la Veuve Grêle (le raid du quai d'Aetherhaven) |

Pour mémoire, avant : épée trempée 1d10 +3, marteau 1d10 +4, arbalète de Ferros 1d10 +2, arc 1d8 +1.

**A2 — butins et recettes.** Les crocs d'Abyssal (60 %) et les éclats de cristal des pilleurs des sables (35 %) deviennent
des matières ; l'aile de Mante (60 %, qui n'avait pas d'usage) sert à deux recettes. Toutes à la forge de Ragna (Ironheart),
sans atelier nouveau : la « taille du cristal » est la recette du maillet. Le seuil d'Artisanat reste dans 1 à 4.

**A3 — quatre tableaux** : le panneau du Quai (Aetherhaven), le panneau du Grand Port (Coralia), le poteau du Camp
(Marche-Mère), le panneau des Portes de Glace (Khrysos), sur une case libre près de l'entrée de chaque lieu. Comme ces villes
n'ont **aucune voie endormie**, leur tableau n'offre que **le pli** (`sansVoie` dans `contrats.json`) : porter une lettre
entre les huit tableaux, une ville connue à la fois, jusqu'à 60 Fers environ de la carte. Pas de recherche ni de chasse.

**A4 — écartée telle qu'elle était posée.** Les rencontres de route (`rencontres.json`) ne se tirent que **sur la carte
quand on marche** ; or Aetherhaven, Coralia, Marche-Mère et Khrysos ne se rejoignent qu'**en traversée** (dirigeable,
navire, caravane, train), qui ne marche nulle part. Il faudrait un petit système neuf : **une rencontre pendant la
traversée** (un raid de pirates en dirigeable, des pilleurs dans la caravane), avec des lieux de combat (il n'y a que
trois cartes de route forestière) : **à décider avec toi** (question 1 ci-dessous).

## Questions ouvertes pour Cyril

1. **Rencontres de traversée** (A4) : on les construit (nouveau mécanisme et deux ou trois petites cartes), ou on s'en passe ?
   *Recommandation : plus tard, après ton test sur PC.*
2. **Chasses et recherches dans les villes lointaines** : il faudrait des voies endormies dans ces régions (cartes à dessiner).
   *Recommandation : non pour l'instant ; le pli suffit à faire voyager.*
3. **Les noms** des six armes et les quatre tableaux (« le poteau du Camp »…) : à corriger dans ton Notion si besoin.
4. **L'équilibre** : ces armes se règlent en jouant ; dis-moi si le maillet est trop fort ou la dague d'abysse trop rapide.

## Ordre conseillé

Partie de PC d'abord (la sienne, chapitres 5 à 9) pour savoir **où le vide se sent vraiment** ; puis 1 et 2 ensemble (les
armes et leurs recettes se règlent ensemble), puis 3, puis 4.
