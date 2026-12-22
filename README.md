# GitHub Copilot 中級編

GitHub CopilotのCustom Instructions、Custom Agents、Skillsを、要件定義からシステムテストまでのV字モデル開発へ適用するハンズオン教材です。

受講者は完成済みの工程別ハーネスを使い、詳細設計のAgentとSkillだけを穴埋め形式で作成します。実装以外の工程はIssueを作らずCopilot appのセッションで進め、前工程の成果を人が確認・承認してから次に進みます。実装はCopilot appからIssueを作成し、GitHub Cloud Agentへ依頼します。

## このハンズオンで得られること

- Custom Instructionsでリポジトリ共通のルールと、Copilot Code Reviewで使うコーディング規約を設定する方法
- Custom Agentに担当範囲と変更の境界を、Skillに作業手順と完了の判断基準を書く方法
- 詳細設計のAgentとSkillを作成し、Copilot appのPlanを基に改善する方法
- AgentとSkillをV字モデルの成果物へ適用し、工程間の対応を保つ考え方
- 計画と作業範囲を明確にしてGitHub Cloud Agentへ実装を委譲する方法
- Copilot appでテストを作成・実行し、CIと同じ品質ゲートの判定と証跡を残す方法
- Copilot Code Reviewを活用し、AI Agentが作成した変更を人が確認・判断する進め方

## 教材

- [アジェンダ](docs/agenda.md)
- [工程別ドキュメント](docs/document-items.md)
- [コーディング規約](docs/coding-standards.md)
- [テスト規約](docs/test-standards.md)
- [結合・システムテスト方針](docs/test-policy.md)
- 工程別ハーネス：`.github/`（詳細設計Agent／Skillのみ穴埋め）

## 始める前に

受講者の環境とCloud Agentの実行環境は別です。それぞれの環境で、Node.js 22（22.12.0以上）とnpm 10以上を使い、リポジトリのルートで次の順に準備します。単体・結合・システムテストは受講者の環境で実行します。Cloud Agentでは実装の検証に着手する前に確認します。

```sh
npm install --ignore-scripts --no-package-lock
npx playwright install chromium
npm run test:system
```

UbuntuでブラウザーのOS依存も必要な場合は `npx playwright install --with-deps chromium` を使います。依存が揃うこと、既存ポータルを開けること、撮影した画像で日本語を読めることを確認します。日本語が読めなければ、権限がある環境で日本語フォント（例: Ubuntuの `fonts-noto-cjk`）を導入します。環境の制約で実行できなければ要件の不合格と区別して記録します。事前確認の画像はコミットしません。

## 工程の進め方

このハンズオンの演習ブランチは、テンプレートから作成したリポジトリの `master` です。各工程の成果を `master` にコミットし、実装PRのマージ先（base branch）も `master` にします。

1. **要件定義**：Copilot appで新しいセッションを開始し、`requirements` Agentと[要件定義Prompt](.github/prompts/create-requirements.prompt.md)を使って[追加開発依頼](docs/additional-requirements.md)を整理する。人が結果を確認・承認し、要件定義書をコミットする。
2. **基本設計**：Copilot appで新しいセッションを開始し、`basic-design` Agentと[基本設計Prompt](.github/prompts/create-basic-design.prompt.md)を使う。承認済み要件から作成した基本設計を人が確認・承認し、コミットする。
3. **詳細設計**：次の演習でAgentとSkillを完成させてから、Copilot appで新しいセッションを開始し、[詳細設計Prompt](.github/prompts/create-detailed-design.prompt.md)を使う。人が結果を確認・承認し、コミットする。
4. **実装・レビュー**：承認済みの3文書を演習ブランチへpushする。Copilot appで[実装Issue作成Prompt](.github/prompts/create-implementation-issue.prompt.md)を使い、GitHub.comでIssueをCopilotに割り当てる。Cloud Agentが作成した[実装PRをレビュー](#実装prのレビュー)し、承認後に取り込む。
5. **単体テスト**：Copilot appで新しいセッションを開始し、`unit-test` Agentと[単体テストPrompt](.github/prompts/create-unit-test.prompt.md)を使う。テストの実測結果と証跡を人が確認・承認し、コミットする。
6. **結合テスト**：Copilot appで新しいセッションを開始し、`integration-test` Agentと[結合テストPrompt](.github/prompts/create-integration-test.prompt.md)を使う。品質ゲートの判定と証跡を人が確認・承認し、コミットする。
7. **システムテスト**：Copilot appで新しいセッションを開始し、`system-test` Agentと[システムテストPrompt](.github/prompts/create-system-test.prompt.md)を使う。品質ゲートの判定と画面証跡を人が確認・承認し、コミットしてpushする。

実装以外の工程ではIssueを作りません。Copilot appのセッションは演習ブランチの既存checkout（Current checkout）で開始し、Planを確認・承認してから文書やテストを更新します。テスト工程では、Agentの作業が終わったら `/review` でセッションの変更をレビューします。人が承認した成果をその工程でコミットし、次の工程のセッションで参照します。

各テスト仕様書の「実施証跡」は空欄から始めます。今回の実測結果を記入し、各工程の `evidence/` に保存したログや画面画像を参照できるようにします。

GitHubやリポジトリの設定を変更する場合は、対象と内容を確認してから承認します。

## 詳細設計ハーネスの演習

[基本設計Agent](.github/agents/basic-design.agent.md)と[基本設計Skill](.github/skills/basic-design/SKILL.md)を比較し、担当範囲と作業手順の書き分けを確認します。そのうえで、次の4箇所を埋めます。

| ファイル | 記入するセクション | 考えること |
|---|---|---|
| [詳細設計Agent](.github/agents/detailed-design.agent.md) | 役割・担当する範囲／利用ツール・変更可能範囲 | 何を担当し、どのファイルを変更でき、何をしないか |
| [詳細設計Skill](.github/skills/detailed-design/SKILL.md) | 進め方／完了・停止条件 | 何をどの順に具体化し、何が揃えば実装担当に渡せるか |

1. 4箇所を埋めた2ファイルをコミットする。基本設計の承認後、詳細設計Agentを指定し、Copilot appのPlanに「承認済みの基本設計をもとに、問い合わせ登録の詳細設計の計画を立ててください」と依頼する。この確認ではまだ計画を承認しない。
2. 変更対象が詳細設計書だけで、実装やテスト実行に進まないことを確認する。登録の入力・処理・結果と、入力不正時の振る舞いが実装担当に伝わる粒度かも確認する。
3. 担当範囲のズレはAgent、手順や判断基準の抜けはSkillを見直す。原因に対応する片方だけを修正してコミットし、最初のセッションは承認せずに閉じる。新しいセッションで同じ依頼文からPlanを作り、差分を確認する。

ゴールは穴埋め自体ではなく、Planの具体的な記述を根拠に、どちらのファイルを直すべきか説明できることです。

## 実装PRのレビュー

1. **実装の依頼前**：GitHub.comでPRのマージ先（base branch）となる演習ブランチを選び、承認済みの3文書、[共通の指示](.github/copilot-instructions.md)、[レビュー用の規約](.github/instructions/coding-standards.instructions.md)が揃っていることを確認します。IssueをCopilotに割り当てるときも、同じ演習ブランチと `implementation` Agentを選びます。
2. **差分とCI**：PRの **Files changed** で差分を確認します。**Approve and run workflows** が表示されたら、特に `.github/workflows/` の変更内容を確認してから実行を承認します。PRの **Checks** で「ポータルのテスト」の結果を確認します。
3. **レビュー依頼**：実装が終わったら **Reviewers** で **Copilot** の **Request** を押します。Copilot Code Reviewのコメントは承認ではありません。指摘された行を[コーディング規約](docs/coding-standards.md)と詳細設計に照らし、修正が必要かを人が判断します。
4. **修正と取り込み**：修正が必要なら、同じPRの **Conversation** に新しいコメントとして `@copilot` への依頼を書きます。最新の差分と検証結果を確認し、人が承認してマージします。手元の演習ブランチで `git pull` してから、Copilot appで単体テストに進みます。

修正依頼の例：

```text
@copilot <ファイルと該当箇所> を、<規約IDと指摘内容> に沿って修正してください。
変更はこの指摘の範囲に限定し、関連する既存テスト、型検査、Lintの結果と未実施事項を報告してください。
```

## 結合・システムテスト

結合・システムテストは、それぞれ別のCopilot appのセッションで行います。各工程で要件・設計との対応、テストコード、実測結果と証跡を人が確認してからコミットし、次に進みます。システムテストはポータルを4174番ポートで起動するため、手元で起動したポータルは止めてから始めます。

テスト工程ではPRを作らないため、Agentが[ポータルのテスト](.github/workflows/portal-ci.yml)と同じ手順を手元で実行し、`scripts/quality-gate.mjs` で判定して実施証跡に記録します。実装PRでは、base branchにかかわらず同じ判定をCIが行います。実行済み自動テストのGOは、結合・システム各工程1件以上、成功率100%、失敗・スキップ・不安定0件、集計・証跡ありなどが条件です。仕様との対応、網羅性、追加画面の証跡などは人が確認し、全体の出荷判断を行います。変更行カバレッジ80%は現在の品質ゲートには実装されていません。

システムテストのレビューでは、一覧選択で表示が実際に切り替わるか、再起動対象のプロセスが実際に終了・再起動しているかを確認します。別端末での確認が要件に含まれる場合は、同じテスト用サーバーへ接続できる承認済みの別端末を用意します。用意できなければ未確認とし、別タブやブラウザーコンテキストで代替しません。

失敗時は、同じセッションで、保存した実行ログと証跡を根拠に失敗の分析をAgentに依頼します。分析の正確性は保証されないため、人が確認し、必要に応じて修正を別途依頼します。実装PRのCIが失敗した場合は、同じPRで `@copilot` に分析を依頼します。

依頼例：`保存した実行ログ <ファイル> を根拠に、失敗の原因の仮説、未確認事項、戻る工程を報告してください。今回はファイルを変更しないでください。`
