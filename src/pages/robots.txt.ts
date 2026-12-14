import { business } from '../config/business';
export function GET() {
  return new Response(
    'User-agent: *\n' +
      (business.site ? 'Allow: /\nSitemap: ' + new URL('/sitemap.xml', business.site) : 'Disallow: /') +
      '\n',
  );
}
