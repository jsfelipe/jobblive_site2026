import JsonLd from "./JsonLd";

export interface FaqEntry {
  question: string;
  answer: string;
}

interface FaqBlockProps {
  title: string;
  intro?: string;
  items: FaqEntry[];
}

export default function FaqBlock({ title, intro, items }: FaqBlockProps) {
  const data = {
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  return (
    <section className="w-full bg-white py-16 md:py-24 border-t border-foreground/10">
      <div className="mx-auto w-full max-w-3xl px-4 md:px-6 lg:px-8">
        <JsonLd data={data} />
        <h2 className="font-display text-3xl md:text-4xl text-foreground tracking-tightest leading-tight text-center text-pretty mb-4">
          {title}
        </h2>
        {intro ? (
          <p className="text-lg text-foreground/70 text-center text-pretty mb-10 max-w-2xl mx-auto">
            {intro}
          </p>
        ) : null}
        <div className="divide-y divide-foreground/10 border-t border-b border-foreground/10">
          {items.map((item) => (
            <details key={item.question} className="group py-4">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-2 font-display text-lg text-foreground [&::-webkit-details-marker]:hidden">
                <span className="text-pretty pr-4">{item.question}</span>
                <span className="text-primary-500 text-xl leading-none group-open:hidden" aria-hidden="true">
                  +
                </span>
                <span className="text-primary-500 text-xl leading-none hidden group-open:inline" aria-hidden="true">
                  –
                </span>
              </summary>
              <p className="pt-2 pb-3 text-foreground/80 leading-relaxed text-pretty">
                {item.answer}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
