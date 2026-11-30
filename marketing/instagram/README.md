# Instagram : le compte et le premier post

Tout ce qu'il faut pour ouvrir le compte Instagram de Frigo vide et publier le premier post,
le lundi 30 novembre 2026. Les images sont dans `images/` et se redessinent avec :

```sh
node marketing/instagram/render.mjs     # Playwright et Chromium installés
```

| Fichier | Usage | Taille |
|---|---|---|
| `images/profil-frigo.png` | la photo de profil conseillée : le frigo de l'icône, fond bleu | 1080 × 1080 |
| `images/profil-ouvert.png`, `profil-bandeaux.png` | deux autres photos de profil, au choix | 1080 × 1080 |
| `images/post-1.png` … `post-6.png` | le premier post, un carrousel en 4:5 | 1080 × 1350 |

## 1. Créer le compte (5 minutes, depuis le téléphone)

Instagram demande une vérification par SMS ou e-mail et un captcha : la création se fait à la
main, dans l'app Instagram.

1. **S'inscrire** avec une adresse dédiée au projet (pas une adresse perso).
2. **Nom d'utilisateur**, dans cet ordre de préférence (le premier libre) :
   `frigovide.app` · `frigo.vide` · `frigovide_app` · `lefrigovide`
3. **Nom affiché** : `Frigo vide · recettes anti-gaspi` (le nom affiché est cherché par
   Instagram : les mots « recettes » et « anti-gaspi » aident à être trouvé).
4. **Photo de profil** : `images/profil-frigo.png`. C'est la plus lisible en petit et la même
   silhouette que l'icône de l'app. Les deux autres sont `profil-ouvert.png` (le frigo ouvert
   sur fond jaune) et `profil-bandeaux.png` (l'anneau aux cinq couleurs du site). Toutes sont
   dessinées pour le rond d'Instagram : rien d'important n'est coupé dans les coins.
5. **Passer en compte professionnel** : Paramètres → Type de compte et outils → Passer à un
   compte professionnel → catégorie **Application** (statistiques gratuites, et nécessaire
   plus tard pour publier automatiquement par l'API).
6. **Bio** (150 caractères au plus, celle-ci en fait 136) :

   ```
   🧊 Le frigo est vide ? Pas l'assiette.
   🍳 Une recette par jour avec ce qu'il reste
   ♻️ Anti-gaspi · 0 course
   📲 Bientôt sur l'App Store ↓
   ```

7. **Lien** : `https://maxlestage.github.io/ASSIET/`

## 2. Le premier post

Nouveau post → choisir les six images **dans l'ordre** (`post-1` à `post-6`) → format
**4:5** (l'icône de recadrage en bas à gauche, sinon Instagram coupe en carré).

**Légende** :

```
Le frigo est vide ? Pas l'assiette. 🧊🍽️

Premier post ! Ici, chaque jour, on ouvre un vrai frigo, on note ce qu'il reste,
et notre app trouve LA recette à faire avec, celle où il manque le moins de choses.

Ce lundi : poulet, riz, oignon, ail, tomates.
👉 Verdict : un congee au poulet, le porridge de riz chinois qui réchauffe en novembre.
6 ingrédients sur 9 déjà là, il manque juste du gingembre et de la coriandre.

🍲 LA RECETTE (2 bols, 50 min)
• 225 g de poulet en lamelles
• 100 g de riz blanc
• 2 L d'eau
• 1 c. à soupe d'oignon finement émincé
• 1 morceau de gingembre frais (5 cm)
• sel, poivre blanc, coriandre (facultatif)

1. Mariner le poulet avec sel, poivre et 1 c. à café de jus de gingembre (râpé puis pressé).
2. Rincer le riz 2 ou 3 fois, l'égoutter.
3. Cuire le riz dans l'eau : à feu vif jusqu'à l'ébullition, puis 25 min à feu doux en remuant.
4. Ajouter le poulet, 10 min à feu doux.
5. Finir avec l'oignon, le gingembre en lamelles, sel, poivre. Coriandre sur le dessus.

📌 Enregistrez le post pour l'avoir sous la main ce soir.

Et chez vous, il reste quoi dans le frigo ? Dites-le en commentaire : la recette
de demain, c'est peut-être la vôtre 👇

📲 Frigo vide arrive bientôt sur l'App Store, le lien est en bio.

#antigaspi #recettefacile #fondsdefrigo #zerogaspillage #cuisinemaison
#idéerecette #recettedujour #congee #poulet #frigovide
```

- **Texte alternatif** (Paramètres avancés → Accessibilité, une image à la fois) :
  1. « Frigo vide : le frigo est vide ? Pas l'assiette. Un frigo dessiné, premier post. »
  2. « Ce matin dans le frigo : poulet, riz, oignon, ail, tomates. »
  3. « La recette du jour : congee au poulet, 6 ingrédients sur 9 déjà là, environ 50 minutes. »
  4. « Les ingrédients pour 2 bols : poulet, riz, oignon, eau, sel, poivre ; à acheter : gingembre, coriandre. »
  5. « La recette en 5 étapes : mariner le poulet, rincer le riz, le cuire 25 minutes, ajouter le poulet, finir avec l'oignon et le gingembre. »
  6. « Notez ce qu'il reste, l'app cherche, elle propose la meilleure recette. Lien en bio. »
- **Lieu** : aucun. **Musique** : aucune (les carrousels avec musique passent moins bien
  dans le fil des non-abonnés).
- **Heure** : entre 18 h et 19 h 30, quand on se demande quoi faire à dîner.
- **Juste après** : répondre soi-même en premier commentaire, pour lancer la conversation :
  « Chez nous demain matin : 3 œufs, un reste de pâtes et un poivron. Paris ouverts 👀 »

## La recette

**Congee au poulet**, pour 2 bols, environ 50 minutes (10 de préparation, 35 de cuisson
douce). Le congee est un porridge de riz chinois : le riz cuit longtemps dans beaucoup d'eau
jusqu'à devenir crémeux.

| Quantité | Ingrédient | Dans le frigo ? |
|---|---|---|
| 225 g | poulet (blanc ou haut de cuisse), en fines lamelles | oui |
| 100 g | riz blanc | oui |
| 2 L | eau | oui |
| 1 c. à soupe | oignon vert ou oignon, finement émincé | oui |
| 1 pincée | sel et poivre blanc (ou noir) | oui, le placard |
| 1 c. à café | jus de gingembre : un morceau râpé, puis pressé dans la main | à acheter |
| 1 c. à café | gingembre frais en fines lamelles | à acheter |
| 1 petit bouquet | coriandre fraîche | à acheter, facultatif |

1. **Mariner le poulet** : dans un bol, le poulet, une pincée de sel, de poivre et le jus de
   gingembre. Bien mélanger, laisser de côté.
2. **Rincer le riz** deux ou trois fois dans une casserole, puis l'égoutter.
3. **Cuire le riz** : verser les 2 L d'eau, porter à ébullition à feu vif, puis baisser à feu
   doux pendant 20 à 25 minutes, en remuant toutes les 8 à 10 minutes. Si c'est trop épais,
   ajouter un peu d'eau.
4. **Ajouter le poulet** mariné, et laisser 10 minutes de plus à feu doux.
5. **Finir** : l'oignon, le gingembre en lamelles, une pincée de sel et de poivre ; remuer
   10 secondes. Servir dans des bols, la coriandre sur le dessus.

L'app estime le temps à 1 h 35 ; en suivant les étapes, c'est plutôt une cinquantaine de
minutes. C'est le temps du post.

## D'où vient la recette

C'est la première que propose l'app pour le frigo d'exemple du dépôt (`frigo.txt`), traduite
et convertie en grammes et en litres depuis
[Chicken Congee](https://www.themealdb.com/meal/52956) sur TheMealDB (source : sueandgambo.com) :

```sh
frigo -f frigo.txt -n 3
```

Les recettes viennent de [TheMealDB](https://www.themealdb.com/) ; le bol du post est dessiné,
pas une photo de TheMealDB, pour ne pas republier une image dont on n'a pas les droits.
