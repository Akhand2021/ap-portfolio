import Image from 'next/image';
import { CalendarCheck, GraduationCap, IndianRupee } from 'lucide-react';
import portrait from '../assets/akhand-cutout.png';
import { siteName } from '../site';
import { whatsappLink } from './Contact';
import { ButtonLink, Container } from './ui';

const headline = ['I build the', 'software that', 'runs your', 'business'];

// The kind of message an owner gets when the software does the work.
const messages = [
    { icon: IndianRupee, title: '₹2,499 received', text: 'Order marked as paid', color: 'bg-mint', place: 'top-[54%] -left-[2%] lg:top-[44%] lg:-left-[16%] xl:top-[34%] xl:-left-[14%]' },
    { icon: CalendarCheck, title: 'Room booked', text: 'Two nights, paid online', color: 'bg-sky', place: 'top-[14%] right-8 max-xl:hidden' },
    { icon: GraduationCap, title: 'Course finished', text: 'Certificate sent', color: 'bg-coral', place: 'bottom-[8%] right-0 lg:bottom-[14%] lg:right-8' },
];

export const Hero = () => (
    <section className="marigold-zone relative overflow-hidden lg:h-svh lg:max-h-[68rem] lg:min-h-[42rem]">
        <Container className="relative flex h-full flex-col pt-24 lg:justify-center lg:pt-18">
            <div className="relative z-10">
                <h1 className="text-[clamp(2.9rem,13.6vw,5.5rem)] leading-[0.92] lg:text-[min(8.1vw,15.5svh,8.75rem)]">
                    {headline.map((line, index) => (
                        <span key={line} className="line-mask">
                            <span style={{ '--delay': `${index * 0.08}s` }}>{line}{' '}</span>
                        </span>
                    ))}
                </h1>
                <p className="hero-rise mt-6 max-w-md text-lg font-medium sm:text-xl" style={{ '--delay': '0.35s' }}>
                    I am {siteName}, a freelance developer in Lucknow, India. Payments, bookings and
                    records take care of themselves.
                </p>
                <div className="hero-rise mt-7 flex flex-wrap gap-3" style={{ '--delay': '0.45s' }}>
                    <ButtonLink href={whatsappLink} className="max-sm:w-full" data-umami-event="WhatsApp" data-umami-event-place="Home opening">Discuss your project</ButtonLink>
                    <ButtonLink href="/#work" variant="outline" className="max-sm:w-full">See my work</ButtonLink>
                </div>
            </div>

            <div
                data-drift="10"
                className="relative mx-auto mt-8 w-full max-w-md lg:absolute lg:right-0 lg:bottom-0 lg:mt-0 lg:w-[min(48%,80svh)] lg:max-w-[44rem]"
            >
                <Image
                    src={portrait}
                    alt={siteName}
                    priority
                    sizes="(min-width: 1024px) 704px, 448px"
                    className="hero-portrait w-full"
                />
                <ul aria-hidden="true">
                    {messages.map(({ icon: Icon, title, text, color, place }, index) => (
                        <li
                            key={title}
                            className={`hero-card absolute flex items-center gap-3 rounded-2xl bg-white p-2.5 pr-4 shadow-[0_1rem_2.5rem_rgb(90_55_0/0.28)] sm:p-3 sm:pr-5 ${place}`}
                            style={{ '--delay': `${0.8 + index * 0.22}s` }}
                        >
                            <span className={`flex size-10 items-center justify-center rounded-xl sm:size-11 ${color}`}>
                                <Icon className="size-5" />
                            </span>
                            <span className="text-sm leading-snug">
                                <span className="block font-bold sm:text-base">{title}</span>
                                <span className="text-[#47605d]">{text}</span>
                            </span>
                        </li>
                    ))}
                </ul>
            </div>
        </Container>
    </section>
);
