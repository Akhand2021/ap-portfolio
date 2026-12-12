import Link from 'next/link';
import { formatDate } from '../lib/posts';

export const PostList = ({ posts, as: Heading = 'h3' }) => (
    <ul className="divide-y divide-line border-y border-line">
        {posts.map(({ slug, title, description, date }) => (
            <li key={slug} className="relative grid gap-2 py-9 md:grid-cols-[12rem_1fr]">
                <time dateTime={date} className="leading-8 text-muted">{formatDate(date)}</time>
                <div className="max-w-3xl">
                    <Heading className="text-2xl leading-tight sm:text-3xl">
                        <Link href={`/blog/${slug}`} className="underline-offset-4 after:absolute after:inset-0 hover:underline">
                            {title}
                        </Link>
                    </Heading>
                    <p className="mt-3 text-lg text-muted">{description}</p>
                </div>
            </li>
        ))}
    </ul>
);
