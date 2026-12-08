import { useEffect } from 'react';
import githubMark from '../assets/github.svg?raw';

export const MAX_REVIEW_BADGE_COUNT = 99;

export function useReviewFavicon(count: number) {
    useEffect(() => {
        const icon = document.querySelector<HTMLLinkElement>('link[rel="icon"]');
        if (!icon || count === 0) return;

        const plainIcon = icon.href;
        const label = count > MAX_REVIEW_BADGE_COUNT ? `${MAX_REVIEW_BADGE_COUNT}+` : String(count);
        const badge = count < 10
            ? { width: 20, height: 24, fontSize: 28, baseline: 30 }
            : { width: 5 + 9 * label.length, height: 19, fontSize: 17, baseline: 28.5 };
        const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32">
            ${githubMark}
            <rect x="${32 - badge.width}" y="${32 - badge.height}" width="${badge.width}" height="${badge.height}" rx="5" fill="#bd5656"/>
            <text x="${32 - badge.width / 2}" y="${badge.baseline}" text-anchor="middle" fill="#fff"
                  font-family="Arial, sans-serif" font-size="${badge.fontSize}" font-weight="bold">${label}</text>
        </svg>`;
        icon.href = `data:image/svg+xml,${encodeURIComponent(svg)}`;
        return () => { icon.href = plainIcon; };
    }, [count]);
}
