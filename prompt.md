# GitHub Pages Deployment Guide

## Goal
This repository is an MkDocs project. Codex should use the repository skill `$deploy-github-pages` to validate and publish it safely.

## Reusable prompt

```md
I have an MkDocs website project in this folder. Use $deploy-github-pages to help me deploy it to GitHub Pages.

Please do the following:
1. Check whether this folder is already a git repository.
2. Check whether GitHub CLI (`gh`) is installed.
3. If `gh` is not installed, explain the supported installation option for my platform and ask before installing it.
4. Check whether I am authenticated with GitHub CLI.
5. If not authenticated, tell me exactly how to run `gh auth login` in this session.
6. Ask for approval before creating a new GitHub repository for this project.
7. Review the diff, run the strict MkDocs build, and ask before committing if a commit is requested.
8. Ask for approval immediately before pushing the project to GitHub.
9. Rename the default branch to `main` if needed.
10. Configure GitHub Pages to use GitHub Actions, not the `main` branch root.
11. Tell me the final GitHub repository URL and the live GitHub Pages URL.

Treat `docs/` and `mkdocs.yml` as source and `site/` as generated output.
Be careful with actions that affect my GitHub account, and ask before every external write.
```

## Short version

```md
Use $deploy-github-pages to validate this MkDocs site, check git and `gh`, then, after approval, create or connect a repository, push `main`, configure Pages for GitHub Actions, and report the final URLs.
```

## Good command flow

If you want to do it manually in a terminal, this is the usual sequence:

### 1. Check or initialize git

```bash
git status
git init
```

Run `git init` only if `git status` reports that the folder is not a repository.

### 2. Build the MkDocs site

```bash
python3 -m venv .venv
.venv/bin/python -m pip install -r requirements.txt
.venv/bin/python -m mkdocs build --strict
```

### 3. Review and commit the verified source

```bash
git diff
git status --short
git add <reviewed-files>
git commit -m "chore: prepare MkDocs site for GitHub Pages"
git branch -M main
```

### 4. Authenticate GitHub CLI

```bash
gh auth login
```

### 5. Create the GitHub repository and push

```bash
gh repo create my-site --public --source . --remote origin --push
```

### 6. Configure GitHub Pages for Actions

```bash
gh api --method POST repos/<username>/<repo>/pages -f build_type=workflow
```

If Pages already exists with another source, update it:

```bash
gh api --method PUT repos/<username>/<repo>/pages -f build_type=workflow
```

### 7. Check Pages settings

```bash
gh api repos/<username>/<repo>/pages
```

## URL rules

### Project site
If the repository name is not your username site, the URL is:

```text
https://<username>.github.io/<repo>/
```

Example:

```text
https://shirley-sun-222.github.io/portfolio/
```

### User site
If the repository name is exactly `<username>.github.io`, the URL is:

```text
https://<username>.github.io/
```

## Useful commands

Run commands without a Claude-specific `!` prefix:

```bash
gh auth login
git status
git remote -v
```

### Useful things to ask Codex in a new task

```md
Check whether this project is already deployed to GitHub Pages.
```

```md
Create a new GitHub repository for this folder and push the site.
```

```md
Configure GitHub Pages for this repo to deploy through GitHub Actions.
```

```md
Rename the current branch to main and update the GitHub default branch.
```

```md
Tell me the exact GitHub Pages URL for this repository.
```

## Checklist

- Git repo exists
- Files committed
- `gh` installed
- `gh` authenticated
- GitHub repo created
- `origin` remote set
- Branch is `main`
- GitHub Pages build source set to GitHub Actions
- Live URL verified

## Notes

- The workflow builds `docs/` into `site/` and uploads that generated directory.
- Relative paths like `css/styles.css` and `about.html` are best for GitHub Pages.
- After enabling Pages, the first deployment may take a short time to build.
