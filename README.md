# 頭痛ノート v4.0 — PWA版

## GitHub Pagesで公開する
1. 新規リポジトリ（例：`headache-note`）を作成。GitHub Free なら Public を選択。
2. ZIPの中身をリポジトリのルートにアップロード（ZIPそのものではなく、解凍後のファイルと `icons` フォルダ）。
3. Settings → Pages → Build and deployment → Source: Deploy from a branch → Branch: main → /(root) → Save。
4. Pagesに表示されたHTTPSのURLを開く（例：`https://YOUR-NAME.github.io/headache-note/`）。
5. iPhoneのSafariでそのURLを開き、共有 → ホーム画面に追加 → Webアプリとして開く（表示される場合はオン）→ 追加。
6. ホーム画面から起動し、オンラインの状態で「データ」タブのオフライン準備状況が準備完了になることを確認。必要なら開き直す。機内モードで開き直して動作を確認する。

## 記録について
- 頭部マップ5方向、16箇所、内側・奥の痛み、運動、服薬、履歴、月間カレンダー。
- データは端末内 localStorage（`headache-note-v1`）に保存。外部送信やクラウド同期は実装していない。
- 公開するのはアプリのみ。頭痛記録のJSON/CSVはGitHubにアップロードしないこと。
- 旧版や別端末から移行するには旧版のデータタブでJSONを書き出し、移行先で読み込みまたは貼り付け、「JSONから復元」を押す。IDが同じものは上書きされる。
- iOSのSafariとホーム画面版の保存領域が別になる場合がある。最初にホーム画面版を起動し、以後そちらを使うのがおすすめ。ブラウザデータ削除等に備えてJSONをバックアップする。

## 更新時
- 同じHTTPS URL・保存キーを維持する。`index.html` などを更新する際は `sw.js` の CACHE バージョンも変更。新バージョンをオンラインで開き直す。公開前にJSONバックアップを推奨。
- `index.html` のコードがアプリ本体。`manifest.webmanifest` はインストール設定、`sw.js` はオフライン起動、`icons/` はアイコン。
- フレームワーク、APIキー、ビルド、サーバー側処理は不要。

※ 記録用ツールであり医療診断用ではありません。端末内データの永続性は保証できません。
