# 単体テストを進める

Copilot appで `unit-test` Agentと `.github/skills/unit-test/SKILL.md` を使い、承認済みの詳細設計と取り込み済みの実装から、社内問い合わせ管理機能の単体テストを作成・実行してください。

- `docs/test-standards.md`、`docs/detailed-design/detailed-design.md`、対象コード、既存テスト、`docs/unit-test/unit-test-spec.md` を確認し、単体テスト仕様書とテストコードの更新を計画する。
- まず計画を提示し、人の承認後にテスト仕様書とテストコードを更新する。
- 追加したテストを含めて対象UTを実行する。`npm run test:unit` と `npm run test:coverage` の対象に含まれない場合は、ファイルを指定して実行し、追加・変更したロジックのCoverageを計測する。
- 実行ログを `docs/unit-test/evidence/` に保存し、`docs/unit-test/unit-test-spec.md` の `実施証跡` に記録する。ログに個人環境の絶対パスが含まれる場合は伏せる。
- アプリのコードと設計書は変更しない。期待結果を判断できない場合は、推測せず確認する。
- 結合テスト、システムテスト、コミット、push、IssueやPull Requestの作成には進まない。

追加したケースと対応する詳細設計ID、実測結果、Coverage、未実施事項を報告してください。
