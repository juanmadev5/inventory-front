# Git & PR conventions

Same as `dev-context-system/00-global/git-conventions.md` - no project-specific
amendments. Summary:

- Commits: English, imperative mood, Conventional Commits prefixes (`feat`, `fix`,
  `refactor`, `chore`, `docs`, `test`, `build`), one concern per commit, only when
  explicitly asked, no AI-attribution trailer.
- `.env` (and any local secrets file) is always in `.gitignore`, no exceptions - only
  `.env.example` is committed.
- Branching: `main` (deployable) and `dev` (integration); work branches off `dev` as
  `feature/<...>`/`fix/<...>`/`chore/<...>`, merged back via PR.
- Before opening a PR: `tsc -b`, `eslint .`, and `vitest run` all pass locally.
