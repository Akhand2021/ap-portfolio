import { Github, Linkedin, Mail, MessageCircle } from 'lucide-react';
import { enquiryTopics, metaData } from '../data';
import { ContactForm } from './ContactForm';
import { ButtonLink, Container } from './ui';

const whatsapp = `https://wa.me/${metaData.whatsapp.replace(/\D/g, '')}`;

export const whatsappLink = `${whatsapp}?text=${encodeURIComponent(
    'Hi Akhand, I need help with a project.'
)}`;

const linkClass = 'inline-flex items-center gap-2 py-1 underline-offset-4 hover:underline';

// The marigold disc from the page opening returns here and fills the section (see Motion.js).
export const Contact = ({ title = 'Tell me what is slowing your business down' }) => (
    <section id="contact" className="relative overflow-hidden bg-ink text-ink">
        <div data-disc className="marigold-zone py-24 sm:py-36">
            <Container className="text-center">
                <h2 data-split className="mx-auto max-w-5xl text-[clamp(2.6rem,7.4vw,6.5rem)] leading-[0.94]">{title}</h2>
                <p className="mx-auto mt-6 max-w-xl text-lg font-medium sm:text-xl">
                    A few lines in your own words is enough. I will reply with a clear next step.
                </p>
                <div className="mx-auto mt-10 grid max-w-6xl gap-x-12 gap-y-10 text-left sm:mt-14 lg:grid-cols-[1.7fr_1fr]">
                    <div className="light-zone relative overflow-hidden rounded-3xl p-5 sm:p-8">
                        <ContactForm whatsapp={whatsapp} topics={enquiryTopics} />
                    </div>
                    <div className="lg:self-center">
                        <h3 className="text-2xl sm:text-3xl">Prefer to talk directly?</h3>
                        <div className="mt-5 flex flex-col gap-3 sm:flex-row lg:flex-col">
                            <ButtonLink href={whatsappLink} data-umami-event="WhatsApp" data-umami-event-place="Contact">
                                <MessageCircle aria-hidden="true" className="size-5" /> Message on WhatsApp
                            </ButtonLink>
                            <ButtonLink href={`mailto:${metaData.email}`} variant="outline" data-umami-event="Email" data-umami-event-place="Contact">
                                <Mail aria-hidden="true" className="size-5" /> Send an email
                            </ButtonLink>
                        </div>
                        <ul className="mt-6 space-y-1 font-medium">
                            <li>{metaData.phone}</li>
                            <li>{metaData.email}</li>
                            <li className="flex flex-wrap gap-x-6 pt-1">
                                <a href={metaData.linkedin} target="_blank" rel="noopener noreferrer" className={linkClass}>
                                    <Linkedin aria-hidden="true" className="size-4" /> LinkedIn
                                </a>
                                <a href={metaData.github} target="_blank" rel="noopener noreferrer" className={linkClass}>
                                    <Github aria-hidden="true" className="size-4" /> GitHub
                                </a>
                            </li>
                        </ul>
                    </div>
                </div>
            </Container>
        </div>
    </section>
);
