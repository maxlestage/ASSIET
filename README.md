# 🧊 Frigo vide

**Le frigo est vide ? Pas l'assiette.** Frigo vide lit la liste des ingrédients qu'il vous
reste, interroge [TheMealDB](https://www.themealdb.com/) (gratuit, sans clé), garde les
recettes que vous pouvez faire avec, et vous donne la meilleure : celle où il manque le
moins de choses, qui utilise le plus votre frigo, et la plus rapide à préparer.

| Partie | Dossier | Technologies |
|---|---|---|
| Le cœur | `crates/frigo-core` | Rust 2024, tokio, reqwest 0.13, serde |
| La CLI et la TUI | `crates/frigo` | clap 4.6, ratatui 0.30, crossterm 0.29, color-eyre |
| La vitrine de l'app | `site/` | [Paquets](https://github.com/maxlestage/Paquets), un îlot WebAssembly, design 2D plat et coloré |
| L'app iPhone | `ios/` | Swift 6.3 (Xcode 26), SwiftUI (iOS 26), SwiftData, Swift Testing, XcodeGen |

## La CLI

```sh
cargo install --git https://github.com/maxlestage/ASSIET frigo --locked
```

```sh
frigo poulet riz oignon               # la meilleure recette, en couleurs
frigo "pomme de terre" œufs -t 30     # au plus 30 minutes
frigo -f frigo.txt --strict           # rien à acheter (le fichier : un ingrédient par ligne)
echo "lait, oeufs, farine" | frigo --json | jq '.[0].meal.name'
frigo --tui                           # l'interface plein écran (aussi sans arguments)
```

| Option | Rôle |
|---|---|
| `-f, --fichier <FICHIER>` | une liste d'ingrédients (`-` : l'entrée standard) ; sans ingrédients, `frigo.txt` est lu s'il existe |
| `-s, --strict` | seulement les recettes faisables sans rien acheter |
| `--sans-placard` | le sel, le poivre, l'huile, l'eau et le sucre ne sont plus considérés comme acquis |
| `-m, --manque <N>` | au plus N ingrédients manquants |
| `-t, --temps <MINUTES>` | au plus N minutes (estimées) |
| `-c, --categorie`, `-a, --cuisine` | `Chicken`, `Vegetarian`…, `French`, `Italian`… |
| `-n, --nombre <N>` | le nombre de recettes affichées (5) |
| `--json`, `--sans-couleur` | pour les scripts (`NO_COLOR` est respecté) |
| `--api <URL>` | une autre adresse de l'API (`FRIGO_API`) |

Les ingrédients s'écrivent en français ou en anglais : « poulet », « œufs », « pommes de
terre » deviennent `chicken`, `egg`, `potato`. Un ingrédient de plusieurs mots s'écrit entre
guillemets ou avec des virgules.

### La TUI

`frigo --tui` : le frigo en haut (tapez, `Entrée` pour chercher), les recettes à gauche, la
recette choisie à droite, empilées sur un terminal étroit. `Tab` change de zone, `↑ ↓`
choisit, `s` bascule le mode strict, `p` le placard, `r` relance, `q` quitte.

## Comment ça marche

```
liste d'ingrédients ──► normalisation (français → anglais, pluriels, accents)
                         │
                         ▼
        filter.php?i=<ingrédient>  ×N, en parallèle (tokio + reqwest)
                         │  les recettes trouvées le plus souvent
                         ▼
        lookup.php?i=<id>  ×30 au plus, en parallèle
                         │  JSON → structs (serde), strIngredient1…20 lus dynamiquement
                         ▼
        classement : ingrédients manquants ▸ frigo le mieux utilisé ▸ temps estimé
                         │
                         ▼
        console · TUI · JSON · app iOS
```

- TheMealDB ne cherche que par **un** ingrédient à la fois : chaque ingrédient du frigo est
  cherché, puis les recettes trouvées par le plus d'ingrédients sont lues en détail.
- Deux ingrédients sont « les mêmes » quand les mots de l'un sont tous dans l'autre :
  `chicken` couvre `chicken breasts`, `ail` couvre `minced garlic`, mais `egg` ne couvre pas
  `eggplant`.
- TheMealDB ne donne pas de temps de préparation : il est lu dans les instructions
  (« bake 35 minutes », « simmer 1 1/2 hours », « cook 15-20 minutes »), plus une minute et
  demie par ingrédient.

## Le site

La vitrine de l'app iPhone, écrite avec [Paquets](https://github.com/maxlestage/Paquets) : la
page est rendue par le serveur (lisible sans JavaScript), et ne fait rien elle-même — tout se
passe dans l'app. Un style plat en 2D, très coloré (bordures épaisses, ombres décalées) : un
frigo dessiné qui s'ouvre quand on le touche (un îlot Rust compilé en WebAssembly), des
bandeaux qui défilent, les trois écrans de l'app dessinés à plat, les fonctionnalités, des
chiffres, le placard, une semaine de repas, l'anti-gaspi, les cuisines du monde, la
confidentialité, l'architecture, les tarifs (Gratuit et Premium), les questions fréquentes, l'annonce de l'App Store, une
carte de partage et un pied de page complet. En trois langues : le français à la racine,
l'anglais sous `/en/` et l'espagnol sous `/es/` (`site/src/i18n.rs`, un sélecteur FR · EN · ES,
des liens `hreflang` et une image de partage par langue). Conçu pour le mobile d'abord, sans aucun
défilement horizontal (vérifié à 320, 390 et 1440 px).

```sh
cd site
rustup target add wasm32-unknown-unknown
cargo install wasm-bindgen-cli --version 0.2.130 --locked
cargo build --lib --target wasm32-unknown-unknown --profile wasm-release
wasm-bindgen --target web --no-typescript --remove-name-section --remove-producers-section \
  --out-dir pkg target/wasm32-unknown-unknown/wasm-release/frigo_site.wasm
cargo run --release                    # http://localhost:3000 (PORT sinon)
```

### Icônes, hors ligne et partage

Le site a un manifeste (`/manifest.webmanifest`) avec ses propres icônes
(`public/assets/icon-*.png`, dont une « maskable » pour Android et `apple-touch-icon.png`
pour iPhone) et un service worker (`/sw.js`) qui garde la page, le bundle et les icônes pour
l'ouvrir sans réseau.

La section **Partager** (`#partager`) montre une carte à scanner (un QR code dessiné en SVG
par le serveur), le partage natif du téléphone, la copie du lien et des liens directs
(WhatsApp, Telegram, X, Facebook, LinkedIn, e-mail, SMS), sans script tiers ni traceur.
Les aperçus sur les réseaux utilisent `public/assets/og.png` (2400 × 1260).

L'adresse partagée est `SITE_URL` si elle est définie, sinon celle demandée par le
visiteur (`Host`, `X-Forwarded-Proto` derrière Heroku). Les images PNG se régénèrent depuis
leurs SVG avec `node tools/images.mjs` (Playwright).

### Sur GitHub Pages

Le workflow `.github/workflows/pages.yml` publie le site à chaque push sur `master`, sur
<https://maxlestage.github.io/ASSIET/>. Il construit le bundle WebAssembly, puis
`cargo run --release -- export dist` écrit les pages en fichiers statiques (`BASE_PATH`
préfixe les adresses).

À faire une seule fois dans le dépôt : **Settings → Pages → Source : GitHub Actions**.

```sh
cd site
BASE_PATH=/ASSIET cargo run --release -- export dist   # pour essayer en local
```

### Sur Heroku

Le dépôt se déploie tel quel avec le buildpack **emk/rust** (`app.json`) :
`RustConfig` saute la compilation de la racine (la CLI) et lance `heroku-build.sh`, qui
construit le serveur du site et ses îlots WebAssembly ; le `Procfile` démarre
`site/target/release/frigo-site` sur `PORT`.

```sh
heroku buildpacks:set emk/rust      # une fois, si l'app utilise un autre buildpack
git push heroku master
```

Autre voie : la pile container (`heroku stack:set container`), qui construit le
`Dockerfile` décrit par `heroku.yml`.

Routes : `/`, `/en/` et `/es/` (la page dans chaque langue), `/manifest.webmanifest` et `/sw.js` (la page s'ouvre aussi hors
ligne), `/assets/…` (icônes et image de partage).

## L'app iPhone

`ios/` contient **FrigoKit**, le même algorithme en Swift (sans dépendance, compilable aussi
sur macOS et Linux), et l'app SwiftUI : le frigo gardé avec SwiftData, la recherche en
parallèle avec un `TaskGroup` dans un `actor`, des cartes qui arrivent en 3D, Liquid Glass,
retours haptiques.

L'app parle français, anglais et espagnol (un String Catalog,
`App/FrigoVide/Localizable.xcstrings`) ; FrigoKit comprend les ingrédients tapés dans ces
trois langues (« poulet », « chicken » ou « pollo » donnent tous `chicken` pour TheMealDB).

```sh
cd ios
swift test                              # FrigoKit, avec Swift Testing
brew install xcodegen && xcodegen       # crée FrigoVide.xcodeproj
open FrigoVide.xcodeproj                # Xcode avec le SDK iOS 26 ou plus récent
```

## Instagram

`marketing/instagram/` : la photo de profil, le premier post (un carrousel de quatre images
dessinées dans le style du site par `render.mjs`), la bio, la légende et les étapes pour
ouvrir le compte.

## Développer

```sh
cargo test && cargo clippy --all-targets -- -D warnings   # le cœur, la CLI et la TUI
(cd site && cargo test)                                    # le site
(cd ios && swift test)                                     # FrigoKit
```

La CI (`.github/workflows/ci.yml`) fait tout cela sur Linux et macOS, et compile l'app iOS.

## Licence

MIT. Les recettes et les photos viennent de [TheMealDB](https://www.themealdb.com/).
