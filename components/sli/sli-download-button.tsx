import { Download, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { getGoogleDriveDownloadUrl } from "@/lib/drive";
import { SLI_PRESENTATION } from "@/data/sli";

export default function SliDownloadButton() {
  const downloadUrl = getGoogleDriveDownloadUrl(SLI_PRESENTATION);

  console.log("test:", downloadUrl)

  return (
    <div className="flex flex-col items-center justify-center gap-3 sm:flex-row">
      <Button asChild variant="default" size="lg">
        <a
          href={downloadUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex items-center gap-2.5 px-6"
        >
          <span className="relative inline-flex h-4 w-4 items-center justify-center overflow-hidden">
            <Download className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5" />
          </span>
          <span className="font-medium">Download Presentation (.pdf)</span>
        </a>
      </Button>
    </div>
  );
}