import { getService, services } from '../../content/services';
import { shareImage, shareImageSize } from '../../lib/shareImage';

export const alt = 'Service by Akhand Pratap Singh, freelance backend developer';
export const size = shareImageSize;
export const contentType = 'image/png';
export const dynamicParams = false;

export const generateStaticParams = () => services.map(({ slug }) => ({ slug }));

export default async function Image({ params }) {
    return shareImage(getService((await params).slug).heading);
}
