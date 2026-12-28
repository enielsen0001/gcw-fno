import { defineField, defineType } from "sanity";

export default defineType({
    name: "post",
    title: "Post",
    type: "document",
    fields: [
        defineField({
            name: "title",
            title: "Title",
            type: "string",
            validation: (Rule) => Rule.required(),
        }),
        defineField({
            name: "slug",
            title: "Slug",
            type: "slug",
            options: { source: "title", maxLength: 96 },
            validation: (Rule) => Rule.required(),
        }),
        defineField({
            name: "publishedAt",
            title: "Published At",
            type: "datetime",
            initialValue: () => new Date().toISOString(),
            validation: (Rule) => Rule.required(),
        }),
        defineField({
            name: "updatedAt",
            title: "Updated At",
            type: "datetime",
        }),
        defineField({
            name: "excerpt",
            title: "Excerpt",
            type: "text",
            rows: 3,
            validation: (Rule) => Rule.max(220),
        }),
        defineField({
            name: "tags",
            title: "Tags",
            type: "array",
            of: [{ type: "string" }],
        }),
        defineField({
            name: "body",
            title: "Body",
            type: "blockContent",
        }),
        defineField({
            name: "relatedWork",
            title: "Related Work",
            type: "reference",
            to: [{ type: "work" }],
        }),
        defineField({
        name: "relatedLinks",
        title: "Live URLs or Repository Proofs",
        type: "array",
        of: [
            {
                type: "object",
                fields: [
                    { name: "label", title: "Link Destination Label", type: "string" },
                    { name: "url", title: "URL", type: "url" },
                ],
            },
        ],
        }),
        defineField({
            name: "featured",
            title: "Featured",
            type: "boolean",
            initialValue: false,
        }),
    ],
    preview: {
        select: {
            title: "title",
            publishedAt: "publishedAt",
        },
        prepare({ title, publishedAt }) {
            let dateLabel = "Draft";

            if (publishedAt) {
                const date = new Date(publishedAt);
                if (!Number.isNaN(date.getTime())) {
                    dateLabel = date.toLocaleDateString("en-US", {
                        year: "numeric",
                        month: "long",
                        day: "numeric",
                    });
                }
            }

            return {
                title,
                subtitle: dateLabel,
            };
        },
    },
    orderings: [
        {
            title: "Published At, Newest",
            name: "publishedAtDesc",
            by: [{ field: "publishedAt", direction: "desc" }],
        },
    ],
});
