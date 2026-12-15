# 🌈 Mon portfolio de journaliste

Ce dossier contient tout ton site. Il suffit de modifier **un seul fichier** pour le mettre à jour.

## 📁 Ce qu'il y a dans le dossier

```
portfolio/
├── index.html          ← la page (à ne pas toucher)
├── data/
│   └── contenu.js      ← ✏️ TON CONTENU : nom, texte, parcours, productions, contacts
├── images/
│   ├── profil.jpg      ← 📷 ta photo (à ajouter)
│   ├── articles/       ← 🖼️ les photos de tes articles et vidéos
│   └── placeholder.svg ← image temporaire affichée tant que ta photo n'est pas là
├── css/
│   └── style.css       ← 🎨 couleurs et mise en page (optionnel)
└── js/
    └── main.js         ← le moteur du site (à ne pas toucher)
```

## 🧭 Les rubriques du site

1. **Présentation** : ta photo, ton nom, ton poste, tes chiffres clés et ton résumé (+ lien CV facultatif)
2. **Parcours** : tes formations, stages et emplois
3. **Production écrite · Centre Presse Aveyron**
4. **Vidéo web**
5. **Documentaires · Projets perso**
6. **Articles universitaires**
7. **Épisodes de podcast**
8. **Contact** (pied de page) : téléphone, e-mail, LinkedIn

Une rubrique dont la liste `items` est vide (`items: []`) disparaît toute seule du site et du menu.

## ✏️ Modifier le contenu

1. Ouvre `data/contenu.js` avec un éditeur de texte (Bloc-notes, TextEdit, VS Code…).
2. Remplace les textes d'exemple par les tiens. Garde bien les guillemets `"..."` et les virgules.
3. Enregistre, puis double-clique sur `index.html` pour vérifier le résultat dans ton navigateur.

## ➕ Ajouter une production

Dans `data/contenu.js`, repère la bonne rubrique (`ecrit`, `video`, `documentaire`, `universitaire` ou `podcast`), copie un bloc `{ ... },` dans `items`, colle-le à la suite et change les infos :

```js
{
  titre: "Le titre",
  date: "2026-11-05",          // AAAA-MM-JJ, ou "" si tu ne la connais pas
  media: "Nom du média / podcast / université",
  description: "Une phrase pour donner envie.",
  lien: "https://lien-complet",
  abonnes: false               // true si réservé aux abonnés
},
```

**Photo à côté de chaque production** : mets l'image dans `images/articles/` et écris son chemin dans `image`, ex. `image: "images/articles/aligot.jpg",`. Sans image (`""`), une vignette colorée s'affiche. Format conseillé : paysage 4/3, 800 × 600 px, moins de 200 Ko.

Le site trie tout seul de la plus récente à la plus ancienne. Les productions sans date passent à la fin.

## 📰 Réglages du style magazine

Tout en haut de `data/contenu.js` :
- `initiales` : le logo en haut à gauche (ex. `"JC"`).
- `dateline` : ta ville affichée au-dessus de ton nom (ex. `"RODEZ, AVEYRON"`).
- `motsCles` : les mots du bandeau rouge qui défile (vide `[]` = pas de bandeau).
- `legendePhoto` : petite légende sous ta photo (facultatif).
- Les chiffres clés (nombre d'articles, de vidéos…) se calculent tout seuls.

## 📷 Ajouter ta photo et ton CV

- **Photo** : mets-la dans `images/` sous le nom `profil.jpg` (idéalement carrée, 800 × 800 px, moins de 500 Ko).
- **CV** : mets ton PDF à côté de `index.html` (ex. `cv.pdf`), puis écris `cv: "cv.pdf"` dans `contenu.js`. Le bouton apparaît.
- **Bandeau jaune** (ex. « Je recherche une alternance ») : renseigne `annonce: "..."`.

## 🎨 Changer les couleurs

Dans `css/style.css`, tout en haut (bloc `:root`), modifie les codes couleurs, par exemple `--tomate: #FF4D2E;`.

## 🌍 Mettre le site en ligne (lien à partager)

Le plus simple et gratuit : **Netlify Drop**.

1. Va sur https://app.netlify.com/drop
2. Glisse-dépose le **dossier `portfolio`** entier.
3. Tu obtiens un lien public que tu peux renommer dans les réglages.

Pour mettre à jour plus tard : modifie tes fichiers, puis glisse-dépose à nouveau le dossier. Autres options gratuites : GitHub Pages, Cloudflare Pages.

## ✅ Avant de publier

- La photo s'affiche bien.
- Tous les liens s'ouvrent (reels, podcasts, articles).
- Ton numéro, ton e-mail et ton lien LinkedIn sont corrects.
