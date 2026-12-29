"use client";

import { useMemo } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Work } from "@/types/work";
import { Post } from "@/types/post";
import { adaptPostToFeedEntry, adaptWorkToFeedEntry, FeedEntry } from "@/types/feed";
import { WorkListRow } from "../ui/WorkListRow";
import { PageHeader } from "../ui/PageHeader";

interface WorkIndexClientProps {
    initialData?: Work[];
    works?: Work[];
    posts?: Post[];
    entries?: FeedEntry[];
}

const typeOptions: Array<{ value: "all" | FeedEntry["type"]; label: string }> = [
    { value: "all", label: "All" },
    { value: "post", label: "Post" },
    { value: "work", label: "Case Study" },
];

export function WorkIndexClient({ initialData = [], works = [], posts = [], entries }: WorkIndexClientProps) {
    const router = useRouter();
    const searchParams = useSearchParams();
    const selectedType = searchParams.get("type") || "all";
    const selectedTags = searchParams.getAll("tag");

    const feedEntries = useMemo(() => {
        if (entries) return entries;
        const legacyWorks = works.length ? works : initialData;
        return [
            ...legacyWorks.map(adaptWorkToFeedEntry),
            ...posts.map(adaptPostToFeedEntry),
        ];
    }, [entries, initialData, posts, works]);

    const allTags = useMemo(
        () => Array.from(new Set(feedEntries.flatMap((entry) => entry.tags))).sort((a, b) => a.localeCompare(b)),
        [feedEntries],
    );

    const filteredEntries = useMemo(() => feedEntries.filter((entry) => {
        const typeMatches = selectedType === "all" || entry.type === selectedType;
        const tagsMatch = selectedTags.length === 0 || selectedTags.every((tag) => entry.tags.includes(tag));
        return typeMatches && tagsMatch;
    }), [feedEntries, selectedTags, selectedType]);

    const updateParams = (type: string, tags: string[]) => {
        const params = new URLSearchParams();
        if (type !== "all") params.set("type", type);
        tags.forEach((tag) => params.append("tag", tag));
        router.replace(params.size ? `/work?${params.toString()}` : "/work", { scroll: false });
    };

    const toggleTag = (tag: string) => {
        updateParams(
            selectedType,
            selectedTags.includes(tag) ? selectedTags.filter((selected) => selected !== tag) : [...selectedTags, tag],
        );
    };

    return (
        <main id="main-content" className="py-24 px-6 lg:px-12">
            <div className="max-w-7xl mx-auto">
                <div className="mb-16">
                    <PageHeader title="Work & Writing" description="Case studies and posts from my archive." />
                </div>

                <fieldset className="mb-12 border-l border-border pl-4">
                    <legend className="sr-only">Filter archive</legend>
                    <div className="flex flex-wrap gap-2" aria-label="Post type">
                        {typeOptions.map((option) => (
                            <button
                                key={option.value}
                                type="button"
                                aria-pressed={selectedType === option.value}
                                onClick={() => updateParams(option.value, selectedTags)}
                                className={`px-2 py-1 font-mono text-sm uppercase hover:text-primary ${selectedType === option.value ? "text-foreground underline underline-offset-4" : "text-muted-foreground"}`}
                            >
                                {option.label}
                            </button>
                        ))}
                    </div>
                    <div className="mt-4 flex flex-wrap gap-x-4 gap-y-2" aria-label="Tags">
                        {allTags.map((tag) => (
                            <button
                                key={tag}
                                type="button"
                                aria-pressed={selectedTags.includes(tag)}
                                onClick={() => toggleTag(tag)}
                                className={`font-mono text-sm hover:text-primary ${selectedTags.includes(tag) ? "text-foreground underline underline-offset-4" : "text-muted-foreground"}`}
                            >
                                {tag}
                            </button>
                        ))}
                    </div>
                    {(selectedType !== "all" || selectedTags.length > 0) && (
                        <button type="button" onClick={() => updateParams("all", [])} className="mt-4 font-mono text-sm text-muted-foreground underline">
                            Reset filters
                        </button>
                    )}
                </fieldset>

                <section aria-label="Archive">
                    {filteredEntries.map((entry) => (
                        <WorkListRow key={entry._id} work={entry} onTagClick={toggleTag} />
                    ))}
                    {filteredEntries.length === 0 && <p className="text-muted-foreground">No entries match these filters.</p>}
                </section>
            </div>
        </main>
    );
}
