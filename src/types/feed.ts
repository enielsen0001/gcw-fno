export type FeedPostType = "post" | "work";

export type FeedTag = string | { label?: string; title?: string; value?: string; name?: string };

export interface FeedEntry {
    _id: string;
    type: FeedPostType;
    typeLabel: string;
    title: string;
    slug: string;
    href: string;
    date?: string;
    description?: string;
    tags: string[];
}

const slugValue = (slug: unknown): string => {
    if (typeof slug === "string") return slug;
    if (slug && typeof slug === "object" && "current" in slug) {
        const current = (slug as { current?: unknown }).current;
        return typeof current === "string" ? current : "";
    }
    return "";
};

export const normalizeFeedTags = (tags: unknown): string[] => {
    if (!Array.isArray(tags)) return [];
    return Array.from(new Set(tags.map((tag) => {
        if (typeof tag === "string") return tag.trim();
        if (tag && typeof tag === "object") {
            const value = tag as { label?: unknown; title?: unknown; value?: unknown; name?: unknown };
            const candidate = value.label ?? value.title ?? value.value ?? value.name;
            return typeof candidate === "string" ? candidate.trim() : "";
        }
        return "";
    }).filter(Boolean)));
};

export const adaptPostToFeedEntry = (post: any): FeedEntry => {
    const slug = slugValue(post?.slug);
    return {
        _id: String(post?._id || slug),
        type: "post",
        typeLabel: "Post",
        title: String(post?.title || ""),
        slug,
        href: `/writing/${slug}`,
        date: post?.publishedAt || post?.date || post?.published_at,
        description: post?.excerpt ?? post?.summary ?? "",
        tags: normalizeFeedTags(post?.tags),
    };
};

export const adaptWorkToFeedEntry = (work: any): FeedEntry => {
    const slug = slugValue(work?.slug);
    return {
        _id: String(work?._id || slug),
        type: "work",
        typeLabel: "Case Study",
        title: String(work?.title || ""),
        slug,
        href: `/work/${slug}`,
        date: work?.publishedAt || work?.date || work?.completedAt || work?._createdAt,
        description: work?.cardDescription ?? work?.excerpt ?? work?.summary ?? "",
        tags: normalizeFeedTags(work?.tags),
    };
};

export const adaptSanityDocumentToFeedEntry = (document: any): FeedEntry => {
    if (document?._type === "work") return adaptWorkToFeedEntry(document);
    return adaptPostToFeedEntry(document);
};
