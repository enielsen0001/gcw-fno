import { WritingIndexClient } from "@/components/layout/WritingIndexClient";
import { ALL_POSTS_QUERY } from "@/sanity/lib/queries";
import { sanityFetch } from "@/sanity/lib/fetch";
import { Post } from "@/types/post";

export const metadata = {
    title: "Writing & Notes",
    description: "Engineering essays, process notes, quick notes, and experiments.",
};

export default async function WritingPage() {
    const posts = await sanityFetch<Post[]>({
        query: ALL_POSTS_QUERY,
    });

    return <WritingIndexClient initialData={posts} />;
}
