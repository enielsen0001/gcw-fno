export type PostFormat = "essay" | "process" | "note" | "experiment";

export interface PostTopic {
    _id: string;
    title: string;
    slug: string;
    description?: string;
}

export interface RelatedWork {
    title: string;
    slug: string;
}

export interface Post {
    _id: string;
    title: string;
    slug: string;
    format: PostFormat;
    publishedAt: string;
    updatedAt?: string;
    excerpt?: string;
    topics?: PostTopic[];
    body?: any[];
    relatedWork?: RelatedWork;
    linkedinUrl?: string;
    featured?: boolean;
}
