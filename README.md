# react-template

Next.js初学者向けの、シンプルなWebサイトテンプレートです。
TypeScriptとTailwind CSSが最初から組み込まれています。

## 構成

- **Next.js 15** (App Router)
- **React 19**
- **TypeScript**
- **Tailwind CSS**

## 環境構築の手順

### 1. Node.jsをインストールする

Next.jsを動かすには **Node.js** が必要です。バージョンは **18.18以上** を推奨します。

#### macOSの場合（推奨：Homebrew経由）

```bash
# Homebrewをまだ入れていない場合はこちらから
# https://brew.sh/

brew install node
```

#### Windowsの場合

[Node.js公式サイト](https://nodejs.org/ja) から「LTS」版のインストーラをダウンロードして実行してください。

#### インストール確認

ターミナル（Windowsの場合はコマンドプロンプトまたはPowerShell）で以下を実行し、バージョンが表示されればOKです。

```bash
node -v
npm -v
```

### 2. このリポジトリを取得する

```bash
git clone <このリポジトリのURL>
cd react-template
```

### 3. 依存パッケージをインストールする

プロジェクトのフォルダ内で以下を実行します。少し時間がかかります（数十秒〜数分）。

```bash
npm install
```

`node_modules` というフォルダが作られ、必要なライブラリがダウンロードされます。

### 4. 開発サーバーを起動する

```bash
npm run dev
```

起動すると、ターミナルに次のように表示されます。

```
▲ Next.js 15.x
- Local:        http://localhost:3000
```

ブラウザで [http://localhost:3000](http://localhost:3000) を開くと、トップページが表示されます。

> ヒント：ターミナルで `Ctrl + C` を押すと開発サーバーを停止できます。

## ファイル構成

```
react-template/
├── app/
│   ├── layout.tsx       # 全ページ共通のレイアウト（ヘッダー/フッターを配置）
│   ├── page.tsx         # トップページ（"/"）
│   ├── about/
│   │   └── page.tsx     # /about ページ
│   ├── contact/
│   │   └── page.tsx     # /contact ページ（フォームのサンプル）
│   └── globals.css      # 全体のスタイル
├── components/
│   ├── Header.tsx       # 共通ヘッダー（ナビゲーション）
│   └── Footer.tsx       # 共通フッター
├── public/              # 画像などの静的ファイルを置く場所
├── next.config.mjs      # Next.jsの設定
├── tailwind.config.ts   # Tailwind CSSの設定
├── tsconfig.json        # TypeScriptの設定
└── package.json         # 依存パッケージと実行コマンド
```

### よく編集するファイル

| ファイル | 役割 |
| --- | --- |
| `app/page.tsx` | トップページの中身。まずはここを編集してみましょう |
| `app/about/page.tsx` | `/about` ページの中身 |
| `app/contact/page.tsx` | `/contact` ページの中身 |
| `app/layout.tsx` | ページ全体の枠（共通のヘッダー/フッター） |
| `components/Header.tsx` | ナビゲーションのリンクを増やす場合はここ |
| `app/globals.css` | 全ページ共通のCSS |

## ページ遷移のしくみ

各リンクは `next/link` の `Link` コンポーネントを使っています。

```tsx
import Link from "next/link";

<Link href="/about">このサイトについて</Link>
```

通常の `<a>` タグと違い、**ページ全体を読み込み直さずに高速に遷移** できるのが特長です。
現在開いているページのリンクは、`usePathname` フックを使って `components/Header.tsx` で
自動的にハイライトされます。

## よく使うコマンド

| コマンド | 内容 |
| --- | --- |
| `npm run dev` | 開発サーバーを起動（編集すると自動でリロード） |
| `npm run build` | 本番用にビルドする |
| `npm run start` | ビルド済みのアプリを起動する |
| `npm run lint` | コードのスタイルチェック |

## 新しいページを追加するには

`app/` フォルダの中に新しいフォルダを作り、その中に `page.tsx` を置きます。
たとえば `/news` というページを増やしたい場合は次のようにします。

```
app/
└── news/
    └── page.tsx
```

`app/news/page.tsx` の中身：

```tsx
export default function NewsPage() {
  return <h1>ニュース</h1>;
}
```

開発サーバーが起動中なら、[http://localhost:3000/news](http://localhost:3000/news) で確認できます。

ヘッダーのナビゲーションにも追加したい場合は `components/Header.tsx` の `links` 配列に
1行足してください。

```tsx
const links = [
  { href: "/", label: "ホーム" },
  { href: "/about", label: "このサイトについて" },
  { href: "/contact", label: "お問い合わせ" },
  { href: "/news", label: "ニュース" }, // ← この行を追加
];
```

## つまずいたときは

- **`npm install` が失敗する** → Node.jsのバージョンが古い可能性があります。`node -v` で18.18以上か確認してください。
- **`localhost:3000` が開かない** → 別のアプリが3000番ポートを使っているかもしれません。ターミナルの表示に出ているURLを確認してください。
- **画面に変更が反映されない** → ブラウザを強制リロード（`Cmd + Shift + R` または `Ctrl + Shift + R`）してください。

## 参考リンク

- [Next.js 公式ドキュメント](https://nextjs.org/docs)
- [Next.js 公式チュートリアル（日本語）](https://nextjs.org/learn)
- [React 公式ドキュメント（日本語）](https://ja.react.dev/)
- [Tailwind CSS 公式ドキュメント](https://tailwindcss.com/docs)
