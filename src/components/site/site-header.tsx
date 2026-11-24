import { Link } from "@tanstack/react-router";
import { author } from "@/lib/site";

const nav = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/education", label: "Education" },
  { to: "/research", label: "Research Paper" },
  { to: "/documents", label: "Documents" },
  { to: "/contact", label: "Contact" },
] as const;

export function SiteHeader() {
  return (
    <header className="border-b border-border border-t-4 border-t-primary">
      <div className="mx-auto flex max-w-5xl flex-col gap-3 px-6 py-5 sm:flex-row sm:items-center sm:justify-between">
        <Link to="/" className="font-serif text-lg text-primary">
          {author.shortName}
        </Link>
        <nav aria-label="Main" className="-mx-1 flex flex-wrap gap-x-1 gap-y-1 text-sm">
          {nav.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              activeOptions={{ exact: true }}
              className="rounded-sm px-2 py-1 text-muted-foreground transition-colors hover:text-foreground data-[status=active]:text-primary data-[status=active]:underline data-[status=active]:decoration-accent data-[status=active]:underline-offset-8"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
