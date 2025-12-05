import Link from "next/link";
import { getAllPosts } from "@/lib/posts";

export const metadata = {
  title: "Blog",
  description: "Latest articles and updates",
  alternates: { canonical: "/blog" },
};

export default function BlogIndex() {
  const posts = getAllPosts();
  return (
    <div className="mx-auto max-w-3xl px-6 py-12">
      <h1 className="text-3xl font-semibold">Blog</h1>
      <p className="mt-2 text-zinc-600">Latest articles and updates.</p>
      <ul className="mt-8 space-y-6">
        {posts.map((p) => (
          <li key={p.slug} className="border-b pb-6">
            <Link href={`/blog/${p.slug}`} className="text-xl font-medium">
              {p.title}
            </Link>
            <p className="mt-2 text-zinc-600">{p.description}</p>
            <span className="mt-2 block text-sm text-zinc-500">{new Date(p.date).toLocaleDateString()}</span>
          </li>
        ))}
      </ul>
      <div className="mt-8">
        <Link href="/blog/page/1" className="rounded bg-black px-4 py-2 text-white dark:bg-white dark:text-black">Paginated view</Link>
      </div>
    </div>
  );
}
