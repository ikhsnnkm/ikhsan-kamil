import { SectionEyebrow } from "@/components/shared/SectionEyebrow";

export function PageHeader({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="mx-auto max-w-6xl px-6 pb-14 pt-16 lg:px-8 lg:pb-20 lg:pt-20">
      <SectionEyebrow>{eyebrow}</SectionEyebrow>
      <h1 className="mt-4 max-w-2xl text-4xl font-extrabold leading-tight tracking-tight text-ink sm:text-5xl">
        {title}
      </h1>
      {description ? (
        <p className="mt-5 max-w-xl text-base leading-relaxed text-muted">
          {description}
        </p>
      ) : null}
    </div>
  );
}