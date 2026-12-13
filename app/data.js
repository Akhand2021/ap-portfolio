import Select from './assets/projects/select-tech.png';
import Talon from './assets/projects/talon-lodge.png';
import Driving from './assets/projects/driving-school.png';
import Simon from './assets/projects/simon.png';
import BorrowedLuxeHire from './assets/projects/borrowed_luxe_hire.png';
import Mandaean from './assets/projects/mandean.png';
import Shipment from './assets/projects/shipment-console.png';
import AhhhMassage from './assets/projects/ahhh-massage.png';
import Stl from './assets/projects/stl-portal.png';

export const projects = [
    {
        title: 'Borrowed Luxe Hire',
        description: 'A fashion rental store in Australia. I made the system behind it more reliable, so the team handles orders and stock with less effort.',
        technologies: ['Shopify', 'Laravel', 'PHP', 'Liquid'],
        link: 'https://www.borrowedluxehire.com.au/',
        imageUrl: BorrowedLuxeHire,
    },
    {
        title: 'Talon Lodge Booking System',
        description: 'A lodge where guests book rooms and spa services. Bookings used to be handled by hand. Now guests book quickly online, even in busy periods.',
        technologies: ['PHP', 'Smarty'],
        link: 'https://www.talonlodge.com/',
        imageUrl: Talon,
    },
    {
        title: 'Shipment Management Console',
        description: 'For a company that ships with FedEx, UPS and USPS. Staff work out shipping prices, manage inbound and outbound shipments and handle the emails about them in one place.',
        technologies: ['React', 'Node.js', 'MySQL'],
        link: 'https://ship.aarfid.com/',
        imageUrl: Shipment,
    },
    {
        title: 'Ahhh Massage Wellness Platform',
        description: 'Companies book massage and therapy sessions for their employees. Therapists take the jobs, complete them and get paid.',
        technologies: ['React', 'Laravel', 'MySQL', 'WordPress'],
        link: 'https://www.ahhhmassage.com/',
        imageUrl: AhhhMassage,
    },
    {
        title: 'Cyber Security Training Platform',
        description: 'Online security training. Staff no longer manage every learner by hand, so courses reach students faster.',
        technologies: ['React', 'Laravel', 'MySQL'],
        link: 'https://portal.selecttechinc.com/',
        imageUrl: Select,
    },
    {
        title: 'Driver Improvement Learning Platform',
        description: 'An online driving school. I built enrolment and progress tracking, so the business can run large classes with fewer support requests.',
        technologies: ['Laravel', 'MySQL', 'JavaScript'],
        link: 'https://1stopdrivingschools.com/',
        imageUrl: Driving,
    },
    {
        title: 'STL Order Portal',
        description: 'For a maker of custom labels and coated materials. The admin team manages users and follows every customer order from one portal.',
        technologies: ['Laravel', 'Bootstrap'],
        link: 'https://portal.stlinc.com/',
        imageUrl: Stl,
    },
    {
        title: 'Family Services Case Management Dashboard',
        description: 'For a family services team working from different places. Everyone follows each case on one shared screen, with fewer delays.',
        technologies: ['React', 'Node.js', 'MySQL', 'Azure'],
        link: 'https://simone3.cfs-nyc.com/',
        imageUrl: Simon,
    },
    {
        title: 'Mandaean App and Admin Panel',
        description: 'The system behind a mobile app, with an admin panel that makes updating the app’s content quick and simple.',
        technologies: ['Laravel', 'PHP'],
        link: 'https://admin.mandaeanapp.com.au/',
        imageUrl: Mandaean,
    },
];

export const workingTogether = [
    {
        title: 'Clear milestones',
        description: 'You always know what is done, what is next and what is blocked.',
    },
    {
        title: 'Easy to build on',
        description: 'Tidy work that another developer can pick up later, without starting again.',
    },
    {
        title: 'Business first',
        description: 'I put effort where it improves speed, reliability or revenue, not into features nobody asked for.',
    },
];

export const processSteps = [
    {
        title: 'Understand the problem',
        description: 'We start with your business goal, what is in the way and what you already use.',
        result: 'The problem, written down in plain words',
    },
    {
        title: 'Plan the solution',
        description: 'You get a practical plan of what will be built, how long it takes and what comes first.',
        result: 'A written plan with dates',
    },
    {
        title: 'Build and test',
        description: 'I build in small steps and test each one before your customers see it.',
        result: 'A test version you can try yourself',
    },
    {
        title: 'Deliver and hand over',
        description: 'I put it live, show you how it works, and can stay on for the next round of changes.',
        result: 'A working system and a walkthrough',
    },
];

// Answered on the home page, just before the contact form.
export const questions = [
    {
        question: 'How much will it cost?',
        answer: 'It depends on what you need, so I ask a few questions before giving a number. You get a written plan with the price and the dates, and you decide after reading it. If you have a budget in mind, tell me and I will say what fits.',
    },
    {
        question: 'How long does it take?',
        answer: 'A small fix and a full booking system are very different jobs. The plan gives you dates, and bigger work is split into parts so you can start using the first one early.',
    },
    {
        question: 'I already have a website. Can you work on that?',
        answer: 'Yes. I study what you have first, then fix it or add to it without breaking what already works. Older PHP websites are fine too.',
    },
    {
        question: 'I am not technical. Is that a problem?',
        answer: 'No. Tell me what goes wrong or what takes too long, in your own words. I will explain the plan the same way.',
    },
    {
        question: 'I am not in Lucknow. Can we still work together?',
        answer: 'Yes. I work online, and the projects above include businesses in Australia and the United States. We talk by email or on a call.',
    },
    {
        question: 'What happens after it goes live?',
        answer: 'I show you and your team how everything works. I can also stay on for fixes and the next round of changes.',
    },
];

const EXPERIENCE_START_YEAR = 2022;

export const yearsOfExperience = () => Math.max(1, new Date().getFullYear() - EXPERIENCE_START_YEAR);

// The choices in the contact form.
export const enquiryTopics = ['Website', 'Online shop', 'Booking system', 'Payments', 'Fix a problem', 'Something else'];

export const metaData = {
    title: 'Akhand Pratap Singh',
    email: 'thetechguy.builds@gmail.com',
    phone: '+91 6306045243',
    location: 'Lucknow, India',
    description: 'Backend Developer',
    github: 'https://github.com/Akhand2021',
    linkedin: 'https://www.linkedin.com/in/apsinghdev/'
}

export const callLink = `tel:${metaData.phone.replace(/[^+\d]/g, '')}`;
