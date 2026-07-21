# YouTube Clone

A YouTube homepage clone, first built with plain HTML/CSS/JS and later rebuilt in React.

## Features

- Home, Explore, Subscriptions and Library pages with React Router
- Collapsible sidebar with subscribed channels and a "Show more" list
- Category pills that filter the home page videos
- Light / dark theme toggle, saved in `localStorage` (first visit follows the system theme)
- Subscribe buttons, search and toast notifications

## Tech stack

- React 18 + Vite
- React Router 6
- Plain CSS (`src/styles`)

## Running locally

```
npm install
npm run dev
```

Build for production with `npm run build`. Static images live in `public/`.
