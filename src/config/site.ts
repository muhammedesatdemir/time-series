import { env } from 'node:process';

const defaultOwner = 'muhammedesatdemir';
const defaultRepository = 'time-series';
const repository = env.GITHUB_REPOSITORY?.split('/')[1] ?? defaultRepository;
const owner = env.GITHUB_REPOSITORY?.split('/')[0] ?? defaultOwner;
const githubPagesOrigin = `https://${owner}.github.io`;
const isUserOrOrganizationSite = repository.toLowerCase() === `${owner.toLowerCase()}.github.io`;

function normalizeOrigin(value: string): string {
  return new URL(value).origin;
}

function normalizeBasePath(value: string): string {
  const trimmed = value.trim().replace(/^\/+|\/+$/g, '');
  return trimmed ? `/${trimmed}` : '';
}

export const SITE_ORIGIN = normalizeOrigin(env.SITE_ORIGIN ?? githubPagesOrigin);
export const BASE_PATH = normalizeBasePath(
  env.BASE_PATH ?? (isUserOrOrganizationSite ? '' : `/${repository}`),
);
export const REPOSITORY_URL = `https://github.com/${owner}/${repository}`;

export function withBase(path: string): string {
  const normalizedPath = `/${path.replace(/^\/+/, '')}`;
  if (normalizedPath === '/') return BASE_PATH ? `${BASE_PATH}/` : '/';
  return `${BASE_PATH}${normalizedPath}`;
}

export function absoluteUrl(path: string): string {
  return new URL(withBase(path), `${SITE_ORIGIN}/`).toString();
}
