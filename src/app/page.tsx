import Image from "next/image";
import Link from "next/link";
import { WorkCard } from "@/components/ui/WorkCard";
import heroImage from "@/../public/images/dot-line-graphic.jpg";
import { ArrowRight } from "lucide-react";
import { homeMetadata } from "@/constants/metadata";
import { homeContent } from "@/constants/page-content";
import { sanityFetch } from "@/sanity/lib/fetch";
import {
    CASE_STUDIES_PREVIEW_QUERY,
} from "@/sanity/lib/queries";
import { Work } from "@/types/work";

export const metadata = homeMetadata;


function HeroAsymmetricSplit() {
    const { hero } = homeContent;

    return (
        <section className="border-b border-border relative w-full min-h-[70svh] flex items-center overflow-hidden bg-background text-foreground transition-colors duration-300">
            {/* Background graphic: faint on small screens, full strength on large ones */}
            <div className="absolute inset-0 hero-image">
                <Image
                    src={heroImage}
                    alt=""
                    fill
                    priority
                    sizes="100vw"
                    fetchPriority="high"
                    className="object-cover object-right opacity-10 lg:opacity-100 dark:invert dark:grayscale dark:contrast-[1.1] transition-opacity duration-300"
                />
                {/* Fades the graphic out behind the text */}
                <div className="absolute inset-0 hidden lg:block bg-gradient-to-r from-background from-40% via-background/80 via-55% to-transparent to-75%" />
            </div>

            {/* Main content, lined up with the sections below */}
            <div className="relative z-10 w-full px-6 lg:px-12 py-16 lg:py-24">
                <div className="max-w-7xl mx-auto">
                    <div className="max-w-xl">
                        <h1 className="leading-[1.05]">
                            <span className="text-4xl sm:text-5xl xl:text-6xl font-extrabold tracking-tight text-foreground block">{hero.heading.ln1}</span>
                            {/* <span className="text-2xl sm:text-3xl lg:text-4xl font-serif italic font-normal text-fg-70 mt-3 block">
                                {hero.heading.ln2}
                            </span> */}
                        </h1>

                        <p className="mt-6 text-fg-80 text-base sm:text-lg leading-relaxed">
                            {hero.subheading}
                        </p>

                        <div className="mt-8 flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-8">
                            <Link
                                href={hero.ctaLink}
                                className="btn-dark text-center text-sm uppercase tracking-widest font-mono"
                            >
                                {hero.cta}
                            </Link>
                            <Link
                                href={hero.secondaryCtaLink}
                                className="group inline-flex items-center justify-center gap-3 py-2 text-sm uppercase tracking-widest font-mono text-foreground hover:text-primary transition-colors"
                            >
                                <span>{hero.secondaryCta}</span>
                                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}


export default async function HomePage() {
    const { portfolio } = homeContent;

    const caseStudyCardsPreview = await sanityFetch<Work[]>({
        query: CASE_STUDIES_PREVIEW_QUERY,
    });

    return (
        <>
            <HeroAsymmetricSplit />


            {/* Portfolio Work Section */}
            <section className="py-24 px-6 lg:px-12">
                <div className="max-w-7xl mx-auto">
                    <div className="mb-16 md:mb-20 flex flex-col gap-6 lg:gap-8 border-l-2 border-primary/20 pl-6 lg:pl-8">
                        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-balance max-w-5xl">
                            {portfolio.title}
                        </h2>

                        {/* Loop through paragraph array to give the copy room to breathe */}
                        <div className="space-y-4 max-w-4xl">
                            {portfolio.description.map((paragraph: string, idx: number) => (
                                <p key={idx} className="text-base md:text-lg leading-relaxed text-fg-80">
                                    {paragraph}
                                </p>
                            ))}
                        </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-8 mb-16">
                        {caseStudyCardsPreview?.map((work: Work, index: number) => (
                            <WorkCard
                                key={work._id}
                                work={work}
                                index={index}
                            />
                        ))}
                    </div>

                    <div className="flex justify-center pt-8">
                        <Link
                            href={portfolio.ctaLink}
                            className="group flex items-center gap-4 text-sm uppercase tracking-widest font-medium text-foreground hover:text-primary transition-all"
                        >
                            <span>{portfolio.viewAllText}</span>
                            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                        </Link>
                    </div>
                </div>
            </section>
        </>
    );
}