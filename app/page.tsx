import Link from "next/link";

export default function Home() {
  return (
    <>
      <section className="max-w-5xl mx-auto px-6 py-20 text-center">
        <h1 className="text-4xl sm:text-5xl font-bold tracking-tight">
          React Template
        </h1>
        <p className="mt-6 text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
          これは初学者向けのシンプルなテンプレートです。
          <br />
          このページを編集して、自分だけのWebサイトを作ってみましょう。
        </p>
        <div className="mt-10 flex gap-4 justify-center flex-wrap">
          <Link
            href="/about"
            className="px-6 py-3 rounded-md bg-gray-900 text-white hover:bg-gray-700 dark:bg-white dark:text-gray-900 dark:hover:bg-gray-200 transition"
          >
            このサイトについて
          </Link>
          <Link
            href="/contact"
            className="px-6 py-3 rounded-md border border-gray-300 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-800 transition"
          >
            お問い合わせ
          </Link>
        </div>
      </section>

      <section className="max-w-5xl mx-auto px-6 py-16">
        <h2 className="text-3xl font-bold text-center mb-12">特徴</h2>
        <div className="grid sm:grid-cols-3 gap-6">
          <FeatureCard
            title="Next.js 15"
            description="App Routerを採用した、最新のReactフレームワーク。"
          />
          <FeatureCard
            title="TypeScript"
            description="型安全なコードで、バグを早期に発見できます。"
          />
          <FeatureCard
            title="Tailwind CSS"
            description="クラス名だけで素早くスタイリングできます。"
          />
        </div>
      </section>
    </>
  );
}

function FeatureCard({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <div className="p-6 rounded-lg border border-gray-200 dark:border-gray-800">
      <h3 className="font-semibold text-lg mb-2">{title}</h3>
      <p className="text-sm text-gray-600 dark:text-gray-400">{description}</p>
    </div>
  );
}
