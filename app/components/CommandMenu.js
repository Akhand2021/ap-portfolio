'use client'
import { useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Search } from 'lucide-react';

export const CommandMenu = ({ items }) => {
    const router = useRouter();
    const dialog = useRef(null);
    const list = useRef(null);
    const [query, setQuery] = useState('');
    const [active, setActive] = useState(0);

    const words = query.toLowerCase().split(/\s+/).filter(Boolean);
    const results = items.filter(({ label, path }) => words.every((word) => `${label} ${path}`.toLowerCase().includes(word)));

    const open = () => {
        setQuery('');
        setActive(0);
        dialog.current.showModal();
    };

    useEffect(() => {
        const onKeyDown = (event) => {
            if (event.key.toLowerCase() !== 'k' || !(event.metaKey || event.ctrlKey)) return;
            event.preventDefault();
            if (dialog.current.open) dialog.current.close();
            else open();
        };
        window.addEventListener('keydown', onKeyDown);
        return () => window.removeEventListener('keydown', onKeyDown);
    }, []);

    useEffect(() => {
        list.current?.children[active]?.scrollIntoView({ block: 'nearest' });
    }, [active]);

    const go = (item) => {
        if (!item) return;
        dialog.current.close();
        router.push(item.path);
    };

    const onKeyDown = (event) => {
        if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
            event.preventDefault();
            const step = event.key === 'ArrowDown' ? 1 : -1;
            if (results.length) setActive((active + step + results.length) % results.length);
        } else if (event.key === 'Enter') {
            event.preventDefault();
            go(results[active]);
        }
    };

    return (
        <>
            <button
                type="button"
                onClick={open}
                aria-label="Search the site"
                className="flex min-h-11 cursor-pointer items-center gap-2 rounded-full border-line px-3 font-medium transition-colors md:border-2 md:px-4 md:hover:border-fg"
            >
                <Search aria-hidden="true" className="size-5 md:size-4" />
                <span className="hidden md:inline">Search</span>
            </button>

            <dialog
                ref={dialog}
                aria-label="Search the site"
                onClick={(event) => event.target === dialog.current && dialog.current.close()}
                className="mx-auto mt-[12vh] w-[min(36rem,calc(100vw-2rem))] light-zone overflow-hidden rounded-3xl shadow-2xl backdrop:bg-ink/70"
            >
                <input
                    autoFocus
                    value={query}
                    onChange={(event) => {
                        setQuery(event.target.value);
                        setActive(0);
                    }}
                    onKeyDown={onKeyDown}
                    role="combobox"
                    aria-expanded="true"
                    aria-controls="command-results"
                    aria-activedescendant={results.length ? `command-${active}` : undefined}
                    aria-label="Search pages and services"
                    placeholder="Search pages and services"
                    className="h-14 w-full border-b border-line bg-transparent px-5 text-base text-fg outline-none placeholder:text-muted"
                />
                <ul ref={list} id="command-results" role="listbox" aria-label="Results" className="max-h-[50vh] overflow-y-auto p-2">
                    {results.map((item, index) => (
                        <li
                            key={item.path}
                            id={`command-${index}`}
                            role="option"
                            aria-selected={index === active}
                            onMouseMove={() => setActive(index)}
                            onClick={() => go(item)}
                            className={`cursor-pointer rounded-xl px-3 py-2.5 ${index === active ? 'bg-raised' : ''}`}
                        >
                            {item.label}
                        </li>
                    ))}
                </ul>
                {results.length === 0 && <p className="px-5 pb-5 text-muted">Nothing matches. Try “payments” or “work”.</p>}
            </dialog>
        </>
    );
};
