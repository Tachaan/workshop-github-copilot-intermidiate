# 結合テストを進める

Copilot appで `integration-test` Agentと `.github/skills/integration-test/SKILL.md` を使い、承認済みの基本設計と取り込み済みの実装から、社内問い合わせ管理機能の結合テストを作成・実行してください。

- `docs/test-standards.md`、`docs/test-policy.md`、`docs/basic-design/basic-design.md`、対象コード、既存テスト、`docs/integration-test/integration-test-spec.md` を確認し、結合テスト仕様書とテストコードの更新を計画する。
- まず計画を提示し、人の承認後にテスト仕様書とテストコードを更新する。追加したテストが `npm run test:integration` の対象に含まれるようにする。
- テストの実行と判定は、`.github/workflows/portal-ci.yml` の「既存テスト」から「集計とGO／NO-GO」までと同じ内容を、手元のシェルに合わせて実行する。判定用のJSONは `test-results/quality/` に出力し、`scripts/quality-gate.mjs` で判定する。
- 実行ログを `docs/integration-test/evidence/` に保存し、判定結果とあわせて `docs/integration-test/integration-test-spec.md` の `実施証跡` に記録する。ログに個人環境の絶対パスが含まれる場合は伏せる。
- ポート4174が使用中でポータルを起動できない場合は、そのプロセスを止めずに報告する。
- アプリのコードと設計書は変更しない。連携仕様を判断できない場合は、推測せず確認する。
- システムテストの作成、コミット、push、IssueやPull Requestの作成には進まない。

追加したケースと対応する基本設計ID、GO／NO-GOの判定、未実施事項を報告してください。
