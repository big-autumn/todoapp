# シンプルToDo

Next.js (App Router) + TypeScript + Tailwind CSS で作ったシンプルなToDo管理アプリです。

## 機能

- タスクの追加
- タスクの完了チェック
- タスクの削除
- ブラウザの localStorage に自動保存(サーバー・DB不要)

## セットアップ

Node.js (18以上推奨) がインストールされている環境で実行してください。

```bash
npm install
npm run dev
```

`http://localhost:3000` を開くと確認できます。

## Vercelへのデプロイ

1. このリポジトリをGitHubにpush
2. [Vercel](https://vercel.com) にログインし「New Project」からリポジトリをインポート
3. Framework Preset は自動的に `Next.js` が検出されます(設定変更不要)
4. 「Deploy」をクリックすれば完了です

## 技術構成

- Next.js 14 (App Router)
- TypeScript
- Tailwind CSS
- データ保存: ブラウザの localStorage(バックエンドなし)
