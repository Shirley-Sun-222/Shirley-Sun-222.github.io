# Progress

## Goal

Convert the repository from Claude-specific guidance to a reproducible Codex project without changing the visible site.

## Completed

- Audited the MkDocs source, generated output, Claude settings, and deployment assumptions.
- Added canonical Codex project instructions and a Claude compatibility pointer.
- Added a reproducible Python dependency manifest.
- Added a GitHub Actions Pages workflow that publishes the generated MkDocs artifact.
- Converted the reusable deployment prompt into a repository skill and Codex-oriented guide.
- Verified the MkDocs source with a strict local build.
- Verified the repository skill metadata with the Codex skill validation script.
- Reviewed the final Git diff and confirmed ignored local Claude settings remain untouched.

## Verification

- Passed: `.venv/bin/python -m mkdocs build --strict`
- Passed: `python3 "$HOME/.codex/skills/.system/skill-creator/scripts/quick_validate.py" .agents/skills/deploy-github-pages`
- Passed: `git check-ignore -v .claude/settings.local.json site/index.html .venv/bin/python`
- Passed: workflow YAML parsing, action SHA pinning, secret-pattern scanning, and `git diff --check`
- Independent code and security reviews found no blocking or high-risk issues.

## 摄影分享与资料功能清单

按顺序推进，每次只讨论和处理当前一项。先确认做法，完成后请用户验收，再进入下一项。目前等待第 2 项本地试点验收。

1. [x] **批量照片处理，用户已确认完成**。`scripts/export-website-photos.sh` 支持 JPG/JPEG、PNG、HEIC/HEIF、WebP（后缀大小写不限），导出长边最多 800 px 的缩略图和 1600 px 的展示图。已验证七种大小写样例生成 14 张 WebP。「转换或压缩图片-改变照片尺寸」独立打开编辑副本；原有入口保留。用法见 `docs/website-operations-guide.md` 第 20 节。
2. [ ] **浏览器加水印，本地试点待验收**。「摄影分享 → 风光」示意图默认展示无水印的 WebP 缩略图，点击下载才读取展示图，浏览器在 JPEG 右下角写入 `© Shirley`。Chromium 已验证实际下载文件和像素水印，MkDocs 严格构建通过。没有上传用户照片或推送。公开展示图可以另存，原图和无水印原尺寸文件留在 Git 之外。
3. [ ] **照片下载、文件下载和内嵌 PDF**。用一组相册和一份资料试做。照片列表延迟加载，下载按钮接入第 2 项。资料页支持下载，并提供 PDF 内嵌和单独打开入口。先确认试用页面和可公开的素材，再检查桌面、手机和严格构建。
4. [ ] **GoatCounter 阅读量和 Giscus 评论**。在选定页面试点。先确认 GoatCounter 站点、GitHub Discussions 分类和启用页面，再验证页面计数与 GitHub 登录评论。
