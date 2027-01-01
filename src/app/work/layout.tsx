import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Selected Work & Projects",
    description:
        "Explore WordPress, Webflow, Shopify, Next.js, React, SEO, and AI automation projects built by Muhammad Awais.",
    alternates: { canonical: "/work" },
};

export default function WorkLayout({ children }: { children: React.ReactNode }) {
    return children;
}
