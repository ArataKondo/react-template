import Link from "next/link";

export default function ContactPage() {
  return (
    <section className="max-w-3xl mx-auto px-6 py-16">
      <h1 className="text-4xl font-bold tracking-tight">お問い合わせ</h1>
      <p className="mt-6 text-gray-600 dark:text-gray-400">
        これはフォームのサンプルです。送信機能はまだありません。
        <br />
        <code className="px-2 py-1 bg-gray-100 dark:bg-gray-800 rounded">app/contact/page.tsx</code> を編集して、自由に作り変えてみましょう。
      </p>

      <form className="mt-10 space-y-5">
        <div>
          <label htmlFor="name" className="block text-sm font-medium mb-1">
            お名前
          </label>
          <input
            id="name"
            type="text"
            className="w-full px-3 py-2 rounded-md border border-gray-300 dark:border-gray-700 bg-transparent"
            placeholder="山田 太郎"
          />
        </div>

        <div>
          <label htmlFor="email" className="block text-sm font-medium mb-1">
            メールアドレス
          </label>
          <input
            id="email"
            type="email"
            className="w-full px-3 py-2 rounded-md border border-gray-300 dark:border-gray-700 bg-transparent"
            placeholder="you@example.com"
          />
        </div>

        <div>
          <label htmlFor="message" className="block text-sm font-medium mb-1">
            メッセージ
          </label>
          <textarea
            id="message"
            rows={5}
            className="w-full px-3 py-2 rounded-md border border-gray-300 dark:border-gray-700 bg-transparent"
            placeholder="ご自由にお書きください"
          />
        </div>

        <button
          type="button"
          className="px-6 py-3 rounded-md bg-gray-900 text-white hover:bg-gray-700 dark:bg-white dark:text-gray-900 dark:hover:bg-gray-200 transition"
        >
          送信する（サンプル）
        </button>
      </form>

      <div className="mt-12">
        <Link href="/" className="text-sm hover:underline">
          ← ホームへ戻る
        </Link>
      </div>
    </section>
  );
}
