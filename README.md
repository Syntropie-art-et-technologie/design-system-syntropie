# Design System Syntropie — tokens et composants vanilla

*Un projet du laboratoire public de [Syntropie](https://syntropie.netlify.app), agence de production et d'ingénierie culturelle — Paris.*
*Contact : syntropie.art@gmail.com*

---

## Français

### Ce que démontre ce projet

Les champs **Design Systems** et **Front-end** de la cartographie des compétences Syntropie : un système de design complet et documenté, en HTML/CSS/JS vanilla — **aucune dépendance, aucun framework, aucun build**.

### Contenu

- **`tokens.css`** — la source unique des valeurs : couleurs (noir profond, bleus vibrants — l'univers visuel de l'agence), typographies, échelle d'espacements en 4 px, rayons, ombres, transitions. Changer un token change tout le système.
- **`components.css`** — dix composants préfixés `.syn-`, ne consommant que les tokens : boutons, badges, cartes, formulaires, navigation responsive, alertes, onglets accessibles (clavier inclus), tableaux, pagination, pied de page.
- **`index.html`** — la page de démonstration documentaire : chaque composant y est montré en situation, avec l'échelle typographique et les pastilles de couleurs **cliquables** (un clic copie la variable CSS).
- **`app.js`** — trois comportements, zéro dépendance : navigation mobile, onglets, copie de token.

### Utilisation

Ouvrez `index.html` dans un navigateur. Pour adopter le système dans un autre site :

```html
<link rel="stylesheet" href="tokens.css">
<link rel="stylesheet" href="components.css">
```

C'est le socle que Syntropie propose à ses clients culturels : une identité web cohérente, rapide à charger, maintenable par une petite équipe — et la base du site de l'agence elle-même.

---

## English

### What this project demonstrates

The **Design Systems** and **Front-end** fields of Syntropie's skills map: a complete, documented design system in vanilla HTML/CSS/JS — **no dependencies, no framework, no build step**.

### Contents

- **`tokens.css`** — the single source of values: colours (deep black, vibrant blues — the agency's visual universe), typefaces, a 4 px spacing scale, radii, shadows, transitions.
- **`components.css`** — ten `.syn-` prefixed components consuming only the tokens: buttons, badges, cards, forms, responsive navigation, alerts, accessible tabs (keyboard included), tables, pagination, footer.
- **`index.html`** — the living documentation page: every component shown in context, the type scale, and **clickable** colour swatches (a click copies the CSS variable).
- **`app.js`** — three behaviours, zero dependencies: mobile navigation, tabs, token copying.

```html
<link rel="stylesheet" href="tokens.css">
<link rel="stylesheet" href="components.css">
```

Open `index.html` in a browser — that is all it takes.

---

*Syntropie — agence de production et d'ingénierie culturelle, Paris. Art, science, technologie, philosophie en transversalité.*
