export function getGoogleDriveDownloadUrl(url: string): string {
  const fileIdMatch =
    url.match(/\/file\/d\/([a-zA-Z0-9_-]+)/) ??
    url.match(/[?&]id=([a-zA-Z0-9_-]+)/);

  if (!fileIdMatch?.[1]) return url;

  return `https://drive.google.com/uc?export=download&id=${fileIdMatch[1]}`;
}