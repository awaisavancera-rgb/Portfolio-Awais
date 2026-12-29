export interface ProjectHighlightGroup {
    heading: string;
    items: string[];
}

export interface ProjectItem {
    id: string;
    title: string;
    slug: string;
    tag: string;
    platform: string;
    industry: string;
    bgImage: string;
    innerImage: string;
    date: string;
    description: string;
    client: string;
    duration: string;
    location: string;
    link: string;
    gallery: string[];
    highlights?: ProjectHighlightGroup[];
}

export const projects: ProjectItem[] = [
    {
        id: "01",
        title: "Matanzas Chiropractic",
        slug: "matanzas-chiropractic",
        tag: "WordPress / Elementor / SEO",
        platform: "WordPress",
        industry: "Healthcare & Consulting",
        bgImage: "/Matanzas Chiropractic bg image.jpg",
        innerImage: "/Matanzas Chiropractic Laptop Mockup.png",
        date: "December 6, 2026",
        description: "Redesigned and rebuilt the website for a chiropractic and spine injury clinic in St. Augustine, Florida, on WordPress and Elementor. Created a clean, trust-focused design with clear service pages, a mobile call button and accurate clinic information. Set up technical and local SEO with Yoast, schema markup, Search Console, GA4 with phone-call tracking, and Microsoft Clarity. Prepared the site for AI search with an llms.txt file and AI-crawler-friendly settings, optimized Google Business Profile, Bing Places and Apple Business, and now manage ongoing SEO, blog content and social media every month.",
        client: "Matanzas Chiropractic and Spine Injury Center",
        duration: "3 - 4 Weeks + Ongoing Monthly SEO",
        location: "St. Augustine, Florida, USA",
        link: "https://matanzaschiropractic.com",
        gallery: [
            "/Matanzas Chiropractic Laptop Mockup.png",
            "/matanzas-chiropractic-full-page.webp"
        ],
        highlights: [
            {
                heading: "Website Development",
                items: [
                    "Full redesign in WordPress + Elementor, using the logo's colors",
                    "Service pages: back pain, foot pain, shockwave therapy (ESWT), and more",
                    "Sticky \"Call Now\" bar on mobile, click-to-call links",
                    "Contact form with email delivery through SMTP",
                    "Speed setup with LiteSpeed Cache and WebP images",
                    "Clean HTML blog posts with internal links"
                ]
            },
            {
                heading: "SEO & AEO",
                items: [
                    "Yoast SEO titles, meta descriptions and focus keyphrases for every page",
                    "LocalBusiness and FAQ schema",
                    "XML sitemap, Google Search Console setup, fixing indexing issues",
                    "301 redirects for old broken URLs (Redirection plugin)",
                    "robots.txt and llms.txt for AI search tools (ChatGPT, Perplexity, Claude)",
                    "GA4 with a phone_click event, Microsoft Clarity",
                    "Google Business Profile optimization, plus Bing Places and Apple Business setup",
                    "Monthly SEO blog posts approved by the doctor"
                ]
            }
        ]
    },
    {
        id: "02",
        title: "Kibble Ferrier Consulting",
        slug: "kibble-ferrier-consulting",
        tag: "WordPress / Cliniko",
        platform: "WordPress",
        industry: "Healthcare & Consulting",
        bgImage: "/Kibble Ferrier Consulting bg image.jpg",
        innerImage: "/Kibble Ferrier Consulting Laptop Mockup.png",
        date: "November 2026",
        description: "Built a calm, uncluttered WordPress & Elementor website for a UK-based paediatric occupational therapy and speech & language consultancy serving neurodivergent clients and families. Integrated Cliniko online booking with Stripe payments for 50-minute joint video consultations, 4 dedicated booking paths (Families, Teenagers, Adults, Professionals) with tailored intake and consent forms, automated confirmation emails, and double-booking prevention — allowing clients to book, pay, and submit forms in one smooth flow.",
        client: "Kibble Ferrier Consulting",
        duration: "1 - 7 Days",
        location: "United Kingdom",
        link: "https://kibbleferrierconsulting.com/",
        gallery: [
            "/Kibble Ferrier Consulting Laptop Mockup.png",
            "/kibble-ferrier-consulting-full-page.webp"
        ]
    },
    {
        id: "03",
        title: "Pivot Point Advisory",
        slug: "pivot-point-advisory",
        tag: "Webflow / GSAP",
        platform: "Webflow Website",
        industry: "Finance & Real Estate",
        bgImage: "/PIVOT POINT bg image.jpg",
        innerImage: "/PIVOT POINT Laptop in Green Glow.png",
        date: "October 2026",
        description: "Built a scalable Webflow website for Pivot Point Advisory, a growth advisory firm across the real estate value chain. Engineered reusable components, global CSS variables, variable-driven GSAP animations, and CMS collections so the team can manage content without touching code. Delivered a custom value chain section, aligned service cards with smooth anchor navigation, a restructured menu and footer, and a Data Insights page with an embedded interactive dashboard.",
        client: "Pivot Point Advisory",
        duration: "1 - 3 Months",
        location: "Canada",
        link: "https://www.pivotpointadvisory.ca/",
        gallery: [
            "/PIVOT POINT Laptop in Green Glow.png",
            "/pivot-point-advisory-full-page.webp"
        ]
    },
    {
        id: "04",
        title: "The Salon Emporium",
        slug: "the-salon-emporium",
        tag: "Figma to WordPress",
        platform: "WordPress",
        industry: "Beauty & Wellness",
        bgImage: "/Salon Emporium bg image.jpg",
        innerImage: "/Salon Emporium on Stone Pedestal.png",
        date: "October 2026",
        description: "Converted a detailed Figma design into a fast, fully editable WordPress (Elementor) pre-launch website for The Salon Emporium, a private salon suite destination on Westheimer Road, Houston. Built custom Elementor widgets using CSS clip-path and CSS variables for angled top bars, cut-corner imagery, cross-fading hero slider with autoplay, and an animated FAQ accordion with FAQ schema — keeping every color, text, and layout control editable directly from the WordPress panel.",
        client: "The Salon Emporium",
        duration: "7 - 30 Days",
        location: "Houston, USA",
        link: "https://thesalonemporium.com/",
        gallery: [
            "/Salon Emporium on Stone Pedestal.png",
            "/the-salon-emporium-full-page.webp"
        ]
    },
    {
        id: "05",
        title: "Flyers Cocktail Co.",
        slug: "flyers-cocktail-co",
        tag: "Shopify / Ecommerce",
        platform: "Shopify",
        industry: "Ecommerce",
        bgImage: "/flyer-cocktail-portfolio-bg.jpg",
        innerImage: "/mockup/Flyers Website.png",
        date: "Thursday, October 24, 2024",
        description: "Crafted a high-converting, award-winning Shopify e-commerce experience for The World's Most Awarded CBD Cocktails. Engineered responsive UI with Tailwind CSS and Alpine.js, built automated Klaviyo marketing flows, and implemented a streamlined checkout with multi-provider payment integrations.",
        client: "Flyers Cocktail Co.",
        duration: "5 - 6 Weeks",
        location: "New York, USA",
        link: "https://drinkflyers.com/",
        gallery: [
            "/mockup/Flyers Website.png"
        ]
    },
    {
        id: "06",
        title: "Bite Toothpaste Bits",
        slug: "bite-toothpaste-bits",
        tag: "Shopify / React",
        platform: "Shopify",
        industry: "Ecommerce",
        bgImage: "/bite-toothpaste-portfolio-bg.jpg",
        innerImage: "/mockup/Bite Toothpaste Bits Website.jpg",
        date: "Monday, August 19, 2024",
        description: "Engineered an eco-friendly oral care platform on Shopify powered by React & Preact interactive components, Tailwind CSS styling, advanced Rebuy personalization, and Klaviyo retention workflows. Built for high performance, accessibility, and high-converting subscription checkouts.",
        client: "The Bite Company",
        duration: "6 - 7 Weeks",
        location: "Los Angeles, USA",
        link: "https://bitetoothpastebits.com/",
        gallery: [
            "/mockup/Bite Toothpaste Bits Website.jpg"
        ]
    },
    {
        id: "07",
        title: "Tokyo Headspa",
        slug: "tokyo-headspa",
        tag: "Remix / React",
        platform: "React.js",
        industry: "Ecommerce",
        bgImage: "/tokyo-headspa-portfolio-bg.jpg",
        innerImage: "/mockup/Tokyoheadspa Website.png",
        date: "Tuesday, July 23, 2024",
        description: "Designed and developed an immersive luxury digital experience for Australia's leading Japanese head spa using Remix, React Router, Radix UI, and Lenis smooth scrolling. Implemented interactive service packages, Zendesk support integration, and fluid Swiper showcases.",
        client: "Tokyo Headspa Australia",
        duration: "4 - 5 Weeks",
        location: "Sydney, Australia",
        link: "https://www.tokyoheadspa.com.au/",
        gallery: [
            "/mockup/Tokyoheadspa Website.png"
        ]
    },
    {
        id: "08",
        title: "Heveya®",
        slug: "heveya",
        tag: "Shopify / Preact",
        platform: "Shopify",
        industry: "Ecommerce",
        bgImage: "/haveya-portfolio-bg.jpg",
        innerImage: "/mockup/Heyva Ecommerce Website.jpg",
        date: "Wednesday, June 12, 2024",
        description: "Developed a premium multilingual Shopify e-commerce flagship for natural latex bedding and organic mattresses. Built customized Preact product configurators, styled-components UI, multi-currency localized checkout, and high-performance Swiper & Glide.js carousels with Klaviyo marketing automation.",
        client: "Heveya Singapore",
        duration: "6 - 8 Weeks",
        location: "Singapore",
        link: "https://www.heveya.sg/",
        gallery: [
            "/mockup/Heyva Ecommerce Website.jpg"
        ]
    },
    {
        id: "09",
        title: "Zeuss",
        slug: "zeuss",
        tag: "Astro / Storyblok",
        platform: "Custom Website",
        industry: "Tech/SaaS",
        bgImage: "/zeuus-portfolio-bg.jpg",
        innerImage: "/mockup/Zeuss - Home (getzeuss.com).jpg",
        date: "Thursday, May 16, 2024",
        description: "Architected a lightning-fast telehealth and wellness platform using Astro static site generation and Storyblok headless CMS. Styled with modern Tailwind CSS, integrated automated Tidio live support, and optimized for high-converting marketing campaigns across AWS and Azure cloud infrastructure.",
        client: "Zeuss Health Inc.",
        duration: "5 - 6 Weeks",
        location: "Miami, USA",
        link: "https://getzeuss.com/",
        gallery: [
            "/mockup/Zeuss - Home (getzeuss.com).jpg"
        ]
    },
    {
        id: "10",
        title: "IX Art Show",
        slug: "ix-art-show",
        tag: "WordPress / Custom",
        platform: "WordPress",
        industry: "Agency",
        bgImage: "/ix-art-show-portfolio-bg.jpg",
        innerImage: "/mockup/IX Show Event Website.jpg",
        date: "Friday, April 05, 2024",
        description: "Engineered an exhibition and ticketing portal for the annual IX Art Show (Imaginative Realism) on WordPress and WP Engine. Implemented dynamic Masonry artist portfolios, interactive event schedules, FancyBox modals, and full Yoast SEO optimization.",
        client: "IX Arts LLC",
        duration: "4 - 5 Weeks",
        location: "Pennsylvania, USA",
        link: "https://imaginativerealism.com/",
        gallery: [
            "/mockup/IX Show Event Website.jpg"
        ]
    },
    {
        id: "11",
        title: "Display Studio",
        slug: "display-care",
        tag: "Sanity / Creative",
        platform: "Custom Website",
        industry: "Agency",
        bgImage: "/mockup/Display — A disability oriented design studio.jpg",
        innerImage: "/mockup/Display — A disability oriented design studio.jpg",
        date: "Tuesday, March 19, 2024",
        description: "Crafted an accessible, progressive digital studio showcase for Display, a care- and disability-oriented design studio. Built with Sanity headless CMS, Netlify CDN, Lenis & Locomotive smooth scrolling, and comprehensive AccessiBe accessibility compliance.",
        client: "Display Studio",
        duration: "4 - 5 Weeks",
        location: "Melbourne, Australia",
        link: "https://www.display.care/",
        gallery: [
            "/mockup/Display — A disability oriented design studio.jpg"
        ]
    },
    {
        id: "12",
        title: "Light House CU",
        slug: "lighthouse-cu",
        tag: "WordPress / GSAP",
        platform: "WordPress",
        industry: "Tech/SaaS",
        bgImage: "/lighthouse-cu-portfolio-bg.jpg",
        innerImage: "/mockup/Light House CU - www.lighthousecu.org.jpg",
        date: "Monday, February 12, 2024",
        description: "Engineered an enterprise financial institution web portal for Light House Credit Union using WordPress, Hello Elementor, and Crocoblock JetEngine. Features smooth GSAP animations, Salesforce CRM integration, Extole referral marketing, and robust security protocols.",
        client: "Light House Credit Union",
        duration: "6 - 8 Weeks",
        location: "Houston, USA",
        link: "https://www.lighthousecu.org/",
        gallery: [
            "/mockup/Light House CU - www.lighthousecu.org.jpg"
        ]
    },
    {
        id: "13",
        title: "Black Star Pastry",
        slug: "black-star-pastry",
        tag: "Shopify / Ecommerce",
        platform: "Shopify",
        industry: "Ecommerce",
        bgImage: "/black-star-pastry-portfolio-bg.jpg",
        innerImage: "/mockup/Black Star Pastry - Home of the World's Most Instagrammed Cake.jpg",
        date: "Wednesday, January 24, 2024",
        description: "Developed a high-traffic Shopify e-commerce presence for the creators of the world's most Instagrammed cake. Crafted seamless order management, multi-store pickup scheduling, Pinterest and Meta tracking pixels, and Cloudflare CDN acceleration.",
        client: "Black Star Pastry",
        duration: "4 - 5 Weeks",
        location: "Sydney, Australia",
        link: "https://www.blackstarpastry.com/",
        gallery: [
            "/mockup/Black Star Pastry - Home of the World's Most Instagrammed Cake.jpg"
        ]
    },
    {
        id: "14",
        title: "Power Sheds",
        slug: "power-sheds",
        tag: "Shopify / GSAP",
        platform: "Shopify",
        industry: "Ecommerce",
        bgImage: "/power-sheds-portfolio-bg.jpg",
        innerImage: "/mockup/Power Shed Shopify GSAP Animated Website.jpg",
        date: "Thursday, December 14, 2023",
        description: "Engineered a bespoke, high-performance Shopify e-commerce platform with GSAP and Framer Motion micro-animations, headless Sanity CMS integration, Algolia instant search, and Radix UI components. Integrated Klaviyo retention and Gorgias live chat.",
        client: "Power Sheds Ltd.",
        duration: "7 - 9 Weeks",
        location: "Bradford, UK",
        link: "https://www.powersheds.com/",
        gallery: [
            "/mockup/Power Shed Shopify GSAP Animated Website.jpg"
        ]
    },
    {
        id: "15",
        title: "Hey Spud!",
        slug: "hey-spud",
        tag: "Wix / eCommerce",
        platform: "Wix",
        industry: "Ecommerce",
        bgImage: "/hey-spud-portfolio-bg.jpg",
        innerImage: "/mockup/Hey Spud Website.jpg",
        date: "Tuesday, November 28, 2023",
        description: "Designed and launched a vibrant catering and event booking platform for Hey Spud!, serving award-winning fusion-loaded fries across the South of England. Built with Wix eCommerce, React components, and GSAP micro-animations with streamlined enquiry workflows.",
        client: "Hey Spud! UK",
        duration: "3 - 4 Weeks",
        location: "London, UK",
        link: "https://www.heyspud.co.uk/",
        gallery: [
            "/mockup/Hey Spud Website.jpg"
        ]
    },
    {
        id: "16",
        title: "NYC Social Club",
        slug: "nyc-social-club",
        tag: "Wix / Agency",
        platform: "Wix",
        industry: "Agency",
        bgImage: "/nyc-socail-portfolio-bg.jpg",
        innerImage: "/mockup/NYC Influencer Marketing Agency  NYC Social Club.jpg",
        date: "Wednesday, October 11, 2023",
        description: "Developed a high-impact, bold digital presence for NYC Social Club, a premier influencer marketing and UGC agency. Built with custom interactive layouts on Wix and React, optimized for fast brand onboarding, case study showcases, and Cloudflare CDN performance.",
        client: "NYC Social Club",
        duration: "3 - 4 Weeks",
        location: "New York, USA",
        link: "https://www.nycsocialclub.com/",
        gallery: [
            "/mockup/NYC Influencer Marketing Agency  NYC Social Club.jpg"
        ]
    }
];
