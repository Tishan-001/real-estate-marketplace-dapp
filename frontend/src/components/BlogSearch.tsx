"use client";

import { useState, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { HiOutlineSearch } from "react-icons/hi";
import { IoChevronDown } from "react-icons/io5";

export default function BlogSearch() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const [query, setQuery] = useState(searchParams.get("q") || "");

    const handleSearch = (e?: React.FormEvent) => {
        e?.preventDefault();
        const params = new URLSearchParams(searchParams.toString());
        if (query) {
            params.set("q", query);
        } else {
            params.delete("q");
        }
        params.delete("page"); // Reset to page 1 on search
        router.push(`/blog?${params.toString()}`);
    };

    return (
        <div className="flex flex-col sm:flex-row gap-4 justify-between items-center bg-gray-50 p-4 rounded-xl mb-12 shadow-sm border border-gray-100">
            <form onSubmit={handleSearch} className="relative w-full sm:w-80">
                <input
                    type="text"
                    placeholder="Search articles..."
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    className="w-full pl-4 pr-10 py-2 border border-gray-200 rounded-lg focus:outline-none focus:border-[#1E3A5F] bg-white text-sm"
                />
                <button
                    type="submit"
                    className="absolute right-0 top-0 h-full px-4 bg-[#1E3A5F] text-white rounded-r-lg hover:bg-[#1a3354] transition-colors"
                >
                    <HiOutlineSearch className="w-4 h-4" />
                </button>
            </form>
            <div className="flex items-center gap-2 text-sm text-gray-500">
                <span>Sort by:</span>
                <div className="relative">
                    <button className="flex items-center gap-1 font-medium text-gray-900">
                        Latest <IoChevronDown className="w-4 h-4" />
                    </button>
                </div>
            </div>
        </div>
    );
}
