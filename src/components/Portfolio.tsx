"use client"

import { useRef } from "react"
import Image from "next/image"
import Link from "next/link"
import { motion } from "framer-motion"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/dist/ScrollTrigger"
import { useGSAP } from "@gsap/react"
import { ArrowUpRight, ArrowRight } from "lucide-react"
import styles from "./portfolio.module.css"
import { RollingText } from "./RollingText"

gsap.registerPlugin(ScrollTrigger, useGSAP)

interface Project {
    id: number
    title: string
    slug: string
    tags: string[]
    image: string
    description: string
}

const projects: Project[] = [
    {
        id: 1,
        title: "Kibble Ferrier Consulting",
        slug: "kibble-ferrier-consulting",
        tags: ["WordPress", "Cliniko"],
        image: "/Kibble Ferrier Consulting Laptop Mockup.png",
        description: "Calm, uncluttered WordPress & Elementor website for a UK therapy consultancy with Cliniko online booking, Stripe payments, and automated intake forms.",
    },
    {
        id: 2,
        title: "Pivot Point Advisory",
        slug: "pivot-point-advisory",
        tags: ["Webflow", "GSAP"],
        image: "/PIVOT POINT Laptop in Green Glow.png",
        description: "Scalable Webflow site for a real estate growth advisory firm featuring reusable components, CMS collections, GSAP animations, and an interactive Data Insights dashboard.",
    },
    {
        id: 3,
        title: "Matanzas Chiropractic",
        slug: "matanzas-chiropractic",
        tags: ["WordPress", "SEO"],
        image: "/Matanzas Chiropractic Laptop Mockup.png",
        description: "Trust-focused WordPress & Elementor redesign for a Florida chiropractic clinic with service pages, mobile call bar, technical SEO, schema, and GA4 call tracking.",
    },
]

export const Portfolio = () => {
    const sectionRef = useRef<HTMLElement>(null)
    const titleRef = useRef<HTMLHeadingElement>(null)
    const containerRef = useRef<HTMLDivElement>(null)
    const contentRef = useRef<HTMLDivElement>(null)

    useGSAP(() => {
        if (!titleRef.current || !sectionRef.current || !containerRef.current || !contentRef.current) return

        const mm = gsap.matchMedia();

        // 1. DESKTOP ONLY (> 768px): Exact same pinned horizontal scroll animation (100% untouched)
        mm.add("(min-width: 769px)", () => {
            const panels = gsap.utils.toArray<HTMLElement>(
                containerRef.current!.querySelectorAll(`.${styles.projectCard}`)
            )

            const tl = gsap.timeline({
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: "top top",
                    end: "+=4000",
                    pin: true,
                    scrub: 1,
                }
            })

            tl.to(titleRef.current, {
                fontSize: "7vw",
                y: "1vw",
                ease: "power2.inOut",
                duration: 1
            }, 0)

            gsap.set(contentRef.current, { opacity: 0, y: 60, filter: "blur(15px)" })
            tl.to(contentRef.current, {
                opacity: 1,
                y: -220,
                filter: "blur(0px)",
                ease: "power2.out",
                duration: 1
            }, 0)

            tl.to(panels, {
                xPercent: -100 * (panels.length - 1),
                ease: "none",
                duration: 1
            }, 1)
        })

        // 2. MOBILE ONLY (<= 768px): Clean, smooth vertical card reveal (NO trapped 4000px scroll)
        mm.add("(max-width: 768px)", () => {
            gsap.set(contentRef.current, { opacity: 1, y: 0, filter: "none" })
            gsap.set(titleRef.current, { y: 0 })

            const cards = containerRef.current!.querySelectorAll(`.${styles.projectCard}`)
            cards.forEach((card) => {
                gsap.from(card, {
                    opacity: 0,
                    y: 35,
                    duration: 0.7,
                    ease: "power2.out",
                    scrollTrigger: {
                        trigger: card,
                        start: "top 88%",
                        toggleActions: "play none none reverse",
                    }
                })
            })
        })

        return () => mm.revert();
    }, { scope: sectionRef })

    return (
        <section ref={sectionRef} className={styles.portfolioSection}>
            <div ref={containerRef} className={styles.pinnedWrapper}>
                <div className={styles.heroTitleWrapper}>
                    <h2 ref={titleRef} className={styles.megaTitle}>WORKS</h2>
                </div>

                <div ref={contentRef} className={styles.contentArea}>
                    <div className={styles.subheader}>
                        <h3 className={styles.selectedLabel}>SELECTED</h3>
                        <div className={styles.ctaWrapper}>
                            <Link href="/work" className="primary-btn">
                                <span className="btnText">VIEW ALL PROJECTS</span>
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
                        </div>
                    </div>

                    <div className={styles.projectsGrid}>
                        {projects.map((project) => (
                            <div key={project.id} className={styles.projectCard}>
                                {/* Left Content */}
                                <div className={styles.cardContent}>
                                    <div className={styles.cardTop}>
                                        <div className={styles.tagsWrapper}>
                                            {project.tags.map(tag => (
                                                <span key={tag} className={styles.tagPill}>{tag}</span>
                                            ))}
                                        </div>

                                        <Link href={`/work/${project.slug}`} className={styles.cardTitleLink} data-cursor-text="VIEW">
                                            <h4 className={styles.cardTitle}>{project.title}</h4>
                                        </Link>
                                    </div>

                                    <div className={styles.cardBottom}>
                                        <p className={styles.cardDescription}>
                                            {project.description}
                                        </p>

                                        <Link href={`/work/${project.slug}`} className="primary-btn light">
                                            <span className="btnText">VIEW PROJECT</span>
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
                                    </div>
                                </div>

                                {/* Right Image */}
                                <Link
                                    href={`/work/${project.slug}`}
                                    className={styles.cardImageWrapper}
                                    data-cursor-text="VIEW"
                                >
                                    <Image
                                        src={project.image}
                                        alt={project.title}
                                        fill
                                        className={styles.cardImage}
                                        sizes="50vw"
                                    />
                                </Link>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    )
}
