import type { StructureResolver } from "sanity/structure";

// https://www.sanity.io/docs/structure-builder-cheat-sheet
export const structure: StructureResolver = (S) =>
    S.list()
        .title("Content")
        .items([
            S.documentTypeListItem("work").title("Work"),
            S.listItem()
                .title("Posts")
                .child(S.documentTypeList("post").title("Posts")),
            ...S.documentTypeListItems().filter(
                (item) => !["work", "post"].includes(item.getId() || ""),
            ),
        ]);
