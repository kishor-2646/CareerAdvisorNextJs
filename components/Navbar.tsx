// Navbar.tsx
"use client"
import React from 'react';
import Link from 'next/link'; // Next.js Link

interface NavItem {
    label: string;
    path: string;
}

const navItems: NavItem[] = [
    { label: 'Home', path: '/home' },
    { label: 'Assessment', path: '/assessment' },
    { label: 'Profile', path: '/profile' },
    { label: 'Colleges', path: '/colleges' },
];

const Navbar: React.FC = () => {
    return (
        <nav className="w-full fixed top-0 left-0 z-50 bg-gradient-to-br from-[#0d47a1] via-[#1976d2] to-[#2196f3] text-white px-6 py-4 flex items-center justify-between shadow-lg">
            {/* Logo & Title */}
            <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-white text-blue-600 rounded-full flex items-center justify-center font-bold">
                    J&K
                </div>
                <div>
                    <div className="font-semibold text-lg">Career & Education Advisor</div>
                    <div className="text-sm">Government of Jammu & Kashmir</div>
                </div>
            </div>

            {/* Navigation Links */}
            <div className="flex items-center space-x-6">
                {navItems.map((item) => (
                    <Link
                        key={item.path}
                        href={item.path} // Next.js uses href
                        className="hover:underline"
                    >
                        {item.label}
                    </Link>
                ))}

                {/* Logout Link */}
                <Link
                    href="/logout"
                    className="bg-red-500 hover:bg-blue-700 px-4 py-1 rounded transition"
                >
                    Logout
                </Link>
            </div>
        </nav>
    );
};


export default Navbar;
