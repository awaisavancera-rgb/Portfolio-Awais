import type { Metadata } from "next";
import { LegalPage, type LegalSection } from "@/components/LegalPage";

export const metadata: Metadata = {
    title: "Privacy Policy | Muhammad Awais",
    description: "How Muhammad Awais handles messages, emails, and basic information shared on this portfolio website.",
};

const privacySections: LegalSection[] = [
    {
        id: "short-version",
        num: "01",
        title: "The Short Version",
        paragraphs: [
            "I respect your privacy and keep things minimal. This is a personal portfolio website, not a data broker. I don't sell your details, run intrusive ad trackers, or ask you to create an account just to browse my work.",
            "The only personal information I receive is whatever you actively choose to send me when you get in touch.",
        ],
    },
    {
        id: "what-you-share",
        num: "02",
        title: "Information You Share With Me",
        paragraphs: [
            "Depending on how you reach out, you may share a few basic contact details with me:",
        ],
        bullets: [
            "Contact form: your full name, email address, inquiry type (such as Freelance Work or Full-time Job), and the message you write.",
            "Footer newsletter box: your email address if you choose to sign up for updates.",
            "Direct contact: your email address, phone number, or chat messages if you email awais@hireawais.com, call +92 310 3751421, or message me on WhatsApp or LinkedIn.",
        ],
    },
    {
        id: "how-info-is-used",
        num: "03",
        title: "How I Use Your Details",
        paragraphs: [
            "Anything you send is used strictly to reply to your inquiry, discuss potential projects, send proposals or invoices if we work together, and stay in touch during a project.",
            "I will never rent, sell, or trade your email address or phone number to third parties, and I won't add you to cold marketing lists.",
        ],
    },
    {
        id: "third-party-services",
        num: "04",
        title: "Tools That Help Run This Site",
        paragraphs: [
            "To keep the website fast and reliable without storing a heavy database of visitor records, I rely on a couple of standard services:",
        ],
        bullets: [
            "FormSubmit processes submissions from the contact page and forwards them straight to my email inbox.",
            "Standard web hosting infrastructure may temporarily log basic technical details like IP address, browser type, and request time to prevent abuse and keep the site online.",
        ],
    },
    {
        id: "cookies-and-tracking",
        num: "05",
        title: "Cookies & Browser Storage",
        paragraphs: [
            "This site does not load third-party ad networks or retargeting pixels. Your browser may only handle basic technical functionality needed to load pages and smooth transitions cleanly.",
            "You can clear or block cookies anytime from your browser settings without breaking your ability to view my portfolio.",
        ],
    },
    {
        id: "external-websites",
        num: "06",
        title: "Links to Other Platforms",
        paragraphs: [
            "My portfolio includes links to LinkedIn, GitHub, Instagram, Fiverr, WhatsApp, and live client websites. Once you click through to another site, their own privacy policy applies — I don't control how those platforms collect or manage data.",
        ],
    },
    {
        id: "your-rights",
        num: "07",
        title: "Keeping & Deleting Your Information",
        paragraphs: [
            "I keep past inquiry emails only as long as they're useful for answering your message, referencing ongoing work, or keeping basic business records.",
            "If you'd like me to delete an old message, update your contact details, or confirm what information I have from our conversation, send a quick email to awais@hireawais.com and I'll handle it promptly.",
        ],
    },
    {
        id: "policy-updates",
        num: "08",
        title: "Updates & Contact",
        paragraphs: [
            "If I ever add new features to the site that change how information is handled — such as analytics or a managed email newsletter — I will update this page before turning them on.",
            "Questions about your privacy? Reach me directly at awais@hireawais.com or +92 310 3751421 (Karachi, Pakistan).",
        ],
    },
];

export default function PrivacyPage() {
    return (
        <LegalPage
            eyebrow="PRIVACY & TRUST"
            titlePrimary="Privacy"
            titleMuted="Policy."
            lead="Here is a clear, honest breakdown of what happens when you visit this site or send me a message. No hidden trackers, no fine-print tricks."
            lastUpdated="December 2026"
            relatedPage={{ label: "Read Terms & Conditions", href: "/terms" }}
            sections={privacySections}
        />
    );
}
