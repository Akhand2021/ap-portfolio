import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { ServiceGraphic } from './ServiceGraphic';

const looks = [
    'dark-zone lg:col-span-3',
    'bg-sky lg:col-span-3',
    'bg-mint lg:col-span-2',
    'bg-coral lg:col-span-2',
    'marigold-zone lg:col-span-2',
];

export const ServiceTiles = ({ services }) => (
    <ul className="mt-12 grid gap-4 sm:mt-16 sm:gap-5 lg:grid-cols-6">
        {services.map(({ slug, name, summary }, index) => (
            <li key={slug} data-rise={(index % 3) * 0.08} className={index < 2 ? 'lg:col-span-3' : 'lg:col-span-2'}>
                <div className={`group relative flex h-full flex-col overflow-hidden rounded-4xl p-6 sm:p-8 ${looks[index]}`}>
                    <div className="flex items-start justify-between gap-4">
                        <h3 className="max-w-[14ch] text-3xl leading-none sm:text-4xl">
                            <Link href={`/services/${slug}`} className="after:absolute after:inset-0">{name}</Link>
                        </h3>
                        <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-fg text-on-action transition-transform duration-300 ease-out-strong group-hover:translate-x-1.5">
                            <ArrowRight aria-hidden="true" className="size-5" />
                        </span>
                    </div>
                    <p className="mt-4 mb-8 max-w-md text-lg">{summary}</p>
                    <div className="light-zone -mx-2 mt-auto -mb-2 rounded-3xl bg-white! p-4 sm:-mx-3 sm:-mb-3 sm:p-6">
                        <ServiceGraphic slug={slug} className={`mx-auto w-full ${index < 2 ? 'max-w-md' : 'max-w-sm'}`} />
                    </div>
                </div>
            </li>
        ))}
    </ul>
);
