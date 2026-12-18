import { ArrowUpRight } from "lucide-react";
import SectionHeader from "@/components/section-header";
import { SLI_RESOURCES } from "@/data/sli";
import SliDownloadButton from "./sli-download-button";

export default function SliResourcesSection() {
  return (
    <section
      id="resources"
      className="w-full scroll-mt-20 border-t border-border px-6 py-20 sm:px-16"
    >
      <div className="flex flex-col gap-12">
        <SectionHeader
          title="Useful Links & Resources"
        />

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SLI_RESOURCES.map((resource) => (
            <a
              key={resource.href}
              href={resource.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col justify-between rounded-xl border border-border bg-card/70 p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-accent hover:bg-card"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                    {resource.category}
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-muted-foreground transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-foreground" />
                </div>

                <h3 className="mt-3 font-heading text-base font-semibold text-foreground">
                  {resource.label}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                  {resource.description}
                </p>
              </div>
            </a>
          ))}
        </div>

        {/* Bottom Download Repeat CTA */}
        <div className="flex flex-col items-center justify-between gap-6 rounded-2xl border border-border bg-card/70 px-6 py-10 text-center sm:px-10">
          <div className="max-w-xl">
            <h3 className="font-heading text-2xl font-bold tracking-tight text-foreground">
              Need the full slide deck?
            </h3>
            <p className="mt-2 text-sm text-muted-foreground">
              Download the complete SL Inspire 2026 presentation to review every
              stream, institute, and qualification pathway offline.
            </p>
          </div>
          <SliDownloadButton />
        </div>
      </div>
    </section>
  );
}