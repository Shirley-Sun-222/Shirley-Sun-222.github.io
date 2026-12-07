#!/bin/bash
# Make working copies so Preview's autosave cannot modify the Finder selection.

set -u

if (( $# == 0 )); then
  printf '%s\n' '请先在访达选中照片。' >&2
  exit 1
fi

is_supported_photo() {
  local format
  [[ "$1" == /* && -f "$1" && -r "$1" ]] || return 1
  format=$(/usr/bin/sips -g format "$1" 2>/dev/null |
    /usr/bin/awk '$1 == "format:" { print $2; exit }')
  case "$format" in
    jpeg|png|heic|heif|webp|tiff) return 0 ;;
    *) return 1 ;;
  esac
}

batch_dir=
copies=()
for source in "$@"; do
  name=${source##*/}
  if ! is_supported_photo "$source"; then
    printf '已跳过 · %s · 不是可处理的照片或无法读取\n' "$name"
    continue
  fi

  if [[ -z "$batch_dir" ]]; then
    batch_dir=$(/usr/bin/mktemp -d "${source%/*}/预览编辑副本.XXXXXXXX") || {
      printf '%s\n' '无法在照片所在文件夹创建编辑副本。' >&2
      exit 1
    }
  fi

  copy="$batch_dir/$name"
  suffix=2
  while [[ -e "$copy" || -L "$copy" ]]; do
    if [[ "$name" == *.* ]]; then
      copy="$batch_dir/${name%.*}-$suffix.${name##*.}"
    else
      copy="$batch_dir/$name-$suffix"
    fi
    (( suffix += 1 ))
  done

  if /bin/cp "$source" "$copy" && /bin/chmod u+w "$copy"; then
    copies+=("$copy")
  else
    printf '复制失败 · %s\n' "$name" >&2
  fi
done

if (( ${#copies[@]} == 0 )); then
  printf '%s\n' '没有可在预览中打开的照片副本。' >&2
  exit 1
fi

if ! /usr/bin/open -b com.apple.Preview "${copies[@]}"; then
  printf '无法打开预览，仍可手动打开副本目录：%s\n' "$batch_dir" >&2
  exit 1
fi
