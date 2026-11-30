"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";

const COL1_LINKS = [
    { label: "About", href: "/about" },
    { label: "Team", href: "/team" },
    { label: "Article", href: "/articles" },
    { label: "Folklore", href: "/folklore" },
    { label: "Fiction", href: "/fiction" },
    { label: "Webzine", href: "/webzine" },
];

const COL2_LINKS = [
    { label: "Submissions", href: "/submissions" },
    { label: "Guidelines", href: "/guidelines" },
    { label: "Privacy and Policy", href: "/privacy-policy.pdf" },
    { label: "Contact", href: "/contact" },
];

const SOCIAL_LINKS = [
    {
        label: "Instagram",
        href: "https://www.instagram.com/thwaracollective",
        icon: <path d="M12 2.2c3.2 0 3.6 0 4.8.1 1.2.1 1.8.2 2.2.4.6.2 1 .5 1.4.9.4.4.7.8.9 1.4.2.4.4 1 .4 2.2.1 1.3.1 1.6.1 4.8s0 3.6-.1 4.8c-.1 1.2-.2 1.8-.4 2.2-.2.6-.5 1-.9 1.4-.4.4-.8.7-1.4.9-.4.2-1 .4-2.2.4-1.3.1-1.6.1-4.8.1s-3.6 0-4.8-.1c-1.2-.1-1.8-.2-2.2-.4-.6-.2-1-.5-1.4-.9-.4-.4-.7-.8-.9-1.4-.2-.4-.4-1-.4-2.2C2.2 15.6 2.2 15.2 2.2 12s0-3.6.1-4.8c.1-1.2.2-1.8.4-2.2.2-.6.5-1 .9-1.4.4-.4.8-.7 1.4-.9.4-.2 1-.4 2.2-.4C8.4 2.2 8.8 2.2 12 2.2zm0 4.9a4.9 4.9 0 1 0 0 9.8 4.9 4.9 0 0 0 0-9.8zm0 8.1a3.2 3.2 0 1 1 0-6.4 3.2 3.2 0 0 1 0 6.4zm5.1-9.4a1.15 1.15 0 1 0 0 2.3 1.15 1.15 0 0 0 0-2.3z" />,
    },
    {
        label: "Spotify",
        href: "https://open.spotify.com/user/31jjpnvtotierqf42ojbf5pjchiy",
        icon: <path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm4.6 14.4a.62.62 0 0 1-.86.2c-2.35-1.43-5.3-1.76-8.79-.96a.62.62 0 1 1-.28-1.21c3.81-.87 7.09-.5 9.72 1.1.3.18.39.57.21.87zm1.22-2.73a.78.78 0 0 1-1.07.26c-2.69-1.65-6.79-2.13-9.97-1.17a.78.78 0 1 1-.45-1.49c3.63-1.1 8.15-.57 11.24 1.33.37.22.48.7.25 1.07zm.1-2.84C14.7 8.92 9.37 8.74 6.29 9.68a.94.94 0 1 1-.55-1.79c3.54-1.07 9.42-.87 13.13 1.34a.94.94 0 0 1-.95 1.6z" />,
    },
    {
        label: "Facebook",
        href: "https://www.facebook.com/share/1DjTJ7evsA/",
        icon: <path d="M22 12a10 10 0 1 0-11.56 9.88v-6.99H7.9V12h2.54V9.8c0-2.5 1.49-3.89 3.78-3.89 1.09 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56V12h2.78l-.44 2.89h-2.34v6.99A10 10 0 0 0 22 12z" />,
    },
    {
        label: "Email",
        href: "mailto:thwaracollective@gmail.com",
        icon: <path d="M20 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2zm0 4.2-8 5-8-5V6l8 5 8-5v2.2z" />,
    },
];

export default function Footer() {
    const pathname = usePathname();

    // Hide Footer on all admin routes
    if (pathname?.startsWith("/admin")) {
        return null;
    }

    return (
        <footer className="bg-white w-full border-t-4 border-(--color-brand-border) p-4">
            <div className="max-w-350 mx-auto border-4 border-(--color-brand-border) rounded-md p-6 sm:p-8">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-8">

                    {/* Brand Info & Logos */}
                    <div className="flex flex-col gap-4">
                        <Link href="/" className="inline-block outline-none">
                            <Image
                                src="/image.png"
                                alt="THWARA Logo"
                                width={120}
                                height={40}
                                className="h-8 w-auto object-contain"
                            />
                        </Link>
                        <p className="text-sm font-bold text-black max-w-62.5">
                            Think, Write, Reimagine all.
                        </p>
                    </div>

                    {/* Column 1 Links */}
                    <div className="flex flex-col gap-4">
                        <h3 className="text-lg font-bold text-black uppercase underline decoration-(--color-brand-red) underline-offset-4">Explore</h3>
                        <ul className="flex flex-col gap-2 mt-2">
                            {COL1_LINKS.map((link) => (
                                <li key={link.label}>
                                    <Link
                                        href={link.href}
                                        className="text-sm font-bold text-black hover:text-(--color-brand-red) transition-colors flex items-center gap-2 group"
                                    >
                                        <span className="text-(--color-brand-red) opacity-0 group-hover:opacity-100 transition-opacity">→</span>
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Column 2 Links */}
                    <div className="flex flex-col gap-4">
                        <h3 className="text-lg font-bold text-black uppercase underline decoration-(--color-brand-red) underline-offset-4">Information</h3>
                        <ul className="flex flex-col gap-2 mt-2">
                            {COL2_LINKS.map((link) => (
                                <li key={link.label}>
                                    <Link
                                        href={link.href}
                                        className="text-sm font-bold text-black hover:text-(--color-brand-red) transition-colors flex items-center gap-2 group"
                                    >
                                        <span className="text-(--color-brand-red) opacity-0 group-hover:opacity-100 transition-opacity">→</span>
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Connect & Region */}
                    <div className="flex flex-col gap-6">
                        <h3 className="text-lg font-bold text-black uppercase">Follow Us</h3>
                        <div className="flex gap-4 flex-wrap">
                            {SOCIAL_LINKS.map(({ label, href, icon }) => (
                                <a
                                    key={label}
                                    href={href}
                                    target={href.startsWith("mailto:") ? undefined : "_blank"}
                                    rel="noopener noreferrer"
                                    aria-label={label}
                                    title={label}
                                    className="w-9 h-9 rounded-full border-2 border-(--color-brand-border) flex items-center justify-center text-(--color-brand-red) hover:bg-(--color-brand-red) hover:text-white transition-colors"
                                >
                                    <svg viewBox="0 0 24 24" className="w-4 h-4" fill="currentColor" aria-hidden="true">{icon}</svg>
                                </a>
                            ))}
                        </div>
                        <a href="mailto:thwaracollective@gmail.com" className="text-sm font-bold text-black hover:text-(--color-brand-red) transition-colors break-all">
                            thwaracollective@gmail.com
                        </a>
                    </div>

                </div>
            </div>

            <div className="max-w-350 mx-auto mt-4 text-center">
                <p className="text-xs font-bold text-black">© {new Date().getFullYear()} THWARA. ALL RIGHTS RESERVED.</p>
            </div>
        </footer>
    );
}
