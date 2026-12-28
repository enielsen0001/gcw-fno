import { sanityFetch } from "@/sanity/lib/fetch";
import { CASE_STUDY_BY_SLUG_QUERY } from "@/sanity/lib/queries";
import { Work } from "@/types/work";

const SITE_URL = "https://erikanielsen.dev";

export const baseMetadata = {
    title: {
        default: "Erika Nielsen | Front-End Developer",
        template: "%s | Erika Nielsen",
    },
    description:
        "Front-end developer who loves making things work for people. Projects, experiments, and tech I'm curious about.",
    icons: {
        icon: [
            { url: "/favicon.ico", sizes: "any" },
            { url: "/favicon.svg", type: "image/svg+xml" },
            { url: "/favicon-96x96.png", sizes: "96x96", type: "image/png" },
        ],
        apple: [
            { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
        ],
    },
    manifest: "/site.webmanifest",
    openGraph: {
        type: "website",
        locale: "en_US",
        url: SITE_URL,
        siteName: "Erika Nielsen",
        images: [
            {
                url: "https://erikanielsen.dev/images/og-img-v3.png",
                width: 1200,
                height: 630,
                alt: "Erika Nielsen. Front-End Developer. erikanielsen.dev",
            },
        ],
    },
};

export const homeMetadata = {
    ...baseMetadata,
    title: "Erika Nielsen | Front-End Developer",
};

export const aboutMetadata = {
    title: "About",
    description:
        "A curious front-end developer with some back-end chops, and a love for scripts, add-ons, and trying new things.",
};

export const caseStudyIndexMetadata = {
    title: "Work",
    description:
        "Things I've built and the problems behind them, from cleaning up old code to making new tools.",
};

export async function caseStudyMetadata({
    params,
}: {
    params: Promise<{ slug: string }>;
}) {
    const { slug } = await params;
    const study = await sanityFetch<Work>({
        query: CASE_STUDY_BY_SLUG_QUERY,
        params: { slug: slug },
    });

    return {
        title: `${study?.title} Project`,
        description: `The problem, the choices, and the build behind ${study?.title}.`,
    };
}

export const contactMetadata = {
    title: "Contact",
    description:
        "Say hello, share an idea, or talk tech.",
};