# TW-R1 · Tech Product Page

Single-page product sheet for the fictional "Aurora X1" wireless headphones, styled like an online store. Built with React and Tailwind CSS utility classes only (no custom CSS files).

## Features

- Header with logo and menu (hamburger on mobile)
- Gallery: clicking a thumbnail changes the main image
- Product name, price, star rating and description
- Color selector with buttons
- Quantity counter with + and - buttons (optional extension)
- Technical specifications table
- Three customer reviews in cards
- Responsive layout with `sm:`, `md:` and `lg:` prefixes, `flex` and `grid`
- `hover:` / `focus-visible:` states and `transition duration-200` on interactive elements (optional extension)

## Requirements

- Node.js LTS
- pnpm

## Install and run

```bash
pnpm install
pnpm dev
```

Other scripts: `pnpm build`, `pnpm preview`, `pnpm lint`.

## Project setup (how it was created)

```bash
pnpm create vite@latest . --template react
pnpm add tailwindcss @tailwindcss/vite
```

The `tailwindcss()` plugin is added in `vite.config.js` and `src/index.css` contains `@import "tailwindcss";`.

## Component structure

```
src/
├── App.jsx                  Page layout, passes data down as props
├── data/product.js          Static data: images, product, specs, reviews
└── components/
    ├── Header.jsx           Logo + nav; useState toggles the mobile menu
    ├── Gallery.jsx          useState holds the selected image index
    ├── ProductInfo.jsx      Name, price, stars, description; useState for color and quantity
    ├── Specs.jsx            Specifications table
    └── Reviews.jsx          Three review cards
```

`App` imports the static data and passes it to each component through props.

## Use of AI

This project was developed with the help of Claude (Anthropic).
