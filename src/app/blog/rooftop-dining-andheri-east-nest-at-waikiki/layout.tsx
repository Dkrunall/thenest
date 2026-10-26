import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Rooftop Dining in Andheri East | The Nest at Waikiki",
  description:
    "Rooftop dining in Andheri East returns. Enjoy Japanese-Continental plates, tiki cocktails and skyline views at The Nest at Waikiki. Book a table.",
  keywords: [
    "rooftop dining in andheri east",
    "rooftop restaurant andheri east",
    "the nest at waikiki",
    "rooftop dining mumbai",
    "sunset dinner",
    "tiki cocktail bar",
    "dj nights andheri east",
    "birthday celebration venue",
  ].join(", "),
  openGraph: {
    title: "Rooftop Dining in Andheri East | The Nest at Waikiki",
    description:
      "Rooftop dining in Andheri East returns. Enjoy Japanese-Continental plates, tiki cocktails and skyline views at The Nest at Waikiki. Book a table.",
    url: "https://thenestatwaikiki.com/blog/rooftop-dining-andheri-east-nest-at-waikiki",
    siteName: "The Nest at Waikiki",
    type: "article",
    publishedTime: "2026-10-26",
  },
  alternates: { canonical: "https://thenestatwaikiki.com/blog/rooftop-dining-andheri-east-nest-at-waikiki" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
