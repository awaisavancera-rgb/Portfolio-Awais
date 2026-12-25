"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Footer } from "@/components/Footer";
import styles from "./legalPage.module.css";

export interface LegalSection {
    id: string;
    num: string;
    title: string;
    paragraphs: string[];
    bullets?: string[];
}

interface LegalPageProps {
    eyebrow: string;
    titlePrimary: string;
    titleMuted: string;
    lead: string;
    lastUpdated: string;
    relatedPage: {
        label: string;
        href: string;
    };
    sections: LegalSection[];
}

function WaveText({ text, stepDelay = 20 }: { text: string; stepDelay?: number }) {
    return (
        <span className={styles.waveText} aria-hidden="true">
            <span className={styles.waveRow}>
                {text.split("").map((char, charIdx) => (
                    <span
                        key={charIdx}
                        className={styles.waveChar}
                        style={{ transitionDelay: `${charIdx * stepDelay}ms` }}
                    >
                        {char === " " ? "\u00A0" : char}
                    </span>
                ))}
            </span>
            <span className={`${styles.waveRow} ${styles.waveRowDuplicate}`}>
                {text.split("").map((char, charIdx) => (
                    <span
                        key={charIdx}
                        className={styles.waveChar}
                        style={{ transitionDelay: `${charIdx * stepDelay}ms` }}
                    >
                        {char === " " ? "\u00A0" : char}
                    </span>
                ))}
            </span>
        </span>
    );
}

export function LegalPage({
    eyebrow,
    titlePrimary,
    titleMuted,
    lead,
    lastUpdated,
    relatedPage,
    sections,
}: LegalPageProps) {
    const [activeId, setActiveId] = useState<string>(sections[0]?.id ?? "");

    useEffect(() => {
        const elements = sections
            .map((section) => document.getElementById(section.id))
            .filter((el): el is HTMLElement => el !== null);

        if (elements.length === 0) return;

        const observer = new IntersectionObserver(
            (entries) => {
                const visible = entries
                    .filter((entry) => entry.isIntersecting)
                    .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);

                if (visible.length > 0) {
                    setActiveId(visible[0].target.id);
                }
            },
            {
                rootMargin: "-18% 0px -65% 0px",
                threshold: 0.05,
            }
        );

        elements.forEach((el) => observer.observe(el));
        return () => observer.disconnect();
    }, [sections]);

    const handleScrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
        e.preventDefault();
        const target = document.getElementById(id);
        if (target) {
            target.scrollIntoView({ behavior: "smooth", block: "start" });
            setActiveId(id);
        }
    };

    return (
        <main id="main-content" className={styles.pageMain}>
            <div className={styles.wrapper}>
                <header className={styles.hero}>
                    <div className={styles.heroLeft}>
                        <span className={styles.eyebrow}>{eyebrow}</span>
                        <h1 className={styles.title}>
                            {titlePrimary}{" "}
                            <span className={styles.titleMuted}>{titleMuted}</span>
                        </h1>
                        <p className={styles.lead}>{lead}</p>
                    </div>

                    <div className={styles.heroMetaGrid}>
                        <div className={styles.metaItem}>
                            <span className={styles.metaLabel}>Maintained By</span>
                            <span className={styles.metaValue}>Muhammad Awais</span>
                        </div>
                        <div className={styles.metaItem}>
                            <span className={styles.metaLabel}>Last Updated</span>
                            <span className={styles.metaValue}>{lastUpdated}</span>
                        </div>
                        <div className={styles.metaItem}>
                            <span className={styles.metaLabel}>Based In</span>
                            <span className={styles.metaValue}>Karachi, Pakistan</span>
                        </div>
                        <div className={styles.metaItem}>
                            <span className={styles.metaLabel}>Direct Email</span>
                            <a
                                href="mailto:awais@hireawais.com"
                                className={`${styles.metaValue} ${styles.waveLink}`}
                            >
                                <span className={styles.srOnly}>awais@hireawais.com</span>
                                <WaveText text="awais@hireawais.com" stepDelay={16} />
                            </a>
                        </div>
                    </div>
                </header>

                <div className={styles.contentGrid}>
                    <aside className={styles.sidebar}>
                        <nav className={styles.tocBlock} aria-label="Page sections">
                            <span className={styles.tocHeader}>Contents</span>
                            <ul className={styles.tocList}>
                                {sections.map((section) => (
                                    <li key={section.id}>
                                        <a
                                            href={`#${section.id}`}
                                            onClick={(e) => handleScrollToSection(e, section.id)}
                                            className={`${styles.tocLink} ${
                                                activeId === section.id ? styles.tocLinkActive : ""
                                            }`}
                                        >
                                            <span className={styles.tocNum}>{section.num}</span>
                                            <span className={styles.srOnly}>{section.title}</span>
                                            <WaveText text={section.title} stepDelay={16} />
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </nav>

                        <div className={styles.sidebarNote}>
                            <h2 className={styles.sidebarNoteTitle}>Need a quick clarification?</h2>
                            <p className={styles.sidebarNoteText}>
                                If anything here feels unclear before we work together, feel free to reach out directly.
                            </p>
                            <div className={styles.sidebarActions}>
                                <a href="mailto:awais@hireawais.com" className={styles.inlineLink}>
                                    <span className={styles.srOnly}>awais@hireawais.com</span>
                                    <WaveText text="awais@hireawais.com" stepDelay={16} />
                                    <ArrowUpRight size={15} className={styles.inlineLinkIcon} />
                                </a>
                                <Link href={relatedPage.href} className={styles.inlineLink}>
                                    <span className={styles.srOnly}>{relatedPage.label}</span>
                                    <WaveText text={relatedPage.label} stepDelay={18} />
                                    <ArrowUpRight size={15} className={styles.inlineLinkIcon} />
                                </Link>
                            </div>
                        </div>
                    </aside>

                    <div className={styles.clauses}>
                        {sections.map((section) => (
                            <article key={section.id} id={section.id} className={styles.clause}>
                                <span className={styles.clauseNum}>{section.num}</span>
                                <div className={styles.clauseBody}>
                                    <h2 className={styles.clauseTitle}>{section.title}</h2>
                                    {section.paragraphs.map((paragraph, idx) => (
                                        <p key={idx} className={styles.clauseParagraph}>
                                            {paragraph}
                                        </p>
                                    ))}
                                    {section.bullets && section.bullets.length > 0 && (
                                        <ul className={styles.clauseList}>
                                            {section.bullets.map((item, idx) => (
                                                <li key={idx} className={styles.clauseListItem}>
                                                    {item}
                                                </li>
                                            ))}
                                        </ul>
                                    )}
                                </div>
                            </article>
                        ))}

                        <div className={styles.bottomCta}>
                            <div className={styles.bottomCtaText}>
                                <h3 className={styles.bottomCtaTitle}>Have a project in mind?</h3>
                                <p className={styles.bottomCtaSub}>
                                    Happy to talk through scope, timelines, or any questions you have.
                                </p>
                            </div>
                            <div className={styles.bottomCtaActions}>
                                <Link href="/contact" className="primary-btn">
                                    <span className="btnText">GET IN TOUCH</span>
                                    <div className="btnIconCircle">
                                        <div className="arrowTrack">
                                            <div className="arrowIconPrimary">
                                                <ArrowRight size={16} strokeWidth={2.2} />
                                            </div>
                                            <div className="arrowIconSecondary">
                                                <ArrowRight size={16} strokeWidth={2.2} />
                                            </div>
                                        </div>
                                    </div>
                                </Link>
                                <Link href="/" className={`${styles.backHomeLink} ${styles.waveLink}`}>
                                    <span className={styles.srOnly}>Back to Home</span>
                                    <WaveText text="Back to Home" stepDelay={22} />
                                    <ArrowUpRight size={15} className={styles.inlineLinkIcon} />
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <Footer />
        </main>
    );
}
