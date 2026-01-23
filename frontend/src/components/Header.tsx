"use client";

import Link from "next/link";
import { useState } from "react";
import { HiOutlineShoppingCart, HiOutlineMenu, HiOutlineX } from "react-icons/hi";
import { BsBuildings } from "react-icons/bs";

const navLinks = [
    { name: "Home", href: "/" },
    { name: "Listing", href: "/listing" },
    { name: "Contact", href: "/contact" },
    { name: "Agents", href: "/agents" },
    { name: "About", href: "/about" },
    { name: "Blog", href: "/blog" },
];

export default function Header() {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    return (
        <header className="sticky top-0 z-50 bg-white border-b border-gray-100">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    {/* Logo */}
                    <Link href="/" className="flex items-center gap-2">
                        <BsBuildings className="w-8 h-8 text-[#1E3A5F]" />
                        <span className="text-xl font-bold text-[#1E3A5F]">RealPro</span>
                    </Link>

                    {/* Desktop Navigation */}
                    <nav className="hidden md:flex items-center gap-8">
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                href={link.href}
                                className="text-sm font-medium text-gray-600 hover:text-[#1E3A5F] transition-colors"
                            >
                                {link.name}
                            </Link>
                        ))}
                    </nav>

                    {/* Right Section */}
                    <div className="hidden md:flex items-center gap-4">
                        <Link
                            href="/signup"
                            className="text-sm font-medium text-gray-600 hover:text-[#1E3A5F] transition-colors"
                        >
                            Sign Up
                        </Link>
                        <Link
                            href="/listing/create"
                            className="btn btn-primary text-sm"
                        >
                            Create A Listing
                        </Link>
                        <button className="p-2 text-gray-600 hover:text-[#1E3A5F] transition-colors">
                            <HiOutlineShoppingCart className="w-5 h-5" />
                        </button>
                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        className="md:hidden p-2 text-gray-600"
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                    >
                        {isMobileMenuOpen ? (
                            <HiOutlineX className="w-6 h-6" />
                        ) : (
                            <HiOutlineMenu className="w-6 h-6" />
                        )}
                    </button>
                </div>

                {/* Mobile Menu */}
                {isMobileMenuOpen && (
                    <div className="md:hidden py-4 border-t border-gray-100">
                        <nav className="flex flex-col gap-4">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.name}
                                    href={link.href}
                                    className="text-sm font-medium text-gray-600 hover:text-[#1E3A5F] transition-colors"
                                    onClick={() => setIsMobileMenuOpen(false)}
                                >
                                    {link.name}
                                </Link>
                            ))}
                            <div className="pt-4 border-t border-gray-100 flex flex-col gap-3">
                                <Link
                                    href="/signup"
                                    className="text-sm font-medium text-gray-600 hover:text-[#1E3A5F] transition-colors"
                                >
                                    Sign Up
                                </Link>
                                <Link
                                    href="/listing/create"
                                    className="btn btn-primary text-sm w-full"
                                >
                                    Create A Listing
                                </Link>
                            </div>
                        </nav>
                    </div>
                )}
            </div>
        </header>
    );
}
