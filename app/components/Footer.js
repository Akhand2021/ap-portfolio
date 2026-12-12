import Link from 'next/link';
import { metaData } from '../data';
import { services } from '../content/services';
import { Container } from './ui';

const linkClass = 'underline-offset-4 hover:underline';

export const Footer = () => (
    <footer className="dark-zone py-14 text-muted!">
        <Container className="grid gap-10 sm:grid-cols-3">
            <div>
                <p className="font-semibold text-fg">{metaData.title}</p>
                <p className="mt-2">Freelance developer<br />{metaData.location}</p>
            </div>
            <nav aria-label="Services">
                <p className="font-semibold text-fg">Services</p>
                <ul className="mt-2 space-y-2">
                    {services.map(({ slug, name }) => (
                        <li key={slug}><Link href={`/services/${slug}`} className={linkClass}>{name}</Link></li>
                    ))}
                </ul>
            </nav>
            <nav aria-label="Elsewhere">
                <p className="font-semibold text-fg">Elsewhere</p>
                <ul className="mt-2 space-y-2">
                    <li><Link href="/blog" className={linkClass}>Blog</Link></li>
                    <li><a href={metaData.linkedin} className={linkClass}>LinkedIn</a></li>
                    <li><a href={metaData.github} className={linkClass}>GitHub</a></li>
                    <li><a href={`mailto:${metaData.email}`} className={linkClass} data-umami-event="Email" data-umami-event-place="Footer">{metaData.email}</a></li>
                </ul>
            </nav>
        </Container>
        <Container className="mt-10 flex flex-wrap justify-between gap-x-8 gap-y-2 text-sm">
            <p>&copy; {new Date().getFullYear()} {metaData.title}</p>
        </Container>
    </footer>
);
