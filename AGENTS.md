# AGENTS.md

## 最優先：developマージは毎回ユーザー承認（2026-12-24）
実装・修正・規約変更の区切りごとに、作業ブランチまたは既存 integration で検証・コミット・pushまで行う。変更点、バージョン、SHA、検証・未確認事項を報告し、必ず「developにマージしますか？」と質問して停止する。対象変更への明示承認後のみ develop へのマージ・直接push・昇格・配信を許可する。追加変更は再確認。「見たい」「リンク」「続けて」、過去の包括承認、定時タスクは承認の代用にしない。/preview・/deploy develop は既存状態の確認と承認依頼まで。無人実行は作業ブランチ/integrationまで、自動develop昇格は禁止。旧自律統合・毎回develop反映・旧例外より本節を優先。Hit Flow / MD2D を含め、既存の作業ブランチ方式、CI・本番リリース承認・安全ゲートは維持する。正本: [共通規約](https://github.com/emar27181/web-pattern-lab/blob/integration/docs/RULES.md)。
