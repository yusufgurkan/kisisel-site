import { defineArrayMember, defineField, defineType } from "sanity";

const slugPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const codeLanguages = [
  { title: "Düz metin", value: "text" },
  { title: "TypeScript", value: "typescript" },
  { title: "JavaScript", value: "javascript" },
  { title: "Bash", value: "bash" },
  { title: "JSON", value: "json" },
  { title: "SQL", value: "sql" },
  { title: "HTML", value: "html" },
  { title: "CSS", value: "css" },
  { title: "Python", value: "python" },
];

const imageFields = [
  defineField({
    name: "alt",
    title: "Alternatif metin",
    description: "Görselin ne gösterdiğini kısa bir cümleyle yaz.",
    type: "string",
    validation: (rule) => rule.required().custom((value) => (value?.trim() ? true : "Alternatif metin gerekli.")),
  }),
  defineField({ name: "caption", title: "Görsel açıklaması", type: "string" }),
];

export const post = defineType({
  name: "post",
  title: "Blog yazısı",
  type: "document",
  initialValue: () => ({
    date: new Intl.DateTimeFormat("sv-SE", { timeZone: "Europe/Istanbul" }).format(new Date()),
  }),
  fields: [
    defineField({
      name: "title",
      title: "Başlık",
      type: "string",
      validation: (rule) => rule.required().min(3).custom((value) => (value?.trim().length ?? 0) >= 3 || "En az 3 karakter yaz."),
    }),
    defineField({
      name: "slug",
      title: "Yazı adresi",
      description: "Başlıktan üret. Yayımdan sonra değiştirirsen eski adres çalışmayabilir.",
      type: "slug",
      options: {
        source: "title",
        slugify: (title) => title
          .toLocaleLowerCase("tr")
          .replaceAll("ı", "i")
          .normalize("NFD")
          .replace(/\p{M}/gu, "")
          .replace(/[^a-z0-9]+/g, "-")
          .replace(/^-+|-+$/g, ""),
      },
      validation: (rule) => rule.required().custom((value) =>
        slugPattern.test(value?.current ?? "") || "Küçük Latin harfleri, rakam ve tire kullan.",
      ),
    }),
    defineField({
      name: "description",
      title: "Kısa açıklama",
      description: "Blog listesinde ve arama sonuçlarında görünür. 20–160 karakter.",
      type: "text",
      rows: 2,
      validation: (rule) => rule.required().min(20).max(160).custom((value) =>
        (value?.trim().length ?? 0) >= 20 || "En az 20 karakter yaz.",
      ),
    }),
    defineField({
      name: "date",
      title: "Yayın tarihi",
      type: "date",
      options: { dateFormat: "DD.MM.YYYY" },
      validation: (rule) => rule.required(),
    }),
    defineField({ name: "category", title: "Kategori", type: "string" }),
    defineField({
      name: "project", title: "İlgili proje", type: "string",
      options: { list: [
        { title: "Ders Çınarı", value: "ders-cinari" },
        { title: "Zırve Sanayi", value: "zirve-sanayi" },
        { title: "Gürkan Mobilya", value: "gurkan-mobilya" },
      ] },
    }),
    defineField({ name: "cover", title: "Kapak görseli", type: "image", fields: imageFields }),
    defineField({
      name: "body",
      title: "Yazı",
      type: "array",
      validation: (rule) => rule.required().min(1),
      of: [
        defineArrayMember({
          type: "block",
          styles: [
            { title: "Paragraf", value: "normal" },
            { title: "Bölüm başlığı", value: "h2" },
            { title: "Alt başlık", value: "h3" },
            { title: "Alıntı", value: "blockquote" },
          ],
        }),
        defineArrayMember({ type: "image", title: "Görsel", fields: imageFields }),
        defineArrayMember({
          name: "callout",
          title: "Not kutusu",
          type: "object",
          fields: [
            defineField({ name: "title", title: "Başlık", type: "string" }),
            defineField({
              name: "text",
              title: "Metin",
              type: "text",
              validation: (rule) => rule.required().custom((value) => (value?.trim() ? true : "Not metni gerekli.")),
            }),
          ],
        }),
        defineArrayMember({
          name: "codeBlock",
          title: "Kod bloğu",
          type: "object",
          initialValue: { language: "text" },
          fields: [
            defineField({
              name: "language",
              title: "Dil",
              type: "string",
              options: { list: codeLanguages },
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: "code",
              title: "Kod",
              type: "text",
              rows: 6,
              validation: (rule) => rule.required(),
            }),
          ],
        }),
      ],
    }),
  ],
  orderings: [{ title: "En yeni", name: "dateDesc", by: [{ field: "date", direction: "desc" }] }],
  preview: { select: { title: "title", subtitle: "date", media: "cover" } },
});

export const homePage = defineType({
  name: "homePage",
  title: "Ana sayfa",
  type: "document",
  fields: [
    defineField({
      name: "linkedinPosts",
      title: "LinkedIn paylaşımları",
      description: "En yeni dört bağlantı güncellemeler panelinde görünür.",
      type: "array",
      of: [defineArrayMember({
        type: "object",
        fields: [
          defineField({ name: "title", title: "Başlık", type: "string", validation: r => r.required() }),
          defineField({ name: "href", title: "Gönderi bağlantısı", type: "url", validation: r => r.required().custom(v => !v || /^https:\/\/([a-z]+\.)?linkedin\.com\/(posts|feed\/update)\//i.test(v) || "LinkedIn gönderi bağlantısı gerekli." ) }),
          defineField({ name: "date", title: "Paylaşım tarihi", type: "date", validation: r => r.required() }),
        ],
      })],
    }),
    defineField({
      name: "introduction",
      title: "Giriş metni",
      type: "text",
      rows: 4,
      validation: (rule) => rule.required().custom((value) => (value?.trim() ? true : "Giriş metni gerekli.")),
    }),
  ],
  preview: { prepare: () => ({ title: "Ana sayfa" }) },
});
