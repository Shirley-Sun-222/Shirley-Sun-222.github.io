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

按顺序推进，每次只讨论和处理当前一项。先确认做法，完成后请用户验收，再进入下一项。目前等待第 3 项本地验收。

1. [x] **批量照片处理，用户已确认完成**。`scripts/export-website-photos.sh` 支持 JPG/JPEG、PNG、HEIC/HEIF、WebP（后缀大小写不限），导出长边最多 800 px 的缩略图和 1600 px 的展示图。已验证七种大小写样例生成 14 张 WebP。「转换或压缩图片-改变照片尺寸」独立打开编辑副本；原有入口保留。用法见 `docs/website-operations-guide.md` 第 20 节。
2. [x] **浏览器加水印**。「摄影分享 → 风光」已上线单张下载，下载图右下角写入 80% 不透明度的 `© Shirley`。公开展示图可以另存，原图留在 Git 之外。
3. [ ] **照片下载、文件下载和内嵌 PDF，本地待验收**。照片下载已随第 2 项实现。旅游攻略页已接入自托管 PDF.js、PDF 批注、独立阅读器和原版下载。公开发布前需确认 PDF 中地图截图、署名图片及元数据可以公开；本次未推送。
4. [ ] **GoatCounter 阅读量和 Giscus 评论**。在选定页面试点。先确认 GoatCounter 站点、GitHub Discussions 分类和启用页面，再验证页面计数与 GitHub 登录评论。

第 3 项验证：严格构建通过；Chrome 和 Firefox 验证翻页、缩放、搜索、原版下载、批注副本重开及 5 页打印内容生成。390 px 的 WebKit 测到第 5 页和工具菜单；iPhone Safari 真机和系统打印对话框待验收。
