"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowDown, ArrowRight } from "lucide-react";
import { projects } from "@/data/projects";
import { Footer } from "@/components/Footer";
import styles from "./notFoundView.module.css";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function NotFoundView() {
    const stageRef = useRef<HTMLElement>(null);
    const ringRef = useRef<HTMLDivElement>(null);
    const centerRef = useRef<HTMLDivElement>(null);
    const scrollHintRef = useRef<HTMLDivElement>(null);
    const [isCompactOrbit, setIsCompactOrbit] = useState(false);

    useEffect(() => {
        const mediaQuery = window.matchMedia("(max-width: 768px)");
        const update = () => setIsCompactOrbit(mediaQuery.matches);
        update();
        mediaQuery.addEventListener("change", update);
        return () => mediaQuery.removeEventListener("change", update);
    }, []);

    const orbitProjects = isCompactOrbit ? projects.slice(0, 8) : projects.slice(0, 12);

    useGSAP(
        () => {
            if (!stageRef.current || !ringRef.current) return;

            // Gentle entrance for the centerpiece and cards
            gsap.from(centerRef.current, {
                opacity: 0,
                y: 22,
                duration: 0.75,
                ease: "power3.out",
            });

            const cards = ringRef.current.querySelectorAll(`.${styles.projectCard}`);
            gsap.from(cards, {
                opacity: 0,
                scale: 0.82,
                duration: 0.7,
                stagger: 0.035,
                ease: "power3.out",
            });

            // Pin briefly on scroll, spin the circular card wheel smoothly (~1s feel), then release to Footer
            const mm = gsap.matchMedia();

            mm.add("(min-width: 769px)", () => {
                const tl = gsap.timeline({
                    scrollTrigger: {
                        trigger: stageRef.current,
                        start: "top top",
                        end: "+=680",
                        pin: true,
                        scrub: 1,
                        anticipatePin: 1,
                        invalidateOnRefresh: true,
                    },
                });

                tl.to(
                    ringRef.current,
                    {
                        rotation: 115,
                        ease: "none",
                        duration: 1,
                    },
                    0
                );

                if (scrollHintRef.current) {
                    tl.to(
                        scrollHintRef.current,
                        {
                            opacity: 0,
                            y: 10,
                            ease: "power2.out",
                            duration: 0.28,
                        },
                        0
                    );
                }
            });

            mm.add("(max-width: 768px)", () => {
                const tl = gsap.timeline({
                    scrollTrigger: {
                        trigger: stageRef.current,
                        start: "top top",
                        end: "+=480",
                        pin: true,
                        scrub: 1,
                        anticipatePin: 1,
                        invalidateOnRefresh: true,
                    },
                });

                tl.to(
                    ringRef.current,
                    {
                        rotation: 100,
                        ease: "none",
                        duration: 1,
                    },
                    0
                );

                if (scrollHintRef.current) {
                    tl.to(
                        scrollHintRef.current,
                        {
                            opacity: 0,
                            y: 8,
                            ease: "power2.out",
                            duration: 0.28,
                        },
                        0
                    );
                }
            });

            return () => mm.revert();
        },
        { scope: stageRef, dependencies: [isCompactOrbit] }
    );

    return (
        <main id="main-content" className={styles.pageMain}>
            <section ref={stageRef} className={styles.stage} aria-label="404 Page Not Found">
                <div className={styles.ambientGlow} aria-hidden="true" />

                {/* Circular Portfolio Cards Ring */}
                <div className={styles.orbitContainer}>
                    <div className={styles.orbitTrack} aria-hidden="true" />
                    <div className={styles.orbitTrackInner} aria-hidden="true" />

                    <div ref={ringRef} className={styles.orbitRing}>
                        {orbitProjects.map((project, index) => {
                            const angle = (index / orbitProjects.length) * 360;
                            return (
                                <div
                                    key={project.id}
                                    className={styles.cardSlot}
                                    style={{
                                        transform: `rotate(${angle}deg) translateY(calc(-1 * var(--orbit-radius)))`,
                                    }}
                                >
                                    <Link
                                        href={`/work/${project.slug}`}
                                        className={styles.projectCard}
                                        title={project.title}
                                        aria-label={`View ${project.title} project`}
                                    >
                                        <Image
                                            src={project.innerImage}
                                            alt={project.title}
                                            fill
                                            sizes="(max-width: 768px) 120px, 180px"
                                            className={styles.cardImage}
                                            priority
                                        />
                                        <div className={styles.cardOverlay}>
                                            <span className={styles.cardTitle}>{project.title}</span>
                                        </div>
                                    </Link>
                                </div>
                            );
                        })}
                    </div>
                </div>

                {/* Centered 404 Message & Return Home CTA */}
                <div className={styles.centerAnchor}>
                    <div ref={centerRef} className={styles.centerContent}>
                        <span className={styles.statusTag}>Lost In The Portfolio</span>
                        <h1 className={styles.errorCode}>404</h1>
                        <p className={styles.message}>
                            That link doesn&apos;t lead anywhere anymore. Head back home, or click any project orbiting around you.
                        </p>
                        <Link href="/" className="primary-btn">
                            <span className="btnText">RETURN TO HOME</span>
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

                {/* Scroll Cue */}
                <div ref={scrollHintRef} className={styles.scrollHint} aria-hidden="true">
                    <span>Scroll to spin</span>
                    <ArrowDown size={13} className={styles.scrollIcon} />
                </div>
            </section>

            <Footer />
        </main>
    );
}
