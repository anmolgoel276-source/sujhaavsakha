#!/usr/bin/env bash
# sujhaavsakha auto-save: after every Claude turn, save changed files to GitHub.
# Runs as a Claude Code "Stop" hook (see .claude/settings.json). Never blocks Claude.
cd "${CLAUDE_PROJECT_DIR:-$(dirname "$0")/..}" || exit 0
git rev-parse --is-inside-work-tree >/dev/null 2>&1 || exit 0
git add -A
if ! git diff --cached --quiet; then
  git commit -q -m "Auto-save sujhaavsakha: $(date -u "+%Y-%m-%d %H:%M UTC")" -m "Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>" || exit 0
fi
branch=$(git rev-parse --abbrev-ref HEAD)
# Push only if there is something GitHub doesn't have yet. Retry a few times on network hiccups.
if [ -n "$(git log "origin/$branch..HEAD" --oneline 2>/dev/null || echo new)" ]; then
  for wait in 2 4 8 16; do
    git -c push.negotiate=true push -q -u origin "$branch" 2>/dev/null && exit 0
    sleep "$wait"
  done
  echo "Auto-save: could not push to GitHub (will retry next turn)" >&2
fi
exit 0
