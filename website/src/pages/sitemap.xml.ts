import type { APIRoute } from 'astro';
import { site, pages, locales, home, route } from '../config/site';
export const GET: APIRoute = () => {
 const base = site.url || 'http://localhost:4321';
 const paths = locales.flatMap(locale => [home(locale), ...[...Object.keys(pages), 'privacy', 'terms', 'account-deletion'].map(slug => route(locale, slug))]);
 const escape = (value: string) => value.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
 return new Response(`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${paths.map(path=>`<url><loc>${escape(new URL(path,base).href)}</loc></url>`).join('')}</urlset>`, {headers:{'Content-Type':'application/xml'}});
};
