"use client";

import Link from "next/link";
import { PageHeader } from "../ui/PageHeader";
import { Post } from "@/types/post";

export function WritingIndexClient({ initialData }: { initialData: Post[] }) {
    return (
        <main id="main-content" className="py-24 px-6 lg:px-12">
            <div className="max-w-7xl mx-auto">
                <div className="mb-16 fade-up-reveal">
                    <PageHeader
                        title="Writing & Notes"
                        description="Essays, process notes, quick notes, and experiments."
                    />
                </div>

                <section aria-labelledby="writing-heading" className="space-y-0">
                    <h2 id="writing-heading" className="sr-only">Writing & Notes</h2>
                    {initialData.map((post) => (
                        <article
                            key={post._id}
                            className="border-t border-border/60 py-8"
                        >
                            <Link
                                href={`/writing/${post.slug}`}
                                className="group grid gap-3 md:grid-cols-[180px_1fr]"
                            >
                                <div className="font-mono text-xs uppercase tracking-widest text-primary">
                                    {post.format}
                                    {post.publishedAt && (
                                        <span className="block mt-2 text-fg-60">
                                            {new Date(post.publishedAt).toLocaleDateString("en-US", {
                                                year: "numeric",
                                                month: "short",
                                                day: "numeric",
                                            })}
                                        </span>
                                    )}
                                </div>
                                <div>
                                    <h3 className="text-2xl font-semibold tracking-tight text-foreground group-hover:text-primary transition-colors">
                                        {post.title}
                                    </h3>
                                    {post.excerpt && (
                                        <p className="mt-3 text-fg-80 max-w-3xl">
                                            {post.excerpt}
                                        </p>
                                    )}
                                </div>
                            </Link>
                        </article>
                    ))}
                </section>
            </div>
        </main>
    );
}
