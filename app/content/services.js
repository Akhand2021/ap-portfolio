// Each entry becomes a page at /services/<slug> and a row on the home page.
export const services = [
    {
        slug: 'laravel-nodejs-api-development',
        name: 'Connect your app, website and tools',
        metaTitle: 'Laravel & Node.js API Development',
        metaDescription:
            'Freelance Laravel and Node.js API developer. Secure, documented REST APIs with validation, authentication and logging for web apps, mobile apps and integrations.',
        heading: 'Laravel and Node.js API development',
        summary: 'Everything shows the same information, and nobody copies data by hand.',
        intro: 'Your app, website and third-party tools should share one reliable source of data. I build the part in the middle that connects them, called an API, using Laravel or Node.js.',
        signs: [
            'Your mobile app and website show different data',
            'Staff copy information between tools by hand',
            'Your app developer is stuck waiting for the server side',
            'When one outside service fails, your whole website stops',
        ],
        includes: [
            { title: 'A written plan first', text: 'We agree what each part sends and receives before I build, so your app developer is never guessing.' },
            { title: 'Private data stays private', text: 'Each person can open only the records they are allowed to see.' },
            { title: 'Protection from outside failures', text: 'If a service you depend on goes down, your website keeps working and tries again later.' },
            { title: 'Problems are easy to trace', text: 'Every failure is recorded, so the cause can be found quickly.' },
        ],
        faqs: [
            { question: 'Should I choose Laravel or Node.js?', answer: 'You do not have to decide. Laravel suits most business systems. Node.js suits live features such as chat or tracking. If you already have a system, staying with what it uses is usually cheaper.' },
            { question: 'Can you add to a system we already have?', answer: 'Yes. I study the current system first, then add to it without breaking what already works.' },
        ],
        projects: ['Shipment Management Console', 'Mandaean App and Admin Panel', 'Family Services Case Management Dashboard'],
        post: 'slow-laravel-api-find-n-plus-one-queries',
    },
    {
        slug: 'razorpay-integration',
        name: 'Razorpay payments',
        metaTitle: 'Razorpay Integration Developer',
        metaDescription:
            'Razorpay integration for Laravel, PHP and Node.js: orders, checkout, verified webhooks, refunds and subscriptions. Freelance developer based in Lucknow, India.',
        heading: 'Razorpay integration for Laravel, PHP and Node.js',
        summary: 'Customers pay by UPI, card or netbanking, and the order updates by itself.',
        intro: 'Showing a payment page is the easy part. The real work is making sure every payment matches an order, even when a customer closes the page or the internet drops.',
        signs: [
            'Customers pay but their order still shows as pending',
            'Payments fail and nobody can tell you why',
            'Your team checks the Razorpay dashboard by hand to confirm payments',
            'Refunds and failed payments do not show in your system',
        ],
        includes: [
            { title: 'Prices nobody can change', text: 'The amount comes from your system, so a customer cannot edit it before paying.' },
            { title: 'Every payment checked', text: 'Your system confirms that each payment message really came from Razorpay.' },
            { title: 'No double orders', text: 'If the same payment is reported twice, it still counts once.' },
            { title: 'Refunds and failed payments', text: 'These update your records too, so your numbers match Razorpay.' },
        ],
        faqs: [
            { question: 'What if a customer closes the page after paying?', answer: 'The order is still marked as paid. Razorpay also tells your system directly, so it does not depend on the customer’s phone or connection.' },
            { question: 'Do you need my Razorpay password?', answer: 'No. I build and test in Razorpay’s test mode, where no real money moves. You can add your live account details yourself when you are ready to launch.' },
        ],
        showDemo: true,
        projects: [],
        post: 'razorpay-webhook-signature-verification-failed-laravel',
    },
    {
        slug: 'stripe-integration',
        name: 'Stripe payments',
        metaTitle: 'Stripe Integration Developer',
        metaDescription:
            'Stripe integration for Laravel, PHP and Node.js: Checkout, subscriptions, refunds and webhooks that handle duplicates safely. Freelance backend developer.',
        heading: 'Stripe integration for Laravel, PHP and Node.js',
        summary: 'Take card payments and monthly subscriptions, and always know who has paid.',
        intro: 'Stripe reports every payment, renewal and refund. I build the system that listens, so your customers get what they paid for and your records match.',
        signs: [
            'Customers are charged but do not get access',
            'Subscriptions stay active after a card fails',
            'The same order is sent or emailed twice',
            'Stripe emails you about failed “webhook” deliveries',
        ],
        includes: [
            { title: 'The right kind of checkout', text: 'Stripe offers several. I choose the simplest one that fits your business.' },
            { title: 'Every payment checked', text: 'Your system confirms that each payment message really came from Stripe.' },
            { title: 'Nothing lost when you are busy', text: 'Payments are recorded straight away, and slower work such as emails follows.' },
            { title: 'Subscriptions that make sense', text: 'You decide what happens after a trial, a failed card or a cancellation, and it happens every time.' },
        ],
        faqs: [
            { question: 'Will my website store card details?', answer: 'No. Customers enter their card details directly with Stripe. Your website only receives a payment reference.' },
            { question: 'Can you fix Stripe payments that are already live?', answer: 'Yes. I would first compare Stripe’s records with yours to see where they disagree. Then I repeat the problem on a test copy before changing anything live.' },
        ],
        showDemo: true,
        projects: [],
        post: 'stripe-webhooks-laravel-duplicate-events',
    },
    {
        slug: 'laravel-bug-fixing-performance',
        name: 'Fix a slow or broken website',
        metaTitle: 'Laravel Bug Fixing & Performance',
        metaDescription:
            'Freelance Laravel and PHP developer for recurring bugs, slow APIs and unstable releases. Root-cause fixes, query optimisation and safer deployments.',
        heading: 'Laravel bug fixing and performance',
        summary: 'I find the real cause, so the same problem does not keep coming back.',
        intro: 'When the same problem keeps coming back, the last fix only hid it. I find the real cause, fix it, and leave you with a way to notice if it ever returns.',
        signs: [
            'Pages that were fast at launch now take seconds',
            'The same error returns after every update',
            'Emails or reports quietly stop being sent',
            'Developers are afraid to change one part of the system',
        ],
        includes: [
            { title: 'Measure first', text: 'I check where the time really goes, instead of guessing.' },
            { title: 'Faster pages', text: 'Most slow pages ask for the same data again and again. I remove that waste.' },
            { title: 'An alarm for each problem', text: 'I add an automatic check for every fix, which warns us if the problem returns.' },
            { title: 'A written explanation', text: 'You get a short summary of what was wrong, what changed and what to watch.' },
        ],
        faqs: [
            { question: 'Do you work on old websites?', answer: 'Yes. I work on both newer Laravel systems and older PHP websites. If yours no longer gets security updates, I will tell you and suggest a sensible way forward.' },
            { question: 'What should I send you first?', answer: 'Describe what you expected, what happened and when it started. A screenshot helps too, with passwords and customer details hidden.' },
        ],
        projects: ['Borrowed Luxe Hire'],
        post: 'slow-laravel-api-find-n-plus-one-queries',
    },
    {
        slug: 'custom-backend-development',
        name: 'Software built for your business',
        metaTitle: 'Custom Backend Development',
        metaDescription:
            'Custom backend systems for learning platforms, bookings, case management and internal dashboards, built with Laravel, Node.js and MySQL by a freelance developer.',
        heading: 'Custom software for daily operations',
        summary: 'Bookings, courses, customer records and reports, built around how you work.',
        intro: 'Spreadsheets and disconnected tools work until the business grows. I build software around the way your team already works, including booking systems, learning platforms, customer records and dashboards.',
        signs: [
            'A key process lives in one spreadsheet or one person’s head',
            'Staff enter the same data into two or three systems',
            'Off-the-shelf software covers half of what you need',
            'You cannot get a clear report without manual work',
        ],
        includes: [
            { title: 'Your process, mapped', text: 'We write down who does what and when, before anything is built.' },
            { title: 'The right access', text: 'Admins, staff and customers each see only what they need.' },
            { title: 'You stay in control', text: 'Your team can manage records and content without asking a developer.' },
            { title: 'Useful releases early', text: 'The most painful manual step is replaced first, then the system grows from there.' },
        ],
        faqs: [
            { question: 'How long does a custom system take?', answer: 'It depends on scope, so I give you a timeline after we have mapped the process. The plan is split into releases, so you can start using the first part before everything is finished.' },
            { question: 'Can you bring in our existing data?', answer: 'Usually, yes. I can clean up your spreadsheets and bring them in. I try it on a copy first, so you can check the result.' },
        ],
        projects: [
            'STL Order Portal',
            'Ahhh Massage Wellness Platform',
            'Cyber Security Training Platform',
            'Talon Lodge Booking System',
            'Driver Improvement Learning Platform',
            'Family Services Case Management Dashboard',
        ],
        post: null,
    },
];

export const getService = (slug) => services.find((service) => service.slug === slug);
