import Link from "next/link";
import { BsBuildings } from "react-icons/bs";
import { FaTwitter, FaFacebookF, FaInstagram, FaYoutube } from "react-icons/fa";
import { HiOutlineLocationMarker, HiOutlinePhone, HiOutlineMail } from "react-icons/hi";

const exploreLinks = [
    { name: "About Us", href: "/about" },
    { name: "Our Projects", href: "/projects" },
    { name: "Pricing", href: "/pricing" },
    { name: "Testimonial", href: "/testimonials" },
    { name: "Appointment", href: "/appointment" },
];

const quickLinks = [
    { name: "Services", href: "/services" },
    { name: "Contact", href: "/contact" },
    { name: "Blog", href: "/blog" },
    { name: "Home Buying", href: "/home-buying" },
    { name: "Home Selling", href: "/home-selling" },
    { name: "Real Estate", href: "/real-estate" },
];

const legalLinks = [
    { name: "Property on sale", href: "/property-sale" },
    { name: "About Us", href: "/about" },
    { name: "Our Team", href: "/team" },
    { name: "Terms of use", href: "/terms" },
    { name: "Privacy Policy", href: "/privacy" },
];

const socialLinks = [
    { icon: FaTwitter, href: "#", label: "Twitter" },
    { icon: FaFacebookF, href: "#", label: "Facebook" },
    { icon: FaInstagram, href: "#", label: "Instagram" },
    { icon: FaYoutube, href: "#", label: "YouTube" },
];

export default function Footer() {
    return (
        <footer className="bg-white border-t border-gray-200">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
                    {/* Logo & Contact Info */}
                    <div className="lg:col-span-1">
                        <Link href="/" className="flex items-center gap-2 mb-6">
                            <BsBuildings className="w-8 h-8 text-[#1E3A5F]" />
                            <span className="text-xl font-bold text-[#1E3A5F]">RealPro</span>
                        </Link>
                        <div className="space-y-3 text-sm text-gray-600">
                            <div className="flex items-start gap-2">
                                <HiOutlineLocationMarker className="w-5 h-5 text-gray-400 mt-0.5 flex-shrink-0" />
                                <span>3755 St SE Salem, Corner with Sunny Boulevard, 37557, Australia</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <HiOutlinePhone className="w-5 h-5 text-gray-400 flex-shrink-0" />
                                <span>(305) 555-4446</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <HiOutlineMail className="w-5 h-5 text-gray-400 flex-shrink-0" />
                                <span>Youremail@gmail.com</span>
                            </div>
                        </div>
                        <div className="flex gap-3 mt-6">
                            {socialLinks.map((social) => (
                                <a
                                    key={social.label}
                                    href={social.href}
                                    className="w-8 h-8 flex items-center justify-center rounded-full bg-gray-100 text-gray-500 hover:bg-[#1E3A5F] hover:text-white transition-colors"
                                    aria-label={social.label}
                                >
                                    <social.icon className="w-4 h-4" />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Explore Links */}
                    <div>
                        <h3 className="font-semibold text-gray-900 mb-4">Explore</h3>
                        <ul className="space-y-3">
                            {exploreLinks.map((link) => (
                                <li key={link.name}>
                                    <Link
                                        href={link.href}
                                        className="text-sm text-gray-600 hover:text-[#1E3A5F] transition-colors"
                                    >
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="font-semibold text-gray-900 mb-4">Links</h3>
                        <ul className="space-y-3">
                            {quickLinks.map((link) => (
                                <li key={link.name}>
                                    <Link
                                        href={link.href}
                                        className="text-sm text-gray-600 hover:text-[#1E3A5F] transition-colors"
                                    >
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Legal Links */}
                    <div>
                        <h3 className="font-semibold text-gray-900 mb-4">T&C</h3>
                        <ul className="space-y-3">
                            {legalLinks.map((link) => (
                                <li key={link.name}>
                                    <Link
                                        href={link.href}
                                        className="text-sm text-gray-600 hover:text-[#1E3A5F] transition-colors"
                                    >
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Newsletter */}
                    <div>
                        <h3 className="font-semibold text-gray-900 mb-4">Subscribe</h3>
                        <p className="text-sm text-gray-600 mb-4">
                            Sign Up for Our Newsletter to get Latest Updates and Offers
                        </p>
                        <form className="flex gap-2">
                            <input
                                type="email"
                                placeholder="Your Email"
                                className="flex-1 px-4 py-2 text-sm border border-gray-300 rounded-md focus:outline-none focus:border-[#1E3A5F]"
                            />
                            <button
                                type="submit"
                                className="px-4 py-2 bg-[#1E3A5F] text-white text-sm font-medium rounded-md hover:bg-[#1a3354] transition-colors"
                            >
                                Subscribe
                            </button>
                        </form>
                    </div>
                </div>
            </div>

            {/* Bottom Bar */}
            <div className="border-t border-gray-200">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
                    <p className="text-center text-sm text-gray-500">
                        © {new Date().getFullYear()} RealPro. All rights reserved.
                    </p>
                </div>
            </div>
        </footer>
    );
}
