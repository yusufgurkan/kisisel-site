import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { homePage, post } from "./schema";

const projectId = process.env.SANITY_STUDIO_PROJECT_ID;
if (!projectId) throw new Error("SANITY_STUDIO_PROJECT_ID tanımlanmalı.");

export default defineConfig({
  name: "portfolio",
  title: "Yusuf Gürkan · İçerik Paneli",
  projectId,
  dataset: process.env.SANITY_STUDIO_DATASET ?? "production",
  schema: { types: [post, homePage] },
  document: { singletons: ["homePage"] },
  plugins: [
    structureTool({
      title: "İçerik",
      structure: (S) =>
        S.list()
          .title("İçerik")
          .items([S.documentTypeListItem("post").title("Blog yazıları")])
          .singletons(),
    }),
  ],
});
