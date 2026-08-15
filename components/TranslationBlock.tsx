type TranslationBlockProps = {
  label: string;
  title: string;
  sentence?: string;
  rtl?: boolean;
};

export function TranslationBlock({ label, title, sentence, rtl }: TranslationBlockProps) {
  return (
    <section className="rounded border border-work-line bg-white p-4" dir={rtl ? "rtl" : "ltr"}>
      <p className="text-xs font-black uppercase text-work-steel">{label}</p>
      <h3 className="mt-1 break-words text-2xl font-black text-work-ink">{title}</h3>
      {sentence ? <p className="mt-2 text-sm leading-6 text-work-steel">{sentence}</p> : null}
    </section>
  );
}
