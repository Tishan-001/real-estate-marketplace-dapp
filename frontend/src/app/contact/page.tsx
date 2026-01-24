"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { HiOutlineMail, HiOutlinePhone, HiOutlineLocationMarker, HiOutlineChevronRight } from "react-icons/hi";
import { FaTwitter, FaFacebookF, FaInstagram, FaLinkedinIn, FaYoutube } from "react-icons/fa";
import toast from "react-hot-toast";

export default function ContactPage() {
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setIsSubmitting(true);
        const loadingToast = toast.loading("Sending your message...");

        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1500));

        toast.success("Message sent successfully! We will get back to you soon.", { id: loadingToast });
        setIsSubmitting(false);
        (e.target as HTMLFormElement).reset();
    };

    return (
        <div className="bg-white min-h-screen">
            {/* Breadcrumb */}
            <div className="bg-gray-50 border-b border-gray-100 py-4">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <nav className="flex items-center gap-2 text-sm text-gray-400">
                        <Link href="/" className="hover:text-[#1E3A5F]">Home</Link>
                        <HiOutlineChevronRight className="w-4 h-4" />
                        <span className="text-gray-900 font-medium">Contact Us</span>
                    </nav>
                </div>
            </div>

            {/* Hero & Form Section */}
            <section className="py-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex flex-col lg:flex-row items-stretch gap-0 rounded-3xl overflow-hidden shadow-2xl border border-gray-100">
                        {/* Image Side */}
                        <div className="lg:w-1/2 relative min-h-[400px]">
                            <Image
                                src="/images/contact-hero.png"
                                alt="Contact Team"
                                fill
                                className="object-cover"
                            />
                            <div className="absolute inset-0 bg-blue-900/10 backdrop-blur-[2px]" />
                        </div>

                        {/* Form Side */}
                        <div className="lg:w-1/2 bg-white p-8 md:p-16">
                            <div className="max-w-md mx-auto">
                                <h1 className="text-4xl font-bold text-gray-900 mb-2">Get In Touch</h1>
                                <p className="text-gray-500 mb-10">Please enter your details to reach out to us.</p>

                                <form onSubmit={handleSubmit} className="space-y-6">
                                    <div>
                                        <input
                                            type="text"
                                            required
                                            placeholder="Name"
                                            className="w-full px-6 py-4 rounded-xl border border-gray-100 bg-gray-50 outline-none focus:border-[#1E3A5F] focus:ring-1 focus:ring-[#1E3A5F] transition-all"
                                        />
                                    </div>
                                    <div>
                                        <input
                                            type="email"
                                            required
                                            placeholder="Email"
                                            className="w-full px-6 py-4 rounded-xl border border-gray-100 bg-gray-50 outline-none focus:border-[#1E3A5F] focus:ring-1 focus:ring-[#1E3A5F] transition-all"
                                        />
                                    </div>
                                    <div>
                                        <textarea
                                            required
                                            rows={4}
                                            placeholder="Tell us a little bit about your destination dream"
                                            className="w-full px-6 py-4 rounded-xl border border-gray-100 bg-gray-50 outline-none focus:border-[#1E3A5F] focus:ring-1 focus:ring-[#1E3A5F] transition-all resize-none"
                                        />
                                    </div>
                                    <button
                                        type="submit"
                                        disabled={isSubmitting}
                                        className="w-full py-5 bg-[#1E3A5F] text-white rounded-xl font-bold text-lg hover:bg-[#1a3354] transition-all transform hover:-translate-y-0.5 shadow-xl shadow-blue-900/10 disabled:opacity-50"
                                    >
                                        {isSubmitting ? "Sending..." : "Submit Now"}
                                    </button>
                                </form>

                                <p className="mt-8 text-center text-[10px] text-gray-400">
                                    By contacting us, you agree to our{" "}
                                    <Link href="#" className="underline font-bold">Terms Of Service</Link>{" "}
                                    and{" "}
                                    <Link href="#" className="underline font-bold">Privacy Policy</Link>
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Info & Map Section */}
            <section className="py-20 bg-gray-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex flex-col lg:flex-row gap-20">
                        {/* Contact Info */}
                        <div className="lg:w-1/3">
                            <h2 className="text-3xl font-bold text-gray-900 mb-6 leading-tight">Connecting Near Or Far</h2>
                            <p className="text-gray-500 mb-10 leading-relaxed text-sm">
                                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Phasellus porta justo eget risus fermentum, vel venenatis elit blandit. Mauris vehicula, libero a iaculis fringilla.
                            </p>

                            <div className="space-y-8">
                                <div className="flex items-start gap-4">
                                    <div className="w-12 h-12 bg-white rounded-xl shadow-sm flex items-center justify-center flex-shrink-0">
                                        <HiOutlineLocationMarker className="w-6 h-6 text-blue-500" />
                                    </div>
                                    <div>
                                        <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">Address</p>
                                        <p className="text-gray-900 font-medium">Chicago, Los Angeles</p>
                                    </div>
                                </div>

                                <div className="flex items-start gap-4">
                                    <div className="w-12 h-12 bg-white rounded-xl shadow-sm flex items-center justify-center flex-shrink-0">
                                        <HiOutlinePhone className="w-6 h-6 text-blue-500" />
                                    </div>
                                    <div>
                                        <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">Mobile</p>
                                        <p className="text-gray-900 font-medium">(559) 392-5009</p>
                                    </div>
                                </div>

                                <div className="flex items-start gap-4">
                                    <div className="w-12 h-12 bg-white rounded-xl shadow-sm flex items-center justify-center flex-shrink-0">
                                        <HiOutlineMail className="w-6 h-6 text-blue-500" />
                                    </div>
                                    <div>
                                        <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">Email</p>
                                        <p className="text-gray-900 font-medium">agency06@gmail.com</p>
                                    </div>
                                </div>
                            </div>

                            {/* Social Icons */}
                            <div className="mt-12 flex gap-4">
                                {[FaTwitter, FaFacebookF, FaInstagram, FaYoutube].map((Icon, i) => (
                                    <button key={i} className="w-10 h-10 flex items-center justify-center rounded-lg bg-white text-blue-400 shadow-sm hover:bg-[#1E3A5F] hover:text-white transition-all transform hover:-translate-y-1">
                                        <Icon className="w-4 h-4" />
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Map */}
                        <div className="lg:w-2/3 h-[500px] rounded-3xl overflow-hidden shadow-sm border border-gray-100 relative group">
                            {/* In a real scenario, use a Google Maps iframe or library */}
                            <iframe
                                title="Map"
                                width="100%"
                                height="100%"
                                frameBorder="0"
                                scrolling="no"
                                marginHeight={0}
                                marginWidth={0}
                                src="https://maps.google.com/maps?width=100%25&amp;height=600&amp;hl=en&amp;q=Chicago&amp;t=&amp;z=14&amp;ie=UTF8&amp;iwloc=B&amp;output=embed"
                                className="grayscale hover:grayscale-0 transition-all duration-700"
                            />
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
