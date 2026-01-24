"use client";

import { useState, useEffect, Suspense } from "react";
import Link from "next/link";
import { HiOutlineViewGrid, HiOutlineViewList, HiChevronRight } from "react-icons/hi";
import { IoChevronDown } from "react-icons/io5";
import PropertyCard from "@/components/PropertyCard";
import SearchFilters from "@/components/SearchFilters";
import { useWeb3 } from "@/context/Web3Context";

const sortOptions = ["Most popular", "Newest", "Price: Low to High", "Price: High to Low"];

export default function ListingPage() {
    const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
    const [sortBy, setSortBy] = useState("Most popular");
    const [showSortDropdown, setShowSortDropdown] = useState(false);
    const { getAllProperties } = useWeb3();
    const [rawProperties, setRawProperties] = useState<any[]>([]);
    const [properties, setProperties] = useState<any[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const fetchProperties = async () => {
            setIsLoading(true);
            const data = await getAllProperties();

            const mappedData = data.map((item: any) => ({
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
                category: item.category,
                yearBuilt: item.yearBuilt
            }));

            setRawProperties(mappedData);
            setProperties(mappedData);
            setIsLoading(false);
        };

        fetchProperties();
    }, [getAllProperties]);

    const handleSearch = (filters: any) => {
        let filtered = [...rawProperties];

        if (filters.query) {
            const q = filters.query.toLowerCase();
            filtered = filtered.filter(p =>
                p.title.toLowerCase().includes(q) ||
                p.location.toLowerCase().includes(q)
            );
        }

        if (filters.status !== "All") {
            filtered = filtered.filter(p => p.status === filters.status);
        }

        if (filters.type !== "All") {
            filtered = filtered.filter(p => p.category === filters.type);
        }

        if (filters.beds !== "Any") {
            const bedsValue = parseInt(filters.beds.replace("+", ""));
            if (filters.beds.includes("+")) {
                filtered = filtered.filter(p => p.beds >= bedsValue);
            } else {
                filtered = filtered.filter(p => p.beds === bedsValue);
            }
        }

        if (filters.baths !== "Any") {
            const bathsValue = parseInt(filters.baths.replace("+", ""));
            // Assuming baths in contract can be a string like "2.5", we'll do simple comparison
            filtered = filtered.filter(p => parseFloat(p.baths) >= bathsValue);
        }

        if (filters.minPrice) {
            filtered = filtered.filter(p => p.price >= parseFloat(filters.minPrice));
        }
        if (filters.maxPrice) {
            filtered = filtered.filter(p => p.price <= parseFloat(filters.maxPrice));
        }

        if (filters.minArea) {
            filtered = filtered.filter(p => p.sqft >= parseInt(filters.minArea));
        }
        if (filters.maxArea) {
            filtered = filtered.filter(p => p.sqft <= parseInt(filters.maxArea));
        }

        if (filters.minYear) {
            filtered = filtered.filter(p => p.yearBuilt >= parseInt(filters.minYear));
        }
        if (filters.maxYear) {
            filtered = filtered.filter(p => p.yearBuilt <= parseInt(filters.maxYear));
        }

        setProperties(filtered);
    };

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
                    <Suspense fallback={<div className="h-20 bg-gray-100 animate-pulse rounded-lg"></div>}>
                        <SearchFilters onSearch={handleSearch} />
                    </Suspense>
                </div>

                {/* Property Grid/List */}
                {isLoading ? (
                    <div className="text-center py-20 text-gray-500">Loading properties from blockchain...</div>
                ) : properties.length === 0 ? (
                    <div className="text-center py-20 text-gray-500">No properties found.</div>
                ) : (
                    <div className={
                        viewMode === "grid"
                            ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
                            : "flex flex-col gap-4"
                    }>
                        {properties.map((property) => (
                            <PropertyCard
                                key={property.id}
                                {...property}
                                viewMode={viewMode}
                            />
                        ))}
                    </div>
                )}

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
