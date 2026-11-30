import type { APIRoute } from 'astro';
import { absoluteUrl } from '../config/site';

export const prerender = true;

const robots = [
  'User-agent: Googlebot',
  'Allow: /',
  '',
  'User-agent: Google-Extended',
  'Allow: /',
  '',
  'User-agent: OAI-SearchBot',
  'Allow: /',
  '',
  'User-agent: ChatGPT-User',
  'Allow: /',
  '',
  'User-agent: PerplexityBot',
  'Allow: /',
  '',
  'User-agent: ClaudeBot',
  'Allow: /',
  '',
  'User-agent: *',
  'Allow: /',
  '',
  `Sitemap: ${absoluteUrl('/sitemap.xml')}`,
  '',
].join('\n');

export const GET: APIRoute = () => new Response(robots, {
  headers: { 'Content-Type': 'text/plain; charset=utf-8' },
});
