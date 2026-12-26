"use client";

import React from "react";
import { Mail } from "lucide-react";
import styles from "./floatingButtons.module.css";

const quickEmailSubject = encodeURIComponent("Project Inquiry — Let's Work Together");
const quickEmailBody = encodeURIComponent(
    "Hi Muhammad Awais,\r\n\r\nI visited your portfolio and would love to discuss a project or collaboration with you.\r\n\r\nProject Details:\r\n- \r\n\r\nLooking forward to hearing from you!\r\n\r\nBest regards,"
);
const quickMailtoHref = `mailto:awais@hireawais.com?subject=${quickEmailSubject}&body=${quickEmailBody}`;

export function FloatingButtons() {
    return (
        <aside className={styles.floatingContainer} aria-label="Quick Contact Actions">
            {/* Email Button */}
            <a
                href={quickMailtoHref}
                className={styles.floatingBtn}
                aria-label="Send an email to Muhammad Awais"
            >
                <div className={styles.iconContainer}>
                    <Mail size={15} strokeWidth={2} className={styles.svgIcon} aria-hidden="true" />
                </div>
                <span className={styles.tooltip}>Email Me</span>
            </a>
        </aside>
    );
}

export default FloatingButtons;
