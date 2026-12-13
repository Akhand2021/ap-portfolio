import Link from 'next/link';

export const Container = ({ children, className = '' }) => (
    <div className={`mx-auto w-full max-w-[82rem] px-5 sm:px-8 ${className}`}>{children}</div>
);

const buttonStyles = {
    primary: 'bg-action text-on-action',
    outline: 'border-2 border-fg text-fg',
};

export const ButtonLink = ({ href, children, variant = 'primary', className = '', ...props }) => {
    const classes = `inline-flex min-h-13 items-center justify-center gap-2 rounded-full px-7 py-3 font-semibold transition-transform duration-300 ease-out-strong hover:scale-105 active:scale-95 ${buttonStyles[variant]} ${className}`;
    if (/^https?:/.test(href)) {
        return (
            <a href={href} target="_blank" rel="noopener noreferrer" className={classes} {...props}>
                {children}
            </a>
        );
    }
    if (/^(mailto|tel):/.test(href)) {
        return <a href={href} className={classes} {...props}>{children}</a>;
    }
    return <Link href={href} className={classes} {...props}>{children}</Link>;
};

export const SectionHeading = ({ title, children }) => (
    <div className="max-w-4xl">
        <h2 data-split className="text-[clamp(2.25rem,5.4vw,4.5rem)] leading-[0.98]">{title}</h2>
        {children && <p data-rise className="mt-5 max-w-2xl text-lg text-muted sm:text-xl">{children}</p>}
    </div>
);

// The marigold opening that every page except the home page shares.
export const PageHero = ({ title, trail, children, aside }) => (
    <section className="marigold-zone overflow-hidden pt-18">
        <Container className={`grid items-center gap-x-16 gap-y-12 py-14 sm:py-20 ${aside ? 'lg:grid-cols-[1.4fr_1fr]' : ''}`}>
            <div className="hero-rise">
                {trail}
                <h1 className="mt-5 max-w-4xl text-[clamp(2.25rem,5vw,4.25rem)] leading-none">{title}</h1>
                {children}
            </div>
            {aside && <div className="hero-rise" style={{ '--delay': '0.15s' }}>{aside}</div>}
        </Container>
    </section>
);

export const Breadcrumb = ({ parent, parentHref }) => (
    <nav aria-label="Breadcrumb" className="font-medium">
        <Link href="/" className="underline-offset-4 hover:underline">Home</Link>
        <span aria-hidden="true" className="px-2">/</span>
        <Link href={parentHref} className="underline-offset-4 hover:underline">{parent}</Link>
    </nav>
);
