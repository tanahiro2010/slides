# AGENTS.md

このリポジトリで作業するエージェント向けの決まりごと。
アプリごとの詳しい話は `apps/slides/AGENTS.md` と `apps/articles/AGENTS.md` にある。

## Git の運用

- **PR は作らない。** `main` に直接コミットして、そのまま `git push origin main` する。
- 作業用のブランチも切らない。`main` の上で作業する。
- コミットメッセージは Conventional Commits（`feat(slides): ...` / `docs(skills): ...` など）。種類が混ざる変更はコミットを分ける。
- コミットメッセージに AI の帰属行（`Co-Authored-By: Claude ...` や「Generated with ...」）を付けない。
- コミット時に `vp check --fix` が hook で走る。

## 気をつけるファイル

- `.claude/` は `.gitignore` に入っている。スキルのファイルのうち git で管理したいものは `git add -f` で個別に追加する（`git ls-files .claude` で、今どれが管理下にあるか分かる）。
