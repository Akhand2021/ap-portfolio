'use server';

import { enquiryTopics, metaData } from '../data';

const LIMITS = { name: 100, contact: 150, budget: 100, message: 4000 };

const isEmail = (text) => /^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]+$/.test(text);
const isPhone = (text) => /^[+\d\s().-]+$/.test(text) && text.replace(/\D/g, '').length >= 8;

// Emails a contact form message to the site owner through Resend. Returns a status the form
// can show: 'sent', 'invalid' with an error for each field, or 'failed'.
export async function sendEnquiry(formData) {
    const field = (name) => String(formData.get(name) ?? '').trim().slice(0, LIMITS[name]);
    const name = field('name').replace(/\s+/g, ' ');
    const contact = field('contact');
    const budget = field('budget');
    const message = field('message');
    const topics = enquiryTopics.filter((topic) => formData.getAll('topic').includes(topic)).join(', ');

    const errors = {};
    if (!name) errors.name = 'Please add your name.';
    if (!isEmail(contact) && !isPhone(contact)) errors.contact = 'Please check this. I need a full email address or phone number to reply.';
    if (!message && !topics) errors.message = 'Please choose a topic above or write a line about what you need.';
    if (Object.keys(errors).length) return { status: 'invalid', errors };

    // People never see this field, so only automated spam fills it in.
    if (formData.get('fax')) return { status: 'failed' };

    const key = process.env.RESEND_API_KEY;
    if (!key) {
        console.error('Contact form: RESEND_API_KEY is not set, so the message was not sent.');
        return { status: 'failed' };
    }

    try {
        const response = await fetch('https://api.resend.com/emails', {
            method: 'POST',
            headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
            body: JSON.stringify({
                from: process.env.CONTACT_FROM || 'Website <onboarding@resend.dev>',
                to: [process.env.CONTACT_TO || metaData.email],
                subject: `New enquiry from ${name}${topics && `: ${topics}`}`,
                text: `Name: ${name}\nReply to: ${contact}\nAbout: ${topics || 'Not given'}\nBudget: ${budget || 'Not given'}\n\n${message}`.trim(),
                ...(isEmail(contact) && { reply_to: contact }),
            }),
            signal: AbortSignal.timeout(8000),
        });
        if (response.ok) return { status: 'sent' };
        console.error('Contact form: Resend answered', response.status, await response.text());
    } catch (error) {
        console.error('Contact form: could not reach Resend.', error.name);
    }
    return { status: 'failed' };
}
