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
| `images/post-1.png` … `post-4.png` | le premier post, un carrousel en 4:5 | 1080 × 1350 |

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

Nouveau post → choisir les quatre images **dans l'ordre** (`post-1` à `post-4`) → format
**4:5** (l'icône de recadrage en bas à gauche, sinon Instagram coupe en carré).

**Légende** :

```
Le frigo est vide ? Pas l'assiette. 🧊🍽️

Premier post ! Ici, chaque jour, on ouvre un vrai frigo, on note ce qu'il reste,
et notre app trouve LA recette à faire avec, celle où il manque le moins de choses.

Ce lundi : poulet, riz, oignon, ail, tomates.
👉 Verdict : un congee au poulet, le porridge de riz chinois qui réchauffe en novembre.
6 ingrédients sur 9 déjà là, il manque juste du gingembre et de la coriandre.

Et chez vous, il reste quoi dans le frigo ? Dites-le en commentaire : la recette
de demain, c'est peut-être la vôtre 👇

📲 Frigo vide arrive bientôt sur l'App Store, le lien est en bio.

#antigaspi #recettefacile #fondsdefrigo #zerogaspillage #cuisinemaison
#idéerecette #recettedujour #congee #poulet #frigovide
```

- **Texte alternatif** (Paramètres avancés → Accessibilité, une image à la fois) :
  1. « Frigo vide : le frigo est vide ? Pas l'assiette. Un frigo dessiné, premier post. »
  2. « Ce matin dans le frigo : poulet, riz, oignon, ail, tomates. »
  3. « La recette du jour : congee au poulet, 6 ingrédients sur 9 déjà là, environ 1 h 30. »
  4. « Notez ce qu'il reste, l'app cherche, elle propose la meilleure recette. Lien en bio. »
- **Lieu** : aucun. **Musique** : aucune (les carrousels avec musique passent moins bien
  dans le fil des non-abonnés).
- **Heure** : entre 18 h et 19 h 30, quand on se demande quoi faire à dîner.
- **Juste après** : répondre soi-même en premier commentaire, pour lancer la conversation :
  « Chez nous demain matin : 3 œufs, un reste de pâtes et un poivron. Paris ouverts 👀 »

## D'où vient la recette

C'est la première que propose l'app pour le frigo d'exemple du dépôt (`frigo.txt`) :

```sh
frigo -f frigo.txt -n 3
```

Les recettes viennent de [TheMealDB](https://www.themealdb.com/) ; le bol du post est dessiné,
pas une photo de TheMealDB, pour ne pas republier une image dont on n'a pas les droits.
