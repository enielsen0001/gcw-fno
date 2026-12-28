export interface RelatedWork {
    title: string;
    slug: string;
}

export interface Post {
    _id: string;
    title: string;
    slug: string;
    publishedAt: string;
    updatedAt?: string;
    excerpt?: string;
    tags?: string[];
    body?: any[];
    relatedWork?: RelatedWork;
    linkedinUrl?: string;
    featured?: boolean;
}
