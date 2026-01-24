"use client";

import { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import { useParams } from "next/navigation";
import { HiChevronRight, HiOutlineMail, HiOutlinePhone, HiOutlineLocationMarker, HiOutlineGlobeAlt } from "react-icons/hi";
import { FaTwitter, FaFacebookF, FaInstagram, FaYoutube } from "react-icons/fa";
import { useWeb3 } from "@/context/Web3Context";
import PropertyCard from "@/components/PropertyCard";
import toast from "react-hot-toast";

export default function AgentDetailsPage() {
    const { address } = useParams();
    const { getUser, getUserProperties } = useWeb3();
    const [agent, setAgent] = useState<any>(null);
    const [properties, setProperties] = useState<any[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [activeTab, setActiveTab] = useState("All");

    useEffect(() => {
        const fetchAgentData = async () => {
            setIsLoading(true);
            try {
                const profile = await getUser(address as string);
                const agentProperties = await getUserProperties(address as string);

                setAgent({
                    address,
                    username: profile?.username || "Anonymous Agent",
                    email: profile?.email || "No email provided",
                    isRegistered: profile?.isRegistered || false,
                    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=400&fit=crop"
                });

                const mappedProperties = agentProperties.map((item: any) => ({
                    id: item.propertyId.toString(),
                    title: item.title,
                    location: item.location,
                    beds: item.beds,
                    baths: item.baths,
                    sqft: item.sqft,
                    price: parseFloat(item.price),
                    priceType: item.priceType || "month",
                    image: item.images && item.images.length > 0 ? item.images[0] : "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=400",
                    status: item.status,
                    owner: item.owner,
                }));

                setProperties(mappedProperties);
            } catch (error) {
                console.error("Error fetching agent data:", error);
            } finally {
                setIsLoading(false);
            }
        };

        if (address) fetchAgentData();
    }, [address, getUser, getUserProperties]);

    const filteredProperties = useMemo(() => {
        if (activeTab === "All") return properties;
        return properties.filter(p => p.status === activeTab);
    }, [properties, activeTab]);

    const handleSendMessage = (e: React.FormEvent) => {
        e.preventDefault();
        toast.success("Message sent to agent!");
    };

    if (isLoading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gray-50">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#1E3A5F]"></div>
            </div>
        );
    }

    if (!agent) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gray-50">
                <div className="text-center">
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">Agent Not Found</h2>
                    <Link href="/agents" className="text-[#1E3A5F] hover:underline">Back to Agents</Link>
                </div>
            </div>
        );
    }

    return (
        <div className="bg-gray-50 min-h-screen">
            {/* Breadcrumb */}
            <div className="bg-[#1E3A5F] py-3">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <nav className="flex items-center gap-2 text-sm">
                        <Link href="/" className="text-gray-300 hover:text-white transition-colors">Home</Link>
                        <HiChevronRight className="w-4 h-4 text-gray-400" />
                        <Link href="/agents" className="text-gray-300 hover:text-white transition-colors">Agents</Link>
                        <HiChevronRight className="w-4 h-4 text-gray-400" />
                        <span className="text-white truncate max-w-[200px]">{agent.username}</span>
                    </nav>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <h1 className="text-4xl font-bold text-gray-900 mb-10">{agent.username}</h1>

                <div className="flex flex-col lg:flex-row gap-8">
                    {/* Left Column: Profile */}
                    <div className="flex-1">
                        <div className="bg-white rounded-3xl p-8 border border-gray-100 shadow-sm mb-8">
                            <div className="flex flex-col md:flex-row gap-8 items-center md:items-start text-center md:text-left">
                                <div className="relative w-48 h-48 rounded-2xl overflow-hidden flex-shrink-0 shadow-lg ring-4 ring-gray-50">
                                    <Image src={agent.image} alt={agent.username} fill className="object-cover" />
                                </div>
                                <div className="flex-1">
                                    <h2 className="text-2xl font-bold text-gray-900 mb-4">{agent.username}</h2>

                                    <div className="grid grid-cols-1 gap-y-4 text-sm">
                                        <div className="flex items-center gap-3 text-gray-600">
                                            <span className="text-gray-400 font-bold uppercase text-[10px] tracking-widest w-24">Blockchain:</span>
                                            <span className="font-mono text-[11px] break-all">{agent.address}</span>
                                        </div>
                                        <div className="flex items-center gap-3 text-gray-600">
                                            <span className="text-gray-400 font-bold uppercase text-[10px] tracking-widest w-24">Email:</span>
                                            <span className="font-medium">{agent.email}</span>
                                        </div>
                                    </div>

                                    {/* Socials */}
                                    <div className="mt-8 flex gap-3 justify-center md:justify-start">
                                        {[FaTwitter, FaFacebookF, FaInstagram, FaYoutube].map((Icon, i) => (
                                            <button key={i} className="w-10 h-10 flex items-center justify-center rounded-xl bg-gray-50 text-[#1E3A5F] hover:bg-[#1E3A5F] hover:text-white transition-all transform hover:-translate-y-1">
                                                <Icon className="w-4 h-4" />
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Agent Listings */}
                        <div className="mt-12">
                            <div className="flex items-center gap-8 border-b border-gray-100 mb-8 overflow-x-auto whitespace-nowrap scrollbar-hide">
                                {["All", "For Rent", "For Sale"].map((tab) => (
                                    <button
                                        key={tab}
                                        onClick={() => setActiveTab(tab)}
                                        className={`pb-4 text-sm font-bold uppercase tracking-widest transition-all ${activeTab === tab
                                            ? "text-[#1E3A5F] border-b-2 border-[#1E3A5F]"
                                            : "text-gray-400 hover:text-gray-600"
                                            }`}
                                    >
                                        {tab}
                                    </button>
                                ))}
                            </div>

                            {filteredProperties.length > 0 ? (
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    {filteredProperties.map((property) => (
                                        <PropertyCard key={property.id} {...property} />
                                    ))}
                                </div>
                            ) : (
                                <div className="text-center py-20 bg-white rounded-3xl border border-gray-100">
                                    <p className="text-gray-500">This agent has no properties listed {activeTab !== "All" ? `for ${activeTab}` : ""}.</p>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Right Column: Contact Form */}
                    <div className="lg:w-80 flex-shrink-0">
                        <div className="bg-white rounded-3xl p-8 border border-gray-100 shadow-sm sticky top-24">
                            <h3 className="text-xl font-bold text-gray-900 mb-6">Contact</h3>
                            <form onSubmit={handleSendMessage} className="space-y-4">
                                <input
                                    type="text"
                                    placeholder="Name"
                                    required
                                    className="w-full px-4 py-3 rounded-xl border border-gray-100 bg-gray-50 outline-none focus:border-[#1E3A5F] focus:ring-1 focus:ring-[#1E3A5F] text-sm"
                                />
                                <input
                                    type="text"
                                    placeholder="Phone"
                                    required
                                    className="w-full px-4 py-3 rounded-xl border border-gray-100 bg-gray-50 outline-none focus:border-[#1E3A5F] focus:ring-1 focus:ring-[#1E3A5F] text-sm"
                                />
                                <input
                                    type="email"
                                    placeholder="Email"
                                    required
                                    className="w-full px-4 py-3 rounded-xl border border-gray-100 bg-gray-50 outline-none focus:border-[#1E3A5F] focus:ring-1 focus:ring-[#1E3A5F] text-sm"
                                />
                                <textarea
                                    placeholder="Message"
                                    required
                                    rows={4}
                                    className="w-full px-4 py-3 rounded-xl border border-gray-100 bg-gray-50 outline-none focus:border-[#1E3A5F] focus:ring-1 focus:ring-[#1E3A5F] text-sm resize-none"
                                />
                                <div className="flex gap-4">
                                    <button
                                        type="button"
                                        className="flex-1 py-3 border border-gray-200 text-[#1E3A5F] font-bold text-sm rounded-xl hover:bg-gray-50 transition-colors"
                                    >
                                        Call Now
                                    </button>
                                    <button
                                        type="submit"
                                        className="flex-[1.5] py-3 bg-[#1E3A5F] text-white font-bold text-sm rounded-xl hover:bg-[#1a3354] shadow-lg shadow-blue-900/10 transition-all"
                                    >
                                        Send A Message
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
