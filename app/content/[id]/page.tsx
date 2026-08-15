import { notFound } from "next/navigation";
import { AudioButton } from "@/components/AudioButton";
import { AppShell } from "@/components/AppShell";
import { ContentImage } from "@/components/ContentImage";
import { ProfessionTags } from "@/components/ProfessionTags";
import { ProgressButtons } from "@/components/ProgressButtons";
import { RelatedContents } from "@/components/RelatedContents";
import { SafetyNotice } from "@/components/SafetyNotice";
import { TranslationBlock } from "@/components/TranslationBlock";
import { requireUser } from "@/lib/auth";
import { findContentById, translationMap } from "@/lib/content";
import { prisma } from "@/lib/prisma";

export default async function ContentDetailPage({ params }: { params: { id: string } }) {
  const user = await requireUser();
  const item = await findContentById(params.id);
  if (!item || item.status === "ARCHIVED") notFound();

  const progress = await prisma.userContentProgress.upsert({
    where: { userId_contentId: { userId: user.id, contentId: item.id } },
    update: { status: "VIEWED", viewCount: { increment: 1 }, lastViewedAt: new Date() },
    create: { userId: user.id, contentId: item.id, status: "VIEWED", viewCount: 1, lastViewedAt: new Date() }
  });

  const translations = translationMap(item.translations);
  const it = translations.IT;
  const en = translations.EN;
  const ar = translations.AR;
  const related = item.relatedFrom.map((relation) => relation.toContent);

  return (
    <AppShell user={user}>
      <article className="grid gap-5">
        <ContentImage media={item.media[0]} title={it.title} />

        <section className="rounded border border-work-line bg-white p-5 shadow-panel">
          <p className="text-sm font-black uppercase text-work-green">{item.type}</p>
          <h1 className="mt-1 break-words text-3xl font-black tracking-tight text-work-ink sm:text-4xl">{it.title}</h1>
          {item.pronunciation ? <p className="mt-2 font-bold text-work-steel">Pronuncia: {item.pronunciation}</p> : null}
          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            <AudioButton label="Ascolta parola" text={it.title} />
            <AudioButton label="Ascolta frase" text={it.exampleSentence} />
          </div>
        </section>

        <div className="grid gap-3 sm:grid-cols-2">
          <TranslationBlock label="English" sentence={en.exampleSentence} title={en.title} />
          <TranslationBlock label="العربية" rtl sentence={ar.exampleSentence} title={ar.title} />
        </div>

        <section className="rounded border border-work-line bg-white p-5 shadow-panel">
          <h2 className="text-sm font-black uppercase text-work-green">Frase utile in cantiere</h2>
          <p className="mt-3 break-words text-xl font-black leading-8 text-work-ink sm:text-2xl sm:leading-9">{it.exampleSentence}</p>
          <p className="mt-3 text-work-steel">{en.exampleSentence}</p>
          <p className="mt-2 text-work-steel" dir="rtl">{ar.exampleSentence}</p>
        </section>

        <section className="rounded border border-work-line bg-white p-5 shadow-panel">
          <h2 className="text-sm font-black uppercase text-work-green">Significato operativo</h2>
          <p className="mt-3 leading-7 text-work-ink">{it.description}</p>
        </section>

        <SafetyNotice note={item.safetyNote} />

        <section className="rounded border border-work-line bg-white p-5 shadow-panel">
          <h2 className="mb-3 text-sm font-black uppercase text-work-green">Professioni</h2>
          <ProfessionTags names={item.professions.map((entry) => entry.profession.name)} />
        </section>

        <RelatedContents items={related} />
        <ProgressButtons contentId={item.id} initialFavourite={progress.isFavourite} initialLearned={progress.status === "LEARNED"} />
      </article>
    </AppShell>
  );
}
