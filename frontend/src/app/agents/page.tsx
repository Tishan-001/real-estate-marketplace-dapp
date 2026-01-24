"use client";

import { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import { HiOutlineSearch, HiChevronRight } from "react-icons/hi";
import { IoChevronDown } from "react-icons/io5";
import { useWeb3 } from "@/context/Web3Context";

const sortOptions = ["Most popular", "Newest", "Alphabetical"];

export default function AgentsPage() {
    const { getAllProperties, getUser } = useWeb3();
    const [agents, setAgents] = useState<any[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [searchQuery, setSearchQuery] = useState("");
    const [sortBy, setSortBy] = useState("Most popular");
    const [showSortDropdown, setShowSortDropdown] = useState(false);

    useEffect(() => {
        const fetchAgents = async () => {
            setIsLoading(true);
            try {
                const properties = await getAllProperties();
                const uniqueOwnerAddresses = Array.from(new Set(properties.map((p: any) => p.owner)));

                const agentProfiles = await Promise.all(
                    uniqueOwnerAddresses.map(async (address: any) => {
                        const profile = await getUser(address);
                        return {
                            address,
                            username: profile?.username || "Anonymous Agent",
                            email: profile?.email || "No email provided",
                            isRegistered: profile?.isRegistered || false,
                            image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=400&fit=crop"
                        };
                    })
                );

                setAgents(agentProfiles);
            } catch (error) {
                console.error("Error fetching agents:", error);
            } finally {
                setIsLoading(false);
            }
        };

        fetchAgents();
    }, [getAllProperties, getUser]);

    const filteredAgents = useMemo(() => {
        return agents.filter(agent =>
            agent.username.toLowerCase().includes(searchQuery.toLowerCase()) ||
            agent.address.toLowerCase().includes(searchQuery.toLowerCase())
        );
    }, [agents, searchQuery]);

    return (
        <div className="bg-gray-50 min-h-screen">
            {/* Breadcrumb */}
            <div className="bg-[#1E3A5F] py-3">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <nav className="flex items-center gap-2 text-sm">
                        <Link href="/" className="text-gray-300 hover:text-white transition-colors">Home</Link>
                        <HiChevronRight className="w-4 h-4 text-gray-400" />
                        <span className="text-white">Agents</span>
                    </nav>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <h1 className="text-4xl font-bold text-gray-900 mb-8">Agents</h1>

                {/* Filter Bar */}
                <div className="flex flex-col md:flex-row gap-4 mb-10">
                    <div className="relative flex-1">
                        <input
                            type="text"
                            placeholder="Search Agents..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full pl-12 pr-4 py-3 bg-white border border-gray-200 rounded-xl focus:outline-none focus:border-[#1E3A5F] focus:ring-1 focus:ring-[#1E3A5F] transition-all"
                        />
                        <HiOutlineSearch className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                        <button className="absolute right-2 top-1/2 -translate-y-1/2 px-4 py-2 bg-[#1E3A5F] text-white rounded-lg text-sm font-medium hover:bg-[#1a3354] transition-colors">
                            Search
                        </button>
                    </div>

                    <div className="relative">
                        <button
                            onClick={() => setShowSortDropdown(!showSortDropdown)}
                            className="h-full px-6 py-3 bg-white border border-gray-200 rounded-xl flex items-center gap-4 text-sm text-gray-600 hover:bg-gray-50 transition-colors"
                        >
                            <span>Sort by: <span className="text-gray-900 font-semibold">{sortBy}</span></span>
                            <IoChevronDown className={`w-4 h-4 transition-transform ${showSortDropdown ? "rotate-180" : ""}`} />
                        </button>
                        {showSortDropdown && (
                            <div className="absolute right-0 top-full mt-2 w-48 bg-white border border-gray-200 rounded-xl shadow-xl z-10 overflow-hidden">
                                {sortOptions.map((option) => (
                                    <button
                                        key={option}
                                        onClick={() => {
                                            setSortBy(option);
                                            setShowSortDropdown(false);
                                        }}
                                        className="w-full px-4 py-3 text-left text-sm hover:bg-gray-50 text-gray-700"
                                    >
                                        {option}
                                    </button>
                                ))}
                            </div>
                        )}
                    </div>
                </div>

                {/* Agents Grid */}
                {isLoading ? (
                    <div className="flex justify-center py-20">
                        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#1E3A5F]"></div>
                    </div>
                ) : filteredAgents.length > 0 ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                        {filteredAgents.map((agent) => (
                            <Link
                                key={agent.address}
                                href={`/agents/${agent.address}`}
                                className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 flex flex-col items-center"
                            >
                                <div className="relative w-full aspect-[4/5] bg-gray-100 overflow-hidden">
                                    <Image
                                        src={agent.image}
                                        alt={agent.username}
                                        fill
                                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                                    />
                                </div>
                                <div className="p-6 text-center w-full">
                                    <h3 className="text-lg font-bold text-gray-900 mb-2 truncate group-hover:text-[#1E3A5F] transition-colors">
                                        {agent.username}
                                    </h3>
                                    <p className="text-xs text-gray-400 mb-4 font-medium uppercase tracking-widest truncate">
                                        {agent.email}
                                    </p>
                                    <div className="pt-4 border-t border-gray-50 flex items-center justify-center gap-2 text-[10px] text-gray-400 font-mono">
                                        <span className="truncate max-w-[150px]">{agent.address}</span>
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-20 bg-white rounded-3xl border border-gray-100">
                        <p className="text-gray-500">No agents found for "{searchQuery}"</p>
                    </div>
                )}

                {/* Pagination Placeholder */}
                <div className="mt-16 flex justify-center">
                    <button className="px-10 py-3 bg-[#1E3A5F] text-white rounded-full font-bold hover:bg-[#1a3354] transition-all transform hover:-translate-y-1 shadow-lg shadow-blue-900/10">
                        View More
                    </button>
                </div>
            </div>
        </div>
    );
}
