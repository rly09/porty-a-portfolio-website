import { FileText, Mail } from "lucide-react";
import { EMAIL_HREF, SOCIAL_LINKS } from "@/lib/social";

const item =
  "flex h-12 w-12 items-center justify-center rounded-[10px] text-mono-700 transition-[color,background-color,scale] hover:bg-mono-200 hover:text-mono-950 active:scale-[0.97] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-accent-blue dark:text-mono-300 dark:hover:bg-mono-700 dark:hover:text-mono-50";

/** Contact links and résumé as icons, styled as the device's dock. */
export function DockWidget() {
  return (
    <div className="mx-auto flex w-fit shrink-0 gap-2 rounded-2xl bg-mono-100 p-1.5 dark:bg-mono-800">
      <a href={EMAIL_HREF} aria-label="Email me" title="Email" className={item}>
        <Mail className="h-5 w-5" aria-hidden />
      </a>
      <a href="/Roshan_Lal_Yogi_Resume.pdf" target="_blank" rel="noopener noreferrer" aria-label="Résumé (PDF)" title="Résumé" className={item}>
        <FileText className="h-5 w-5" aria-hidden />
      </a>
      {SOCIAL_LINKS.map((link) => (
        <a
          key={link.label}
          href={link.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={link.label}
          title={link.label}
          className={item}
        >
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden>
            <path d={link.path} />
          </svg>
        </a>
      ))}
    </div>
  );
}
