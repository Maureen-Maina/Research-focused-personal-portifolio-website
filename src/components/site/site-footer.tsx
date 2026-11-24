import { author } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="mt-24 bg-ink text-ink-foreground">
      <div className="mx-auto flex max-w-5xl flex-col gap-2 px-6 py-10 text-sm sm:flex-row sm:justify-between">
        <p>
          © {new Date().getFullYear()} {author.name}
        </p>
        <p className="flex gap-4">
          <a href={`mailto:${author.email}`} className="link-quiet">
            {author.email}
          </a>
          <a href={author.linkedin} target="_blank" rel="noreferrer" className="link-quiet">
            LinkedIn
          </a>
        </p>
      </div>
    </footer>
  );
}
