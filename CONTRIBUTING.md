# Contributing to Restova

Thanks for helping build the restaurant operating system.

## Workflow

1. Create a branch from `develop`: `feature/<short-description>`.
2. Keep changes focused and document architectural decisions.
3. Run `pnpm lint`, `pnpm typecheck`, `pnpm test` and `pnpm build`.
4. Open a pull request into `develop` using the pull request template.

## Standards

- Use TypeScript with strict mode enabled.
- Keep business rules inside the owning backend module, not controllers.
- Validate external input at the boundary.
- Do not commit secrets, local `.env` files or generated credentials.
- Add tests for new business rules and regression fixes.

## Commit messages

Use concise conventional commits such as `feat: add kitchen order state` or `fix: prevent duplicate payments`.