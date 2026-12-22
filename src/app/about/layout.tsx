import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "About",
    description:
        "Learn more about Muhammad Awais — background, technical stack, design approach, and experience building Next.js, Shopify, WordPress, and AI-powered web products.",
    alternates: { canonical: "/about" },
};

export default function AboutLayout({ children }: { children: React.ReactNode }) {
    return children;
}
