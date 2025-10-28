## Copilot / AI assistant instructions for ds-quarks

Please follow these concise, project-specific guidelines when suggesting code, edits, or automation.

- Developer workflows (explicit commands)
  - Install: `npm i`
  - Dev server: `npm run dev` (runs `vite`) — use this for iterative UI work and hot reload.
  - Build (production): `npm run build` (runs `vite build`). Output lives in the `build/` directory.
  - Design token lint: `npm run lint:design` (runs `node scripts/check-design-tokens.mjs`). Keep token changes backward-compatible.

- Project layout and conventions
  - Source root: `src/`. Entry: `src/main.tsx` and global styles in `src/index.css`.
  - UI components: `src/components/` — files follow the `DesignSystem<Name>.tsx` pattern (e.g. `DesignSystemButton.tsx`). Prefer small, focused components.
  - Component docs & specimens: update `src/components-docs/` and `src/specimens/` when adding or changing visible behavior.
  - Foundation, tokens, and styles: `src/foundation/`, `src/styles/` and various `TOKENS_*` docs in the repo contain the canonical token usage.

- Patterns & examples to follow
  - Composition: components receive explicit props and forward refs where appropriate (see `DesignSystemInput.tsx` for an example pattern).
  - Styling: Tailwind is used alongside utility helpers; prefer existing token names in `src/styles` and avoid hard-coded color/radius values.
  - Accessibility: prefer Radix UI primitives (radix packages in `package.json`) for ARIA-ready behaviors.

- Integration points & dependencies
  - The project uses Vite (`vite`, `@vitejs/plugin-react-swc`) and React 18. Changing build/tooling requires updating `vite.config.ts` and `package.json` scripts.
  - Third-party libs: Radix UI, Tailwind, lucide-react, sonner, and others listed in `package.json` — prefer these over new heavy dependencies.
  - Scripts such as `scripts/check-design-tokens.mjs` and tooling scripts (e.g., `fix-rounded-corners.py`) are part of repo automation — update or call them rather than inventing new one-off checks.

- When editing code: be concrete and minimal
  - Provide the exact file path to edit and a short rationale (1–2 lines) for the change.
  - Include small, focused diffs (prefer a single component or helper per change).
  - Run `npm run dev` or `npm run build` to verify no build errors after edits. If introducing runtime changes, manually verify the dev server UI.

- What NOT to suggest
  - Don’t add global build tools or services without calling out why they are necessary and listing migration steps (update `package.json`, lockfile, and `vite.config.ts`).
  - Don’t assume tests exist. There is no test runner configured; propose adding tests only as a separate change with an explicit plan.

If any instruction is unclear or you'd like the file to reference additional examples, tell me which sections to expand and I will iterate.
