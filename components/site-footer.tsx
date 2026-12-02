import Link from "next/link";
import { contact, whatsappHref } from "@/lib/data";
import { LinkedinIcon } from "@/components/icons/linkedin-icon";
import { GithubIcon } from "@/components/icons/github-icon";
import { InstagramIcon } from "@/components/icons/instagram-icon";
import { KindleinSignature } from "@/components/kindlein-signature";

const iconLink =
  "inline-flex size-11 items-center justify-center rounded-md transition-colors hover:text-primary";

export function SiteFooter() {
  return (
    <footer>
      <div className="shell">
        <div className="border-t border-border/60" />
      </div>
      <dl className="shell grid gap-8 py-10 sm:grid-cols-3">
        <div>
          <dt className="text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">
            Contato
          </dt>
          <dd className="mt-2">
            <Link
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-primary"
            >
              {contact.whatsappDisplay}
            </Link>
          </dd>
        </div>
        <div>
          <dt className="text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">
            E-mail
          </dt>
          <dd className="mt-2">
            <Link
              href={`mailto:${contact.email}`}
              className="break-all transition-colors hover:text-primary"
            >
              {contact.email}
            </Link>
          </dd>
        </div>
        <div>
          <dt className="text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">
            Onde
          </dt>
          <dd className="mt-2">{contact.location}</dd>
        </div>
      </dl>
      <div className="shell">
        <div className="border-t border-border/60" />
      </div>
      <div className="shell flex flex-col items-center gap-4 py-8 text-sm text-muted-foreground sm:flex-row sm:justify-between">
        <p>© {new Date().getFullYear()} Andrey Kindlein</p>
        <div className="flex items-center gap-1">
          <Link
            href={contact.instagram}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
            title="Instagram"
            className={iconLink}
          >
            <InstagramIcon className="size-4" />
          </Link>
          <Link
            href={contact.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            title="LinkedIn"
            className={iconLink}
          >
            <LinkedinIcon className="size-4" />
          </Link>
          <Link
            href={contact.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            title="GitHub"
            className={iconLink}
          >
            <GithubIcon className="size-4" />
          </Link>
        </div>
        <KindleinSignature />
      </div>
    </footer>
  );
}
