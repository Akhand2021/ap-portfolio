'use client'
import { useEffect, useRef, useState } from 'react';

// A small picture of what each service does for a business. They play when they scroll into view,
// and again when the pointer enters the surrounding .group. All names and amounts are examples.
const box = 'fill-white stroke-line';
const delay = (seconds) => ({ '--delay': `${seconds}s` });

const Label = ({ bold, className = 'fill-ink', size = 12, children, ...props }) => (
    <text fontSize={size} fontWeight={bold ? 700 : 500} className={className} {...props}>{children}</text>
);

const Tick = ({ x, y, at }) => (
    <g className="pop" style={delay(at)}>
        <circle cx={x} cy={y} r="9" className="fill-ink" />
        <path d={`M${x - 4} ${y}l3 3 5-6`} strokeWidth="2" className="stroke-mint" />
    </g>
);

// One order on the website updates everything else.
const Api = () => (
    <>
        {[38, 100, 162].map((y, index) => (
            <path key={y} d={`M118 100C150 100 142 ${y} 172 ${y}`} pathLength="1" className="draw stroke-marigold" strokeWidth="3" style={delay(0.2 + index * 0.25)} />
        ))}
        <rect x="8" y="58" width="110" height="84" rx="12" className={box} />
        <rect x="8" y="58" width="110" height="24" rx="12" className="fill-sky" />
        <Label x="20" y="74" size="11" bold>Website</Label>
        <Label x="20" y="104" bold>New order</Label>
        <Label x="20" y="124" className="fill-muted">₹2,499</Label>
        {[['Stock', '11 left'], ['Accounts', 'Added'], ['Delivery', 'Booked']].map(([name, value], index) => {
            const y = 38 + index * 62;
            return (
                <g key={name}>
                    <rect x="172" y={y - 24} width="140" height="48" rx="12" className={box} />
                    <Label x="186" y={y - 4} size="11" className="fill-muted">{name}</Label>
                    <g className="pop" style={delay(0.6 + index * 0.25)}><Label x="186" y={y + 13} bold>{value}</Label></g>
                    <Tick x={292} y={y} at={0.7 + index * 0.25} />
                </g>
            );
        })}
    </>
);

// A customer pays by UPI on the phone, and the shop sees it.
const Razorpay = () => (
    <>
        <rect x="26" y="8" width="126" height="184" rx="20" className="fill-white stroke-ink" strokeWidth="5" />
        <Label x="42" y="38" size="11" className="fill-muted">Pay</Label>
        <Label x="42" y="59" size="20" bold>₹2,499</Label>
        {['UPI', 'Card', 'Netbanking'].map((name, index) => (
            <g key={name}>
                <rect x="40" y={70 + index * 26} width="98" height="22" rx="7" strokeWidth="2" className={index ? box : 'fill-mint stroke-ink'} />
                <circle cx="52" cy={81 + index * 26} r="4" strokeWidth="1.5" className={index ? 'fill-white stroke-muted' : 'fill-ink stroke-ink'} />
                <Label x="62" y={85 + index * 26} size="11" bold={!index}>{name}</Label>
            </g>
        ))}
        <rect x="40" y="154" width="98" height="24" rx="12" className="fill-ink" />
        <text x="89" y="170" fontSize="12" fontWeight="700" textAnchor="middle" className="fill-white">Pay now</text>
        <path d="M160 100H184" pathLength="1" className="draw stroke-marigold" strokeWidth="3" style={delay(0.4)} />
        <g className="pop" style={delay(0.7)}>
            <rect x="188" y="46" width="124" height="108" rx="14" className="fill-mint" />
            <circle cx="250" cy="76" r="15" className="fill-ink" />
            <Label x="250" y="114" textAnchor="middle" size="13" bold>₹2,499 received</Label>
            <Label x="250" y="134" textAnchor="middle">Order is paid</Label>
        </g>
        <path d="M243 76l5 5 9-10" pathLength="1" className="draw stroke-mint" strokeWidth="3" style={delay(1.1)} />
    </>
);

// Monthly members: who has paid, and who has been reminded.
const Stripe = () => (
    <>
        <rect x="14" y="8" width="292" height="184" rx="16" className={box} />
        <Label x="32" y="36" size="14" bold>Monthly members</Label>
        {[['Maya', 'Paid'], ['Daniel', 'Paid'], ['Sofia', 'Card failed'], ['Omar', 'Paid']].map(([name, status], index) => {
            const y = 66 + index * 33;
            const failed = status !== 'Paid';
            return (
                <g key={name}>
                    <circle cx="43" cy={y} r="11" className={['fill-sky', 'fill-marigold', 'fill-coral', 'fill-mint'][index]} />
                    <Label x="64" y={y + 4} size="13">{name}</Label>
                    <g className="pop" style={delay(0.2 + index * 0.2)}>
                        <rect x={failed ? 130 : 234} y={y - 12} width={failed ? 158 : 54} height="24" rx="12" className={failed ? 'fill-coral' : 'fill-mint'} />
                        <Label x={failed ? 209 : 261} y={y + 4} textAnchor="middle" size="11" bold>{failed ? 'Card failed, reminder sent' : 'Paid'}</Label>
                    </g>
                </g>
            );
        })}
    </>
);

// The same page before and after: one still loading, one ready.
const Performance = () => (
    <>
        {[['Before', 8], ['After', 168]].map(([name, x], after) => (
            <g key={name}>
                <Label x={x + 4} y="22" size="13" bold>{name}</Label>
                <rect x={x} y="32" width="144" height="126" rx="12" className={box} />
                <path d={`M${x} 52h144`} className="stroke-line" />
                {[12, 22, 32].map((dot) => <circle key={dot} cx={x + dot} cy="42" r="2.5" className="fill-muted" />)}
                <rect x={x} y="172" width="144" height="12" rx="6" className="fill-raised" />
                <rect x={x} y="172" width={after ? 144 : 44} height="12" rx="6" className={`grow ${after ? 'fill-good' : 'fill-coral'}`} style={delay(after ? 0.5 : 0)} />
            </g>
        ))}
        {[0, 1, 2, 3, 4, 5, 6, 7].map((index) => (
            <path key={index} d="M80 88v8" transform={`rotate(${index * 45} 80 106)`} className="stroke-ink" strokeWidth="4" opacity={0.15 + index * 0.11} />
        ))}
        <g className="pop" style={delay(0.7)}><rect x="180" y="62" width="120" height="44" rx="8" className="fill-sky" /></g>
        {[0, 1, 2].map((index) => (
            <g key={index} className="pop" style={delay(0.85 + index * 0.08)}>
                <rect x={180 + index * 42} y="114" width="36" height="34" rx="7" className={['fill-mint', 'fill-marigold', 'fill-coral'][index]} />
            </g>
        ))}
    </>
);

// A booking calendar fills up by itself.
const booked = { 3: 'fill-sky', 4: 'fill-sky', 9: 'fill-coral', 12: 'fill-mint', 13: 'fill-mint', 14: 'fill-mint', 18: 'fill-marigold', 19: 'fill-marigold' };

const Custom = () => (
    <>
        <rect x="14" y="8" width="292" height="184" rx="16" className={box} />
        <Label x="32" y="36" size="14" bold>Bookings</Label>
        {Array.from({ length: 21 }, (_, index) => {
            const x = 32 + (index % 7) * 37;
            const y = 50 + Math.floor(index / 7) * 31;
            return (
                <g key={index}>
                    <rect x={x} y={y} width="33" height="27" rx="7" className="fill-panel" />
                    {booked[index] && <rect x={x} y={y} width="33" height="27" rx="7" className={`pop ${booked[index]}`} style={delay(0.1 + index * 0.05)} />}
                    <Label x={x + 16.5} y={y + 18} textAnchor="middle" size="11" bold={Boolean(booked[index])}>{index + 1}</Label>
                </g>
            );
        })}
        <g className="pop" style={delay(1.2)}>
            <rect x="32" y="150" width="255" height="30" rx="10" className="fill-ink" />
            <text x="46" y="169" fontSize="12" fontWeight="700" className="fill-white">Room 4 booked, 13 to 15</text>
        </g>
        <Tick x={270} y={165} at={1.35} />
    </>
);

const graphics = {
    'laravel-nodejs-api-development': Api,
    'razorpay-integration': Razorpay,
    'stripe-integration': Stripe,
    'laravel-bug-fixing-performance': Performance,
    'custom-backend-development': Custom,
};

export const ServiceGraphic = ({ slug, className = '' }) => {
    const svg = useRef(null);
    const [plays, setPlays] = useState(0);
    const Graphic = graphics[slug];

    useEffect(() => {
        const play = () => setPlays((count) => count + 1);
        const observer = new IntersectionObserver(([entry]) => {
            if (!entry.isIntersecting) return;
            observer.disconnect();
            play();
        }, { threshold: 0.5 });
        observer.observe(svg.current);

        const group = svg.current.closest('.group');
        group?.addEventListener('pointerenter', play);
        return () => {
            observer.disconnect();
            group?.removeEventListener('pointerenter', play);
        };
    }, []);

    return (
        <svg
            ref={svg}
            viewBox="0 0 320 200"
            fill="none"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
            className={`graphic ${plays ? 'playing' : ''} ${className}`}
        >
            <g key={plays}>
                <Graphic />
            </g>
        </svg>
    );
};
