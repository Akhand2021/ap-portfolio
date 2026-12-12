import { services } from './content/services';
import { getPosts } from './lib/posts';
import { siteUrl } from './site';

export default function sitemap() {
    return [
        { url: siteUrl },
        ...services.map(({ slug }) => ({ url: `${siteUrl}/services/${slug}` })),
        { url: `${siteUrl}/blog` },
        ...getPosts().map(({ slug, date, updated }) => ({
            url: `${siteUrl}/blog/${slug}`,
            lastModified: updated ?? date,
        })),
    ];
}
