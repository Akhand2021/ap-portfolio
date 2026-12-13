import ProfilePic from './assets/akhand.jpg';
import { About } from './components/About';
import { Contact } from './components/Contact';
import { Hero } from './components/Hero';
import { JsonLd } from './components/JsonLd';
import { PaymentProblems } from './components/PaymentProblems';
import { Process } from './components/Process';
import { ProjectStack } from './components/ProjectStack';
import { Questions } from './components/Questions';
import { ServiceTiles } from './components/ServiceTiles';
import { ShopStory } from './components/ShopStory';
import { Container, SectionHeading } from './components/ui';
import { services } from './content/services';
import { metaData, processSteps, projects, questions } from './data';
import { personId, siteDescription, siteName, siteUrl } from './site';

export const metadata = {
    alternates: { canonical: '/' },
};

const structuredData = {
    '@graph': [
        {
            '@type': 'WebSite',
            '@id': `${siteUrl}/#website`,
            url: siteUrl,
            name: siteName,
            description: siteDescription,
            inLanguage: 'en',
            publisher: { '@id': personId },
        },
        {
            '@type': 'Person',
            '@id': personId,
            name: siteName,
            url: siteUrl,
            image: `${siteUrl}${ProfilePic.src}`,
            jobTitle: metaData.description,
            email: metaData.email,
            address: { '@type': 'PostalAddress', addressLocality: 'Lucknow', addressCountry: 'IN' },
            sameAs: [metaData.linkedin, metaData.github],
            knowsAbout: ['Laravel', 'PHP', 'Node.js', 'React', 'MySQL', 'AWS', 'REST APIs', 'Stripe', 'Razorpay'],
        },
    ],
};

export default function Home() {
    return (
        <>
            <JsonLd data={structuredData} />

            <Hero />
            <ShopStory />

            <section id="work" className="py-24 sm:py-32">
                <Container>
                    <SectionHeading title="Businesses I have built for">
                        Rentals, bookings, online courses and case management.
                    </SectionHeading>
                    <ProjectStack projects={projects} />
                </Container>
            </section>

            <section id="payments" className="bg-panel py-24 sm:py-32">
                <Container>
                    <SectionHeading title="Payments go wrong. Your orders should not.">
                        Choose a problem and compare the money that comes in with the parcels that go out.
                    </SectionHeading>
                    <div data-rise className="mt-12">
                        <PaymentProblems />
                    </div>
                </Container>
            </section>

            <section id="services" className="py-24 sm:py-32">
                <Container>
                    <SectionHeading title="What I can do for you" />
                    <ServiceTiles services={services} />
                </Container>
            </section>

            <About />
            <Process steps={processSteps} />
            <Questions questions={questions} />
            <Contact />
        </>
    );
}
