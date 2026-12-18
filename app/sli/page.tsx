import type { Metadata } from "next";
import SliHeader from "@/components/sli/sli-header";
import SliResourcesSection from "@/components/sli/sli-resources-section";
import SliPartnersSection from "@/components/sli/sli-partners-section";

export const metadata: Metadata = {
  title: "SL Inspire 2026 | Education & Career Roadmap after O/L",
  description:
    "Download the IEEE SL Inspire 2026 presentation slides and explore higher education pathways, qualifications, and official resources for Sri Lankan O/L students.",
};

export default function SliPage() {
  return (
    <main className="mx-auto flex min-h-[calc(100dvh-5rem)] w-full max-w-6xl flex-1 flex-col border-x border-border bg-background">
      <SliHeader />
      <SliResourcesSection />
      <SliPartnersSection />
    </main>
  );
}