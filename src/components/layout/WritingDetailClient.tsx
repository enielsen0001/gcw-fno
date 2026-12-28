"use client";

import { PageHeader } from "../ui/PageHeader";
import { CustomPortableText } from "../ui/CustomPortableText";
import { Post } from "@/types/post";

export function WritingDetailClient({ post }: { post: Post }) {
    const date = post.publishedAt
        ? new Date(post.publishedAt).toLocaleDateString("en-US", {
            year: "numeric",
            month: "long",
            day: "numeric",
        })
        : "Draft";

    return (
        <article className="min-h-screen px-6 lg:px-12 bg-background text-foreground transition-colors duration-300">
            <div className="max-w-4xl mx-auto">
                <PageHeader
                    title={post.title}
                    eyebrow={`${post.format.toUpperCase()} · ${date}`}
                    description={post.excerpt}
                    backLink={{
                        href: "/writing",
                        label: "Back to Writing",
                    }}
                    tags={post.topics?.map((topic) => topic.title)}
                />

                <main id="main-content" className="pb-24">
                    {post.body && (
                        <div className="max-w-3xl">
                            <CustomPortableText value={post.body} />
                        </div>
                    )}

                    {post.relatedWork && (
                        <p className="mt-16 text-sm text-fg-60">
                            Related work: {post.relatedWork.title}
                        </p>
                    )}

                    {post.linkedinUrl && (
                        <a
                            href={post.linkedinUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-block mt-8 text-primary hover:underline"
                        >
                            Read the companion LinkedIn post
                        </a>
                    )}
                </main>
            </div>
        </article>
    );
}
