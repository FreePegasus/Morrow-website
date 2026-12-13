# Morrow® — Independent Digital Marketing Agency

A marketing site for a fictional independent digital marketing agency, built with **React 19** and **Vite 6**.

## Tech stack

| | |
|---|---|
| Build tool | [Vite 6](https://vitejs.dev/) |
| UI | React 19 |
| Routing | React Router v7 |
| Icons | lucide-react |
| Styling | Hand-written CSS (design tokens + responsive grid) |
| Fonts | DM Sans · Manrope (Google Fonts) |

## Getting started

```bash
npm install
npm run dev      # start dev server (http://localhost:5173)
npm run build    # production build → dist/
npm run preview  # preview the production build
```

## Project structure

```
src/
├── App.jsx            # routes + document titles
├── main.jsx           # entry point
├── components.jsx     # Header, Footer, buttons, forms, cards, accordion…
├── data.js            # projects & services content
├── insights.js        # articles content
├── styles.css         # design system + all page styles
└── pages/
    ├── Home.jsx
    ├── Work.jsx
    ├── CaseStudy.jsx  # /work/:slug
    ├── Services.jsx
    ├── About.jsx
    ├── Insights.jsx
    ├── Article.jsx    # /insights/:slug
    ├── Contact.jsx
    └── Privacy.jsx
```

## Routes

| Path | Page |
|---|---|
| `/` | Home |
| `/work` | Work index (filterable) |
| `/work/:slug` | Case study |
| `/services` | Capabilities + process + FAQ |
| `/about` | Story, values, team, locations |
| `/insights` | Article journal (filterable) |
| `/insights/:slug` | Article |
| `/contact` | Contact form + FAQ |
| `/privacy` | Privacy policy |
| `*` | 404 |

## Accessibility

Audited with Lighthouse and axe-core:

- **Accessibility 100 · Best Practices 100 · SEO 100**
- Zero WCAG 2.1 A/AA violations across all routes
- Includes `public/robots.txt`

## License

Demo project — content and brand are fictional.
