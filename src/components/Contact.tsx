"use client";

import styles from "./contact.module.css";
import { ArrowRight, ArrowUpRight, Mail } from "lucide-react";
import Link from "next/link";

const emailSubject = encodeURIComponent("Project Inquiry — Let's Work Together");
const emailBody = encodeURIComponent(
    "Hi Muhammad Awais,\r\n\r\nI visited your portfolio and would love to discuss a project or collaboration with you.\r\n\r\nProject Details:\r\n- \r\n\r\nLooking forward to hearing from you!\r\n\r\nBest regards,"
);
const mailtoHref = `mailto:awais@hireawais.com?subject=${emailSubject}&body=${emailBody}`;

export function Contact() {

    return (
        <section id="contact" className={styles.contactSection}>
            {/* Header Info */}
            <div className={styles.headerInfo}>
                <div className={styles.headerCol}>
                    <span>© CONTACT</span>
                </div>
                <div className={styles.headerCol} style={{ textAlign: "center" }}>
                    <span>(MAP® — 07)</span>
                </div>
                <div className={styles.headerCol} style={{ textAlign: "right" }}>
                    <span>LET&apos;S TALK</span>
                </div>
            </div>

            <div className={styles.contentWrapper}>
                {/* Left Column: CTA Hero */}
                <div className={styles.leftColumn}>
                    <span className={styles.availableTag}>
                        AVAILABLE FOR NEW PROJECTS
                    </span>

                    <h2 className={styles.title}>
                        I’d Love to Hear <span className={styles.titleLight}>From You.</span>
                    </h2>

                    <p className={styles.description}>
                        Have questions, an upcoming project, or looking to collaborate? I&apos;m always open to discussing new ideas, opportunities, and partnerships. Let&apos;s create something extraordinary together.
                    </p>

                    <div className={styles.actionButtons}>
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

                        <a
                            href={mailtoHref}
                            className={styles.copyBtn}
                            aria-label="Send an email to Muhammad Awais"
                        >
                            <Mail size={15} />
                            <span>SEND EMAIL</span>
                        </a>
                    </div>
                </div>

                {/* Right Column: Cardless Editorial Direct Inquiries & Status */}
                <div className={styles.rightColumn}>
                    <div className={styles.columnHeader}>
                        <span className={styles.columnTag}>DIRECT INQUIRIES</span>
                        <span className={styles.columnIndex}>(04 CHANNELS)</span>
                    </div>

                    <div className={styles.lists}>
                        <a className={styles.listItem} href="mailto:awais@hireawais.com">
                            <div className={styles.listItemContent}>
                                <div className={styles.textRollWrapper}>
                                    <span className={styles.listItemText}>awais@hireawais.com</span>
                                    <span className={styles.listItemTextHover}>awais@hireawais.com</span>
                                </div>
                                <ArrowUpRight className={styles.icon} />
                            </div>
                            <div className={styles.line}>
                                <div className={styles.lineFiller}></div>
                            </div>
                        </a>

                        <a className={styles.listItem} href="tel:+923103751421">
                            <div className={styles.listItemContent}>
                                <div className={styles.textRollWrapper}>
                                    <span className={styles.listItemText}>+92 310 3751421</span>
                                    <span className={styles.listItemTextHover}>+92 310 3751421</span>
                                </div>
                                <ArrowUpRight className={styles.icon} />
                            </div>
                            <div className={styles.line}>
                                <div className={styles.lineFiller}></div>
                            </div>
                        </a>

                        <a target="_blank" rel="noopener noreferrer" className={styles.listItem} href="mailto:awais@hireawais.com">
                            <div className={styles.listItemContent}>
                                <div className={styles.textRollWrapper}>
                                    <span className={styles.listItemText}>Office: Karachi, Pakistan.</span>
                                    <span className={styles.listItemTextHover}>Office: Karachi, Pakistan.</span>
                                </div>
                                <ArrowUpRight className={styles.icon} />
                            </div>
                            <div className={styles.line}>
                                <div className={styles.lineFiller}></div>
                            </div>
                        </a>

                        <a target="_blank" rel="noopener noreferrer" className={styles.listItem} href="https://www.linkedin.com/in/muhammadawais-webdev/">
                            <div className={styles.listItemContent}>
                                <div className={styles.textRollWrapper}>
                                    <span className={styles.listItemText}>Follow me on LinkedIn</span>
                                    <span className={styles.listItemTextHover}>Follow me on LinkedIn</span>
                                </div>
                                <ArrowUpRight className={styles.icon} />
                            </div>
                            <div className={styles.line}>
                                <div className={styles.lineFiller}></div>
                            </div>
                        </a>
                    </div>

                    {/* Minimalist Bottom Status & Social Strip */}
                    <div className={styles.bottomMetaStrip}>
                        <div className={styles.statusBlock}>
                            <span className={styles.statusText}>Available for Remote Worldwide &bull; PKT (UTC+5)</span>
                        </div>

                        <div className={styles.socialsInline}>
                            <Link href="https://www.linkedin.com/in/muhammadawais-webdev/" target="_blank" rel="noreferrer" className={styles.socialLinkInline}>
                                <span>LinkedIn</span>
                                <ArrowUpRight size={13} />
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
