import type { StructureResolver } from "sanity/structure";

// https://www.sanity.io/docs/structure-builder-cheat-sheet
export const structure: StructureResolver = (S) =>
    S.list()
        .title("Content")
        .items([
            S.documentTypeListItem("work").title("Work"),
            S.listItem()
                .title("Writing & Notes")
                .child(S.documentTypeList("post").title("Writing & Notes")),
            S.listItem()
                .title("Topics")
                .child(S.documentTypeList("topic").title("Topics")),
            ...S.documentTypeListItems().filter(
                (item) => !["work", "post", "topic"].includes(item.getId() || ""),
            ),
        ]);
