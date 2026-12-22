import type { Metadata } from "next";
import { projects } from "@/data/projects";

export async function generateMetadata({
    params,
}: {
    params: Promise<{ slug: string }>;
}): Promise<Metadata> {
    const { slug } = await params;
    const project = projects.find((p) => p.slug === slug);

    if (!project) {
        return {
            title: "Project Not Found",
            description: "The requested portfolio project could not be found.",
        };
    }

    return {
        title: `${project.title} — ${project.tag}`,
        description: project.description,
        alternates: { canonical: `/work/${project.slug}` },
        openGraph: {
            title: `${project.title} | Muhammad Awais`,
            description: project.description,
            images: [{ url: project.innerImage, alt: project.title }],
        },
        twitter: {
            card: "summary_large_image",
            title: `${project.title} | Muhammad Awais`,
            description: project.description,
            images: [project.innerImage],
        },
    };
}

export default function WorkDetailLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return children;
}
