import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-24 text-center">
      <h1 className="text-3xl font-semibold">Page not found</h1>
      <p className="mt-2 text-zinc-600">The page you are looking for does not exist.</p>
      <div className="mt-6 flex items-center justify-center gap-4">
        <Link href="/" className="rounded bg-black px-4 py-2 text-white dark:bg-white dark:text-black">Go home</Link>
        <Link href="/blog" className="rounded border px-4 py-2">View blog</Link>
      </div>
    </div>
  );
}
