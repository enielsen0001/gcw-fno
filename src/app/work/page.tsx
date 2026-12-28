import { Suspense } from "react";
import { sanityFetch } from "@/sanity/lib/fetch";
import { ALL_CASE_STUDIES_QUERY, ALL_POSTS_QUERY } from "@/sanity/lib/queries";
import { WorkIndexClient } from "@/components/layout/WorkIndexClient";
import { Work } from "@/types/work";
import { Post } from "@/types/post";
import { caseStudyIndexMetadata } from "@/constants/metadata";

export const metadata = caseStudyIndexMetadata;

export default async function WorkPage() {
    const [caseStudiesData, postsData]: [Work[], Post[]] = await Promise.all([
        sanityFetch<Work[]>({ query: ALL_CASE_STUDIES_QUERY }),
        sanityFetch<Post[]>({ query: ALL_POSTS_QUERY }),
    ]);

    return (
        <Suspense fallback={null}>
            <WorkIndexClient works={caseStudiesData} posts={postsData} />
        </Suspense>
    );
}