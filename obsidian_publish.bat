@echo off
git add .
git diff-index --quiet HEAD || git commit -m "Auto publish from Obsidian"
git pull --no-rebase -s recursive -X ours --no-edit
git push
