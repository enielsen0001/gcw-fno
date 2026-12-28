import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Work } from "@/types/work";
import { adaptWorkToFeedEntry, FeedEntry } from "@/types/feed";

interface WorkCardProps {
    work: Work | FeedEntry;
    index?: number;
}

const formatDate = (date?: string) => {
    if (!date) return "";
    const parsed = new Date(date);
    if (Number.isNaN(parsed.getTime())) return date;
    return parsed.toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" });
};

export function WorkCard({ work }: WorkCardProps) {
    if (!work) return null;

    const entry: FeedEntry = "type" in work ? work : adaptWorkToFeedEntry(work);

    return (
        <article className="feed-entry group relative border-t border-border/70 py-8">
            <div className="flex items-start justify-between gap-6">
                <div className="min-w-0">
                    <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground m-0">
                        {entry.typeLabel}
                    </p>
                    {entry.date && (
                        <time className="block mt-2 font-mono text-xs text-muted-foreground" dateTime={entry.date}>
                            {formatDate(entry.date)}
                        </time>
                    )}
                    <h3 className="mt-3 mb-0 text-2xl font-semibold tracking-tight text-accent-gradient-hover">
                        <Link
                            href={entry.href}
                            className="focus:outline-none after:absolute after:inset-0 after:content-[''] after:z-10"
                        >
                            {entry.title}
                        </Link>
                    </h3>
                    {entry.description && (
                        <p className="mt-3 mb-0 max-w-3xl text-foreground/80">{entry.description}</p>
                    )}
                    {entry.tags.length > 0 && (
                        <p className="font-mono text-xs text-muted-foreground mt-4 mb-0 relative z-20">
                            {entry.tags.join(" / ")}
                        </p>
                    )}
                </div>
                <ArrowUpRight
                    className="w-5 h-5 shrink-0 text-muted-foreground arrow-gradient-hover transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                    aria-hidden="true"
                />
            </div>
        </article>
    );
}
