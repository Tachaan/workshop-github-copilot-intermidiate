# 実装Issueを作成する

現在のリポジトリに、確定済みの要件・設計をもとに社内問い合わせ管理機能の実装をCloud Agentに依頼するIssueを作成してください。ローカルのファイルは変更しないでください。

## 対象

- 入力: `docs/requirements/requirements.md`、`docs/basic-design/basic-design.md`、`docs/detailed-design/detailed-design.md`
- 成果物: 対象機能のコードと既存テスト等による検証結果
- 要件や設計の変更、対象外機能の実装、新規の単体・結合・システムテスト工程には進まない。

## 実行条件

- Issueタイトルを`[実装]`で始める。
- Issue本文に、工程が実装、使用するAgentとSkillが`implementation`、base branchが対象の演習ブランチであることを記載する。指定がなければ`master`を使う。
- Issue本文に、実装した機能を画面やAPIから確認できるサンプルデータを追加するよう記載する。
- Issue本文で、実装をドラフトPull Requestにまとめ、既存テスト・型検査・Lintの実測結果と未実施事項を記録するよう依頼する。
- 指定されたbase branchがリモートに存在しない場合や、Issue作成に失敗した場合は、理由を報告して停止する。

完了後は、Issue番号、URL、base branchを返してください。
