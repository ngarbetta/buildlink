import type { Prisma } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { slugify } from "@/lib/slug";
import { importContentSchema } from "@/lib/validation";

export const contentInclude = {
  category: true,
  translations: true,
  media: true,
  professions: { include: { profession: true } },
  tags: { include: { tag: true } },
  relatedFrom: {
    include: {
      toContent: {
        include: {
          translations: true,
          media: true
        }
      }
    }
  }
} satisfies Prisma.ContentItemInclude;

export async function findPublishedContent() {
  return prisma.contentItem.findMany({
    where: { status: "PUBLISHED" },
    include: contentInclude,
    orderBy: { createdAt: "desc" }
  });
}

export async function findContentById(id: string) {
  return prisma.contentItem.findUnique({
    where: { id },
    include: contentInclude
  });
}

export async function searchContent(query: string) {
  const q = query.trim();
  if (!q) return [];

  return prisma.contentItem.findMany({
    where: {
      status: "PUBLISHED",
      OR: [
        { translations: { some: { title: { contains: q } } } },
        { translations: { some: { description: { contains: q } } } },
        { translations: { some: { exampleSentence: { contains: q } } } },
        { tags: { some: { tag: { name: { contains: q } } } } }
      ]
    },
    include: contentInclude,
    take: 30
  });
}

export async function importContent(raw: unknown) {
  const input = importContentSchema.parse(raw);
  const category = await prisma.category.upsert({
    where: { slug: slugify(input.category) },
    update: {},
    create: { name: input.category, slug: slugify(input.category) }
  });

  const item = await prisma.contentItem.create({
    data: {
      type: input.type,
      level: input.level,
      status: input.status,
      pronunciation: input.pronunciation,
      safetyNote: input.safetyNote,
      categoryId: category.id,
      translations: {
        create: [
          { language: "IT", ...input.translations.it },
          { language: "EN", ...input.translations.en },
          { language: "AR", ...input.translations.ar }
        ]
      },
      media: {
        create: input.media.map((media) => ({
          type: media.type,
          source: media.source,
          url: media.url,
          externalUrl: media.externalUrl,
          license: media.license,
          attribution: media.attribution,
          generationPrompt: media.generationPrompt
        }))
      }
    }
  });

  for (const name of input.professions) {
    const profession = await prisma.profession.upsert({
      where: { slug: slugify(name) },
      update: {},
      create: { name, slug: slugify(name) }
    });
    await prisma.contentProfession.create({
      data: { contentId: item.id, professionId: profession.id }
    });
  }

  for (const name of input.tags) {
    const tag = await prisma.tag.upsert({
      where: { slug: slugify(name) },
      update: {},
      create: { name, slug: slugify(name) }
    });
    await prisma.contentTag.create({ data: { contentId: item.id, tagId: tag.id } });
  }

  if (input.relatedTitles?.length) {
    const related = await prisma.contentItem.findMany({
      where: {
        translations: {
          some: { language: "IT", title: { in: input.relatedTitles } }
        }
      },
      select: { id: true }
    });
    for (const relatedItem of related) {
      await prisma.contentRelation.create({
        data: { fromContentId: item.id, toContentId: relatedItem.id }
      });
    }
  }

  return findContentById(item.id);
}

export function translationMap<T extends { language: string }>(translations: T[]) {
  return Object.fromEntries(translations.map((entry) => [entry.language, entry])) as Record<string, T>;
}
