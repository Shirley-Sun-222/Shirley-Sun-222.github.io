# Project Instructions

## Project

This repository contains Shirley's NoteBook, a small MkDocs Material site intended for GitHub Pages.

- `mkdocs.yml` is the central site configuration.
- `docs/` contains the authored Markdown pages.
- `docs/stylesheets/extra.css` keeps the light/dark toggle positioned to the right of search.
- `site/` is generated output. Never edit or commit it.

## Environment

Use a project-local Python virtual environment rather than relying on a machine-specific Conda environment.

```bash
python3 -m venv .venv
.venv/bin/python -m pip install -r requirements.txt
```

On Windows, use `.venv\Scripts\python` in place of `.venv/bin/python`.

## Common Commands

Build and validate the site:

```bash
.venv/bin/python -m mkdocs build --strict
```

Run a local preview:

```bash
.venv/bin/python -m mkdocs serve
```

There is no separate unit-test or lint suite. A strict MkDocs build is the required verification for content, configuration, navigation, and stylesheet changes.

## Editing Rules

- Keep navigation labels in `mkdocs.yml` aligned with the page headings in `docs/`.
- Preserve the two Material palettes and their toggle labels unless the requested design changes them.
- Check `docs/stylesheets/extra.css` before changing the header layout.
- Prefer relative links so the site works both locally and under a GitHub Pages project path.
- Do not hand-edit generated files under `site/`.

## Deployment

The repository uses `.github/workflows/deploy-pages.yml` to build the MkDocs source and deploy the generated `site/` artifact.

- Treat repository creation, authentication, pushes, Pages configuration, and workflow dispatches as external writes.
- Inspect and draft freely, but obtain explicit user approval immediately before performing an external write.
- Never commit tokens or credentials. Use GitHub authentication managed by `gh` or the GitHub Actions token.
- Use the repository skill `$deploy-github-pages` for deployment and deployment diagnosis.

## Git

- Preserve unrelated user changes.
- Review the diff and run the strict build before committing.
- Use conventional commit messages.
- Do not commit `.venv/`, `site/`, local credentials, or machine-specific settings.
