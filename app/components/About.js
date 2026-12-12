import Image from 'next/image';
import portrait from '../assets/akhand.jpg';
import { metaData, projects, workingTogether, yearsOfExperience } from '../data';
import { Container } from './ui';

// Three project pictures held like photos. They spread when the pointer is over the tile.
const fan = [
    '-rotate-10 -translate-x-[48%] group-hover:-rotate-14 group-hover:-translate-x-[64%]',
    'rotate-8 translate-x-[48%] group-hover:rotate-14 group-hover:translate-x-[64%]',
    '-rotate-1 translate-y-5 group-hover:translate-y-0',
];

export const About = () => (
    <section id="about" className="pb-24 sm:pb-32">
        <Container>
            <h2 data-fill className="max-w-5xl text-[clamp(2rem,4.6vw,4rem)] leading-[1.05]">
                You talk to me, not to an agency. The person who plans your system is the person who builds it.
            </h2>
            <div className="mt-12 grid gap-4 sm:mt-16 sm:grid-cols-2 sm:gap-5 lg:grid-cols-[1.15fr_1fr_1fr]">
                <figure data-rise className="relative min-h-96 overflow-hidden rounded-4xl bg-mint sm:row-span-2 lg:min-h-136">
                    <Image
                        src={portrait}
                        alt={`${metaData.title} in Lucknow`}
                        fill
                        sizes="(min-width: 1024px) 460px, (min-width: 640px) 50vw, 100vw"
                        className="object-cover object-top"
                    />
                    <figcaption className="absolute inset-x-4 bottom-4 rounded-2xl bg-white px-5 py-3.5">
                        <span className="block text-lg font-bold">{metaData.title}</span>
                        <span className="text-muted">{metaData.location}</span>
                    </figcaption>
                </figure>

                <div data-rise="0.08" className="marigold-zone flex flex-col justify-between gap-8 rounded-4xl p-7">
                    <p className="font-display text-8xl leading-none font-extrabold tracking-tighter lg:text-9xl">{yearsOfExperience()}+</p>
                    <p className="max-w-[20ch] text-xl leading-snug font-semibold">years building learning platforms, booking systems and dashboards</p>
                </div>

                <a href="#work" data-rise="0.16" className="dark-zone group flex flex-col justify-between gap-6 overflow-hidden rounded-4xl p-7">
                    <span aria-hidden="true" className="relative mx-auto mt-3 block h-36 w-full max-w-60">
                        {[projects[2], projects[1], projects[3]].map(({ title, imageUrl }, index) => (
                            <Image
                                key={title}
                                src={imageUrl}
                                alt=""
                                sizes="180px"
                                className={`absolute inset-x-0 top-2 mx-auto h-24 w-36 rounded-xl border-4 border-white object-cover object-top shadow-lg transition-transform duration-500 ease-out-strong ${fan[index]}`}
                            />
                        ))}
                    </span>
                    <span className="text-xl leading-snug font-semibold text-balance underline-offset-4 group-hover:underline">See {projects.length} systems I have worked on</span>
                </a>

                <dl data-rise="0.12" className="grid content-center gap-6 rounded-4xl bg-panel p-7 sm:col-span-2 sm:p-8 lg:col-span-2 lg:grid-cols-3">
                    {workingTogether.map(({ title, description }) => (
                        <div key={title}>
                            <dt className="font-display text-2xl font-extrabold tracking-tight">{title}</dt>
                            <dd className="mt-1.5 text-lg leading-snug text-muted">{description}</dd>
                        </div>
                    ))}
                </dl>
            </div>
        </Container>
    </section>
);
