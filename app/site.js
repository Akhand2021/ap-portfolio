// Single source of truth for the public URL and the text used in SEO tags.
export const siteUrl = 'https://www.apsinghdev.in';
export const siteName = 'Akhand Pratap Singh';
export const siteTitle = 'Akhand Pratap Singh | Freelance Laravel & Node.js Developer';
export const siteDescription =
    'Freelance Laravel and Node.js developer in Lucknow, India. I build online payments, booking systems and business software, and fix slow websites.';

// Links structured data on every page back to the same person.
export const personId = `${siteUrl}/#person`;

export const breadcrumbData = (...trail) => ({
    '@type': 'BreadcrumbList',
    itemListElement: [['Home', siteUrl], ...trail].map(([name, item], index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name,
        item,
    })),
});
