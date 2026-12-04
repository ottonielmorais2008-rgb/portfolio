# Ottoniel Morais — Portfolio

Personal site for selected work in AI, security and read-only crypto.

**Live site:** [https://ottoniel-morais.vercel.app](https://ottoniel-morais.vercel.app)

Also available on [GitHub Pages](https://ottonielmorais2008-rgb.github.io/portfolio/).

The page is a static Vite + TypeScript build with Lenis inertial scrolling and GSAP ScrollTrigger reveals. All copy is in English. There is no backend, no analytics and no secret material in the repository.

## Selected work

| Project | Live | Source |
| --- | --- | --- |
| Supabase RLS Tester | [Demo](https://supabase-rls-tester.vercel.app) | [Repo](https://github.com/ottonielmorais2008-rgb/supabase-rls-tester) |
| EIP-7702 Delegation Checker | [Demo](https://eip7702-delegation-checker.vercel.app) | [Repo](https://github.com/ottonielmorais2008-rgb/eip7702-delegation-checker) |
| Bitcoin Mining Concentration Monitor | [Demo](https://btc-mining-concentration.vercel.app) | [Repo](https://github.com/ottonielmorais2008-rgb/btc-mining-concentration) |
| Crypto Price Cross-Checker | [Demo](https://crypto-price-crosscheck.vercel.app) | [Repo](https://github.com/ottonielmorais2008-rgb/crypto-price-crosscheck) |
| AI Contract Reviewer | [Demo](https://ai-contract-reviewer-ruby.vercel.app) | [Repo](https://github.com/ottonielmorais2008-rgb/ai-contract-reviewer) |
| Extension Risk Scorer | [Demo](https://extension-risk-scorer.vercel.app) | [Repo](https://github.com/ottonielmorais2008-rgb/extension-risk-scorer) |
| ERC-8004 Agent Explorer | [Demo](https://erc8004-agent-explorer.vercel.app) | [Repo](https://github.com/ottonielmorais2008-rgb/erc8004-agent-explorer) |
| Calibrated LLM Judge | [Demo](https://calibrated-llm-judge.vercel.app) | [Repo](https://github.com/ottonielmorais2008-rgb/calibrated-llm-judge) |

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
