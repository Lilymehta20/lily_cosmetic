# Luméa Beauty — Cosmetic Website

A premium cosmetics e-commerce showcase built with **HTML**, **CSS**, **Bootstrap 5**, **Tailwind CSS**, and **JavaScript**.

## Live Demo

**https://lumea-beauty.vercel.app** — if the link fails, run `npm start` and open http://localhost:3000

## Tech Stack

| Technology | Purpose |
|------------|---------|
| HTML5 | Semantic structure & accessibility |
| CSS3 | Custom styling, animations, layout |
| Bootstrap 5.3 | Grid, navbar, carousel, forms, toasts |
| Tailwind CSS 3 | Utility classes & design tokens |
| JavaScript (ES6+) | Products, cart, search, forms |

## Features

- Responsive hero with animated stats
- Product catalog with category filtering (Skincare, Makeup, Fragrance)
- Shopping cart with localStorage persistence
- Wishlist functionality
- Live product search overlay
- Bootstrap testimonial carousel
- Newsletter & contact forms
- Scroll animations & preloader
- Mobile-friendly navigation

## Quick Start (Local)

```bash
# Option 1: Open index.html directly in your browser

# Option 2: Use a local server
npm start
# Visit http://localhost:3000
```

## Project Structure

```
├── index.html          # Main page
├── css/
│   └── styles.css      # Custom styles
├── js/
│   └── main.js         # App logic & product data
├── netlify.toml        # Netlify config
├── vercel.json         # Vercel config
├── package.json        # npm scripts
├── CREDENTIALS.md      # Demo accounts & API keys
└── README.md
```

## Deployment

### Netlify
```bash
npx netlify-cli login
npm run deploy:netlify
```

### Vercel
```bash
npx vercel login
npm run deploy:vercel
```

### GitHub Pages
Push to GitHub and enable Pages with source = root folder.

## Demo Credentials

See [CREDENTIALS.md](./CREDENTIALS.md) for admin login, API keys, and test payment details.

## License

MIT © 2026 Luméa Beauty
