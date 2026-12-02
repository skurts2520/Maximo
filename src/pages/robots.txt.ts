import type { APIRoute } from 'astro';
import { EMPRESA } from '../config';

// Sistema interno (tudo atrás de login): por padrão não aparece no Google.
export const GET: APIRoute = () => {
  const regras = EMPRESA.indexar ? 'Allow: /login\nDisallow: /' : 'Disallow: /';
  return new Response(`User-agent: *\n${regras}\n`, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
