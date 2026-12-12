import { ClipboardList, KeyRound, MessagesSquare, MonitorCheck } from 'lucide-react';
import { Container, SectionHeading } from './ui';

const icons = [MessagesSquare, ClipboardList, MonitorCheck, KeyRound];

// A line joins the steps as the page scrolls: downwards on small screens, across on large ones.
// Motion.js draws it and lights each step as the line reaches it.
export const Process = ({ steps }) => (
    <section id="process" className="bg-panel py-24 sm:py-32">
        <Container>
            <SectionHeading title="How a project runs">You know what you will have in your hands after every step.</SectionHeading>
            <div className="relative mt-12 sm:mt-16">
                <span aria-hidden="true" data-line="y" className="absolute top-7 bottom-24 left-6.5 w-1 origin-top rounded-full bg-marigold lg:hidden" />
                <span aria-hidden="true" data-line="x" className="absolute top-6.5 right-[calc(25%-3rem)] left-7 hidden h-1 origin-left rounded-full bg-marigold lg:block" />
                <ol className="relative grid gap-6 lg:grid-cols-4 lg:gap-5">
                    {steps.map(({ title, description, result }, index) => {
                        const Icon = icons[index];
                        return (
                            // The last step hides the rest of the line, so the line ends at its number
                            <li key={title} className="grid last:max-lg:bg-panel grid-cols-[3.5rem_1fr] gap-x-4 lg:flex lg:flex-col lg:gap-6">
                                <span data-stop aria-hidden="true" className="flex size-14 items-center justify-center rounded-full bg-marigold font-display text-2xl font-extrabold">
                                    {index + 1}
                                </span>
                                <div className="flex grow flex-col overflow-hidden rounded-4xl bg-ground">
                                    <div className="p-6 sm:p-7">
                                        <h3 className="text-2xl leading-tight">{title}</h3>
                                        <p className="mt-3 text-lg leading-snug text-muted">{description}</p>
                                    </div>
                                    <div className="mt-auto flex items-center gap-4 bg-mint px-6 py-5 text-ink sm:px-7 lg:min-h-32">
                                        <Icon aria-hidden="true" className="size-8 shrink-0" strokeWidth={1.75} />
                                        <p className="leading-snug"><span className="block text-sm">You get</span><span className="font-bold">{result}</span></p>
                                    </div>
                                </div>
                            </li>
                        );
                    })}
                </ol>
            </div>
        </Container>
    </section>
);
