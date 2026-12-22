# システムテストを進める

Copilot appで `system-test` Agentと `.github/skills/system-test/SKILL.md` を使い、承認済みの要件と取り込み済みの実装から、社内問い合わせ管理機能のシステムテストを作成・実行してください。

- `docs/test-standards.md`、`docs/test-policy.md`、`docs/requirements/requirements.md`、対象アプリ、既存テスト、`docs/system-test/system-test-spec.md` を確認し、システムテスト仕様書と必要なテストコードの更新を計画する。
- まず計画を提示し、人の承認後にテスト仕様書とテストコードを更新する。追加したテストが `npm run test:system` の対象に含まれるようにする。
- Playwrightで主要な利用者シナリオを操作し、画面を明示的に撮影する。要件にない合否基準は追加しない。
- テストの実行と判定は、`.github/workflows/portal-ci.yml` の「既存テスト」から「集計とGO／NO-GO」までと同じ内容を、手元のシェルに合わせて実行する。判定用のJSONは `test-results/quality/` に出力し、`scripts/quality-gate.mjs` で判定する。
- 実行ログと画面画像を `docs/system-test/evidence/` に保存し、判定結果とあわせて `docs/system-test/system-test-spec.md` の `実施証跡` に記録する。ログに個人環境の絶対パスが含まれる場合は伏せる。
- ポート4174が使用中でポータルを起動できない場合は、そのプロセスを止めずに報告する。
- アプリのコード、設計書、品質ゲートの合否条件は変更しない。環境上確認できない項目は、未確認として記録する。
- コミット、push、IssueやPull Requestの作成には進まない。

要件IDに対応する結果、GO／NO-GOの判定、確認できなかった事項を報告してください。
