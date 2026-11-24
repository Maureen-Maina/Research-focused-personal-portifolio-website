import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Download, ExternalLink, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageHeading } from "@/components/site/page-heading";
import { cn } from "@/lib/utils";
import { documents, type SiteDocument } from "@/lib/site";

export const Route = createFileRoute("/documents")({
  head: () => ({
    meta: [
      { title: "Documents — CV, Résumé & Research Paper | Wandia Eric Muriithi" },
      {
        name: "description",
        content:
          "View or download Wandia Eric Muriithi's academic CV, résumé and research paper on socioeconomic factors and crime in Kenya.",
      },
      { property: "og:title", content: "Documents — CV, Résumé & Research Paper" },
      {
        property: "og:description",
        content: "View or download the academic CV, résumé and research paper of Wandia Eric Muriithi.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Documents,
});

function Documents() {
  const [active, setActive] = useState<SiteDocument["id"]>("cv");
  const current = documents.find((d) => d.id === active) ?? documents[0]!;

  return (
    <div className="mx-auto max-w-5xl px-6 py-16">
      <PageHeading eyebrow="Documents" title="CV, résumé & research">
        Read any document right here, or download a copy.
      </PageHeading>

      <ul className="grid gap-4 py-10 md:grid-cols-3">
        {documents.map((d) => (
          <li
            key={d.id}
            className={cn(
              "flex flex-col rounded-sm border bg-card p-5 transition-colors",
              d.id === active ? "border-primary bg-tint" : "border-border",
            )}
          >
            <FileText className="size-5 text-accent" />
            <p className="eyebrow mt-4">{d.label}</p>
            <h2 className="mt-2 text-lg leading-snug text-foreground">{d.title}</h2>
            <p className="mt-2 flex-1 text-sm text-muted-foreground">{d.description}</p>
            <p className="mt-3 text-xs text-muted-foreground">PDF · {d.pages} pages</p>
            <div className="mt-4 flex flex-wrap gap-2">
              <Button
                variant={d.id === active ? "scholarly" : "quiet"}
                size="sm"
                onClick={() => setActive(d.id)}
                aria-pressed={d.id === active}
              >
                {d.id === active ? "Viewing" : "View"}
              </Button>
              <Button asChild variant="ghost" size="sm">
                <a href={d.url} download={d.fileName}>
                  <Download /> Download
                </a>
              </Button>
            </div>
          </li>
        ))}
      </ul>

      <section>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="text-2xl text-primary">{current.label}</h2>
          <Button asChild variant="ghost" size="sm">
            <a href={current.url} target="_blank" rel="noreferrer">
              <ExternalLink /> Open in new tab
            </a>
          </Button>
        </div>
        <div className="mt-4 overflow-hidden rounded-sm border border-border bg-card">
          <iframe
            key={current.id}
            src={`${current.url}#view=FitH`}
            title={`${current.label}: ${current.title}`}
            className="block h-[80vh] min-h-[560px] w-full"
          />
        </div>
      </section>
    </div>
  );
}
