# Bennett Analytics Dashboard
> **🚀 [Live Demo](https://02-dashboard-nine.vercel.app/)**

A professional analytics dashboard built with **React**, **TypeScript**, and **Vite**, made by reusing the
components and design tokens from my [design system](https://github.com/Mirinda-Bennett-dev/01-design-system).
It shows that the system holds up in a real product, not just a component gallery.

## Features

- **Navbar** with the current page marked for screen readers and a light/dark theme toggle
- **Stat cards** whose trends use an arrow and a "Good" or "Watch" label, so the meaning never relies on color alone
- **Team table** with proper row and column headers and labeled status badges
- **Invite form** with a labeled email field and primary button
- **Accessible by default**: WCAG AA color contrast in both themes, 44px minimum touch targets, visible keyboard focus, reduced-motion support
- Deployed on Vercel, redeploying automatically on every push

## Built from the design system

| From the design system | Built for this dashboard |
| ---------------------- | ------------------------ |
| Tokens (`src/styles/tokens.css`) | Navbar |
| Button, Card, Input, Badge, ThemeToggle | StatCard, TeamTable |

Every new piece uses the system's tokens for color, type, borders and shadows, so the dashboard and the
system always look like one family.

## Run Locally

    npm install
    npm run dev

## Author

**Mirinda Bennett** — UI Engineer & Front-End Developer
