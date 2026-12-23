export const isExternalUrl = (url = '') =>
  /^https?:\/\//i.test(String(url).trim());

export const sanitizeHref = (url = '') => {
  const trimmed = String(url).trim();
  if (!trimmed) return '#';
  if (
    trimmed.startsWith('/') ||
    trimmed.startsWith('#') ||
    trimmed.startsWith('mailto:') ||
    trimmed.startsWith('tel:') ||
    /^https?:\/\//i.test(trimmed)
  ) {
    return trimmed;
  }
  return '#';
};
