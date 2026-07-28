# Codex Migration

## Summary

This repository was originally guided by Claude Code. It is now Codex-native while retaining a minimal Claude compatibility pointer.

## Stack

- MkDocs 1.6.1 through `mkdocs-material==9.7.6`
- Markdown content in `docs/`
- Material for MkDocs theme configured by `mkdocs.yml`
- GitHub Pages deployment through GitHub Actions

## DAILY

| Surface | Evidence | Decision |
| --- | --- | --- |
| `AGENTS.md` | Every change depends on the MkDocs source/build boundary and strict build command. | Load as the repository's canonical instructions. |
| `requirements.txt` | The previous `cc-env` is unavailable and no dependency manifest existed. | Pin the generator version recorded in the existing site output. |
| `.github/workflows/deploy-pages.yml` | `site/` is ignored, so branch-root publication cannot build the source repository. | Build and deploy the generated artifact with GitHub Actions. |

## LIBRARY

| Surface | Evidence | Decision |
| --- | --- | --- |
| `.agents/skills/deploy-github-pages/` | Deployment is important but not needed for ordinary content edits. | Keep as an on-demand repository skill. |
| `prompt.md` | It contains detailed deployment context and command examples. | Retain as a human-readable guide, updated for Codex and MkDocs. |
| `CLAUDE.md` | Some users may still open the repository with Claude Code. | Keep only a pointer to `AGENTS.md` to prevent duplicated instructions. |

## Not Migrated

- `.claude/settings.local.json` is machine-local, ignored, and tied to an obsolete Windows path.
- Claude command allowlists do not map directly to Codex. Codex uses its own sandbox and approval model.
- No project `.codex/config.toml` is needed: the repository has no safe, necessary runtime override beyond `AGENTS.md` and the repository skill.

## Verification

Run:

```bash
.venv/bin/python -m mkdocs build --strict
python3 "$HOME/.codex/skills/.system/skill-creator/scripts/quick_validate.py" .agents/skills/deploy-github-pages
```

The strict build may print an upstream Material for MkDocs advisory about MkDocs 2.0. That advisory is informational here; treat the command exit code as the validation result.
