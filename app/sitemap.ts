import type { MetadataRoute } from 'next';
import { caseStudies } from '@/lib/case-studies';
import { SITE_URL } from '@/lib/site';

export const dynamic = 'force-static';

const sitemap = (): MetadataRoute.Sitemap => [
    { url: `${SITE_URL}/` },
    ...caseStudies.map(({ slug }) => ({ url: `${SITE_URL}/projets/${slug}` })),
];

export default sitemap;
