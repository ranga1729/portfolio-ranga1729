import type { Metadata } from "next";
import { ARTICLES } from "@/data/articles";
import ArticlesHeader from "@/components/articles/articles-header";
import ArticlesGrid from "@/components/articles/articles-grid";

export const metadata: Metadata = {
  title: "Articles",
  description:
    "Technical writing by Ranga Mudunkotuwa on AI, machine learning, React, networking, and computer science fundamentals.",
  alternates: {
    canonical: "/articles",
  },
  openGraph: {
    title: "Articles | Ranga Mudunkotuwa",
    description:
      "Technical writing by Ranga Mudunkotuwa on AI, machine learning, React, networking, and computer science fundamentals.",
    url: "/articles",
    type: "website",
    images: [
      {
        url: "/images/profile_seo.jpg",
        width: 1200,
        height: 630,
        alt: "Ranga Mudunkotuwa - Articles",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Articles | Ranga Mudunkotuwa",
    description:
      "Technical writing by Ranga Mudunkotuwa on AI, machine learning, React, networking, and computer science fundamentals.",
    images: ["/images/profile_seo.jpg"],
  },
};

export default function ArticlesPage() {
  return (
    <main className="mx-auto flex min-h-[calc(100dvh-5rem)] w-full max-w-6xl flex-1 flex-col border-x border-border bg-background px-4 py-14 sm:px-8 sm:py-24 lg:px-16">
      <ArticlesHeader />
      <div className="mt-10 sm:mt-12">
        <ArticlesGrid articles={ARTICLES} />
      </div>
    </main>
  );
}