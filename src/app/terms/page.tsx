import type { Metadata } from "next";
import { LegalPage, type LegalSection } from "@/components/LegalPage";

export const metadata: Metadata = {
    title: "Terms & Conditions | Muhammad Awais",
    description: "Plain-English terms for browsing Muhammad Awais's portfolio and working together on web or software projects.",
};

const termsSections: LegalSection[] = [
    {
        id: "using-this-site",
        num: "01",
        title: "Using This Website",
        paragraphs: [
            "This website is my personal portfolio, built to share my past projects, experience, and ways to get in touch. You are welcome to browse, read case studies, and share links to my work.",
            "All I ask is that you use the site respectfully. Please do not copy the code or layout to republish as your own template, try to break the site, or spam the contact form.",
        ],
    },
    {
        id: "ownership-and-work",
        num: "02",
        title: "Work Samples & Ownership",
        paragraphs: [
            "Unless noted otherwise, the writing, code, visual layouts, and personal branding on this site belong to me. Client names, product photos, and trademarks shown in case studies belong to their respective owners.",
            "When we work together on a client project, the custom code and agreed deliverables become yours once final payment is completed. Unless we sign a separate confidentiality agreement (NDA), I may showcase the finished work in my portfolio and case studies.",
        ],
    },
    {
        id: "starting-a-project",
        num: "03",
        title: "Inquiries & Starting Work",
        paragraphs: [
            "Sending a message through the contact form, email, LinkedIn, or WhatsApp starts a conversation, not a binding agreement. A project officially begins only after we confirm the scope, timeline, deliverables, and pricing in writing.",
        ],
        bullets: [
            "Quotes and timelines shared in early emails are estimates until we finalize the exact feature list.",
            "For freelance platforms like Fiverr, that platform's order terms also apply alongside whatever we agree on in chat.",
            "I reserve the right to decline a project if the schedule is full or the work isn't the right fit.",
        ],
    },
    {
        id: "payments-and-revisions",
        num: "04",
        title: "Payments, Milestones & Changes",
        paragraphs: [
            "Most projects follow a straightforward milestone schedule: an initial deposit to lock in your slot and begin work, followed by agreed milestone payments and the remaining balance before final deployment or handover.",
            "Reasonable rounds of feedback and polish are always built into my workflow. If new pages, integrations, or major direction changes come up after we've already started, I'll let you know up front how that affects the timeline or budget before doing the extra work.",
        ],
    },
    {
        id: "timelines-and-feedback",
        num: "05",
        title: "Timelines & Client Materials",
        paragraphs: [
            "Keeping a launch date takes both sides. I commit to hitting my milestones, and I rely on timely feedback, copy, brand assets, and any required account access (like Shopify, WordPress, or hosting logins) from you.",
            "If feedback or materials pause for a long stretch, the delivery date shifts accordingly. You are also responsible for making sure any images, fonts, or text you send me are properly licensed for your website.",
        ],
    },
    {
        id: "third-party-links",
        num: "06",
        title: "External Links & Client Sites",
        paragraphs: [
            "Several portfolio cards link out to live client stores, websites, GitHub, LinkedIn, or Fiverr. Once you leave this site, those external websites operate under their own terms. Client sites can also be edited or redesigned by their owners after my work wraps up.",
        ],
    },
    {
        id: "after-handover",
        num: "07",
        title: "After Launch & Liability",
        paragraphs: [
            "Every project is tested carefully across modern browsers and screen sizes before handover. That said, websites depend on third-party platforms, plugins, hosting, and APIs that change over time.",
            "Once a project is delivered and signed off, I am not responsible for issues caused by later third-party updates, hosting outages, or edits made by others unless we have an active maintenance arrangement.",
        ],
    },
    {
        id: "updates-and-contact",
        num: "08",
        title: "Changes & Getting in Touch",
        paragraphs: [
            "I may update these terms occasionally as my services or this website evolve. Whenever I do, the date at the top of the page will reflect the latest version.",
            "If you have any questions about these terms before starting a project, email me anytime at awais@hireawais.com or call +92 310 3751421.",
        ],
    },
];

export default function TermsPage() {
    return (
        <LegalPage
            eyebrow="LEGAL OVERVIEW"
            titlePrimary="Terms &"
            titleMuted="Conditions."
            lead="A straightforward rundown of how this portfolio works and what to expect if we decide to build something together — written in plain English, without unnecessary legal jargon."
            lastUpdated="December 2026"
            relatedPage={{ label: "Read Privacy Policy", href: "/privacy" }}
            sections={termsSections}
        />
    );
}
