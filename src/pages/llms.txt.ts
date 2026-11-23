import type { APIRoute } from 'astro';
import base from '../data/llms-base.txt?raw';

export const prerender = true;

export const GET: APIRoute = () => {
  return new Response(base, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
