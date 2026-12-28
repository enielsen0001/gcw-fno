import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Work } from "@/types/work";
import { adaptWorkToFeedEntry, FeedEntry } from "@/types/feed";

interface WorkListRowProps {
    work: Work | FeedEntry;
    index?: number;
    selectedTag?: string | null;
    onTagClick?: (tag: string) => void;
}

const formatDate = (date?: string) => {
    if (!date) return "";
    const parsed = new Date(date);
    if (Number.isNaN(parsed.getTime())) return date;
    return parsed.toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" });
};

export function WorkListRow({ work, onTagClick }: WorkListRowProps) {
    if (!work) return null;
    const entry: FeedEntry = "type" in work ? work : adaptWorkToFeedEntry(work);

    return (
        <article className="feed-entry group relative border-t border-border/70 py-8">
            <div className="grid gap-3 md:grid-cols-[160px_1fr_auto]">
                <div className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
                    <div>{entry.typeLabel}</div>
                    {entry.date && <time className="block mt-2 normal-case tracking-normal" dateTime={entry.date}>{formatDate(entry.date)}</time>}
                </div>
                <div className="min-w-0">
                    <h3 className="m-0 text-2xl font-semibold tracking-tight text-accent-gradient-hover">
                        <Link
                            href={entry.href}
                            className="focus:outline-none after:absolute after:inset-0 after:content-[''] after:z-10"
                        >
                            {entry.title}
                        </Link>
                    </h3>
                    {entry.description && <p className="mt-3 mb-0 max-w-3xl text-foreground/80">{entry.description}</p>}
                    {entry.tags.length > 0 && (
                        <div className="relative z-20 mt-4 flex flex-wrap gap-x-3 gap-y-1 font-mono text-xs text-muted-foreground">
                            {entry.tags.map((tag, index) => (
                                <span key={tag} className="inline-flex items-center gap-3">
                                    {index > 0 && <span aria-hidden="true">/</span>}
                                    {onTagClick ? (
                                        <button type="button" onClick={() => onTagClick(tag)} className="hover:text-foreground">
                                            {tag}
                                        </button>
                                    ) : (
                                        <span>{tag}</span>
                                    )}
                                </span>
                            ))}
                        </div>
                    )}
                </div>
                <ArrowUpRight
                    className="w-5 h-5 text-muted-foreground arrow-gradient-hover transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                    aria-hidden="true"
                />
            </div>
        </article>
    );
}
