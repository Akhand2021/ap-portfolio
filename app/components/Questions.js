import { Plus } from 'lucide-react';
import { Container, SectionHeading } from './ui';

export const Questions = ({ questions }) => (
    <section id="questions" className="py-24 sm:py-32">
        <Container className="grid gap-x-16 gap-y-10 lg:grid-cols-[1fr_1.4fr]">
            <SectionHeading title="Before you message me">What people usually want to know first.</SectionHeading>
            <div data-rise className="divide-y divide-line border-y border-line">
                {questions.map(({ question, answer }) => (
                    <details key={question} className="group">
                        <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-xl font-bold [&::-webkit-details-marker]:hidden">
                            {question}
                            <Plus aria-hidden="true" className="size-6 shrink-0 transition-transform duration-300 group-open:rotate-45" />
                        </summary>
                        <p className="max-w-2xl pb-6 text-lg text-muted">{answer}</p>
                    </details>
                ))}
            </div>
        </Container>
    </section>
);
