import { getPost, getPosts } from '../../lib/posts';
import { shareImage, shareImageSize } from '../../lib/shareImage';

export const alt = 'Article by Akhand Pratap Singh, freelance backend developer';
export const size = shareImageSize;
export const contentType = 'image/png';
export const dynamicParams = false;

export const generateStaticParams = () => getPosts().map(({ slug }) => ({ slug }));

export default async function Image({ params }) {
    return shareImage(getPost((await params).slug).title);
}
