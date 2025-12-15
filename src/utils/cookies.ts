
export function parseCookies(cookieHeader: string | undefined): Record<string, string> {
  const result: Record<string, string> = {};
  if (!cookieHeader) return result;
  const pairs = cookieHeader.split(/;\s*/);
  for (const cookie of pairs) {
    const index = cookie.indexOf('=');
    if (index > 0) {
      const name = decodeURIComponent(cookie.substring(0, index));
      const value = decodeURIComponent(cookie.substring(index + 1));
      result[name] = value;
    }
  }
  return result;
}