import { shareImage, shareImageSize } from './lib/shareImage';

export const alt = 'Akhand Pratap Singh, freelance Laravel and Node.js developer';
export const size = shareImageSize;
export const contentType = 'image/png';

export default function Image() {
    return shareImage('I build the software that runs your business');
}
