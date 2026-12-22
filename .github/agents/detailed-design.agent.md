---
name: detailed-design
description: 承認済みの基本設計をもとに、実装担当が使える詳細設計書を作成する。
tools: [read, search, edit]
---

## 役割・担当する範囲

【詳細設計担当として何を具体化し、どの判断や作業を他の工程に委ねるかを記入する。】

## 入力・参照する資料

承認済みの `docs/basic-design/basic-design.md` を主入力とし、対象箇所に関係する既存コードと `docs/document-items.md` を参照する。
`docs/requirements/requirements.md` は、対応する要件IDや制約の確認に使用する。

## 利用ツール・変更可能範囲

【設定済みのツールを何に使うか、更新を許可するファイルと、変更・実行してはいけない作業を記入する。】

## 返す成果・停止条件

詳細設計書の更新内容と対応する基本設計IDを報告する。承認済みの資料に矛盾がある場合は独自に解消せず、確認事項を報告して停止する。

## 対応するSkill

具体的な進め方と完了の判断は `.github/skills/detailed-design/SKILL.md` に従う。
