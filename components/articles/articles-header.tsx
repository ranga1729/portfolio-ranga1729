import { ArrowUpRight, BookText } from "lucide-react";
import DecryptedText from "@/components/animated-texts/DecryptedText";
import { ARTICLES_HEADER_DESCRIPTION } from "@/data/articles";
import { SOCIAL_LINKS } from "@/data/general";
import AnimatedUpRightArrow from "../animated-up-right-arrow";

const mediumProfile = SOCIAL_LINKS.find((link) => link.id === "medium");

export default function ArticlesHeader() {
  return (
    <div className="flex flex-col gap-4 border-b border-border pb-12">
      <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-muted-foreground">
        <BookText className="h-3.5 w-3.5" aria-hidden="true" />
        <span>Technical Writing</span>
      </div>

      <h1 className="font-heading text-3xl font-bold tracking-tight text-foreground sm:text-5xl">
        <DecryptedText
          text="Articles"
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

      <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
        {ARTICLES_HEADER_DESCRIPTION}
      </p>

      {mediumProfile ? (
        <div className="pt-1">
          <a
            href={mediumProfile.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Visit Ranga Mudunkotuwa's Medium profile"
            className="group inline-flex min-h-11 items-center gap-2 rounded-lg border border-border bg-card px-3 py-2 font-mono text-xs text-foreground transition-colors duration-300 hover:border-accent focus-visible:border-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <mediumProfile.icon
              className="h-3.5 w-3.5 text-muted-foreground"
              aria-hidden="true"
            />
            <span>Visit {mediumProfile.label} Profile</span>
            <AnimatedUpRightArrow />
          </a>
        </div>
      ) : null}
    </div>
  );
}