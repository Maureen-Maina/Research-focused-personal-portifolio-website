import { createFileRoute, Link } from "@tanstack/react-router";
import { Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { documents } from "@/lib/site";
import { PageHeading, Section } from "@/components/site/page-heading";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About the Author — Wandia Eric Muriithi" },
      {
        name: "description",
        content:
          "Academic background, research interests and research orientation of Wandia Eric Muriithi, researcher in penology, corrections and international relations.",
      },
      { property: "og:title", content: "About the Author — Wandia Eric Muriithi" },
      {
        property: "og:description",
        content:
          "Academic background, research interests and research orientation in criminal justice, corrections, governance and international relations.",
      },
      { property: "og:type", content: "profile" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: About,
});

const interests = [
  {
    title: "Criminal justice systems",
    text: "How justice institutions respond to crime, and how socioeconomic conditions drive it.",
  },
  {
    title: "Corrections & rehabilitation",
    text: "Rehabilitation programmes, reintegration, and alignment of penal policy with the UN Nelson Mandela Rules.",
  },
  {
    title: "Governance & public administration",
    text: "How national policy is translated into institutional practice, and where implementation falls short.",
  },
  {
    title: "International relations & policy",
    text: "The role of regional bodies such as IGAD and the AU in security and justice reform across East Africa.",
  },
];

function About() {
  return (
    <div className="mx-auto max-w-5xl px-6 py-16">
      <PageHeading eyebrow="About the Author" title="An interdisciplinary view of justice">
        Working at the meeting point of domestic correctional practice and international policy
        frameworks.
      </PageHeading>

      <Section title="Academic Background">
        <ul className="space-y-5">
          <li>
            <p className="font-serif text-lg text-foreground">
              Bachelor of Arts in Penology, Correction &amp; Administration
            </p>
            <p className="text-sm text-muted-foreground">
              Moi University, Bomet University College · Upper Second Class Honours
            </p>
          </li>
          <li>
            <p className="font-serif text-lg text-foreground">
              Master of Arts in International Relations
            </p>
            <p className="text-sm text-muted-foreground">
              Moi University, Bomet University College · Ongoing
            </p>
          </li>
        </ul>
      </Section>

      <Section title="Research Interests">
        <dl className="grid gap-6 sm:grid-cols-2">
          {interests.map((i) => (
            <div key={i.title} className="border-l-2 border-accent pl-4">
              <dt className="font-serif text-lg text-foreground">{i.title}</dt>
              <dd className="mt-1 text-muted-foreground">{i.text}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section title="Research Orientation">
        <div className="prose-academic max-w-2xl">
          <p>
            Eric's work starts from a simple premise: crime cannot be reduced by punishment alone.
            Drawing on field experience in correctional administration at Nyeri Medium Prison, his
            research traces offending back to its social and economic roots and asks how policy can
            respond to causes rather than symptoms.
          </p>
          <p>
            It is written for policy makers designing crime prevention and rehabilitation
            programmes, for scholars testing criminological theory in the African context, and for
            institutions — ministries, correctional services, think tanks and international
            organisations — working on justice, security and human rights.
          </p>
        </div>
      </Section>

      <Section title="CV & Résumé">
        <div className="flex flex-wrap gap-3">
          {documents
            .filter((d) => d.id !== "paper")
            .map((d) => (
              <Button key={d.id} asChild variant="quiet">
                <a href={d.url} download={d.fileName}>
                  <Download /> Download {d.label}
                </a>
              </Button>
            ))}
          <Button asChild variant="ghost">
            <Link to="/documents">Read online</Link>
          </Button>
        </div>
      </Section>
    </div>
  );
}
