# 反応機能
現時点はブラウザ内のみ。ハートと星は各作品に各1件、独立した真偽値。再クリックで解除。公開人気度は表示しない。保存失敗時は成功扱いしない。作品IDは既存のsrc/videoId/url、今後は明示idを固定する。端末・ブラウザ・originをまたいだ人物判定はできない。

## 将来のAPI（未稼働）
- GET /api/reactions?workId=... : likeCount（公開の集計）、viewerLiked、viewerFavorited（本人のみ）
- PUT /api/reactions/:workId/:kind : {"active":true} または false。状態指定。認証セッションから内部user_idを取得し、bodyのuser_id/countは受けない。
- server/reactions/schema.sql の複合主キーで競合・連打・再送時の重複を防ぐ。INSERT ON CONFLICT DO NOTHING / DELETE をパラメータ化し、実在する公開作品のみ許可。集計は行数から計算。認証済みアカウント単位で一意、複数アカウントを作る同一人物の完全排除は不可能。
- OIDCなどの認証、CSRF対策、レート制限、入力制限。星は非公開。公開APIは匿名集計のみ。権限・並行リクエストテスト必須。ローカルからサーバーへの移行はログインと明示同意後。現状API通信なし。
