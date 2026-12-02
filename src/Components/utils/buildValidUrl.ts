import { withTrailingSlash } from './withTrailingSlash';

const URL_PREFIXES = ['http://', 'https://', '/', 'mailto:', 'tel:', 'file:', 'ftp:', 'javascript', '#'];

export function buildValidUrl(url: string): string {
  if (!URL_PREFIXES.some(prefix => url.startsWith(prefix))) return `//${url}`;
  return withTrailingSlash(url);
}
