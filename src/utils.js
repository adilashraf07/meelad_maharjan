/**
 * Organizers will paste whatever link they have — most often a Google
 * Drive "Share" link, which doesn't render directly as an <img>. This
 * rewrites the common share-link shapes into a direct-viewable URL.
 * Anything already direct (or from another host) passes through untouched.
 */
export function toDirectImageUrl(url) {
  if (!url) return url;
  const trimmed = String(url).trim();

  const fileMatch = trimmed.match(/drive\.google\.com\/file\/d\/([^/]+)/);
  if (fileMatch) return `https://drive.google.com/uc?export=view&id=${fileMatch[1]}`;

  const idParamMatch = trimmed.match(/drive\.google\.com\/open\?id=([^&]+)/);
  if (idParamMatch) return `https://drive.google.com/uc?export=view&id=${idParamMatch[1]}`;

  if (trimmed.includes('drive.google.com/uc')) return trimmed;

  return trimmed;
}
