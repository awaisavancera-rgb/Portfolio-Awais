import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Blog & Insights",
    description:
        "Notes and articles by Muhammad Awais on frontend engineering, micro-interactions, Next.js performance, and AI automation.",
    alternates: { canonical: "/blog" },
};

export default function BlogLayout({ children }: { children: React.ReactNode }) {
    return children;
}
