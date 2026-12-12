import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';

const zones = ['bg-mint', 'dark-zone', 'bg-coral', 'bg-sky', 'marigold-zone', 'bg-raised'];

// Cards stack on top of each other while scrolling. Motion.js shrinks the ones underneath.
export const ProjectStack = ({ projects }) => (
    <ul data-stack className="mt-12 space-y-6 sm:mt-16">
        {projects.map(({ title, description, technologies, link, imageUrl }, index) => (
            <li key={title} className="stack-card" style={{ '--index': index }}>
                <article className={`project grid overflow-hidden rounded-4xl lg:h-[min(34rem,78svh)] lg:grid-cols-[1fr_1.5fr] ${zones[index % zones.length]}`}>
                    <div className="flex flex-col p-6 sm:p-10">
                        <h3 className="text-3xl leading-none sm:text-[2.6rem]">{title}</h3>
                        <p className="mt-4 mb-6 text-lg">{description}</p>
                        <div className="mt-auto flex flex-wrap items-center justify-between gap-4">
                            <p className="text-sm">Built with {technologies.join(', ')}</p>
                            {link && (
                                <a
                                    href={link}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label={`Visit site: ${title}`}
                                    className="group inline-flex min-h-12 items-center gap-2 rounded-full bg-fg py-1.5 pr-1.5 pl-5 font-semibold text-on-action"
                                >
                                    Visit site
                                    <span className="flex size-9 items-center justify-center rounded-full bg-marigold text-ink transition-transform duration-300 ease-out-strong group-hover:rotate-45">
                                        <ArrowUpRight aria-hidden="true" className="size-5" />
                                    </span>
                                </a>
                            )}
                        </div>
                    </div>
                    <div className="relative aspect-[16/10] max-lg:order-first lg:aspect-auto">
                        <Image
                            src={imageUrl}
                            alt={`${title} screenshot`}
                            fill
                            data-pan
                            sizes="(min-width: 1024px) 780px, 100vw"
                            className="project-picture object-cover object-top lg:top-10! lg:rounded-tl-3xl"
                        />
                    </div>
                </article>
            </li>
        ))}
    </ul>
);
