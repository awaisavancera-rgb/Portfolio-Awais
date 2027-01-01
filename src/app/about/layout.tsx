import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "About",
    description:
        "Learn about Muhammad Awais — Website Developer & AI Automation Expert building high-performance Next.js, WordPress, Shopify, Webflow, and AI automation systems.",
    alternates: { canonical: "/about" },
};

export default function AboutLayout({ children }: { children: React.ReactNode }) {
    return children;
}
