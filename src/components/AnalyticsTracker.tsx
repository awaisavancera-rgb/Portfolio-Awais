"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

declare global {
    interface Window {
        dataLayer?: Record<string, unknown>[];
        gtag?: (...args: unknown[]) => void;
    }
}

export function trackEvent(
    eventName: string,
    params: Record<string, string | number | boolean> = {}
) {
    if (typeof window === "undefined") return;
    const payload = {
        page_path: window.location.pathname,
        ...params,
    };
    // Send directly to GA4 if gtag is ready
    if (typeof window.gtag === "function") {
        window.gtag("event", eventName, payload);
    }
    // Also push to dataLayer for GTM
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({
        event: eventName,
        ...payload,
    });
}

function classifyClick(element: HTMLElement, href: string): string {
    const lowerHref = href.toLowerCase();
    if (lowerHref.startsWith("mailto:")) return "email_click";
    if (lowerHref.startsWith("tel:")) return "phone_click";
    if (lowerHref.includes("wa.me") || lowerHref.includes("whatsapp.com")) return "whatsapp_click";
    if (
        lowerHref.includes("linkedin.com") ||
        lowerHref.includes("github.com") ||
        lowerHref.includes("instagram.com") ||
        lowerHref.includes("fiverr.com")
    ) {
        return "social_click";
    }
    if (lowerHref.startsWith("/work/")) return "project_click";
    if (lowerHref.startsWith("http://") || lowerHref.startsWith("https://")) return "outbound_link";
    if (element.classList.contains("primary-btn")) return "cta_click";
    if (element.tagName === "BUTTON" || element.getAttribute("role") === "button") {
        return "button_click";
    }
    return "internal_link";
}

function getCleanLabel(element: HTMLElement, href: string): string {
    const aria = element.getAttribute("aria-label")?.trim();
    if (aria) return aria.slice(0, 100);

    const title = element.getAttribute("title")?.trim();
    if (title) return title.slice(0, 100);

    // Avoid duplicated text from hover-roll spans by checking sr-only or first text line
    const srOnly = element.querySelector("[class*='srOnly']")?.textContent?.trim();
    if (srOnly) return srOnly.slice(0, 100);

    const rawText = (element.innerText || element.textContent || "")
        .replace(/\s+/g, " ")
        .trim();

    if (rawText) {
        // Deduplicate exact doubled hover-roll text like "Follow me on LinkedIn Follow me on LinkedIn"
        const half = Math.floor(rawText.length / 2);
        const firstHalf = rawText.slice(0, half).trim();
        const secondHalf = rawText.slice(half).trim();
        if (firstHalf && firstHalf === secondHalf) {
            return firstHalf.slice(0, 100);
        }
        return rawText.slice(0, 100);
    }

    return href || element.tagName.toLowerCase();
}

export function AnalyticsTracker() {
    const pathname = usePathname();
    const isFirstLoad = useRef(true);

    // Track SPA route changes for GTM / GA4
    useEffect(() => {
        if (isFirstLoad.current) {
            isFirstLoad.current = false;
            return;
        }

        trackEvent("page_view", {
            page_path: pathname,
            page_title: document.title,
            page_location: window.location.href,
        });
    }, [pathname]);

    // Global button & link click tracker
    useEffect(() => {
        const handleClick = (e: MouseEvent) => {
            const target = e.target as HTMLElement | null;
            if (!target) return;

            const interactive = target.closest(
                "a[href], button, [role='button']"
            ) as HTMLElement | null;
            if (!interactive) return;

            const href = interactive.getAttribute("href") || "";
            const category = classifyClick(interactive, href);
            const label = getCleanLabel(interactive, href);

            trackEvent("user_click", {
                click_category: category,
                click_label: label,
                click_url: href,
                element_tag: interactive.tagName.toLowerCase(),
            });
        };

        document.addEventListener("click", handleClick, { capture: true });
        return () => document.removeEventListener("click", handleClick, { capture: true });
    }, []);

    return null;
}
