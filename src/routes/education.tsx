import { createFileRoute } from "@tanstack/react-router";
import { PageHeading } from "@/components/site/page-heading";

export const Route = createFileRoute("/education")({
  head: () => ({
    meta: [
      { title: "Education — Wandia Eric Muriithi" },
      {
        name: "description",
        content:
          "Degrees and qualifications of Wandia Eric Muriithi: MA International Relations (ongoing) and BA Penology, Correction & Administration, Moi University.",
      },
      { property: "og:title", content: "Education — Wandia Eric Muriithi" },
      {
        property: "og:description",
        content:
          "MA International Relations (ongoing) and BA Penology, Correction & Administration, Moi University.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Education,
});

const education = [
  {
    degree: "Master of Arts in International Relations",
    institution: "Moi University, Bomet University College",
    status: "2026 – 2028 · Ongoing",
    focus:
      "Comparative criminal justice, transnational security and the role of multilateral institutions in governance.",
  },
  {
    degree: "Bachelor of Arts in Penology, Correction & Administration",
    institution: "Moi University, Bomet University College",
    status: "2021 – 2025 · Upper Second Class Honours",
    focus: "Criminology, correctional systems, public administration and policy analysis.",
  },
  {
    degree: "Certificate in Computer Applications",
    institution: "Muchangi Computer Services, Nyeri",
    status: "2021",
    focus: "Research and data tools, including the Microsoft Office suite.",
  },
];

function Education() {
  return (
    <div className="mx-auto max-w-5xl px-6 py-16">
      <PageHeading eyebrow="Education" title="Academic qualifications" />
      <ol>
        {education.map((e) => (
          <li
            key={e.degree}
            className="grid gap-2 border-b border-border py-8 md:grid-cols-[200px_1fr] md:gap-10"
          >
            <p className="text-sm font-medium text-accent md:pt-1">{e.status}</p>
            <div>
              <h2 className="text-2xl text-foreground">{e.degree}</h2>
              <p className="mt-1 text-foreground">{e.institution}</p>
              <p className="mt-2 text-muted-foreground">{e.focus}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
