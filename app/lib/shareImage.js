import fs from 'node:fs';
import path from 'node:path';
import { ImageResponse } from 'next/og';
import { siteName } from '../site';

export const shareImageSize = { width: 1200, height: 630 };

// The picture shown when a page is shared on WhatsApp, LinkedIn and similar apps.
export function shareImage(title) {
    const logo = fs.readFileSync(path.join(process.cwd(), 'app/apple-icon.png')).toString('base64');
    return new ImageResponse(
        (
            <div
                style={{
                    width: '100%',
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    padding: 72,
                    color: '#10282a',
                    background: '#f2a71b',
                }}
            >
                <div style={{ fontSize: 80, lineHeight: 1.08 }}>{title}</div>
                <div style={{ display: 'flex', alignItems: 'center' }}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={`data:image/png;base64,${logo}`} alt="" width={120} height={120} style={{ borderRadius: 60 }} />
                    <div style={{ display: 'flex', flexDirection: 'column', marginLeft: 28, fontSize: 34 }}>
                        <div>{siteName}</div>
                        <div style={{ opacity: 0.8 }}>apsinghdev.in</div>
                    </div>
                </div>
            </div>
        ),
        shareImageSize
    );
}
