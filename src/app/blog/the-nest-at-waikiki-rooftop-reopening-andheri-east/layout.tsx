import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "The Nest at Waikiki Reopens: Rooftop Dining Andheri",
  description:
    "The Nest at Waikiki, the Peninsula Grand rooftop in Andheri East, is reopening after the monsoon. Explore the menu and book your table.",
  keywords: [
    "the nest at waikiki reopening",
    "rooftop restaurant andheri east",
    "rooftop dining andheri east",
    "peninsula grand rooftop",
    "tiki cocktail bar mumbai",
    "the nest at waikiki",
  ].join(", "),
  openGraph: {
    title: "The Nest at Waikiki Reopens: Rooftop Dining Andheri",
    description:
      "The Nest at Waikiki, the Peninsula Grand rooftop in Andheri East, is reopening after the monsoon. Explore the menu and book your table.",
    url: "https://thenestatwaikiki.com/blog/the-nest-at-waikiki-rooftop-reopening-andheri-east",
    siteName: "The Nest at Waikiki",
    type: "article",
    publishedTime: "2026-10-26",
  },
  alternates: { canonical: "https://thenestatwaikiki.com/blog/the-nest-at-waikiki-rooftop-reopening-andheri-east" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
