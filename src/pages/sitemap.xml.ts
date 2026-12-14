import { published } from '../content/articles';
import { routes } from '../config/pages';
import { business } from '../config/business';
import { legal } from '../content/legal';
export function GET() {
  const links = business.site
    ? [...routes, ...published.map((a) => '/' + a.section + '/' + a.slug)]
        .filter(
          (r) =>
            r != '/404' &&
            !((r === '/privacy' && legal.privacy.draft) || (r === '/terms' && legal.terms.draft)),
        )
        .map((r) => '<url><loc>' + new URL(r, business.site).href + '</loc></url>')
        .join('')
    : '';
  return new Response(
    '<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
      links +
      '</urlset>',
    { headers: { 'Content-Type': 'application/xml' } },
  );
}
