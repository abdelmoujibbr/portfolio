# Portfolio — Abdelmoujib Bricha

Portfolio personnel construit avec [Astro](https://astro.build) et déployé sur [Vercel](https://vercel.com).

## 🚀 Démo

🔗 **[portfolio-abdelmoujib-bricha.vercel.app](https://portfolio-abdelmoujib-bricha.vercel.app)**

## 📂 Structure du projet

```text
portfolio/
├── public/              # Fichiers statiques (favicon, images)
├── src/
│   ├── components/      # Composants Astro (Header, Hero, About, Skills…)
│   ├── data/
│   │   └── portfolio.ts # ✏️ Source unique de toutes les données du portfolio
│   ├── layouts/
│   │   └── BaseLayout.astro
│   └── pages/
│       └── index.astro  # Page d'accueil (assemble les composants)
├── astro.config.mjs     # Configuration Astro + adaptateur Vercel
├── package.json
└── tsconfig.json
```

## ✏️ Mise à jour des informations

Toutes les données affichées (profil, compétences, projets, éducation, liens…) se trouvent dans **un seul fichier** :

```
src/data/portfolio.ts
```

Modifie les objets exportés (`personalInfo`, `technicalSkills`, `projects`, etc.) puis redéploie. Les sections sans données sont automatiquement masquées.

## 🧞 Commandes

| Commande          | Action                                        |
| :---------------- | :-------------------------------------------- |
| `npm install`     | Installe les dépendances                      |
| `npm run dev`     | Serveur de développement sur `localhost:4321`  |
| `npm run build`   | Build de production dans `./dist/`            |
| `npm run preview` | Prévisualise le build localement              |

## 🛠️ Technologies

- **Astro** — Framework web statique performant
- **TypeScript** — Typage des données
- **CSS3** — Design glassmorphism, thème sombre/clair
- **Vercel** — Déploiement continu depuis GitHub

## 📄 Licence

MIT
