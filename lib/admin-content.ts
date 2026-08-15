import type { ContentItem, ContentTranslation, Media } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { slugify } from "@/lib/slug";
import { importContentSchema } from "@/lib/validation";

type AdminContentItem = ContentItem & {
  translations: ContentTranslation[];
  media: Media[];
  professions: { profession: { name: string } }[];
  tags: { tag: { name: string } }[];
  category: { name: string } | null;
};

export function toImportJson(item: AdminContentItem) {
  const translations = Object.fromEntries(item.translations.map((entry) => [entry.language.toLowerCase(), entry]));
  return {
    type: item.type,
    level: item.level,
    status: item.status,
    category: item.category?.name ?? "Cantiere",
    pronunciation: item.pronunciation ?? undefined,
    safetyNote: item.safetyNote ?? undefined,
    translations: {
      it: pickTranslation(translations.it),
      en: pickTranslation(translations.en),
      ar: pickTranslation(translations.ar)
    },
    professions: item.professions.map((entry) => entry.profession.name),
    tags: item.tags.map((entry) => entry.tag.name),
    media: item.media.map((media) => ({
      type: media.type,
      source: media.source,
      url: media.url,
      externalUrl: media.externalUrl ?? undefined,
      license: media.license ?? undefined,
      attribution: media.attribution ?? undefined,
      generationPrompt: media.generationPrompt ?? undefined
    }))
  };
}

function pickTranslation(entry: ContentTranslation | undefined) {
  return {
    title: entry?.title ?? "",
    description: entry?.description ?? "",
    exampleSentence: entry?.exampleSentence ?? ""
  };
}

export async function replaceContent(id: string, raw: unknown) {
  const input = importContentSchema.parse(raw);
  const category = await prisma.category.upsert({
    where: { slug: slugify(input.category) },
    update: {},
    create: { name: input.category, slug: slugify(input.category) }
  });

  await prisma.$transaction(async (tx) => {
    await tx.contentItem.update({
      where: { id },
      data: {
        type: input.type,
        level: input.level,
        status: input.status,
        pronunciation: input.pronunciation,
        safetyNote: input.safetyNote,
        categoryId: category.id
      }
    });

    await tx.contentTranslation.deleteMany({ where: { contentId: id } });
    await tx.media.deleteMany({ where: { contentId: id } });
    await tx.contentProfession.deleteMany({ where: { contentId: id } });
    await tx.contentTag.deleteMany({ where: { contentId: id } });
    await tx.contentRelation.deleteMany({ where: { fromContentId: id } });

    await tx.contentTranslation.createMany({
      data: [
        { contentId: id, language: "IT", ...input.translations.it },
        { contentId: id, language: "EN", ...input.translations.en },
        { contentId: id, language: "AR", ...input.translations.ar }
      ]
    });

    if (input.media.length) {
      await tx.media.createMany({
        data: input.media.map((media) => ({
          contentId: id,
          type: media.type,
          source: media.source,
          url: media.url,
          externalUrl: media.externalUrl,
          license: media.license,
          attribution: media.attribution,
          generationPrompt: media.generationPrompt
        }))
      });
    }
  });

  for (const name of input.professions) {
    const profession = await prisma.profession.upsert({
      where: { slug: slugify(name) },
      update: {},
      create: { name, slug: slugify(name) }
    });
    await prisma.contentProfession.create({ data: { contentId: id, professionId: profession.id } });
  }

  for (const name of input.tags) {
    const tag = await prisma.tag.upsert({
      where: { slug: slugify(name) },
      update: {},
      create: { name, slug: slugify(name) }
    });
    await prisma.contentTag.create({ data: { contentId: id, tagId: tag.id } });
  }

  if (input.relatedTitles?.length) {
    const related = await prisma.contentItem.findMany({
      where: { translations: { some: { language: "IT", title: { in: input.relatedTitles } } } },
      select: { id: true }
    });
    for (const relatedItem of related) {
      await prisma.contentRelation.create({ data: { fromContentId: id, toContentId: relatedItem.id } });
    }
  }
}
