import { Contact } from '../components/Contact';
import { PostList } from '../components/PostList';
import { Container, PageHero } from '../components/ui';
import { getPosts } from '../lib/posts';

export const metadata = {
    title: 'Blog: Laravel, Payments & APIs',
    description: 'Practical fixes for Laravel, Razorpay, Stripe and slow APIs, written by a freelance backend developer.',
    alternates: { canonical: '/blog' },
};

export default function Blog() {
    return (
        <>
            <PageHero title="Blog">
                <p className="mt-5 max-w-2xl text-lg font-medium sm:text-xl">
                    Practical fixes for Laravel, payment webhooks and slow APIs.
                </p>
            </PageHero>
            <Container className="py-16 sm:py-24">
                <PostList posts={getPosts()} as="h2" />
            </Container>
            <Contact />
        </>
    );
}
