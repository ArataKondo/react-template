import Link from "next/link";

export default function AboutPage() {
  return (
    <section className="max-w-3xl mx-auto px-6 py-16">
      <h1 className="text-4xl font-bold tracking-tight">このサイトについて</h1>
      <p className="mt-6 text-gray-600 dark:text-gray-400">
        このページは <code className="px-2 py-1 bg-gray-100 dark:bg-gray-800 rounded">app/about/page.tsx</code> に
        書かれています。フォルダの名前がそのままURL（<code>/about</code>）になります。
      </p>

      <h2 className="text-2xl font-semibold mt-12 mb-4">ページ遷移のしくみ</h2>
      <p className="text-gray-600 dark:text-gray-400">
        Next.jsでは <code>{`<Link href="/about">`}</code> を使うと、ページ全体を読み込み直さずに
        高速にページ遷移できます。普通の <code>{`<a>`}</code> タグとの大きな違いです。
      </p>

      <div className="mt-12 flex gap-3">
        <Link
          href="/"
          className="px-5 py-2 rounded-md border border-gray-300 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-800 transition"
        >
          ← ホームへ戻る
        </Link>
        <Link
          href="/contact"
          className="px-5 py-2 rounded-md bg-gray-900 text-white hover:bg-gray-700 dark:bg-white dark:text-gray-900 dark:hover:bg-gray-200 transition"
        >
          お問い合わせへ →
        </Link>
      </div>
    </section>
  );
}
