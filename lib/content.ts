export function isPlaceholder(value?: string) {
  return !value || /^\[.*\]$/.test(value.trim());
}

export function isPublicUrl(value?: string) {
  if (isPlaceholder(value)) return false;

  try {
    const url = new URL(value as string);
    return url.protocol === "http:" || url.protocol === "https:";
  } catch {
    return false;
  }
}

export function linkForDoi(doi?: string) {
  if (isPlaceholder(doi)) return undefined;
  if (isPublicUrl(doi)) return doi;
  return doi ? `https://doi.org/${doi}` : undefined;
}
