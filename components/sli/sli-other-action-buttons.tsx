import { Download, DownloadIcon, ExternalLink, ExternalLinkIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { getGoogleDriveDownloadUrl } from "@/lib/drive";
import { SLI_COMPASS_BOOK, SLI_PRESENTATION, SLI_WEBSITE_URL } from "@/data/sli";

export default function SliOtherActionsButtons() {
  const downloadUrl = getGoogleDriveDownloadUrl(SLI_PRESENTATION);

  return (
    <div className="flex flex-col items-center justify-center gap-3 sm:flex-row">
      <Button asChild variant="outline" size="lg">
        <a
          href={SLI_WEBSITE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex items-center gap-2.5 px-6"
        >
          <span className="relative inline-flex h-4 w-4 items-center justify-center overflow-hidden">
            <ExternalLinkIcon className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5" />
          </span>
          <span className="font-medium">View SLI Web</span>
        </a>
      </Button>

      <Button asChild variant="outline" size="lg">
        <a
          href={SLI_COMPASS_BOOK}
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex items-center gap-2 border-border bg-card/60 px-6 text-foreground hover:border-accent hover:bg-card"
        >
          <DownloadIcon className="h-3.5 w-3.5 text-muted-foreground transition-colors duration-300 group-hover:text-foreground" />
          <span>Download SLI Compass Boook(2026)</span>
        </a>
      </Button>
    </div>
  );
}