---
name: deploy-github-pages
description: Validate, configure, publish, or troubleshoot this repository's MkDocs site on GitHub Pages. Use when asked to deploy or publish the site, create or connect its GitHub repository, configure Pages, inspect a failed Pages run, or determine the live URL. Keep remote operations approval-gated.
---

# Deploy GitHub Pages

Publish the MkDocs source through `.github/workflows/deploy-pages.yml`. Never deploy the repository root as a plain static site: the publishable artifact is the generated `site/` directory.

## Workflow

1. Inspect local state without changing it:

   ```bash
   git status --short
   git branch --show-current
   git remote -v
   gh auth status
   ```

2. Validate locally before proposing publication:

   ```bash
   .venv/bin/python -m pip install -r requirements.txt
   .venv/bin/python -m mkdocs build --strict
   ```

3. Report the resolved repository, branch, diff, authentication state, build result, and intended remote actions.

4. Obtain explicit user approval immediately before each group of remote writes, including repository creation, push, Pages configuration, or workflow dispatch. Read-only GitHub checks do not require approval.

5. After approval, prefer the existing `origin`. Create a repository only when none exists and the requested owner, name, and visibility are known.

6. Ensure the default branch is `main`, push the reviewed commit, and configure Pages to use GitHub Actions. Do not select `main / (root)`.

7. Inspect the workflow run and Pages configuration until success or a concrete failure is available. Return both the repository URL and live Pages URL.

## Safety Boundaries

- Never print, store, or commit tokens.
- Never replace an existing remote or change repository visibility without explicit approval.
- Never commit unrelated user changes.
- Never bypass a failed strict build.
- Never use `--force` for push unless the user explicitly requests it after the exact consequence is explained.
- Treat installation of `gh`, authentication, and organization-level settings as separate operations requiring user involvement or approval.

## Troubleshooting

- If Pages returns 404, verify the workflow succeeded and Pages uses GitHub Actions as its source.
- If assets break under a project URL, inspect for root-relative links and use relative links or the URL supplied by `configure-pages`.
- If deployment cannot find an artifact, confirm `deploy.needs` points to `build` and `upload-pages-artifact` uploads `site/`.
- If `gh auth status` fails, stop before remote actions and ask the user to complete `gh auth login`.
- If no remote exists, do not invent an owner or repository name.
