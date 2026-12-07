// @ts-check
import { defineConfig } from "astro/config";
import starlight from "@astrojs/starlight";

export default defineConfig({
  site: "https://xevfy.github.io",
  base: "/lattice-docs",
  integrations: [
    starlight({
      title: "Lattice",
      description: "Хаб для open-source проектов: каталог, установка, обновления.",
      defaultLocale: "root",
      locales: {
        root: { label: "Русский", lang: "ru" },
      },
      social: [
        {
          icon: "github",
          label: "GitHub",
          href: "https://github.com/xevfy/lattice",
        },
      ],
      editLink: {
        baseUrl: "https://github.com/xevfy/lattice-docs/edit/main/",
      },
      sidebar: [
        {
          label: "Документация",
          items: [
            { label: "Что такое Lattice", slug: "index" },
            { label: "Установка", slug: "guides/install" },
            { label: "Каталог и манифест", slug: "guides/registry" },
          ],
        },
      ],
    }),
  ],
});
