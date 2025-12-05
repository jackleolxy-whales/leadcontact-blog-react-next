import Link from "next/link";
import Image from "next/image";

export default function Footer() {
  return (
    <footer className="mt-16 border-t">
      <div className="mx-auto max-w-6xl px-6 py-10">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          <div>
            <h3 className="text-sm font-semibold">About</h3>
            <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">LeadContact Blog shares product growth and SEO engineering practices.</p>
          </div>
          <div>
            <h3 className="text-sm font-semibold">Resources</h3>
            <ul className="mt-2 space-y-2 text-sm">
              <li><Link href="/blog">Blog</Link></li>
              <li><a href="/rss.xml" target="_blank" rel="noopener noreferrer">RSS</a></li>
              <li><Link href="/blog/page/1">All Posts</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold">Company</h3>
            <ul className="mt-2 space-y-2 text-sm">
              <li><a href="https://app.leadcontact.ai" target="_blank" rel="noopener noreferrer">LeadContact</a></li>
              <li>
                <a href="https://www.google.com/search?q=leadcontact" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2">
                  <Image src="https://leadcontact.ai/images/google.svg" alt="Google" width={16} height={16} />
                  <span>Google</span>
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold">Follow</h3>
            <ul className="mt-2 space-y-2 text-sm">
              <li><a href="https://twitter.com" target="_blank" rel="noopener noreferrer">Twitter</a></li>
              <li><a href="https://github.com" target="_blank" rel="noopener noreferrer">GitHub</a></li>
            </ul>
          </div>
        </div>
        <div className="mt-10 flex items-center justify-between border-t pt-6">
          <p className="text-sm text-zinc-500">© {new Date().getFullYear()} LeadContact Blog</p>
          <div className="flex items-center gap-4 text-sm">
            <Link href="/">Home</Link>
            <Link href="/blog">Blog</Link>
            <a href="/rss.xml" target="_blank" rel="noopener noreferrer">RSS</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
