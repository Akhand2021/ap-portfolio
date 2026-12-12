'use client'
import { useState } from 'react';
import { IndianRupee, Package } from 'lucide-react';

const problems = [
    {
        name: 'The customer closes the page too early',
        without: { money: 1, parcels: 0, text: 'The customer has paid, but your shop still says unpaid. Nothing is sent, and they call to complain.' },
        fixed: { money: 1, parcels: 1, text: 'Your system also hears from the payment company directly. The order is marked as paid and goes out.' },
    },
    {
        name: 'The same payment is reported twice',
        without: { money: 1, parcels: 2, text: 'Your shop counts two orders. Two parcels leave for one payment.' },
        fixed: { money: 1, parcels: 1, text: 'The repeat is recognised and ignored. One payment, one parcel.' },
    },
    {
        name: 'Someone sends a fake payment',
        without: { money: 0, parcels: 1, text: 'Your shop believes it. The goods leave and no money ever arrives.' },
        fixed: { money: 0, parcels: 0, text: 'Every payment message is checked. The fake is refused and your goods stay with you.' },
    },
];

const Count = ({ label, count, icon: Icon, color }) => (
    <div className="flex min-h-16 items-center justify-between gap-4 border-t border-line">
        <p>{label}</p>
        <p className="flex items-center gap-2">
            <span className="sr-only">{count}</span>
            {count === 0 && <span aria-hidden="true" className="text-muted">None</span>}
            {Array.from({ length: count }, (_, index) => (
                <span
                    key={index}
                    aria-hidden="true"
                    className={`stream flex size-10 items-center justify-center rounded-xl text-ink ${color}`}
                    style={{ '--delay': `${0.15 + index * 0.25}s` }}
                >
                    <Icon className="size-5" />
                </span>
            ))}
        </p>
    </div>
);

const Outcome = ({ title, color, money, parcels, text }) => (
    <div className="rounded-4xl bg-white p-6 sm:p-8">
        <h3 className={`text-2xl ${color}`}>{title}</h3>
        <div className="mt-5 border-b border-line">
            <Count label="Money received" count={money} icon={IndianRupee} color="bg-marigold" />
            <Count label="Parcels sent" count={parcels} icon={Package} color="bg-sky" />
        </div>
        <p className="mt-5 text-lg">{text}</p>
    </div>
);

export const PaymentProblems = () => {
    const [selected, setSelected] = useState(0);
    const { without, fixed } = problems[selected];

    return (
        <div className="grid gap-6 lg:grid-cols-[21rem_1fr]">
            <div role="group" aria-label="Choose a payment problem" className="flex flex-col gap-2">
                {problems.map(({ name }, index) => (
                    <button
                        key={name}
                        type="button"
                        aria-pressed={index === selected}
                        onClick={() => setSelected(index)}
                        className={`min-h-14 cursor-pointer rounded-2xl px-5 py-4 text-left text-lg leading-snug font-semibold transition-colors duration-300 ${
                            index === selected ? 'bg-ink text-white' : 'bg-raised hover:bg-line'
                        }`}
                    >
                        {name}
                    </button>
                ))}
            </div>
            <div key={selected} aria-live="polite" className="grid gap-4 md:grid-cols-2">
                <Outcome title="Without protection" color="text-bad" {...without} />
                <Outcome title="The way I build it" color="text-good" {...fixed} />
            </div>
        </div>
    );
};
