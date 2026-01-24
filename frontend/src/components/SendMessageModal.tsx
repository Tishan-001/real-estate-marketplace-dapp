"use client";

import { useState } from "react";
import Image from "next/image";
import { HiOutlineX, HiOutlinePhone } from "react-icons/hi";
import emailjs from "@emailjs/browser";
import toast from "react-hot-toast";

interface Agent {
    name: string;
    phone: string;
    email: string;
    image: string;
}

interface SendMessageModalProps {
    isOpen: boolean;
    onClose: () => void;
    agent: Agent;
}

export default function SendMessageModal({ isOpen, onClose, agent }: SendMessageModalProps) {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        message: "",
    });

    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);
        const loadingToast = toast.loading("Sending message...");

        try {
            // Check if environment variables are set
            const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID || "";
            const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID || "";
            const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY || "";

            if (!serviceId || !templateId || !publicKey) {
                // If not configured, fall back to mailto for now or show warning
                const mailtoLink = `mailto:${agent.email}?subject=Message from ${formData.name}&body=${encodeURIComponent(formData.message + "\n\nFrom: " + formData.name + "\nPhone: " + formData.phone + "\nEmail: " + formData.email)}`;
                window.location.href = mailtoLink;
                toast.success("Opening your email client...", { id: loadingToast });
            } else {
                const templateParams = {
                    to_name: agent.name,
                    to_email: agent.email,
                    from_name: formData.name,
                    from_email: formData.email,
                    message: formData.message,
                    phone: formData.phone,
                    date: new Date().toLocaleString(),
                };

                await emailjs.send(serviceId, templateId, templateParams, publicKey);
                toast.success("Message sent successfully!", { id: loadingToast });
            }

            setFormData({ name: "", email: "", phone: "", message: "" });
            onClose();
        } catch (error) {
            console.error("Error sending email:", error);
            toast.error("Failed to send message.", { id: loadingToast });
        } finally {
            setIsSubmitting(false);
        }
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
            {/* Backdrop */}
            <div
                className="absolute inset-0 bg-black/50"
                onClick={onClose}
            />

            {/* Modal */}
            <div className="relative bg-white rounded-lg shadow-xl w-full max-w-lg mx-4 max-h-[90vh] overflow-y-auto">
                {/* Header */}
                <div className="flex items-center justify-between p-4 border-b border-gray-200">
                    <h2 className="text-lg font-semibold text-gray-900">Send A Message</h2>
                    <button
                        onClick={onClose}
                        className="p-1 text-gray-400 hover:text-gray-600 transition-colors"
                    >
                        <HiOutlineX className="w-5 h-5" />
                    </button>
                </div>

                {/* Agent Info */}
                <div className="flex items-center justify-between p-4 border-b border-gray-100">
                    <div className="flex items-center gap-3">
                        <div className="relative w-12 h-12 rounded-full overflow-hidden">
                            <Image
                                src={agent.image}
                                alt={agent.name}
                                fill
                                className="object-cover"
                            />
                        </div>
                        <div>
                            <h3 className="font-medium text-gray-900">{agent.name}</h3>
                            <div className="flex items-center gap-1 text-sm text-[#1E3A5F]">
                                <HiOutlinePhone className="w-4 h-4" />
                                <span>{agent.phone}</span>
                            </div>
                        </div>
                    </div>
                    <button className="text-sm text-[#1E3A5F] hover:underline">
                        View Detail
                    </button>
                </div>

                {/* Form */}
                <form onSubmit={handleSubmit} className="p-4">
                    <h4 className="text-sm font-medium text-gray-900 mb-4">Your Information</h4>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-4">
                        <input
                            type="text"
                            name="name"
                            placeholder="Your Name"
                            value={formData.name}
                            onChange={handleChange}
                            required
                            className="px-4 py-2.5 border border-gray-200 rounded-md text-sm focus:outline-none focus:border-[#1E3A5F]"
                        />
                        <input
                            type="email"
                            name="email"
                            placeholder="Your Email"
                            value={formData.email}
                            onChange={handleChange}
                            required
                            className="px-4 py-2.5 border border-gray-200 rounded-md text-sm focus:outline-none focus:border-[#1E3A5F]"
                        />
                        <input
                            type="tel"
                            name="phone"
                            placeholder="Your Phone"
                            value={formData.phone}
                            onChange={handleChange}
                            className="px-4 py-2.5 border border-gray-200 rounded-md text-sm focus:outline-none focus:border-[#1E3A5F]"
                        />
                    </div>

                    <textarea
                        name="message"
                        placeholder="Message"
                        value={formData.message}
                        onChange={handleChange}
                        required
                        rows={4}
                        className="w-full px-4 py-2.5 border border-gray-200 rounded-md text-sm focus:outline-none focus:border-[#1E3A5F] resize-none mb-4"
                    />

                    <button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full py-3 bg-[#1E3A5F] text-white text-sm font-medium rounded-md hover:bg-[#1a3354] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        {isSubmitting ? "Sending..." : "Send A Message"}
                    </button>
                </form>
            </div>
        </div>
    );
}
