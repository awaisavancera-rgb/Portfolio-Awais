import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Contact",
    description:
        "Get in touch with Muhammad Awais, Website Developer & AI Automation Expert, for custom websites, Shopify/WordPress/Webflow builds, SEO, or AI automation projects.",
    alternates: { canonical: "/contact" },
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
    return children;
}
