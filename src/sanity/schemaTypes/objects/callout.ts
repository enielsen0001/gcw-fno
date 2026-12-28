import { defineType } from "sanity";

export default defineType({
    name: "callout",
    title: "Callout",
    type: "object",
    fields: [
        {
            name: "tone",
            title: "Tone",
            type: "string",
            initialValue: "note",
            options: {
                list: [
                    { title: "Note", value: "note" },
                    { title: "Tip", value: "tip" },
                    { title: "Warning", value: "warning" },
                ],
                layout: "radio",
            },
            validation: (Rule) => Rule.required(),
        },
        {
            name: "text",
            title: "Text",
            type: "text",
            rows: 3,
            validation: (Rule) => Rule.required(),
        },
    ],
    preview: {
        select: {
            title: "text",
            tone: "tone",
        },
        prepare({ title, tone }) {
            return {
                title,
                subtitle: tone ? tone.toUpperCase() : "CALLOUT",
            };
        },
    },
});
