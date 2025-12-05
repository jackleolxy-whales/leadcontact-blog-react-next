import Link from "next/link";

export default function PreFooterCTA() {
  return (
    <section className="mx-auto max-w-6xl rounded-2xl border px-8 py-10 bg-gradient-to-br from-zinc-50 to-white dark:from-zinc-900 dark:to-black">
      <div className="flex flex-col items-start gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h2 className="text-2xl font-semibold">Subscribe for growth and SEO insights</h2>
          <p className="mt-1 text-zinc-600 dark:text-zinc-400">Get the latest posts delivered to your inbox.</p>
        </div>
        <div className="flex items-center gap-3">
          <Link href="/blog" className="rounded bg-black px-4 py-2 text-white dark:bg-white dark:text-black">Read blog</Link>
          <a
            href="/rss.xml"
            className="rounded border px-4 py-2 hover:bg-zinc-50 dark:hover:bg-zinc-900"
            target="_blank"
            rel="noopener noreferrer"
          >
            RSS
          </a>
        </div>
      </div>
    </section>
  );
}
