# GitHub Pages Deployment Prompt

## Goal
Use this prompt in a new Claude Code session in another working directory to set up and deploy a static site to GitHub Pages.

## Reusable prompt

```md
I have a static website project in this folder. Help me deploy it to GitHub Pages.

Please do the following:
1. Check whether this folder is already a git repository.
2. Check whether GitHub CLI (`gh`) is installed.
3. If `gh` is not installed, install it.
4. Check whether I am authenticated with GitHub CLI.
5. If not authenticated, tell me exactly how to run `gh auth login` in this session.
6. Create a new GitHub repository for this project.
7. Commit all current project files with an appropriate commit message if needed.
8. Push the project to GitHub.
9. Rename the default branch to `main` if needed.
10. Enable GitHub Pages from the `main` branch root.
11. Tell me the final GitHub repository URL and the live GitHub Pages URL.

Assume this is a simple static site with files like `index.html`, CSS, JS, and images.
Be careful with actions that affect my GitHub account, and ask before doing anything irreversible.
```

## Short version

```md
Help me publish this static site to GitHub Pages: check git, install `gh` if missing, authenticate GitHub CLI, create a repo, commit, push, switch to `main`, enable Pages from `/ (root)`, and give me the final URLs.
```

## Good command flow

If you want to do it manually in a terminal, this is the usual sequence:

### 1. Initialize git if needed

```bash
git init
git add .
git commit -m "Initial site commit"
```

### 2. Rename branch to `main`

```bash
git branch -M main
```

### 3. Authenticate GitHub CLI

```bash
gh auth login
```

In Claude Code, run it as:

```bash
! gh auth login
```

### 4. Create the GitHub repository and push

```bash
gh repo create my-site --public --source . --remote origin --push
```

### 5. Enable GitHub Pages from `main`

```bash
gh api --method POST repos/<username>/<repo>/pages -f source[branch]=main -f source[path]=/
```

### 6. Check Pages settings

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

## Common Claude Code prefixes and commands

### Run a terminal command in-session

```bash
! <command>
```

Examples:

```bash
! gh auth login
! git status
! git remote -v
```

### Useful things to ask Claude in a new session

```md
Check whether this project is already deployed to GitHub Pages.
```

```md
Create a new GitHub repository for this folder and push the site.
```

```md
Enable GitHub Pages for this repo from the main branch root.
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
- GitHub Pages enabled from `/ (root)`
- Live URL verified

## Notes

- For a plain static site, `index.html` should exist in the published root.
- Relative paths like `css/styles.css` and `about.html` are best for GitHub Pages.
- After enabling Pages, the first deployment may take a short time to build.
