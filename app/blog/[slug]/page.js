import { JetBrains_Mono } from 'next/font/google';
import Link from 'next/link';
import { Contact } from '../../components/Contact';
import { CopyCode } from '../../components/CopyCode';
import { JsonLd } from '../../components/JsonLd';
import { Breadcrumb, Container, PageHero } from '../../components/ui';
import { getService } from '../../content/services';
import { formatDate, getPost, getPosts, renderPost } from '../../lib/posts';
import { breadcrumbData, personId, siteName, siteUrl } from '../../site';

// Only articles show code, so only they load its font.
const code = JetBrains_Mono({ variable: '--font-code', subsets: ['latin'] });

export const dynamicParams = false;

export const generateStaticParams = () => getPosts().map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }) {
    const post = getPost((await params).slug);
    return {
        title: { absolute: post.metaTitle ?? post.title },
        description: post.description,
        alternates: { canonical: `/blog/${post.slug}` },
        openGraph: {
            type: 'article',
            siteName,
            locale: 'en_US',
            publishedTime: post.date,
            modifiedTime: post.updated ?? post.date,
            authors: [siteUrl],
        },
    };
}

export default async function BlogPost({ params }) {
    const post = getPost((await params).slug);
    const url = `${siteUrl}/blog/${post.slug}`;
    const service = getService(post.service);

    return (
        <>
            <JsonLd
                data={{
                    '@graph': [
                        {
                            '@type': 'BlogPosting',
                            headline: post.title,
                            description: post.description,
                            datePublished: post.date,
                            dateModified: post.updated ?? post.date,
                            mainEntityOfPage: url,
                            image: `${url}/opengraph-image`,
                            author: { '@type': 'Person', '@id': personId, name: siteName, url: siteUrl },
                        },
                        breadcrumbData(['Blog', `${siteUrl}/blog`], [post.title, url]),
                    ],
                }}
            />

            <PageHero title={post.title} trail={<Breadcrumb parent="Blog" parentHref="/blog" />}>
                <p className="mt-6 font-medium">
                    By <Link href="/#about" className="underline underline-offset-4">{siteName}</Link>,{' '}
                    <time dateTime={post.date}>{formatDate(post.date)}</time>
                </p>
            </PageHero>

            <Container className={`py-14 sm:py-20 ${code.variable}`}>
                <article className="mx-auto max-w-[44rem]">
                    <CopyCode className="prose" html={await renderPost(post)} />
                    {service && (
                        <aside className="mt-14 rounded-4xl bg-panel p-7 sm:p-9">
                            <p className="font-display text-2xl font-extrabold tracking-tight">Want someone to handle this for you?</p>
                            <p className="mt-2">{service.summary}</p>
                            <Link href={`/services/${service.slug}`} className="mt-4 inline-block font-semibold text-link underline underline-offset-4">
                                {service.name}
                            </Link>
                        </aside>
                    )}
                </article>
            </Container>
            <Contact />
        </>
    );
}
