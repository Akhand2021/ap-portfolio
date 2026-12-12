'use client'
import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

const INTRO_MS = 2500;

// Scroll animation for the whole site. Sections opt in with data attributes:
//   data-split   a heading rises line by line
//   data-rise    a block fades up
//   data-fill    a paragraph darkens word by word as it is read
//   data-stack   cards shrink back as the next one covers them
//   data-line    a line is drawn along its axis (x or y), lighting each data-stop beside it
//   data-pan     on touch screens, a cropped picture moves sideways to show all of itself
//   data-disc    a layer opens as a growing circle
//   data-drift   moves slower than the page, by the given percentage
// Without this file everything is simply visible from the start.
const animate = ({ gsap, SplitText }) => {
    const all = (name) => gsap.utils.toArray(`[data-${name}]`);
    // Anything already on screen stays as it is: hiding it now would make it blink.
    const belowFold = (element) => element.getBoundingClientRect().top > window.innerHeight * 0.9;

    all('split').filter(belowFold).forEach((element) => {
        const split = SplitText.create(element, { type: 'lines', mask: 'lines', linesClass: 'split-line' });
        gsap.from(split.lines, {
            yPercent: 115,
            duration: 1,
            ease: 'expo.out',
            stagger: 0.09,
            scrollTrigger: { trigger: element, start: 'top 85%' },
            onComplete: () => split.revert(),
        });
    });

    all('rise').filter(belowFold).forEach((element) => {
        gsap.from(element, {
            y: 48,
            opacity: 0,
            duration: 0.9,
            ease: 'expo.out',
            delay: Number(element.dataset.rise) || 0,
            clearProps: 'transform,opacity',
            scrollTrigger: { trigger: element, start: 'top 88%' },
        });
    });

    all('fill').forEach((element) => {
        const { words } = SplitText.create(element, { type: 'words' });
        gsap.from(words, {
            opacity: 0.2,
            ease: 'none',
            stagger: 0.1,
            scrollTrigger: { trigger: element, start: 'top 80%', end: 'bottom 55%', scrub: 0.4 },
        });
    });

    all('stack').forEach((stack) => {
        const cards = [...stack.children];
        cards.slice(0, -1).forEach((card, index) => {
            gsap.to(card.firstElementChild, {
                scale: 0.92,
                transformOrigin: 'center top',
                ease: 'none',
                scrollTrigger: { trigger: cards[index + 1], start: 'top 85%', end: 'top 10%', scrub: true },
            });
        });
    });

    // Only the line for the current screen size is visible.
    all('line').filter((line) => line.getClientRects().length).forEach((line) => {
        const stops = [...line.parentElement.querySelectorAll('[data-stop]')];
        const timeline = gsap.timeline({
            defaults: { ease: 'none' },
            scrollTrigger: { trigger: line.parentElement, start: 'top 75%', end: line.dataset.line === 'x' ? 'top 35%' : 'bottom 75%', scrub: 0.4 },
        });
        timeline.from(line, { [line.dataset.line === 'x' ? 'scaleX' : 'scaleY']: 0, duration: 1 }, 0);
        stops.forEach((stop, index) => {
            timeline.from(stop, { scale: 0.6, backgroundColor: '#cfe5d8', duration: 0.12 }, Math.max(0, index / (stops.length - 1) - 0.1));
        });
    });

    if (window.matchMedia('(hover: none)').matches) {
        all('pan').forEach((picture) => {
            gsap.fromTo(picture, { objectPosition: '0% 0%' }, {
                objectPosition: '100% 0%',
                ease: 'none',
                scrollTrigger: { trigger: picture, start: 'top 70%', end: 'bottom 10%', scrub: 0.4 },
            });
        });
    }

    all('disc').forEach((element) => {
        gsap.fromTo(element,
            { clipPath: 'circle(80px at 50% 220px)' },
            {
                // Reaches past the far corners, with room for the form to grow when it shows errors.
                clipPath: () => `circle(${Math.ceil(Math.hypot(element.offsetWidth / 2, element.offsetHeight)) + 300}px at 50% 220px)`,
                ease: 'power2.in',
                scrollTrigger: { trigger: element, start: 'top 75%', end: 'top 15%', scrub: 0.3, invalidateOnRefresh: true },
            });
    });

    all('drift').forEach((element) => {
        gsap.to(element, {
            yPercent: Number(element.dataset.drift),
            ease: 'none',
            scrollTrigger: { trigger: element.closest('section'), start: 'top top', end: 'bottom top', scrub: true },
        });
    });
};

export const Motion = () => {
    const pathname = usePathname();

    // The opening animation belongs to a full page load, not to moving between pages.
    useEffect(() => {
        const timer = setTimeout(() => document.documentElement.style.setProperty('--intro', '0s'), INTRO_MS);
        return () => clearTimeout(timer);
    }, []);

    useEffect(() => {
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        let context;
        let left = false;
        Promise.all([import('../lib/gsap'), document.fonts.ready]).then(([tools]) => {
            if (!left) context = tools.gsap.context(() => animate(tools));
        });
        return () => {
            left = true;
            context?.revert();
        };
    }, [pathname]);

    return null;
};
