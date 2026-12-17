# Ottoniel Morais — Portfolio

Personal site for selected work in AI, security and read-only crypto.

**Live site:** [https://ottoniel-morais.vercel.app](https://ottoniel-morais.vercel.app)

Also available on [GitHub Pages](https://ottonielmorais2008-rgb.github.io/portfolio/).

The page is a static Vite + TypeScript build with Lenis inertial scrolling and GSAP ScrollTrigger reveals. All copy is in English. There is no backend, no analytics and no secret material in the repository.

## Selected work

| Project | Live | Source |
| --- | --- | --- |
| Solana Transaction Reconciler | [Demo](https://solana-tx-reconciler.vercel.app) | [Repo](https://github.com/ottonielmorais2008-rgb/solana-tx-reconciler) |
| Cyber Essentials Readiness Checker | [Demo](https://cyber-essentials-readiness.vercel.app) | [Repo](https://github.com/ottonielmorais2008-rgb/cyber-essentials-readiness) |
| Email Spoofing Checker | [Demo](https://email-spoofing-checker.vercel.app) | [Repo](https://github.com/ottonielmorais2008-rgb/email-spoofing-checker) |
| UK ISP Network Explorer | [Demo](https://uk-isp-network-explorer.vercel.app) | [Repo](https://github.com/ottonielmorais2008-rgb/uk-isp-network-explorer) |
| UK Working Days Counter | [Demo](https://uk-working-days-five.vercel.app) | [Repo](https://github.com/ottonielmorais2008-rgb/uk-working-days) |
| UK Wildlife Records | [Demo](https://uk-wildlife-records.vercel.app) | [Repo](https://github.com/ottonielmorais2008-rgb/uk-wildlife-records) |
| UK Flood Alerts | [Demo](https://uk-flood-alerts.vercel.app) | [Repo](https://github.com/ottonielmorais2008-rgb/uk-flood-alerts) |
| PQ Readiness Scanner | [Demo](https://pq-readiness-scanner.vercel.app) | [Repo](https://github.com/ottonielmorais2008-rgb/pq-readiness-scanner) |

[All public repositories](https://github.com/ottonielmorais2008-rgb?tab=repositories)

## Run locally

Requires Node.js 22+.

```bash
npm install
npm run dev
```

Then open the local address printed by Vite (it uses the `/portfolio/` base path). Run `npm test` for unit tests and `npm run build` for a production build. GitHub Actions runs the type check, tests and build on every push and pull request, and deploys `main` to GitHub Pages. Pushes to `main` are also deployed to Vercel at the root path (`/`). The Vite `base` stays `/portfolio/` for local dev and GitHub Pages, and switches to `/` on Vercel.

## License

[MIT](LICENSE)
