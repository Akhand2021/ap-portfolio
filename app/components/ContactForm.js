'use client';

import { useActionState, useEffect, useRef } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { sendEnquiry } from '../lib/sendEnquiry';
import { track } from '../lib/track';

const inputClass = 'mt-1.5 block w-full rounded-2xl border-2 border-line bg-white px-4 py-3 text-base text-ink transition-colors placeholder:text-muted hover:border-muted focus:border-ink aria-invalid:border-bad';

const Field = ({ name, label, hint, error, multiline, ...props }) => {
    const Input = multiline ? 'textarea' : 'input';
    return (
        <div>
            <label htmlFor={`contact-${name}`} className="font-semibold">
                {label} {hint && <span className="font-normal text-muted">{hint}</span>}
            </label>
            <Input
                id={`contact-${name}`}
                name={name}
                className={inputClass}
                aria-invalid={error ? true : undefined}
                aria-describedby={error ? `contact-${name}-error` : undefined}
                {...props}
            />
            {error && <p id={`contact-${name}-error`} className="mt-1.5 text-sm font-medium text-bad">{error}</p>}
        </div>
    );
};

const submit = async (_, formData) => {
    const values = { ...Object.fromEntries(formData), topics: formData.getAll('topic') };
    let result;
    try {
        result = await sendEnquiry(formData);
    } catch {
        // No connection, or the site was updated while this page was open.
        result = { status: 'failed' };
    }
    if (result.status === 'sent') track('Form sent');
    if (result.status === 'failed') track('Form failed');
    return { ...result, values };
};

// `whatsapp` is the chat address. If a message cannot be emailed, the visitor can send the same
// words there, so nothing they typed is lost.
export const ContactForm = ({ whatsapp, topics }) => {
    const [{ status, errors = {}, values = {} }, action, pending] = useActionState(submit, {});
    const form = useRef(null);
    const notice = useRef(null);

    // Takes keyboard and screen reader users to what needs their attention.
    useEffect(() => {
        if (status === 'invalid') form.current?.querySelector('[aria-invalid]')?.focus();
        else notice.current?.focus();
    }, [status, errors]);

    if (status === 'sent') {
        return (
            <div ref={notice} tabIndex={-1} role="status" className="flex h-full min-h-80 flex-col items-center justify-center text-center outline-none">
                <span className="flex size-16 items-center justify-center rounded-full bg-mint"><Check aria-hidden="true" className="size-8" strokeWidth={3} /></span>
                <p className="mt-5 text-2xl font-bold">Thank you, {values.name}</p>
                <p className="mt-2 max-w-sm text-muted">Your message has reached me. I will reply to <span className="inline-block max-w-full break-words">{values.contact}</span>.</p>
            </div>
        );
    }

    const sameMessage = `Hi Akhand, I am ${values.name}. ${values.message}${values.topics?.length ? `\nAbout: ${values.topics.join(', ')}` : ''}${values.budget ? `\nBudget: ${values.budget}` : ''}\nReply to: ${values.contact}`;

    return (
        <form ref={form} action={action} className="space-y-5">
            <fieldset>
                <legend className="font-semibold">What is it about? <span className="font-normal text-muted">(choose any)</span></legend>
                <div className="mt-2.5 flex flex-wrap gap-2">
                    {topics.map((topic) => (
                        <label key={topic} className="inline-flex min-h-11 cursor-pointer items-center rounded-full border-2 border-line bg-white px-4 font-medium text-ink transition-colors hover:border-muted has-checked:border-ink has-checked:bg-marigold has-focus-visible:outline-3 has-focus-visible:outline-offset-2">
                            <input type="checkbox" name="topic" value={topic} defaultChecked={values.topics?.includes(topic)} className="sr-only" />
                            {topic}
                        </label>
                    ))}
                </div>
            </fieldset>
            <div className="grid gap-5 sm:grid-cols-2">
                <Field name="name" label="Your name" autoComplete="name" required maxLength={100} defaultValue={values.name} error={errors.name} />
                <Field name="contact" label="Email or phone number" autoComplete="email" required maxLength={150} defaultValue={values.contact} error={errors.contact} />
            </div>
            <Field name="message" label="Tell me a little more" multiline rows={3} maxLength={4000} defaultValue={values.message} error={errors.message} />
            <Field name="budget" label="Budget" hint="(optional)" autoComplete="off" maxLength={100} defaultValue={values.budget} />
            <div aria-hidden="true" className="absolute -left-[999rem]">
                <label htmlFor="contact-fax">Leave this empty</label>
                <input id="contact-fax" name="fax" tabIndex={-1} autoComplete="off" />
            </div>

            {status === 'failed' && (
                <div ref={notice} tabIndex={-1} role="alert" className="rounded-2xl bg-coral p-4 font-medium text-ink outline-none">
                    Your message could not be sent from here.{' '}
                    <a
                        href={`${whatsapp}?text=${encodeURIComponent(sameMessage)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        data-umami-event="WhatsApp"
                        data-umami-event-place="Form"
                        className="font-bold underline underline-offset-4"
                    >
                        Send the same message on WhatsApp
                    </a>
                </div>
            )}

            <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                <button
                    type="submit"
                    disabled={pending}
                    className="inline-flex min-h-13 shrink-0 cursor-pointer items-center justify-center gap-2 rounded-full bg-action px-7 py-3 font-semibold text-on-action transition-transform duration-300 ease-out-strong hover:scale-105 active:scale-95 disabled:pointer-events-none disabled:opacity-70"
                >
                    {pending ? 'Sending…' : <>Send message <ArrowRight aria-hidden="true" className="size-5" /></>}
                </button>
                <p className="text-sm text-muted">I only use these details to reply to you.</p>
            </div>
        </form>
    );
};
