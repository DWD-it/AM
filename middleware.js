// One canonical copy of the portfolio: the Vercel default domain is a permanent
// redirect to the magixa.tech subdomain, which is the address verified in Search Console.
export const config = { matcher: '/:path*' };

const PRIMARY_HOST = 'abdullah-mohamed.magixa.tech';
const ALIAS_HOSTS = new Set(['abdallahmohamed.vercel.app']);

export default function middleware(request) {
  const url = new URL(request.url);
  if (ALIAS_HOSTS.has(url.hostname)) {
    return Response.redirect(`https://${PRIMARY_HOST}${url.pathname}${url.search}`, 308);
  }
}
