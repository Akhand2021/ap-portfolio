import Script from 'next/script';
import { siteUrl } from '../site';

const websiteId = process.env.NEXT_PUBLIC_UMAMI_WEBSITE_ID;
const domain = new URL(siteUrl).hostname;

// Counts visits and button presses with Umami. Only the live domain is counted, so previews
// and local work do not change the numbers.
export const Analytics = () => websiteId && (
    <Script
        src="https://cloud.umami.is/script.js"
        data-website-id={websiteId}
        data-domains={`${domain},${domain.replace(/^www\./, '')}`}
    />
);
