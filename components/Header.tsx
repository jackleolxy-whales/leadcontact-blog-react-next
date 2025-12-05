import Link from "next/link";
import Image from "next/image";

export default function Header() {
  return (
    <header className="sticky top-0 z-40 border-b bg-white/90 backdrop-blur dark:bg-black/70">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-3">
        <Link href="/" aria-label="LeadContact Home" className="flex items-center gap-3">
          <Image
            src="https://app.leadcontact.ai/assets/logo-new-DYZWdaV4.png"
            alt="LeadContact"
            width={120}
            height={32}
            priority
          />
        </Link>
        <nav aria-label="Primary" className="flex items-center gap-6 text-sm">
          <Link href="/" className="hover:opacity-80">Home</Link>
          <Link href="/blog" className="hover:opacity-80">Blog</Link>
          <Link href="/blog/page/1" className="hover:opacity-80">All Posts</Link>
          <a
            href="/rss.xml"
            className="rounded border px-3 py-1 hover:bg-zinc-50 dark:hover:bg-zinc-900"
            target="_blank"
            rel="noopener noreferrer"
          >
            RSS
          </a>
        </nav>
      </div>
    </header>
  );
}
