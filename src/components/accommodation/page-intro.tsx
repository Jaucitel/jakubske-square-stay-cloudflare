import { Reveal } from "./reveal";

type PageIntroProps = {
  eyebrow: string;
  title: string;
  description: string;
  index: string;
};

export function PageIntro({ eyebrow, title, description, index }: PageIntroProps) {
  return (
    <section className="border-b border-border pb-16 pt-36 sm:pt-44 lg:pb-24">
      <div className="page-shell">
        <Reveal>
          <div className="flex items-center justify-between gap-6">
            <span className="eyebrow text-clay">{eyebrow}</span>
            <span className="font-display text-lg text-muted-foreground">{index}</span>
          </div>
          <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:items-end">
            <h1 className="display-title max-w-5xl text-[clamp(3.5rem,8vw,7.8rem)] lg:col-span-8">
              {title}
            </h1>
            <p className="body-large max-w-md text-muted-foreground lg:col-span-4 lg:pb-3">
              {description}
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
