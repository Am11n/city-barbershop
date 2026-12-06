import { Facebook, Instagram } from 'lucide-react';
import { facebookUrl, instagramUrl } from '../data/team';

// Brand colour on hover so the icons read as Instagram and Facebook
const social = [
    { href: instagramUrl, label: 'City Barbershop på Instagram', Icon: Instagram, hover: 'hover:text-[#E4405F]' },
    { href: facebookUrl, label: 'City Barbershop på Facebook', Icon: Facebook, hover: 'hover:text-[#1877F2]' },
];

// Slim footer that continues the "Finn oss" section (same background).
export default function Footer() {
    return (
        <footer className="bg-coal pb-28 sm:pb-10">
            <div className="container-x flex flex-col justify-between gap-6 border-t border-white/10 pt-8 text-sm text-mute sm:flex-row sm:items-center">
                <div className="flex items-center gap-3">
                    <img src="/logo-256.webp" alt="" className="h-10 w-10 rounded-full object-cover" />
                    {/* Two short lines so it never wraps mid-address on a phone */}
                    <div className="leading-snug">
                        <p className="text-soft">© {new Date().getFullYear()} City Barbershop</p>
                        <p>Tollbugata 14, 3044 Drammen</p>
                    </div>
                </div>

                {/* Phone: icons left, credit right on one row. Desktop: all on the right, clear of the scroll pole. */}
                <div className="flex items-center justify-between gap-5 sm:justify-end sm:pr-3">
                    <div className="flex items-center gap-3">
                        {social.map(({ href, label, Icon, hover }) => (
                            <a
                                key={href}
                                href={href}
                                target="_blank"
                                rel="noreferrer"
                                aria-label={label}
                                title={label}
                                className={`grid h-10 w-10 place-items-center rounded-lg border border-white/10 text-soft transition-colors hover:border-white/25 ${hover}`}
                            >
                                <Icon className="h-4 w-4" />
                            </a>
                        ))}
                    </div>

                    <span className="hidden h-6 w-px bg-white/10 sm:block" aria-hidden="true" />

                    <a
                        href="https://fikir.no"
                        target="_blank"
                        rel="noopener"
                        className="group inline-flex items-center gap-3 text-xs text-mute transition-colors hover:text-bone"
                    >
                        Developed by
                        <img
                            src="/images/fikir-logo.webp"
                            alt="Fikir"
                            width="83"
                            height="72"
                            loading="lazy"
                            className="h-8 w-auto opacity-90 transition-opacity group-hover:opacity-100"
                        />
                    </a>
                </div>
            </div>
        </footer>
    );
}
