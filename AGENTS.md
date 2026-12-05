# IRISI Portfolio contributor rules

- Read `README.md`, `design.md`, all three files in `docs/`, and the relevant improvement plan before changing the app. Treat project documentation and verified source material as requirements.
- Keep React, Vite, JavaScript, Tailwind CSS 4, OGL, and the frontend-only static deployment model. Do not introduce a backend, authentication, or unnecessary dependencies.
- Preserve the existing layout, typography, colors, and meaningful animations. Do not apply a palette change unless the project documents its approval.
- Keep components small and cohesive with one clear responsibility. Review files above roughly 300 lines, justify components above 500 lines, and prioritize architectural review above 1,000 lines. Never reduce line count by sacrificing behavior, readability, or visual quality.
- Reuse existing components and shared data. Colocate feature-specific children, hooks, utilities, configuration, and styles when they have a clear purpose. Separate rendering, complex logic, and styling when that improves cohesion; avoid speculative abstractions and barrel files.
- Preserve public component APIs during refactoring. Keep page composition in `pages/` and homepage sections in `sections/`.
- Use semantic HTML, real links for navigation, visible keyboard focus, accessible names, and keyboard-operable controls. Check narrow screens as well as desktop layouts.
- Keep rendering and animation work bounded. Avoid premature optimization; measure claimed performance gains. Clean up listeners, timers, observers, animation frames, and graphics resources. Respect reduced motion and provide usable content when optional browser capabilities fail.
- Essential text, navigation, and academic content must render independently of decorative WebGL or animation. Graphical effects must fail gracefully without hiding site content.
- Architectural and rendering changes require real-browser validation in both Vite development and production preview. DOM presence or `toBeVisible()` alone does not establish visual correctness; inspect rendered screenshots and relevant computed ancestor styles.
- Add targeted browser regression coverage for confirmed visual failures. Keep animation setup and cleanup safe under React StrictMode and when a component unmounts or an observer never fires.
- Run the available lint, build, unit, and browser checks after architectural changes; these checks must pass before approval. Report unavailable checks and remaining browser-specific limits accurately.
- Do not add dependencies without a demonstrated need. Review dependency changes, avoid unsafe HTML, and never expose secrets.
- Refactor incrementally and validate each architectural batch with the production build and available lint/tests. Keep Node unit tests in their current locations and Playwright browser tests under `tests/e2e/`. Use accessible selectors, avoid fixed sleeps, and run browser checks for interaction changes; report unavailable checks honestly.
- Run `npm run build` then `npm run test:e2e:smoke` for the production smoke subset; `npm run test:e2e` runs the full development, production, and interaction regression suite. Keep `@smoke` tags on critical existing tests. CI sets `IRISI_PREBUILT=1` only after building.
- Never invent academic, admission, institutional, or contact information; use documented sources and flag content that needs confirmation.
- Review `git diff` and run `git diff --check` before finishing. Do not overwrite team changes, commit, push, or merge unless explicitly requested.
