# PixelVault

A Spanish-language video game storefront prototype developed by **Yeray Fernández** as an individual academic project.

[**Try the live demo**](https://yerayfjheaky.github.io/PixelVault/)

## Overview

PixelVault explores the fundamentals of frontend development using Angular. The home page presents a continuously scrolling showcase of fictional video games, while a separate contact page demonstrates template-driven form validation. It is an academic prototype, not an operating online shop.

## Screenshots

### Home
![PixelVault home page](screenshots/home.png)

### Contact
![PixelVault contact form](screenshots/contact.png)

### Mobile
<img src="screenshots/mobile.png" alt="PixelVault mobile layout" width="300">

## Features

- Home and contact pages with Angular Router.
- CSS-animated fictional game showcase with pause on hover or keyboard focus and reduced-motion support.
- Template-driven contact form with required-field and email validation.
- Responsive layout, reusable navigation and footer components.
- Angular server-side rendering and static prerendering.

## Technologies

Angular 17 · TypeScript · HTML · CSS · Bootstrap Reboot · Font Awesome · Express (SSR)

## Getting started

Install Node.js and npm in a version compatible with Angular 17, then run these commands from the project directory:

```bash
npm ci
npm start
```

Open `http://localhost:4200`.

### Production build and SSR

```bash
npm run build
npm run serve:ssr:MiTienda
```

The SSR server uses port 4000 by default.

## Project structure

```text
src/
  app/
    inicio/       Home and game showcase
    contacto/     Contact form
    nav-bar/      Navigation
    footer/      Footer
    app.routes.ts
  assets/         Original fictional game artwork
screenshots/     Application screenshots
```

## Verification

The portfolio preparation included a successful production build and browser smoke checks of both routes, asset loading, carousel behavior, form validation, direct contact-page navigation and mobile layout.

## Scope and limitations

- No live checkout, cart, payment gateway, user accounts or inventory backend is implemented.
- The contact form validates input locally; it does not transmit messages.
- Social links and payment references are demonstration elements.
- All five game concepts, titles and demonstration prices are fictional. The classroom game-cover images were replaced with AI-generated original illustrations during portfolio preparation; no third-party game covers or console branding are used in the showcase. The illustrations are a portfolio refresh, not artwork created by the student.

## Author

**Yeray Fernández** — individual academic project.

Portfolio preparation: original fictional cover artwork and minor maintenance adjustments to navigation, form feedback, carousel accessibility, local stylesheet loading and layout, preserving the original visual design and project scope.
