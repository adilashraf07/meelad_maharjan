/**
 * Organizers will paste whatever link they have — most often a Google
 * Drive "Share" link, which doesn't render directly as an <img>. This
 * rewrites the common share-link shapes into a direct-viewable URL.
 * Anything already direct (or from another host) passes through untouched.
 */
export function toDirectImageUrl(url) {
  if (!url) return url;
  const trimmed = String(url).trim();

  const googleDriveIdMatch = trimmed.match(
    /drive\.google\.com\/(?:file\/d\/([^/]+)|open\?id=([^&]+)|thumbnail\?id=([^&]+))/,
  );
  if (googleDriveIdMatch) {
    const id = googleDriveIdMatch[1] || googleDriveIdMatch[2] || googleDriveIdMatch[3];
    if (id) return `https://drive.google.com/uc?export=view&id=${id}`;
  }

  const genericDriveIdMatch = trimmed.match(/[?&]id=([^&]+)/);
  if (genericDriveIdMatch && trimmed.includes('drive.google.com')) {
    return `https://drive.google.com/uc?export=view&id=${genericDriveIdMatch[1]}`;
  }

  if (trimmed.includes('drive.google.com/uc')) return trimmed;

  return trimmed;
}
