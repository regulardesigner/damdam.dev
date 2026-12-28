# damdam.dev

Site personnel et blog de Damien Tailhades : articles, notes et quelques projets autour du front-end et de l'accessibilité.

🔗 **https://www.damdam.dev**

## Stack

- **Nuxt 4** (mode statique pré-rendu via `nuxt generate`)
- **@nuxt/content v3** (articles et notes en Markdown, collection définie dans `content.config.ts`)
- **Vue 3** + `<script setup>`

## Développement

```bash
npm install
npm run dev
```

## Génération statique

```bash
npm run generate
```

Le site généré se trouve dans `.output/public` (inclut `CNAME` et `favicon.png` depuis `public/`).

## Contenu

- `content/articles/` : articles de blog
- `content/notes/` : notes courtes

Les chemins des articles sont exposés sous `/blog/<slug>` et ceux des notes sous `/notes/<slug>`.
