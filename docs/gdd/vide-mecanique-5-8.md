# Le vide mécanique des chapitres 5 à 8 — état des lieux et propositions (2026-12-13)

Statut : **état des lieux fait ; propositions « à valider » par Cyril**. Rien n'est construit. Chiffres relevés dans
`src/data/` le 2026-12-13 (sans lire `chapitre-9.md`).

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

## Ordre conseillé

Partie de PC d'abord (la sienne, chapitres 5 à 9) pour savoir **où le vide se sent vraiment** ; puis 1 et 2 ensemble (les
armes et leurs recettes se règlent ensemble), puis 3, puis 4.
