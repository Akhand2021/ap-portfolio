import { ButtonLink, PageHero } from './components/ui';

export const metadata = { title: 'Page not found' };

export default function NotFound() {
    return (
        <PageHero title="This page does not exist">
            <p className="mt-5 max-w-xl text-lg font-medium">
                The link may be old or mistyped. You can find services, work and contact details on the home page.
            </p>
            <ButtonLink href="/" className="mt-8">Go to the home page</ButtonLink>
        </PageHero>
    );
}
