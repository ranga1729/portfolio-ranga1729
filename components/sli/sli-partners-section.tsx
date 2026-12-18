import Image from "next/image";
import { ArrowUpRight, GraduationCap } from "lucide-react";
import SectionHeader from "@/components/section-header";
import {
  SLI_PARTNERS,
  SLI_PARTNERS_DESCRIPTION,
  SLI_UNIVERSITY_PARTNERS,
} from "@/data/sli";

export default function SliPartnersSection() {
  return (
    <section
      id="partners"
      className="w-full scroll-mt-20 border-t border-border px-6 py-20 sm:px-16"
    >
      <div className="flex flex-col gap-12">
        {/* Adjust subtitle prefix (e.g. "02 // Collaborators") to match SliResourcesSection */}
        <div className="flex flex-col gap-3">
          <SectionHeader subtitle="Collaborators" title="Our Partners" />
          <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
            {SLI_PARTNERS_DESCRIPTION}
          </p>
        </div>

        {/* Sponsoring & Educational Partner Cards */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {SLI_PARTNERS.map((partner) => (
            <article
              key={partner.name}
              className="group flex h-full flex-col rounded-xl border border-border bg-card/70 p-6 transition-colors duration-300 hover:border-accent"
            >
              {/* Light Logo Tray (Full Brand Colors Always Visible) */}
              <div className="flex h-24 w-full items-center justify-center rounded-lg border border-zinc-200/80 bg-zinc-100 px-6 py-4 sm:h-28">
                <Image
                  src={partner.logo}
                  alt={partner.logoAlt}
                  className="h-12 w-auto max-w-full object-contain mix-blend-multiply sm:h-14"
                />
              </div>

              {/* Role & Partnership Year */}
              <div className="mt-5 flex flex-wrap items-center justify-between gap-2">
                <span className="rounded-md border border-border bg-background px-2.5 py-1 font-mono text-[11px] uppercase tracking-wider text-foreground">
                  {partner.role}
                </span>
                <span className="font-mono text-xs text-muted-foreground">
                  {partner.since}
                </span>
              </div>

              {/* Name & Description */}
              <div className="mt-4">
                <h3 className="font-heading text-xl font-semibold tracking-tight text-foreground">
                  {partner.fullName}
                  {partner.fullName !== partner.name && (
                    <span className="ml-2 font-mono text-xs font-normal text-muted-foreground">
                      ({partner.name})
                    </span>
                  )}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {partner.description}
                </p>
              </div>

              {/* Bottom-Pinned External Link */}
              <div className="mt-auto pt-6">
                <div className="border-t border-border/70 pt-4">
                  <a
                    href={partner.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-mono text-xs text-foreground transition-colors hover:text-muted-foreground"
                  >
                    <span>{partner.linkLabel}</span>
                    <span className="relative inline-flex h-3.5 w-3.5 items-center justify-center overflow-hidden">
                      <ArrowUpRight className="h-3.5 w-3.5 transition-all duration-300 group-hover:translate-x-3.5 group-hover:-translate-y-3.5 group-hover:opacity-0" />
                      <ArrowUpRight className="absolute h-3.5 w-3.5 -translate-x-3.5 translate-y-3.5 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:translate-y-0 group-hover:opacity-100" />
                    </span>
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* University Partners Strip */}
        <div className="flex flex-col gap-5 rounded-xl border border-border bg-card/70 p-6 transition-colors duration-300 hover:border-accent sm:flex-row sm:items-start sm:gap-6 sm:p-7">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-border bg-background text-foreground">
            <GraduationCap className="h-5 w-5" aria-hidden="true" />
          </div>

          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h3 className="font-heading text-lg font-semibold tracking-tight text-foreground sm:text-xl">
                {SLI_UNIVERSITY_PARTNERS.title}
              </h3>

              <div className="flex flex-wrap gap-2">
                {SLI_UNIVERSITY_PARTNERS.highlights.map((highlight) => (
                  <span
                    key={highlight}
                    className="rounded-md border border-border bg-background px-2.5 py-1 font-mono text-[11px] text-muted-foreground"
                  >
                    {highlight}
                  </span>
                ))}
              </div>
            </div>

            <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
              {SLI_UNIVERSITY_PARTNERS.description}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}