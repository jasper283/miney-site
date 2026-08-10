import type { MetadataRoute } from 'next';

import { source } from '@/lib/source';

export const dynamic = 'force-static';

const siteUrl = 'https://miney.app';

function absoluteUrl(path: string) {
  const normalizedPath = path.endsWith('/') ? path : `${path}/`;

  return new URL(normalizedPath, siteUrl).toString();
}

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const docsRoutes = source.getPages().map((page) => page.url);
  const toolRoutes = [
    '/tools/budget-calculator',
    '/tools/savings-goal-calculator',
    '/tools/subscription-calculator',
  ];
  const routes = ['/', ...toolRoutes, ...docsRoutes];

  return routes.map((route) => ({
    url: absoluteUrl(route),
    lastModified: now,
  }));
}
