import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Work } from "@/types/work";
import React from "react";

interface WorkCardProps {
    work: Work;
    index: number;
}

export function WorkCard({ index, work }: WorkCardProps) {
    if (!work) {
        return null;
    }

    const { slug, title, cardDescription, tags, featuredMetric, context } = work;
    const staggerClass = `stagger-${Math.min(index + 1, 4)}`;
    const renderDescription = typeof cardDescription === "string" ? cardDescription : "";
    const entryNumber = String(index + 1).padStart(2, "0");

    return (
        <article
            className={`
                group relative py-9 md:py-11 border-t border-border/80
                fade-up-reveal ${staggerClass}
                transition-colors duration-300
            `}
        >
            {/* Accent hairline sweep along the top edge on hover */}
            <span
                aria-hidden="true"
                className="
                    pointer-events-none absolute top-0 left-0 h-[2px] w-0
                    bg-accent/70 dark:bg-transparent dark:accent-rule
                    transition-all duration-500 ease-out
                    group-hover:w-full
                "
            />

            <div className="grid grid-cols-1 md:grid-cols-12 gap-y-4 md:gap-x-8 items-baseline">
                {/* Left column: index + role */}
                <div className="md:col-span-3 flex md:flex-col items-baseline md:items-start gap-3 md:gap-1.5 font-mono text-[12px] tracking-widest uppercase text-muted-foreground">
                    <span className="text-foreground/50 group-hover:text-foreground dark:group-hover:text-[#06ACE9] transition-colors">
                        {entryNumber}
                    </span>
                    {context?.role && <span>{context.role}</span>}
                </div>

                {/* Main column: title, summary, inline tags */}
                <div className="md:col-span-7 space-y-3">
                    <h3 className="m-0 text-2xl md:text-[1.75rem] font-semibold tracking-tight balance text-accent-gradient-hover">
                        <Link
                            href={`/work/${slug}`}
                            className="focus:outline-none after:absolute after:inset-0 after:content-[''] after:z-10"
                        >
                            {title}
                        </Link>
                    </h3>

                    {renderDescription && (
                        <p className="m-0 text-foreground/80 text-base leading-relaxed max-w-2xl">
                            {renderDescription}
                        </p>
                    )}

                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 pt-1 relative z-20 font-mono text-[12px] text-muted-foreground">
                        {tags?.map((tag: any, i: number) => {
                            const tagLabel =
                                typeof tag === "object" && tag !== null
                                    ? tag.label || tag.value || ""
                                    : tag;

                            return (
                                <React.Fragment key={`${tagLabel}-${i}`}>
                                    {i > 0 && (
                                        <span aria-hidden="true" className="text-border">
                                            /
                                        </span>
                                    )}
                                    <span>{tagLabel}</span>
                                </React.Fragment>
                            );
                        })}
                    </div>
                </div>

                {/* Right column: metric + arrow */}
                <div className="md:col-span-2 flex md:flex-col items-center md:items-end justify-between gap-3">
                    <ArrowUpRight className="w-5 h-5 shrink-0 text-muted-foreground/60 arrow-gradient-hover transition-transform duration-300 ease-out group-hover:translate-x-1 group-hover:-translate-y-1" />

                    {featuredMetric && typeof featuredMetric === "string" && (
                        <p className="m-0 text-xs font-mono text-muted-foreground md:text-right leading-snug text-accent-gradient-hover">
                            {featuredMetric}
                        </p>
                    )}
                </div>
            </div>
        </article>
    );
}