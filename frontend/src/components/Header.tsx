"use client";

import Link from "next/link";
import { useState } from "react";
import { HiOutlineShoppingCart, HiOutlineMenu, HiOutlineX } from "react-icons/hi";
import { BsBuildings } from "react-icons/bs";
import { useWeb3 } from "@/context/Web3Context";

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
    const { connectWallet, currentAccount, disconnect } = useWeb3();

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
                        {currentAccount ? (
                            <div className="flex items-center gap-2">
                                <span className="text-sm font-medium text-[#1E3A5F] px-4 py-2 bg-gray-50 rounded-lg">
                                    {currentAccount.slice(0, 6)}...{currentAccount.slice(38)}
                                </span>
                                <button
                                    onClick={() => disconnect()}
                                    className="text-sm text-red-500 hover:text-red-700 font-medium"
                                >
                                    Logout
                                </button>
                            </div>
                        ) : (
                            <div className="flex items-center gap-4">
                                <Link
                                    href="/signin"
                                    className="text-sm font-medium text-gray-600 hover:text-[#1E3A5F] transition-colors"
                                >
                                    Sign In
                                </Link>
                                <Link
                                    href="/signup"
                                    className="text-sm font-medium text-gray-600 hover:text-[#1E3A5F] transition-colors"
                                >
                                    Sign Up
                                </Link>
                            </div>
                        )}

                        {currentAccount && (
                            <Link
                                href="/create-listing"
                                className="btn btn-primary text-sm px-4 py-2 bg-[#1E3A5F] text-white rounded-lg hover:bg-[#1a3354] transition-colors"
                            >
                                Create A Listing
                            </Link>
                        )}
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
                                {currentAccount ? (
                                    <div className="flex flex-col gap-2 items-center">
                                        <span className="text-sm font-medium text-[#1E3A5F] text-center">
                                            {currentAccount.slice(0, 6)}...{currentAccount.slice(38)}
                                        </span>
                                        <button
                                            onClick={() => {
                                                disconnect();
                                                setIsMobileMenuOpen(false);
                                            }}
                                            className="text-sm text-red-500 font-medium"
                                        >
                                            Logout
                                        </button>
                                    </div>
                                ) : (
                                    <div className="flex flex-col gap-3">
                                        <Link
                                            href="/signin"
                                            className="text-sm font-medium text-gray-600 hover:text-[#1E3A5F] transition-colors text-center"
                                            onClick={() => setIsMobileMenuOpen(false)}
                                        >
                                            Sign In
                                        </Link>
                                        <Link
                                            href="/signup"
                                            className="text-sm font-medium text-gray-600 hover:text-[#1E3A5F] transition-colors text-center"
                                            onClick={() => setIsMobileMenuOpen(false)}
                                        >
                                            Sign Up
                                        </Link>
                                    </div>
                                )}
                                {currentAccount && (
                                    <Link
                                        href="/create-listing"
                                        className="btn btn-primary text-sm w-full text-center px-4 py-2 bg-[#1E3A5F] text-white rounded-lg hover:bg-[#1a3354] transition-colors"
                                        onClick={() => setIsMobileMenuOpen(false)}
                                    >
                                        Create A Listing
                                    </Link>
                                )}
                            </div>
                        </nav>
                    </div>
                )}
            </div>
        </header>
    );
}
