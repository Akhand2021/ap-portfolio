'use client';

import { useEffect, useState } from 'react';
import { MessageCircle, Phone } from 'lucide-react';
import { callLink } from '../data';

// On phones, keeps the contact form and calling within reach while reading. It waits until the page
// opening has passed and steps aside once the contact section, arrives.
export const QuickContact = () => {
    const [shown, setShown] = useState(false);

    useEffect(() => {
        const update = () => {
            const contact = document.getElementById('contact');
            const reached = contact && contact.getBoundingClientRect().top < window.innerHeight;
            setShown(window.scrollY > window.innerHeight * 0.9 && !reached);
        };
        update();
        window.addEventListener('scroll', update, { passive: true });
        window.addEventListener('resize', update);
        return () => {
            window.removeEventListener('scroll', update);
            window.removeEventListener('resize', update);
        };
    }, []);

    return (
        <div
            className={`dark-zone fixed inset-x-3 bottom-[calc(0.75rem+env(safe-area-inset-bottom))] z-20 flex gap-2 rounded-full p-1.5 shadow-[0_0.75rem_2rem_rgb(16_40_42/0.35)] transition-[translate,visibility] duration-300 md:hidden ${shown ? 'visible translate-y-0' : 'invisible translate-y-[200%]'}`}
        >
            <a
                href="#contact"
                className="flex min-h-12 grow items-center justify-center gap-2 rounded-full bg-action px-3 font-semibold whitespace-nowrap text-on-action"
            >
                <MessageCircle aria-hidden="true" className="size-5" /> Send me a message
            </a>
            <a
                href={callLink}
                aria-label="Call Akhand"
                data-umami-event="Call"
                data-umami-event-place="Phone bar"
                className="flex size-12 shrink-0 items-center justify-center rounded-full border-2 border-fg"
            >
                <Phone aria-hidden="true" className="size-5" />
            </a>
        </div>
    );
};
