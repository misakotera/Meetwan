export default function Home() {
  return (
    <main className="min-h-screen bg-[#fffaf3] px-6 py-10 text-gray-900">
      <section className="mx-auto flex min-h-[80vh] max-w-3xl flex-col items-center justify-center text-center">
        <p className="mb-4 rounded-full bg-white px-4 py-2 text-sm font-medium shadow-sm">
          🐶 犬猫プロフィール＆イベントプラットフォーム
        </p>

        <h1 className="mb-6 text-5xl font-bold tracking-tight">
          MeetWan
        </h1>

        <p className="mb-8 text-lg leading-8 text-gray-600">
          うちの子のプロフィールを作って、
          <br />
          イベントやおでかけ先で新しい出会いを見つけよう。
        </p>

        <div className="flex flex-col gap-3 sm:flex-row">
          <a
            href="/pets/new"
            className="rounded-full bg-gray-900 px-8 py-4 text-white shadow-md transition hover:opacity-80"
          >
            プロフィールを作成する
          </a>

          <a
            href="/events"
            className="rounded-full bg-white px-8 py-4 shadow-md transition hover:opacity-80"
          >
            イベントを見る
          </a>
        </div>
      </section>
    </main>
  );
}