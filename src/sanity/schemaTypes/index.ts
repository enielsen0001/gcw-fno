import { type SchemaTypeDefinition } from "sanity";
import work from "./documents/work";
import post from "./documents/post";
import topic from "./documents/topic";
import blockContent from "./objects/blockContent";
import callout from "./objects/callout";

export const schema: { types: SchemaTypeDefinition[] } = {
    types: [work, topic, post, blockContent, callout],
};
