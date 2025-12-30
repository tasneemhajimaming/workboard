'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

type NavItem = {
    label: string;
    href: string;
    section?: string;
};

const nav: NavItem[] = [
    { section: 'Menu', label: 'Dashboard', href: '/' },
    { label: 'Inbox', href: '/inbox' },
    { label: 'Calendar', href: '/calendar' },

    { section: 'Team spaces', label: 'Tasks', href: '/tasks' },
    { label: 'Docs', href: '/docs' },
    { label: 'Meeting', href: '/meeting' },

    { section: 'Other', label: 'Settings', href: '/settings' },
    { label: 'Support', href: '/support' },
];

export default function Sidebar() {
    const pathname = usePathname();

    return (
        <aside className="w-72 shrink-0 border-r bg-white">
            {/* Profile */}
            <div className="p-4">
                <div className="flex items-center gap-3 rounded-xl border p-3">
                    <div className="h-10 w-10 rounded-full bg-zinc-200" />
                    <div className="min-w-0">
                        <div className="truncate text-sm font-semibold">Tasneem Hajimaming</div>
                        <div className="truncate text-xs text-zinc-500">tasnimhayimaming@gmail.com</div>
                    </div>
                </div>
            </div>

            {/* Nav */}
            <nav className="px-3 pb-4">
                {nav.map((item) => {
                    const isActive = pathname === item.href;

                    return (
                        <div key={`${item.href}-${item.label}`}>
                            {item.section && (
                                <div className="px-2 pt-4 pb-2 text-xs font-semibold text-zinc-400">
                                    {item.section}
                                </div>
                            )}

                            <Link
                                href={item.href}
                                className={[
                                    'flex items-center gap-2 rounded-lg px-3 py-2 text-sm',
                                    isActive
                                        ? 'bg-zinc-100 text-zinc-900'
                                        : 'text-zinc-600 hover:bg-zinc-50 hover:text-zinc-900',
                                ].join(' ')}
                            >
                                <span className="h-4 w-4 rounded bg-zinc-200" />
                                {item.label}
                            </Link>
                        </div>
                    );
                })}
            </nav>

        </aside>
    );
}
