"use client";

import { useState } from "react";
import Link from "next/link";
import { HiOutlineViewGrid, HiOutlineViewList, HiChevronRight } from "react-icons/hi";
import { IoChevronDown } from "react-icons/io5";
import PropertyCard from "@/components/PropertyCard";
import SearchFilters from "@/components/SearchFilters";

// Mock data for properties
const mockProperties = [
    {
        id: "1",
        title: "High-Rise Townhouse",
        location: "Southwestern Ontario, Ontario, Canada",
        beds: 41,
        baths: 32,
        sqft: 122280,
        price: 1239,
        priceType: "month" as const,
        image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800",
        status: "rent" as const,
    },
    {
        id: "2",
        title: "High-Rise Townhouse",
        location: "Southwestern Ontario, Ontario, Canada",
        beds: 41,
        baths: 32,
        sqft: 122280,
        price: 1239,
        priceType: "month" as const,
        image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800",
        status: "rent" as const,
    },
    {
        id: "3",
        title: "High-Rise Townhouse",
        location: "Southwestern Ontario, Ontario, Canada",
        beds: 41,
        baths: 32,
        sqft: 122280,
        price: 1239,
        priceType: "month" as const,
        image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800",
        status: "rent" as const,
    },
    {
        id: "4",
        title: "High-Rise Townhouse",
        location: "Southwestern Ontario, Ontario, Canada",
        beds: 41,
        baths: 32,
        sqft: 122280,
        price: 1239,
        priceType: "month" as const,
        image: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800",
        status: "rent" as const,
    },
    {
        id: "5",
        title: "High-Rise Townhouse",
        location: "Southwestern Ontario, Ontario, Canada",
        beds: 41,
        baths: 32,
        sqft: 122280,
        price: 1239,
        priceType: "month" as const,
        image: "https://images.unsplash.com/photo-1600573472550-8090b5e0745e?w=800",
        status: "rent" as const,
    },
    {
        id: "6",
        title: "High-Rise Townhouse",
        location: "Southwestern Ontario, Ontario, Canada",
        beds: 41,
        baths: 32,
        sqft: 122280,
        price: 1239,
        priceType: "month" as const,
        image: "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=800",
        status: "rent" as const,
    },
];

const sortOptions = ["Most popular", "Newest", "Price: Low to High", "Price: High to Low"];

export default function ListingPage() {
    const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
    const [sortBy, setSortBy] = useState("Most popular");
    const [showSortDropdown, setShowSortDropdown] = useState(false);

    return (
        <div className="bg-gray-50 min-h-screen">
            {/* Breadcrumb */}
            <div className="bg-[#1E3A5F] py-3">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <nav className="flex items-center gap-2 text-sm">
                        <Link href="/" className="text-gray-300 hover:text-white transition-colors">
                            Home
                        </Link>
                        <HiChevronRight className="w-4 h-4 text-gray-400" />
                        <span className="text-white">Listing</span>
                    </nav>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                {/* Header */}
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
                    <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">Property Listing</h1>

                    <div className="flex items-center gap-3">
                        {/* Sort Dropdown */}
                        <div className="relative">
                            <button
                                onClick={() => setShowSortDropdown(!showSortDropdown)}
                                className="flex items-center gap-2 text-sm text-gray-600"
                            >
                                <span>{sortBy}</span>
                                <IoChevronDown className={`w-4 h-4 transition-transform ${showSortDropdown ? "rotate-180" : ""}`} />
                            </button>
                            {showSortDropdown && (
                                <div className="absolute right-0 top-full mt-2 bg-white border border-gray-200 rounded-md shadow-lg z-10 min-w-[160px]">
                                    {sortOptions.map((option) => (
                                        <button
                                            key={option}
                                            onClick={() => {
                                                setSortBy(option);
                                                setShowSortDropdown(false);
                                            }}
                                            className={`w-full px-4 py-2 text-left text-sm hover:bg-gray-50 ${sortBy === option ? "text-[#1E3A5F] font-medium" : "text-gray-700"
                                                }`}
                                        >
                                            {option}
                                        </button>
                                    ))}
                                </div>
                            )}
                        </div>

                        {/* View Toggle */}
                        <div className="flex items-center border border-gray-200 rounded-md">
                            <button
                                onClick={() => setViewMode("list")}
                                className={`p-2 ${viewMode === "list"
                                        ? "bg-[#1E3A5F] text-white"
                                        : "text-gray-400 hover:text-gray-600"
                                    }`}
                            >
                                <HiOutlineViewList className="w-5 h-5" />
                            </button>
                            <button
                                onClick={() => setViewMode("grid")}
                                className={`p-2 ${viewMode === "grid"
                                        ? "bg-[#1E3A5F] text-white"
                                        : "text-gray-400 hover:text-gray-600"
                                    }`}
                            >
                                <HiOutlineViewGrid className="w-5 h-5" />
                            </button>
                        </div>
                    </div>
                </div>

                {/* Search Filters */}
                <div className="mb-8">
                    <SearchFilters />
                </div>

                {/* Property Grid/List */}
                <div className={
                    viewMode === "grid"
                        ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
                        : "flex flex-col gap-4"
                }>
                    {mockProperties.map((property) => (
                        <PropertyCard
                            key={property.id}
                            {...property}
                            viewMode={viewMode}
                        />
                    ))}
                </div>

                {/* View More Button */}
                <div className="text-center mt-8">
                    <button className="px-8 py-3 bg-[#1E3A5F] text-white text-sm font-medium rounded-md hover:bg-[#1a3354] transition-colors">
                        View More
                    </button>
                </div>
            </div>
        </div>
    );
}
