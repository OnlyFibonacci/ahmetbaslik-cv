import { getTranslations } from "next-intl/server";

import type { CvDocument, CvSlug } from "@/content/cv/types";
import { cn } from "@/lib/utils";

interface CvDocumentViewProps {
  doc: CvDocument;
  /** PDF sayfa kırılımı gibi slug’a özel davranış için */
  slug?: CvSlug;
}

/**
 * ATS uyumlu tek sütun özgeçmiş: sade tipografi, ikon/fotoğraf yok, Türkçe karakter destekli.
 */
export async function CvDocumentView({ doc, slug }: CvDocumentViewProps) {
  const t = await getTranslations("cv");
  const forceLanguagesPageBreak = slug === "research-assistant";

  const contactParts = [
    doc.contactEmail,
    doc.contactPhone,
    doc.contactLocation,
  ].filter(Boolean);

  return (
    <article className="cv-print-root mx-auto max-w-3xl px-4 py-10 sm:px-6">
      {/* Üst bilgi: ad, unvan, iletişim — ATS’nin ilk okuduğu blok */}
      <header className="border-b border-foreground/20 pb-5">
        <h1 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
          {t("personName")}
        </h1>
        <p className="mt-1 text-base text-foreground/80">{doc.heroRole}</p>
        <p className="mt-3 text-sm leading-relaxed text-foreground">
          {contactParts.join(" | ")}
        </p>
        {doc.links.length > 0 ? (
          <p className="mt-1 text-sm leading-relaxed text-foreground">
            {doc.links.map((link, i) => (
              <span key={link.href}>
                {i > 0 ? " | " : null}
                <a
                  href={link.href}
                  className="underline decoration-foreground/30 underline-offset-2 hover:decoration-foreground"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {link.label}
                </a>
              </span>
            ))}
          </p>
        ) : null}
      </header>

      <section className="mt-6">
        <h2 className="border-b border-foreground/15 pb-1 text-sm font-semibold uppercase tracking-wide text-foreground">
          {t("profile")}
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-foreground">
          {doc.profile}
        </p>
      </section>

      <section className="mt-6">
        <h2 className="border-b border-foreground/15 pb-1 text-sm font-semibold uppercase tracking-wide text-foreground">
          {t("experience")}
        </h2>
        <div className="mt-4 flex flex-col gap-5">
          {doc.jobs.map((job, i) => (
            <div key={i} className="cv-job">
              <h3 className="text-sm font-semibold text-foreground">
                {job.title}
              </h3>
              <p className="mt-0.5 text-sm text-foreground/70">
                {job.period}
                {job.subtitle ? ` — ${job.subtitle}` : null}
              </p>
              <ul className="mt-2 flex list-disc flex-col gap-1.5 pl-5 text-sm leading-relaxed text-foreground">
                {job.bullets.map((b, j) => (
                  <li key={j}>{b}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-6">
        <h2 className="border-b border-foreground/15 pb-1 text-sm font-semibold uppercase tracking-wide text-foreground">
          {t("skills")}
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-foreground">
          {doc.skillsBlock}
        </p>
        {doc.stack.length > 0 ? (
          <ul className="mt-2 flex list-disc flex-col gap-1 pl-5 text-sm leading-relaxed text-foreground">
            {doc.stack.map((line, i) => (
              <li key={i}>{line}</li>
            ))}
          </ul>
        ) : null}
      </section>

      {doc.reach.length > 0 ? (
        <section className="mt-6">
          <h2 className="border-b border-foreground/15 pb-1 text-sm font-semibold uppercase tracking-wide text-foreground">
            {t("reach")}
          </h2>
          <ul className="mt-3 flex list-disc flex-col gap-1 pl-5 text-sm leading-relaxed text-foreground">
            {doc.reach.map((r, i) => (
              <li key={i}>
                {r.value} — {r.label}
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      <section className="mt-6">
        <h2 className="border-b border-foreground/15 pb-1 text-sm font-semibold uppercase tracking-wide text-foreground">
          {t("education")}
        </h2>
        <div className="mt-3 flex flex-col gap-3">
          {(doc.educationEntries?.length
            ? doc.educationEntries
            : [
                {
                  title: doc.educationTitle,
                  detail: doc.educationDetail,
                },
              ]
          ).map((edu, i) => (
            <div key={i}>
              <p className="text-sm font-semibold text-foreground">{edu.title}</p>
              <p className="mt-0.5 text-sm text-foreground/80">{edu.detail}</p>
            </div>
          ))}
        </div>
      </section>

      <section
        className={cn(
          "cv-section-languages mt-6",
          forceLanguagesPageBreak && "cv-section-languages--page-break"
        )}
      >
        <h2 className="border-b border-foreground/15 pb-1 text-sm font-semibold uppercase tracking-wide text-foreground">
          {t("languages")}
        </h2>
        <ul className="mt-3 flex list-none flex-col gap-1 pl-0 text-sm leading-relaxed text-foreground">
          {doc.languages
            .split(/\n+/)
            .map((line) => line.trim())
            .filter(Boolean)
            .map((line, i) => (
              <li key={i}>{line}</li>
            ))}
        </ul>
      </section>

      {doc.credentials.length > 0 ? (
        <section className="mt-6">
          <h2 className="border-b border-foreground/15 pb-1 text-sm font-semibold uppercase tracking-wide text-foreground">
            {t("credentials")}
          </h2>
          <ul className="mt-3 flex list-disc flex-col gap-1 pl-5 text-sm leading-relaxed text-foreground">
            {doc.credentials.map((c, i) => (
              <li key={i}>{c}</li>
            ))}
          </ul>
        </section>
      ) : null}

      <section className="mt-6">
        <h2 className="border-b border-foreground/15 pb-1 text-sm font-semibold uppercase tracking-wide text-foreground">
          {doc.whyTitle}
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-foreground">
          {doc.whyBody}
        </p>
      </section>
    </article>
  );
}
