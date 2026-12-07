#!/bin/bash
# Accept paths from Finder or the command line and export one folder per batch.

set -u
export LC_ALL=C

magick=/opt/homebrew/bin/magick
srgb='/System/Library/ColorSync/Profiles/sRGB Profile.icc'

if [[ ! -x "$magick" || ! -r "$srgb" ]]; then
  printf '%s\n' '找不到 ImageMagick 或 macOS 的 sRGB 色彩配置。' >&2
  exit 1
fi
if (( $# == 0 )); then
  printf '%s\n' '请在访达选中 JPG/JPEG、PNG、HEIC/HEIF 或 WebP 照片，或传入文件路径。' >&2
  exit 1
fi

work=$(/usr/bin/mktemp -d /private/tmp/website-photo-export.XXXXXXXX) || exit 1
trap '/bin/rm -f "$work/thumb.webp" "$work/display.webp"; /bin/rmdir "$work"' EXIT
input_format() {
  local extension
  [[ "$1" == *.* ]] || return 1
  # Normalize explicitly to support mixed case on the system Bash 3.2.
  extension=$(printf '%s' "${1##*.}" | /usr/bin/tr '[:upper:]' '[:lower:]') || return 1
  case "$extension" in
    jpg|jpeg) printf jpeg ;;
    png) printf png ;;
    heic|heif) printf heic ;;
    webp) printf webp ;;
    *) return 1 ;;
  esac
}

encode_pair() (
  cd "$work" || exit 1
  /bin/rm -f thumb.webp display.webp || exit 1
  "$magick" -define heic:primary-image=true "$2:-[0]" \
    -auto-orient -profile "$srgb" -strip -profile "$srgb" \
    -define webp:method=5 \
    \( +clone -resize '800x800>' -quality 74 -write webp:thumb.webp +delete \) \
    -resize '1600x1600>' -quality 82 webp:display.webp < "$1" &&
    [[ -s thumb.webp && -s display.webp ]]
)

save_pair() {
  local stem suffix=2 base thumb display
  stem=$(printf '%s' "${1%.*}" | /usr/bin/tr '[:upper:]' '[:lower:]' |
    /usr/bin/sed -E 's/[^a-z0-9]+/-/g; s/^-+//; s/-+$//' | /usr/bin/cut -c 1-80)
  stem=${stem:-photo}
  base=$stem
  while [[ -e "$output/$base.webp" || -e "$output/$base-thumb.webp" ]]; do
    base="$stem-$suffix"
    (( suffix += 1 ))
  done

  thumb="$output/$base-thumb.webp"
  display="$output/$base.webp"
  /bin/cp "$work/thumb.webp" "$thumb" && /bin/cp "$work/display.webp" "$display" || {
    /bin/rm -f "$thumb" "$display"
    return 1
  }
  printf '已导出 · %s · 缩略图 %s KB，展示图 %s KB\n' "$base" \
    "$(file_kb "$thumb")" "$(file_kb "$display")"
}

file_kb() {
  /usr/bin/stat -f '%z' "$1" | /usr/bin/awk '{printf "%.0f", $1 / 1000}'
}

output=
exported=0
skipped=0
for source in "$@"; do
  [[ "$source" == /* ]] || source="$PWD/$source"
  name=${source##*/}
  if [[ ! -f "$source" || ! -r "$source" ]] || ! format=$(input_format "$name"); then
    printf '已跳过 · %s · 无法读取或格式不支持\n' "$name"
    (( skipped += 1 ))
    continue
  fi
  if ! encode_pair "$source" "$format"; then
    printf '处理失败 · %s\n' "$name"
    (( skipped += 1 ))
    continue
  fi
  if [[ -z "$output" ]]; then
    output=$(/usr/bin/mktemp -d "${source%/*}/网站照片导出.XXXXXXXX") || {
      printf '%s\n' '无法在照片所在目录创建导出文件夹，请检查写入权限。' >&2
      exit 1
    }
  fi
  if save_pair "$name"; then
    (( exported += 1 ))
  else
    printf '保存失败 · %s\n' "$name"
    (( skipped += 1 ))
  fi
done

printf '\n成功 %d 张，跳过或失败 %d 张。\n' "$exported" "$skipped"
[[ -z "$output" ]] || printf '输出目录 · %s\n' "$output"
(( exported > 0 ))
