import Link from "next/link";
import { getAllPosts } from "@/lib/posts";
import type { Metadata } from "next";

type Props = { params: { page: string } };

const PAGE_SIZE = 10;

export async function generateStaticParams() {
  const total = getAllPosts().length;
  const pages = Math.max(1, Math.ceil(total / PAGE_SIZE));
  return Array.from({ length: pages }, (_, i) => ({ page: String(i + 1) }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const pageNum = Math.max(1, parseInt(params.page, 10) || 1);
  return {
    title: `Blog - Page ${pageNum}`,
    description: "Latest articles and updates",
    alternates: { canonical: `/blog/page/${pageNum}` },
  };
}

export default function BlogPaged({ params }: Props) {
  const pageNum = Math.max(1, parseInt(params.page, 10) || 1);
  const posts = getAllPosts();
  const totalPages = Math.max(1, Math.ceil(posts.length / PAGE_SIZE));
  const start = (pageNum - 1) * PAGE_SIZE;
  const pagePosts = posts.slice(start, start + PAGE_SIZE);

  return (
    <div className="mx-auto max-w-3xl px-6 py-12">
      <h1 className="text-3xl font-semibold">Blog</h1>
      <ul className="mt-8 space-y-6">
        {pagePosts.map((p) => (
          <li key={p.slug} className="border-b pb-6">
            <Link href={`/blog/${p.slug}`} className="text-xl font-medium">
              {p.title}
            </Link>
            <p className="mt-2 text-zinc-600">{p.description}</p>
            <span className="mt-2 block text-sm text-zinc-500">{new Date(p.date).toLocaleDateString()}</span>
          </li>
        ))}
      </ul>

      <nav className="mt-8 flex items-center gap-4">
        {pageNum > 1 && (
          <Link href={`/blog/page/${pageNum - 1}`} className="rounded border px-3 py-1">Prev</Link>
        )}
        <span className="text-sm text-zinc-600">
          Page {pageNum} of {totalPages}
        </span>
        {pageNum < totalPages && (
          <Link href={`/blog/page/${pageNum + 1}`} className="rounded border px-3 py-1">Next</Link>
        )}
      </nav>
    </div>
  );
}
