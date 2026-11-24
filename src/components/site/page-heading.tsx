import type { ReactNode } from "react";

export function PageHeading({
  eyebrow,
  title,
  children,
}: {
  eyebrow: string;
  title: string;
  children?: ReactNode;
}) {
  return (
    <div className="border-b border-border pb-10">
      <p className="eyebrow">{eyebrow}</p>
      <h1 className="mt-4 text-4xl leading-tight text-foreground sm:text-5xl">{title}</h1>
      {children && <div className="mt-5 max-w-2xl text-lg text-muted-foreground">{children}</div>}
    </div>
  );
}

export function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="grid gap-4 border-b border-border py-10 md:grid-cols-[200px_1fr] md:gap-10">
      <h2 className="text-xl text-primary">{title}</h2>
      <div>{children}</div>
    </section>
  );
}
