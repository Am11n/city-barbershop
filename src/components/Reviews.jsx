import { useEffect, useState } from 'react';
import { Star } from 'lucide-react';
import { useLang } from '../i18n/LanguageContext';
import { google } from '../data/team';
import { featuredReviews } from '../data/reviews';

// Live Google reviews via /api/reviews (Vercel function). If the API is not
// configured, the section shows three curated reviews (src/data/reviews.js).
function useGoogleReviews(lang) {
    const [data, setData] = useState(null);
    useEffect(() => {
        let alive = true;
        fetch(`/api/reviews?lang=${lang}`)
            .then((r) => (r.ok ? r.json() : null))
            .then((d) => alive && setData(d && Array.isArray(d.reviews) ? d : null))
            .catch(() => alive && setData(null));
        return () => { alive = false; };
    }, [lang]);
    return data;
}

function Stars({ value, className = 'h-4 w-4' }) {
    return (
        <span className="flex gap-0.5" aria-label={`${value} / 5`}>
            {[1, 2, 3, 4, 5].map((i) => (
                <Star key={i} className={`${className} ${i <= Math.round(value) ? 'fill-amber-400 text-amber-400' : 'text-white/20'}`} />
            ))}
        </span>
    );
}

function GoogleG() {
    return (
        <svg viewBox="0 0 48 48" className="h-4 w-4" aria-hidden="true">
            <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z" />
            <path fill="#FF3D00" d="m6.3 14.7 6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z" />
            <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-7.9l-6.5 5C9.5 39.6 16.2 44 24 44z" />
            <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z" />
        </svg>
    );
}

export default function Reviews() {
    const { t, lang, L } = useLang();
    const live = useGoogleReviews(lang);

    const url = live?.url ?? google.mapsUrl;
    // Live reviews when the Places API is configured, otherwise three curated ones.
    const reviews = (live?.reviews?.length ? live.reviews : featuredReviews.map((r) => ({ ...r, when: L(r.when) }))).slice(0, 3);

    return (
        <section id="anmeldelser" className="relative overflow-hidden pb-24 pt-16 sm:pb-32 sm:pt-20">
            <div className="container-x">
                <h2 className="font-display text-5xl uppercase leading-[0.9] sm:text-7xl">{t('reviews.title')}</h2>

                {reviews.length > 0 && (
                    <div className="mt-14 grid gap-x-10 gap-y-12 md:grid-cols-3">
                        {reviews.map((r, i) => (
                            <a
                                key={`${r.author}-${i}`}
                                href={r.url ?? url}
                                target="_blank"
                                rel="noreferrer"
                                aria-label={`${t('reviews.readOn')}: ${r.author}`}
                                className="flex flex-col border-t border-white/10 pt-6"
                            >
                                <div className="flex items-center justify-between">
                                    <Stars value={r.rating} />
                                    <span className="text-xs text-mute">{r.when}</span>
                                </div>
                                <blockquote className="mt-4 flex-1 text-soft [display:-webkit-box] [-webkit-line-clamp:7] [-webkit-box-orient:vertical] overflow-hidden">
                                    “{r.text}”
                                </blockquote>
                                <div className="mt-5 flex items-center gap-3">
                                    {r.photo ? (
                                        <img src={r.photo} alt="" referrerPolicy="no-referrer" className="h-9 w-9 rounded-full object-cover" />
                                    ) : (
                                        <span className="grid h-9 w-9 place-items-center rounded-full bg-pole font-semibold text-ink">{r.author[0]}</span>
                                    )}
                                    <span className="min-w-0 truncate font-semibold">{r.author}</span>
                                </div>
                            </a>
                        ))}
                    </div>
                )}

                <div className="mt-10 flex flex-wrap items-center gap-3">
                    <a href={url} target="_blank" rel="noreferrer" className="btn-ghost">
                        <GoogleG /> {t('reviews.seeAll')}
                    </a>
                </div>
            </div>
        </section>
    );
}
