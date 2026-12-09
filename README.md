# Raju Giri — Portfolio

**Live:** [raju-giri.vercel.app](https://raju-giri.vercel.app)

![Portfolio hero](docs/screenshot.jpg)

Personal portfolio of **Raju Giri** (aka *Rei Izumi*): software engineer building full-stack apps, SDKs and AI tools.

Built with **React + Vite**, plain CSS and no UI libraries. Deployed on **Vercel**.

## Features

- Game-style "player card" hero with my VTuber avatar (blinking, floating, 3D tilt on hover)
- Projects shown as a bento grid with small live visuals: a typing CLI demo for SwyftPay and an obstacle-avoiding robot car
- Scroll-reveal animations that replay in both directions
- A contact pop-up that sends messages through [Web3Forms](https://web3forms.com)
- Respects `prefers-reduced-motion`

## Run locally

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
```

## Editing content

Text content (links, stats, experience, skills) lives in `src/data.js`. Projects are in `src/components/Projects.jsx`.

The contact form uses a Web3Forms access key. To use a different key, set `VITE_WEB3FORMS_KEY` in a `.env` file or in your Vercel project settings.

## Structure

```
src/
  App.jsx              page layout
  data.js              profile, stats, experience, skills
  useReveal.js         scroll fade-in in both directions
  styles.css           all styles and animations
  components/
    Nav.jsx  Hero.jsx  Projects.jsx  About.jsx  Contact.jsx  Icons.jsx
public/avatar/         avatar layers (base + eye frames for blinking)
```
