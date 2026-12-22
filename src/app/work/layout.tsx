import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Selected Work & Projects",
    description:
        "Explore selected web development, Shopify e-commerce, WordPress, React, and interactive UI projects built by Muhammad Awais.",
    alternates: { canonical: "/work" },
};

export default function WorkLayout({ children }: { children: React.ReactNode }) {
    return children;
}
