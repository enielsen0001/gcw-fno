import { notFound } from "next/navigation";
import { Metadata } from "next";
import { WritingDetailClient } from "@/components/layout/WritingDetailClient";
import { sanityFetch } from "@/sanity/lib/fetch";
import { POST_BY_SLUG_QUERY } from "@/sanity/lib/queries";
import { Post } from "@/types/post";

export async function generateMetadata({
    params,
}: {
    params: Promise<{ slug: string }>;
}): Promise<Metadata> {
    const { slug } = await params;
    const post = await sanityFetch<Post>({
        query: POST_BY_SLUG_QUERY,
        params: { slug },
    });

    return {
        title: post?.title,
        description: post?.excerpt,
    };
}

export default async function WritingDetailPage({
    params,
}: {
    params: Promise<{ slug: string }>;
}) {
    const { slug } = await params;
    const post = await sanityFetch<Post>({
        query: POST_BY_SLUG_QUERY,
        params: { slug },
    });

    if (!post) {
        notFound();
    }

    return <WritingDetailClient post={post} />;
}
