import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { author, documents, paper } from "@/lib/site";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Wandia Eric Muriithi — Penology, Corrections & International Relations" },
      {
        name: "description",
        content:
          "Academic and policy research by Wandia Eric Muriithi on criminal justice, corrections, governance and international relations in Kenya and East Africa.",
      },
      {
        property: "og:title",
        content: "Wandia Eric Muriithi — Penology, Corrections & International Relations",
      },
      {
        property: "og:description",
        content:
          "Academic and policy research on criminal justice, corrections, governance and international relations.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Home,
});

function Home() {
  return (
    <>
      <section className="bg-tint">
        <div className="mx-auto max-w-5xl px-6 py-20 sm:py-28">
          <p className="eyebrow">Academic &amp; Policy Research</p>
          <h1 className="mt-6 text-5xl leading-[1.05] text-primary sm:text-7xl">{author.name}</h1>
          <p className="mt-5 font-serif text-xl italic text-tint-foreground sm:text-2xl">
            {author.title}
          </p>
          <p className="mt-8 max-w-2xl text-lg leading-relaxed text-foreground">
            A graduate in Penology, Correction &amp; Administration from Moi University, now
            pursuing a Master of Arts in International Relations. His research examines how
            socioeconomic conditions, correctional policy and governance shape crime and justice in
            Kenya and East Africa.
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <Button asChild variant="scholarly" size="lg">
              <Link to="/research">
                Read Research Paper <ArrowRight />
              </Link>
            </Button>
            <Button asChild variant="quiet" size="lg">
              <Link to="/about">About the Author</Link>
            </Button>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-5xl px-6">
        <section className="py-14">
          <p className="eyebrow">Featured Research</p>
          <Link to="/research" className="group mt-4 block max-w-3xl">
            <h2 className="text-2xl leading-snug text-foreground group-hover:text-primary sm:text-3xl">
              {paper.title}
            </h2>
            <p className="mt-3 text-sm text-muted-foreground">
              {paper.institution} · {paper.date} · {paper.pages} pages
            </p>
          </Link>
        </section>

        <section className="border-t border-border py-14">
          <div className="flex flex-wrap items-baseline justify-between gap-4">
            <p className="eyebrow">Documents</p>
            <Link to="/documents" className="link-quiet text-sm text-primary">
              View all documents
            </Link>
          </div>
          <ul className="mt-6 grid gap-4 md:grid-cols-3">
            {documents.map((d) => (
              <li key={d.id}>
                <a
                  href={d.url}
                  download={d.fileName}
                  className="flex items-center justify-between gap-3 rounded-sm border-l-4 border-accent bg-sand px-5 py-4 text-sand-foreground transition-colors hover:bg-sand/70"
                >
                  <span>
                    <span className="block font-serif text-lg text-foreground">{d.label}</span>
                    <span className="text-xs">PDF · {d.pages} pages</span>
                  </span>
                  <Download className="size-4 shrink-0" />
                </a>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </>
  );
}
