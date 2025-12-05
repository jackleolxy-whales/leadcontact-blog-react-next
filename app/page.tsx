import Link from "next/link";
import Image from "next/image";
import { getAllPosts } from "@/lib/posts";

export default function Home() {
  const posts = getAllPosts().slice(0, 6);
  const [featured, ...rest] = posts;
  return (
    <div className="space-y-12">
      <section className="flex flex-col items-start gap-6 md:flex-row md:items-center md:justify-between">
        <div className="max-w-2xl">
          <h1 className="text-4xl font-semibold tracking-tight">Insights for global SEO and product growth</h1>
          <p className="mt-3 text-zinc-600 dark:text-zinc-400">Actionable articles on technical SEO, content, and engineering that drive acquisition.</p>
          <div className="mt-6 flex items-center gap-3">
            <Link href="/blog" className="rounded bg-black px-4 py-2 text-white dark:bg-white dark:text-black">Read the latest</Link>
            <a href="/rss.xml" className="rounded border px-4 py-2 hover:bg-zinc-50 dark:hover:bg-zinc-900" target="_blank" rel="noopener noreferrer">RSS</a>
          </div>
        </div>
        <div className="hidden md:block">
          <Image src="https://app.leadcontact.ai/assets/logo-new-DYZWdaV4.png" alt="LeadContact" width={180} height={48} />
        </div>
      </section>

      {featured && (
        <section className="grid grid-cols-1 gap-6 md:grid-cols-3">
          <article className="col-span-2 rounded-2xl border p-6">
            <Link href={`/blog/${featured.slug}`} className="text-2xl font-medium">
              {featured.title}
            </Link>
            <p className="mt-2 text-zinc-600 dark:text-zinc-400">{featured.description}</p>
            <span className="mt-2 block text-sm text-zinc-500">{new Date(featured.date).toLocaleDateString()}</span>
          </article>
          <div className="space-y-4">
            {rest.slice(0, 2).map((p) => (
              <article key={p.slug} className="rounded-2xl border p-4">
                <Link href={`/blog/${p.slug}`} className="text-lg font-medium">
                  {p.title}
                </Link>
                <span className="mt-1 block text-sm text-zinc-500">{new Date(p.date).toLocaleDateString()}</span>
              </article>
            ))}
          </div>
        </section>
      )}

      <section>
        <h2 className="text-xl font-semibold">Latest</h2>
        <ul className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-3">
          {posts.map((p) => (
            <li key={p.slug} className="rounded-2xl border p-4">
              <Link href={`/blog/${p.slug}`} className="text-base font-medium">
                {p.title}
              </Link>
              <p className="mt-1 line-clamp-2 text-sm text-zinc-600 dark:text-zinc-400">{p.description}</p>
              <span className="mt-2 block text-xs text-zinc-500">{new Date(p.date).toLocaleDateString()}</span>
            </li>
          ))}
        </ul>
        <div className="mt-6">
          <Link href="/blog/page/1" className="rounded border px-4 py-2 hover:bg-zinc-50 dark:hover:bg-zinc-900">See all posts</Link>
        </div>
      </section>
    </div>
  );
}
