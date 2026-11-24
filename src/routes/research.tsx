import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Check, Copy, Download, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageHeading, Section } from "@/components/site/page-heading";
import { paper } from "@/lib/site";

const abstract =
  "This study examines the relationship between socioeconomic factors and crime in Kenya, focusing on poverty, unemployment, income inequality, urbanization, family relationships, social exclusion and illiteracy. Using a mixed-methods approach that combines crime trends, official government records and qualitative interviews, it finds that 68% of crimes occur in high-poverty urban centres and that youth aged 18–35 account for 67% of arrests, against youth unemployment above 35%. Family breakdown accounts for 42% of juvenile delinquency cases, 61% of offenders have not completed secondary education, and systemically excluded groups show crime participation rates 3.2 times higher. The paper reviews policy responses such as Kazi Mtaani and vocational training schemes, identifies implementation gaps including corruption and weak urban planning, and recommends progressive economic policy, youth-inclusive community policing, slum upgrading and employer-linked education reform.";

const keywords = [
  "Socioeconomic factors",
  "Criminal behavior",
  "Kenya",
  "Youth unemployment",
  "Poverty & income inequality",
  "Urbanization",
  "Crime prevention policy",
];

const citation = `Wandia, E. M. (${paper.year}). ${paper.title} [Bachelor's research project, ${paper.institution}].`;

export const Route = createFileRoute("/research")({
  head: () => ({
    meta: [
      { title: `${paper.title} — Research Paper by Wandia Eric Muriithi` },
      {
        name: "description",
        content:
          "Read or download the full research paper on how poverty, unemployment, inequality and education shape criminal behavior in Kenya.",
      },
      { property: "og:title", content: paper.title },
      {
        property: "og:description",
        content:
          "A mixed-methods study of socioeconomic drivers of crime in Kenya, with policy recommendations. Read the full paper online.",
      },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Research,
});

function Research() {
  return (
    <div className="mx-auto max-w-5xl px-6 py-16">
      <PageHeading eyebrow="Research Paper" title={paper.title}>
        <p>
          {paper.author} · {paper.date}
        </p>
        <p className="mt-1 text-base">
          Submitted in partial fulfilment of the {paper.degree}, {paper.institution}. Supervised by{" "}
          {paper.supervisor}.
        </p>
      </PageHeading>

      <Section title="Abstract">
        <div className="prose-academic max-w-2xl">
          <p>{abstract}</p>
        </div>
      </Section>

      <Section title="Keywords">
        <ul className="flex flex-wrap gap-2">
          {keywords.map((k) => (
            <li
              key={k}
              className="rounded-sm bg-tint px-3 py-1 text-sm text-tint-foreground"
            >
              {k}
            </li>
          ))}
        </ul>
      </Section>

      <section className="border-b border-border py-10">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl text-primary">Read Full Paper</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              {paper.pages} pages · scroll to read, use the viewer controls to zoom.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button asChild variant="ghost" size="sm">
              <a href={paper.pdfUrl} target="_blank" rel="noreferrer">
                <ExternalLink /> Open in new tab
              </a>
            </Button>
            <Button asChild variant="quiet">
              <a href={paper.pdfUrl} download={paper.fileName}>
                <Download /> Download PDF
              </a>
            </Button>
          </div>
        </div>
        <div className="mt-6 overflow-hidden rounded-sm border border-border bg-card">
          <iframe
            src={`${paper.pdfUrl}#view=FitH`}
            title={`Full text: ${paper.title}`}
            className="block h-[80vh] min-h-[560px] w-full"
          />
        </div>
      </section>

      <Section title="How to Cite This Work">
        <CitationBlock />
      </Section>

      <Section title="About This Research">
        <div className="space-y-8">
          <div>
            <h3 className="text-lg text-foreground">Context</h3>
            <p className="mt-2 max-w-2xl text-muted-foreground">
              Kenya has relied largely on policing and prosecution to fight crime, while more than
              20 million citizens live in poverty and youth unemployment exceeds 35%. Earlier
              studies focused on policing effectiveness and legal frameworks; this paper addresses
              the gap by examining the social and economic roots of offending.
            </p>
          </div>
          <div>
            <h3 className="text-lg text-foreground">Relevance</h3>
            <p className="mt-2 max-w-2xl text-muted-foreground">
              It tests strain, social disorganization, routine activity and rational choice theory
              in a developing African context, and links crime patterns to Kenya&apos;s Vision 2030
              development goals, urban growth and the changing family structure.
            </p>
          </div>
          <div>
            <h3 className="text-lg text-foreground">Policy &amp; academic impact</h3>
            <p className="mt-2 max-w-2xl text-muted-foreground">
              The study gives policy makers concrete, preventive alternatives to purely punitive
              measures — targeted cash transfers, skills development, youth-inclusive community
              policing, slum upgrading and employer-linked vocational training — and offers
              scholars an evidence base for further work on the crime–inequality nexus.
            </p>
          </div>
        </div>
      </Section>
    </div>
  );
}

function CitationBlock() {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    await navigator.clipboard.writeText(citation);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="max-w-2xl">
      <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">APA</p>
      <blockquote className="mt-2 border-l-4 border-accent bg-sand px-5 py-4 font-serif text-lg leading-relaxed text-foreground">
        Wandia, E. M. ({paper.year}). <em>{paper.title}</em> [Bachelor&apos;s research project,{" "}
        {paper.institution}].
      </blockquote>
      <Button variant="ghost" size="sm" className="mt-3" onClick={copy}>
        {copied ? <Check /> : <Copy />} {copied ? "Copied" : "Copy citation"}
      </Button>
    </div>
  );
}
