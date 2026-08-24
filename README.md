# UI Is Not Universal

> 作業名。プロジェクト名は公開前に再検討する。

言語や地域によって壊れるUI・UXを、再現可能なアンチパターンとして記録する公開プロジェクトです。

翻訳の誤りだけでなく、IME、フォント、文字方向、レイアウト、氏名・住所・日時など、元言語では見えにくい問題を扱います。各ページは、問題を指摘するだけでなく、なぜ起きるのか、誰が困るのか、どう直し、どう検証するのかまでを一つのURLで共有できることを目指します。

## 現在地

現在は初期基盤の実装段階です。このリポジトリには、設計文書、サイトの骨格、検証用の草稿Patternを収録しています。

実装確認用のサイトをGitHub Pagesで公開しています。

- <https://yumehiko.github.io/ui-is-not-universal/>

現在掲載しているPatternは草稿であり、正式な初回コンテンツリリースではありません。

- [プロジェクト概要](docs/00-project-brief.md)
- [情報設計とコンテンツモデル](docs/01-information-architecture.md)
- [技術選定](docs/02-technical-options.md)
- [インタラクティブデモ設計](docs/03-interactive-demo-design.md)
- [コンテンツとレビュー方針](docs/04-content-and-review-policy.md)
- [初期ロードマップ](docs/05-roadmap.md)
- [公開・ライセンス・運営上の論点](docs/06-open-source-and-governance.md)
- [参考資料](docs/references.md)
- [コントリビューション方針案](CONTRIBUTING.md)

## 提案中の構成

- Astroによる静的サイト
- Markdown / MDXによる記事管理
- Astro Content Collectionsによるメタデータ検証
- TypeScriptとBase UIによる小さな操作デモ
- GitHub ActionsからGitHub Pagesへ公開
- 投稿受付はGitHub Issue Forms、編集はPull Request
- 日本語・英語から開始し、言語別レビュアーとともに拡張

技術選定の理由と代替案は[技術選定](docs/02-technical-options.md)に記録しています。

## 開発環境

- Node.js 24.19.0
- pnpm 10.28.2

```sh
nvm use
corepack enable pnpm
pnpm install
pnpm dev
```

コミット前の一括検証は `pnpm verify`、ChromiumによるE2Eとアクセシビリティ検査は `pnpm test:e2e` で実行します。

## ライセンス

- コードと記事中のコード例：[MIT License](LICENSE-CODE)
- 文章とオリジナル図版：[Creative Commons Attribution 4.0 International](LICENSE-CONTENT)
- 第三者素材：上記ライセンスの対象外。個別の権利表示に従う

詳しい適用範囲は[ライセンス方針](LICENSE.md)を参照してください。

## 最初に作る3ページ

1. **Enter is not always Submit** — IMEの変換確定を送信として扱う問題
2. **A character is not a glyph** — 日本語が中国語用字形で表示される問題
3. **Same font size is not the same readability** — 翻訳後の自動縮小と、言語別タイポグラフィ不足

## リポジトリ名について

`ui-is-not-universal` は説明力を優先した仮名です。公開前に、ドメイン取得可能性、検索性、他プロジェクトとの衝突、否定的に聞こえすぎないかを確認します。
