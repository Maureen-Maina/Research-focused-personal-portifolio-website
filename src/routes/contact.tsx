import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { Mail, Linkedin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { PageHeading } from "@/components/site/page-heading";
import { author } from "@/lib/site";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Wandia Eric Muriithi" },
      {
        name: "description",
        content:
          "Get in touch with Wandia Eric Muriithi about research collaboration, policy work or academic opportunities.",
      },
      { property: "og:title", content: "Contact — Wandia Eric Muriithi" },
      {
        property: "og:description",
        content: "Research collaboration, policy work and academic opportunities.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Contact,
});

function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Research enquiry from ${name}`);
    const body = encodeURIComponent(`${message}\n\n— ${name} (${email})`);
    window.location.href = `mailto:${author.email}?subject=${subject}&body=${body}`;
  };

  return (
    <div className="mx-auto max-w-5xl px-6 py-16">
      <PageHeading eyebrow="Contact" title="Get in touch">
        For research collaboration, policy work, speaking or academic opportunities.
      </PageHeading>

      <div className="grid gap-12 py-12 md:grid-cols-[1fr_1.4fr]">
        <div className="space-y-6">
          <a href={`mailto:${author.email}`} className="group flex items-start gap-3">
            <Mail className="mt-1 size-4 text-accent" />
            <span>
              <span className="block text-sm text-muted-foreground">Email</span>
              <span className="link-quiet font-serif text-lg text-foreground">{author.email}</span>
            </span>
          </a>
          <a
            href={author.linkedin}
            target="_blank"
            rel="noreferrer"
            className="group flex items-start gap-3"
          >
            <Linkedin className="mt-1 size-4 text-accent" />
            <span>
              <span className="block text-sm text-muted-foreground">LinkedIn</span>
              <span className="link-quiet font-serif text-lg text-foreground">Eric Wandia</span>
            </span>
          </a>
        </div>

        <form onSubmit={onSubmit} className="space-y-5">
          <div className="space-y-2">
            <Label htmlFor="name">Name</Label>
            <Input
              id="name"
              required
              maxLength={100}
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="email">Your email</Label>
            <Input
              id="email"
              type="email"
              required
              maxLength={255}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="message">Message</Label>
            <Textarea
              id="message"
              required
              rows={6}
              maxLength={2000}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
            />
          </div>
          <Button type="submit" variant="scholarly" size="lg">
            Send message
          </Button>
          <p className="text-xs text-muted-foreground">
            Opens your email app with the message ready to send.
          </p>
        </form>
      </div>
    </div>
  );
}
