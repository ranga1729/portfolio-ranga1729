"use client";

import { motion } from "motion/react";
import DecryptedText from "@/components/animated-texts/DecryptedText";
import SliDownloadButton from "./sli-download-button";
import SliOtherActionsButtons from "./sli-other-action-buttons";
import { SLI_PROJECT_DESCRIPTION } from "@/data/sli";
import Image from "next/image";
import ieeeYpSlLogo from "@/public/images/sli/ieee-yp-sl-logo.png";
import slInspireLogo from "@/public/images/sli/sl-inspire-logo.webp";

export default function SliHeader() {
  return (
    <section className="px-6 py-10 sm:px-16 sm:py-10">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="mx-auto flex max-w-3xl flex-col items-center text-center"
      >
        {/* Eyebrow Badge */}
        {/* <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-card/70 px-4 py-1.5">
          <Compass className="h-3.5 w-3.5 text-muted-foreground" />
          <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
            IEEE YP Sri Lanka // Volunteer Session
          </span>
        </div> */}

        <div className="mb-4 inline-flex flex-wrap items-center justify-center gap-4 rounded-full border border-border/80 bg-zinc-100 px-5 py-2.5 shadow-[0_8px_30px_rgba(0,0,0,0.35)] transition-colors duration-300 hover:border-accent sm:flex-nowrap sm:gap-5 sm:px-6">
          <Image
            src={ieeeYpSlLogo}
            alt="IEEE Young Professionals Sri Lanka"
            priority
            className="h-10 w-auto object-contain mix-blend-multiply sm:h-15"
          />

          <span
            aria-hidden="true"
            className="hidden h-7 w-px shrink-0 bg-zinc-300 sm:block"
          />

          <Image
            src={slInspireLogo}
            alt="IEEE SL Inspire"
            priority
            className="h-10 w-auto object-contain mix-blend-multiply sm:h-15"
          />
        </div>

        {/* Title */}
        <h1 className="font-heading text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
          <DecryptedText
            text="SL Inspire 2026"
            animateOn="inViewHover"
            effect="scramble"
            sequential
            revealDirection="start"
            speed={50}
            maxIterations={8}
            scrambleColor="#888888"
            className="text-foreground"
            encryptedClassName="text-muted-foreground"
          />
        </h1>

        <p className="mt-4 font-heading text-lg font-medium text-foreground/90 sm:text-xl">
          Education &amp; Career Roadmap in Sri Lanka after O/L
        </p>

        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base text-justify">
          {SLI_PROJECT_DESCRIPTION}
        </p>

        {/* Primary Download + Preview Buttons */}
        <div className="mt-8 w-full sm:w-auto">
          <SliOtherActionsButtons />
        </div>

        {/* Primary Download + Preview Buttons */}
        <div className="mt-8 w-full sm:w-auto">
          <SliDownloadButton />
        </div>

        {/* Quick Note for Mobile / Large File Prompt */}
        <p className="mt-3 font-mono text-[11px] text-muted-foreground">
          This presentation is a modified version of the original SLI presentation. 
        </p>

        {/* Session Meta Strip */}
        {/* <div className="mt-10 flex flex-wrap items-center justify-center gap-3 border-t border-border/70 pt-6">
          <span className="inline-flex items-center gap-2 rounded-md border border-border bg-card/70 px-3 py-1.5 font-mono text-xs text-muted-foreground">
            <Presentation className="h-3.5 w-3.5 text-foreground" />
            Instructor: D.M. Ranga Bandara Mudunkotuwa
          </span>
          <span className="inline-flex items-center gap-2 rounded-md border border-border bg-card/70 px-3 py-1.5 font-mono text-xs text-muted-foreground">
            <GraduationCap className="h-3.5 w-3.5 text-foreground" />
            Target: G.C.E. O/L Students
          </span>
        </div> */}
      </motion.div>
    </section>
  );
}