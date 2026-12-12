'use client'
import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Menu, X } from 'lucide-react';
import logo from '../icon.svg';
import { CommandMenu } from './CommandMenu';
import { ButtonLink } from './ui';

const links = [
    { href: '/#work', label: 'Work' },
    { href: '/#services', label: 'Services' },
    { href: '/#about', label: 'About' },
    { href: '/blog', label: 'Blog' },
];

export default function Header({ searchItems }) {
    const [open, setOpen] = useState(false);
    const [atTop, setAtTop] = useState(true);
    const [away, setAway] = useState(false);
    const close = () => setOpen(false);

    // Clear over the page opening, hidden while reading down, back as soon as you scroll up.
    useEffect(() => {
        let last = window.scrollY;
        const onScroll = () => {
            const now = window.scrollY;
            setAtTop(now < 80);
            if (Math.abs(now - last) < 6) return;
            setAway(now > last && now > 300);
            last = now;
        };
        onScroll();
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    useEffect(() => {
        if (!open) return;
        const onKeyDown = (event) => event.key === 'Escape' && setOpen(false);
        window.addEventListener('keydown', onKeyDown);
        document.body.style.overflow = 'hidden';
        return () => {
            window.removeEventListener('keydown', onKeyDown);
            document.body.style.overflow = '';
        };
    }, [open]);

    const zone = open ? 'dark-zone' : atTop ? 'marigold-zone bg-transparent!' : 'light-zone shadow-sm';

    return (
        <header
            className={`fixed inset-x-0 top-0 z-30 transition-[transform,background-color] duration-300 focus-within:translate-y-0 ${zone} ${away && !open ? '-translate-y-full' : ''}`}
        >
            <div className="relative z-10 mx-auto flex h-18 max-w-[82rem] items-center px-5 sm:px-8">
                <Link href="/" onClick={close} className="mr-auto rounded-full ring-2 ring-ink transition-transform duration-300 hover:scale-110">
                    <Image src={logo} alt="Akhand Pratap Singh, home" width={48} height={48} unoptimized priority />
                </Link>

                <nav aria-label="Main" className="mr-6 hidden items-center gap-8 font-medium md:flex">
                    {links.map(({ href, label }) => (
                        <Link key={href} href={href} className="py-2 decoration-2 underline-offset-8 hover:underline">
                            {label}
                        </Link>
                    ))}
                </nav>

                <CommandMenu items={searchItems} />
                <ButtonLink href="/#contact" className="ml-3 min-h-11 px-5 py-2 max-md:hidden">Contact me</ButtonLink>

                <button
                    type="button"
                    onClick={() => setOpen(!open)}
                    aria-expanded={open}
                    aria-controls="mobile-menu"
                    className="-mr-2 p-3 md:hidden"
                >
                    <span className="sr-only">{open ? 'Close menu' : 'Open menu'}</span>
                    {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
                </button>
            </div>

            <nav
                id="mobile-menu"
                aria-label="Mobile"
                className={`dark-zone absolute inset-x-0 top-0 flex h-dvh flex-col overflow-y-auto px-5 pt-24 pb-8 transition-[clip-path,visibility] duration-500 ease-out-strong md:hidden ${
                    open ? 'visible [clip-path:circle(150vmax_at_calc(100%-2.25rem)_2.25rem)]' : 'invisible [clip-path:circle(0_at_calc(100%-2.25rem)_2.25rem)]'
                }`}
            >
                {links.map(({ href, label }) => (
                    <Link key={href} href={href} onClick={close} className="py-2 font-display text-5xl font-extrabold tracking-tight">
                        {label}
                    </Link>
                ))}
                <ButtonLink href="/#contact" onClick={close} className="mt-auto w-full">Contact me</ButtonLink>
            </nav>
        </header>
    );
}
