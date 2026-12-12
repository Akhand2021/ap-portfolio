'use client'
import { useEffect, useRef, useState } from 'react';
import { Check, Mail, Package, Wallet } from 'lucide-react';

const PRICE = 2499;
const SALES = 18400;
const STOCK = 12;
const WEEK = [['M', 42], ['T', 58], ['W', 36], ['T', 64], ['F', 78], ['S', 70]];

const steps = [
    'A customer finds a bag in your shop.',
    'They press Pay.',
    'The money arrives and the order is marked as paid.',
    'One bag leaves your stock count.',
    'The customer gets a receipt.',
    'All your team has to do is pack the parcel.',
];
const LAST = steps.length - 1;

const Bag = ({ className }) => (
    <svg viewBox="0 0 200 190" aria-hidden="true" className={className}>
        <ellipse cx="100" cy="180" rx="78" ry="7" fill="#10282a" opacity=".18" />
        <path d="M62 74C62 8 138 8 138 74" fill="none" stroke="#6f3517" strokeWidth="9" strokeLinecap="round" />
        <path d="M28 68H172L184 168Q185 180 173 180H27Q15 180 16 168Z" fill="#b5602c" />
        <path d="M28 68H172L176 104C150 130 50 130 24 104Z" fill="#8f4720" />
        <path d="M29 78C60 78 140 78 171 78" stroke="#d58a55" strokeWidth="2" strokeDasharray="6 5" fill="none" />
        <rect x="88" y="104" width="24" height="32" rx="5" fill="#f2a71b" />
        <circle cx="100" cy="122" r="4" fill="#6f3517" />
    </svg>
);

// Each digit is a strip of 0 to 9 that slides to the right number. The hidden copy gives the
// strip the width of that number, so a narrow 1 leaves no gap.
const RollingNumber = ({ value }) => (
    <span>
        <span className="sr-only">{value}</span>
        <span aria-hidden="true" className="inline-flex h-[1em] overflow-hidden leading-none">
            {[...value].map((character, index) => /\d/.test(character) ? (
                <span key={index} className="relative">
                    <span className="invisible">{character}</span>
                    <span
                        className="absolute inset-x-0 top-0 flex flex-col items-center transition-transform duration-700 ease-out-strong motion-reduce:transition-none"
                        style={{ transform: `translateY(-${character}em)` }}
                    >
                        {Array.from({ length: 10 }, (_, digit) => <span key={digit} className="block h-[1em]">{digit}</span>)}
                    </span>
                </span>
            ) : <span key={index}>{character}</span>)}
        </span>
    </span>
);

const Status = ({ done, icon: Icon, label, value }) => (
    <li className={`flex items-center gap-3 rounded-2xl px-3 py-2 transition-colors duration-500 sm:px-4 sm:py-3 ${done ? 'bg-mint' : 'bg-panel text-muted'}`}>
        <Icon aria-hidden="true" className="size-5 shrink-0" />
        <span className="grow font-medium">{label}</span>
        <span className="font-bold">{value}</span>
        <span className={`flex size-6 items-center justify-center rounded-full transition-all duration-500 ease-out-strong ${done ? 'scale-100 bg-ink text-mint' : 'scale-50 bg-raised text-transparent'}`}>
            <Check aria-hidden="true" className="size-4" strokeWidth={3} />
        </span>
    </li>
);

const PayButton = ({ step, className = '' }) => (
    <span className={`flex items-center justify-center rounded-full font-bold transition-all duration-300 ${step === 1 ? 'scale-95 bg-marigold text-ink' : step > 1 ? 'bg-mint text-ink' : 'bg-ink text-white'} ${className}`}>
        {step === 0 ? 'Pay ₹2,499' : step === 1 ? 'Paying…' : 'Paid'}
    </span>
);

// One sale, told by scrolling: what the customer sees on the phone, and what the owner sees
// on the screen behind it. Before JavaScript runs, the finished sale is shown.
export const ShopStory = () => {
    const root = useRef(null);
    const [step, setStep] = useState(LAST);

    useEffect(() => {
        const onScroll = () => {
            const { top, height } = root.current.getBoundingClientRect();
            const distance = height - window.innerHeight;
            // No room to scroll means the section is not held still, so it shows the finished sale.
            if (distance < window.innerHeight) return setStep(LAST);
            setStep(Math.min(LAST, Math.max(0, Math.floor((-top / distance) * (steps.length + 0.5)))));
        };
        onScroll();
        window.addEventListener('scroll', onScroll, { passive: true });
        window.addEventListener('resize', onScroll);
        return () => {
            window.removeEventListener('scroll', onScroll);
            window.removeEventListener('resize', onScroll);
        };
    }, []);

    const paid = step >= 2;
    const counted = step >= 3;
    const told = step >= 4;

    return (
        <section ref={root} id="systems" className="story dark-zone">
            <div className="story-stage flex items-center overflow-hidden py-4 lg:py-6">
                <div className="mx-auto grid w-full max-w-[82rem] gap-3 px-5 sm:gap-6 sm:px-8 lg:grid-cols-[1fr_1.55fr] lg:items-center lg:gap-16">
                    <div>
                        <h2 className="text-[clamp(1.75rem,4.6vw,4.25rem)] leading-[0.98]">
                            One click. The rest happens by itself.
                        </h2>
                        <p className="mt-2 text-sm text-muted sm:mt-3 sm:text-lg lg:mt-5">
                            Example: a customer buys a bag from your online shop.{' '}
                            <span className="story-hint">Scroll to see what your system does for you.</span>
                        </p>
                        <div aria-hidden="true" className="story-step mt-3 min-h-18 border-l-4 sm:min-h-16 border-marigold pl-4">
                            <p className="text-sm font-semibold text-marigold sm:text-base">Step {step + 1} of {steps.length}</p>
                            <p className="text-lg leading-snug font-bold sm:text-2xl">{steps[step]}</p>
                        </div>
                        <ol className="story-list mt-6">
                            {steps.map((text, index) => (
                                <li
                                    key={text}
                                    className={`relative border-l-4 py-2 pl-5 text-lg transition-colors duration-500 ${
                                        index === step ? 'border-marigold font-semibold text-fg' : index < step ? 'border-marigold text-muted' : 'border-line text-muted'
                                    }`}
                                >
                                    {text}
                                </li>
                            ))}
                        </ol>
                    </div>

                    <div aria-hidden="true" className="relative lg:pb-20 lg:pl-32">
                        {/* What the customer sees on small screens */}
                        <div className="mb-3 sm:mb-4 lg:hidden">
                            <p className="mb-1.5 font-semibold">Your customer’s phone</p>
                            <div className="light-zone flex items-center gap-3 rounded-3xl p-2.5">
                                <span className="rounded-2xl bg-sky p-2"><Bag className="w-10" /></span>
                                <span className="grow font-bold">Leather bag</span>
                                <PayButton step={step} className="h-11 w-32 text-sm" />
                            </div>
                        </div>

                        {/* What the owner sees */}
                        <p className="mb-1.5 font-semibold lg:mb-3 lg:pl-40 lg:text-lg">Your screen</p>
                        <div className="light-zone rounded-3xl p-4 sm:p-7 lg:pl-40">
                            <div className="max-sm:flex max-sm:items-center max-sm:justify-between max-sm:gap-3">
                                <p className="font-medium text-muted">Sales today</p>
                                <p className={`text-4xl sm:mt-2 font-extrabold tracking-tight transition-colors duration-500 sm:text-7xl ${paid ? 'text-good' : ''}`}>
                                    <RollingNumber value={`₹${(paid ? SALES + PRICE : SALES).toLocaleString('en-IN')}`} />
                                </p>
                            </div>
                            <div className="mt-6 hidden h-28 items-end gap-3 sm:[@media(min-height:58rem)]:flex lg:flex">
                                {[...WEEK, ['S', paid ? 100 : 66]].map(([day, size], index) => (
                                    <span key={index} className="flex h-full grow flex-col justify-end gap-1 text-center text-xs text-muted">
                                        <span
                                            className={`rounded-lg transition-[height] duration-700 ease-out-strong ${index === 6 ? 'bg-marigold' : 'bg-raised'}`}
                                            style={{ height: `${size * 0.8}%` }}
                                        />
                                        {day}
                                    </span>
                                ))}
                            </div>
                            <ul className="mt-3 space-y-1.5 max-sm:text-sm sm:mt-6 sm:space-y-2">
                                <Status done={paid} icon={Wallet} label="Order 1042" value={paid ? 'Paid' : 'Waiting'} />
                                <Status done={counted} icon={Package} label="Bags in stock" value={counted ? STOCK - 1 : STOCK} />
                                <Status done={told} icon={Mail} label="Receipt" value={told ? 'Sent' : 'Waiting'} />
                            </ul>
                        </div>

                        {/* What the customer sees on large screens */}
                        <p className="absolute bottom-0 left-0 hidden w-64 text-center text-lg font-semibold lg:block">Your customer’s phone</p>
                        <div className="light-zone absolute bottom-10 left-0 hidden w-64 overflow-hidden rounded-[2.5rem] border-[10px] border-[#071516] shadow-[0_2rem_4rem_rgb(0_0_0/0.45)] lg:block">
                            <div className="bg-sky px-6 pt-10 pb-5">
                                <Bag className="w-full" />
                            </div>
                            <div className="p-5">
                                <p className="text-lg font-bold">Leather bag</p>
                                <p className="text-muted">Handmade, brown</p>
                                <PayButton step={step} className="mt-5 h-12" />
                            </div>
                            <div className={`absolute inset-x-2 top-2 flex items-center gap-3 rounded-2xl bg-white p-3 shadow-lg transition-transform duration-500 ease-out-strong ${told ? '' : '-translate-y-[130%]'}`}>
                                <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-marigold"><Mail className="size-4" /></span>
                                <span className="text-sm leading-tight"><b>Your receipt</b><br />Thank you, order 1042</span>
                            </div>
                        </div>
                        {/* The money travels from the phone to the total */}
                        <span
                            className={`absolute hidden rounded-full bg-marigold px-4 py-2 font-bold text-ink shadow-lg transition-all duration-700 ease-[cubic-bezier(0.6,0,0.2,1)] lg:block ${
                                step < 1 ? 'bottom-22 left-16 scale-50 opacity-0' : step === 1 ? 'bottom-38 left-44 scale-110 opacity-100' : 'bottom-[82%] left-[34rem] scale-75 opacity-0'
                            }`}
                        >
                            + ₹2,499
                        </span>
                    </div>
                </div>
            </div>
        </section>
    );
};
