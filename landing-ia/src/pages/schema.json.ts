import type { APIRoute } from 'astro';
import { landingStructuredData } from '../seo';

export const GET: APIRoute = ({ site }) => {
  const canonical = new URL('/', site).href;
  return new Response(JSON.stringify(landingStructuredData(canonical), null, 2), {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
};
