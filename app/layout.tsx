import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import PreFooterCTA from "@/components/PreFooterCTA";
import Footer from "@/components/Footer";
import Script from "next/script";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
  title: {
    default: "LeadContact Blog",
    template: "%s | LeadContact Blog",
  },
  description: "Global SEO-friendly blog with Next.js, MDX, and high performance.",
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
  openGraph: {
    type: "website",
    title: "LeadContact Blog",
    description: "Global SEO-friendly blog with Next.js, MDX, and high performance.",
    url: "/",
    siteName: "LeadContact Blog",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "LeadContact Blog",
    description: "Global SEO-friendly blog with Next.js, MDX, and high performance.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <Header />
        <Script src="https://www.googletagmanager.com/gtag/js?id=G-8N5BJK64JY" strategy="afterInteractive" />
        <Script id="gtag-init" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);} 
            gtag('js', new Date());
            gtag('config', 'G-8N5BJK64JY');
          `}
        </Script>
        <Script src="https://app.leadcontact.ai/monitor-lc.js" strategy="beforeInteractive" />
        <Script id="lc-monitor-init" strategy="afterInteractive">
          {`
            window.LCTrack && window.LCTrack.init({
              abbrev_name: "LC Blog page",
            });
          `}
        </Script>
        <Script id="chatbase-bootstrap" strategy="afterInteractive">
          {`
            (function(){
              if(!window.chatbase||window.chatbase("getState")!=="initialized"){
                window.chatbase=(...arguments)=>{if(!window.chatbase.q){window.chatbase.q=[]}window.chatbase.q.push(arguments)};
                window.chatbase=new Proxy(window.chatbase,{get(target,prop){if(prop==="q"){return target.q}return(...args)=>target(prop,...args)}})
              }
              const onLoad=function(){
                const script=document.createElement("script");
                script.src="https://www.chatbase.co/embed.min.js";
                script.id="qVUWP0U--IEuioRn2wvmr";
                script.domain="www.chatbase.co";
                document.body.appendChild(script)
              };
              if(document.readyState==="complete"){onLoad()}else{window.addEventListener("load",onLoad)}
            })();
          `}
        </Script>
        <main className="mx-auto max-w-6xl px-6 py-10">{children}</main>
        <div className="mx-auto max-w-6xl px-6">
          <PreFooterCTA />
        </div>
        <Footer />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebSite",
              name: "LeadContact Blog",
              url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
              potentialAction: {
                "@type": "SearchAction",
                target: `${process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"}/?q={search_term_string}`,
                "query-input": "required name=search_term_string",
              },
            }),
          }}
        />
      </body>
    </html>
  );
}
