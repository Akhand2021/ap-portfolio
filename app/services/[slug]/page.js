import Link from 'next/link';
import { Check } from 'lucide-react';
import { Contact, whatsappLink } from '../../components/Contact';
import { JsonLd } from '../../components/JsonLd';
import { PaymentProblems } from '../../components/PaymentProblems';
import { ServiceGraphic } from '../../components/ServiceGraphic';
import { Breadcrumb, ButtonLink, Container, PageHero } from '../../components/ui';
import { getService, services } from '../../content/services';
import { projects } from '../../data';
import { getPost } from '../../lib/posts';
import { breadcrumbData, personId, siteUrl } from '../../site';

export const dynamicParams = false;

export const generateStaticParams = () => services.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }) {
    const service = getService((await params).slug);
    return {
        title: service.metaTitle,
        description: service.metaDescription,
        alternates: { canonical: `/services/${service.slug}` },
    };
}

export default async function ServicePage({ params }) {
    const service = getService((await params).slug);
    const url = `${siteUrl}/services/${service.slug}`;
    const relatedProjects = projects.filter(({ title }) => service.projects.includes(title));
    const post = service.post && getPost(service.post);

    return (
        <>
            <JsonLd
                data={{
                    '@graph': [
                        {
                            '@type': 'Service',
                            name: service.heading,
                            description: service.metaDescription,
                            url,
                            provider: { '@type': 'Person', '@id': personId, name: 'Akhand Pratap Singh', url: siteUrl },
                        },
                        breadcrumbData([service.name, url]),
                    ],
                }}
            />

            <PageHero
                title={service.heading}
                trail={<Breadcrumb parent="Services" parentHref="/#services" />}
                aside={
                    <div className="light-zone rounded-4xl bg-white! p-6 sm:p-10">
                        <ServiceGraphic slug={service.slug} className="w-full" />
                    </div>
                }
            >
                <p className="mt-6 max-w-2xl text-lg font-medium sm:text-xl">{service.intro}</p>
                <ButtonLink href={whatsappLink} className="mt-8" data-umami-event="WhatsApp" data-umami-event-place="Service page">Discuss your project</ButtonLink>
            </PageHero>

            <section className="py-20 sm:py-28">
                <Container className="grid gap-14 lg:grid-cols-[1fr_1.5fr] lg:gap-20">
                    <div>
                        <h2 data-split className="text-3xl leading-none sm:text-5xl">Signs you need this</h2>
                        <ul className="mt-8 space-y-4 text-lg">
                            {service.signs.map((sign) => (
                                <li key={sign} className="flex gap-3">
                                    <Check aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-good" />
                                    {sign}
                                </li>
                            ))}
                        </ul>
                    </div>
                    <div>
                        <h2 data-split className="text-3xl leading-none sm:text-5xl">What you get</h2>
                        <dl className="mt-8 divide-y divide-line border-y border-line">
                            {service.includes.map(({ title, text }) => (
                                <div key={title} className="grid gap-1 py-5 sm:grid-cols-[13rem_1fr] sm:gap-6">
                                    <dt className="text-lg font-bold">{title}</dt>
                                    <dd className="text-lg text-muted">{text}</dd>
                                </div>
                            ))}
                        </dl>
                    </div>
                </Container>
            </section>

            {service.showDemo && (
                <section className="bg-panel py-20 sm:py-28">
                    <Container>
                        <h2 data-split className="text-3xl leading-none sm:text-5xl">Payments go wrong. Your orders should not.</h2>
                        <p className="mt-4 mb-8 max-w-2xl text-lg text-muted">
                            Choose a problem and compare the money that comes in with the parcels that go out.
                        </p>
                        <PaymentProblems />
                    </Container>
                </section>
            )}

            <section className={service.showDemo ? 'py-20 sm:py-28' : 'bg-panel py-20 sm:py-28'}>
                <Container className="grid gap-14 lg:grid-cols-[1.5fr_1fr] lg:gap-20">
                    <div>
                        <h2 data-split className="text-3xl leading-none sm:text-5xl">Common questions</h2>
                        <dl className="mt-8 space-y-8">
                            {service.faqs.map(({ question, answer }) => (
                                <div key={question}>
                                    <dt className="text-lg font-bold">{question}</dt>
                                    <dd className="mt-2 text-lg text-muted">{answer}</dd>
                                </div>
                            ))}
                        </dl>
                    </div>
                    <div className="space-y-10">
                        {relatedProjects.length > 0 && (
                            <div>
                                <h2 className="text-2xl">Related work</h2>
                                <ul className="mt-4 space-y-4">
                                    {relatedProjects.map(({ title, technologies }) => (
                                        <li key={title}>
                                            <Link href="/#work" className="font-semibold text-link underline-offset-4 hover:underline">{title}</Link>
                                            <p className="text-muted">{technologies.join(', ')}</p>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        )}
                        {post && (
                            <div>
                                <h2 className="text-2xl">Guide for your developer</h2>
                                <Link href={`/blog/${post.slug}`} className="mt-4 block font-semibold text-link underline-offset-4 hover:underline">
                                    {post.title}
                                </Link>
                            </div>
                        )}
                        <div>
                            <h2 className="text-2xl">Other services</h2>
                            <ul className="mt-4 space-y-2">
                                {services.filter(({ slug }) => slug !== service.slug).map(({ slug, name }) => (
                                    <li key={slug}>
                                        <Link href={`/services/${slug}`} className="text-link underline-offset-4 hover:underline">{name}</Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </Container>
            </section>

            <Contact />
        </>
    );
}
