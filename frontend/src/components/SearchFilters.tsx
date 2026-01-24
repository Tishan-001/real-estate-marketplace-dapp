"use client";

import { useState, useEffect } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { HiOutlineSearch, HiOutlineRefresh, HiOutlineAdjustments } from "react-icons/hi";
import { IoChevronDown } from "react-icons/io5";

interface SearchFiltersProps {
    onSearch?: (filters: FilterState) => void;
}

interface FilterState {
    query: string;
    status: string;
    type: string;
    beds: string;
    baths: string;
    minPrice: string;
    maxPrice: string;
    minArea: string;
    maxArea: string;
    minYear: string;
    maxYear: string;
}

const statusOptions = ["All", "For Rent", "For Sale"];
const typeOptions = ["All", "Apartment", "Condo", "House", "Land", "Manufactured", "Townhome", "Villa"];
const bedsOptions = ["Any", "1", "2", "3", "4", "5+"];
const bathsOptions = ["Any", "1", "2", "3", "4", "5+"];

export default function SearchFilters({ onSearch }: SearchFiltersProps) {
    const searchParams = useSearchParams();
    const router = useRouter();
    const [showAdvanced, setShowAdvanced] = useState(false);

    const [filters, setFilters] = useState<FilterState>({
        query: searchParams.get("q") || "",
        status: searchParams.get("status") || "All",
        type: searchParams.get("type") || "All",
        beds: searchParams.get("beds") || "Any",
        baths: searchParams.get("baths") || "Any",
        minPrice: searchParams.get("minPrice") || "",
        maxPrice: searchParams.get("maxPrice") || "",
        minArea: searchParams.get("minArea") || "",
        maxArea: searchParams.get("maxArea") || "",
        minYear: searchParams.get("minYear") || "",
        maxYear: searchParams.get("maxYear") || "",
    });

    const [openDropdown, setOpenDropdown] = useState<string | null>(null);
    const [useExactMatch, setUseExactMatch] = useState(false);

    // Initial search if params exist
    useEffect(() => {
        if (searchParams.toString()) {
            onSearch?.(filters);
        }
    }, []);

    const handleFilterChange = (key: keyof FilterState, value: string) => {
        setFilters((prev) => ({ ...prev, [key]: value }));
        setOpenDropdown(null);
    };

    const handleReset = () => {
        const resetFilters = {
            query: "",
            status: "All",
            type: "All",
            beds: "Any",
            baths: "Any",
            minPrice: "",
            maxPrice: "",
            minArea: "",
            maxArea: "",
            minYear: "",
            maxYear: "",
        };
        setFilters(resetFilters);
        setUseExactMatch(false);
        onSearch?.(resetFilters);
        router.push("/listing", { scroll: false });
    };

    const handleSearch = () => {
        onSearch?.(filters);

        // Sync URL for persistence
        const params = new URLSearchParams();
        if (filters.query) params.set("q", filters.query);
        if (filters.status !== "All") params.set("status", filters.status);
        if (filters.type !== "All") params.set("type", filters.type);
        if (filters.beds !== "Any") params.set("beds", filters.beds);
        if (filters.baths !== "Any") params.set("baths", filters.baths);

        router.push(`/listing?${params.toString()}`, { scroll: false });
    };

    const Dropdown = ({
        label,
        value,
        options,
        filterKey,
    }: {
        label: string;
        value: string;
        options: string[];
        filterKey: keyof FilterState;
    }) => (
        <div className="relative">
            <button
                onClick={() => setOpenDropdown(openDropdown === filterKey ? null : filterKey)}
                className="flex items-center gap-2 px-4 py-2 border border-gray-200 rounded-md text-sm text-gray-700 hover:border-gray-300 transition-colors min-w-[100px]"
            >
                <span>{value}</span>
                <IoChevronDown className={`w-4 h-4 transition-transform ${openDropdown === filterKey ? "rotate-180" : ""}`} />
            </button>
            {openDropdown === filterKey && (
                <div className="absolute top-full left-0 mt-1 bg-white border border-gray-200 rounded-md shadow-lg z-10 min-w-[150px]">
                    {filterKey === "type" ? (
                        <div className="p-2 max-h-60 overflow-y-auto">
                            {options.map((option) => (
                                <label key={option} className="flex items-center gap-2 px-3 py-2 hover:bg-gray-50 cursor-pointer">
                                    <input
                                        type="checkbox"
                                        checked={value === option}
                                        onChange={() => handleFilterChange(filterKey, option)}
                                        className="w-4 h-4 text-[#1E3A5F] rounded border-gray-300 focus:ring-[#1E3A5F]"
                                    />
                                    <span className="text-sm text-gray-700">{option}</span>
                                </label>
                            ))}
                        </div>
                    ) : filterKey === "beds" ? (
                        <div className="p-3">
                            <div className="flex gap-1 mb-2">
                                {bedsOptions.map((option) => (
                                    <button
                                        key={option}
                                        onClick={() => handleFilterChange(filterKey, option)}
                                        className={`px-3 py-1 text-sm border rounded ${value === option
                                            ? "bg-[#1E3A5F] text-white border-[#1E3A5F]"
                                            : "border-gray-200 text-gray-700 hover:border-gray-300"
                                            }`}
                                    >
                                        {option}
                                    </button>
                                ))}
                            </div>
                            <label className="flex items-center gap-2 text-sm text-gray-600">
                                <input
                                    type="checkbox"
                                    checked={useExactMatch}
                                    onChange={(e) => setUseExactMatch(e.target.checked)}
                                    className="w-4 h-4 text-[#1E3A5F] rounded border-gray-300 focus:ring-[#1E3A5F]"
                                />
                                Use exact match
                            </label>
                        </div>
                    ) : (
                        <div className="py-1">
                            {options.map((option) => (
                                <button
                                    key={option}
                                    onClick={() => handleFilterChange(filterKey, option)}
                                    className={`w-full px-4 py-2 text-left text-sm hover:bg-gray-50 ${value === option ? "text-[#1E3A5F] font-medium" : "text-gray-700"
                                        }`}
                                >
                                    {option}
                                </button>
                            ))}
                        </div>
                    )}
                </div>
            )}
        </div>
    );

    return (
        <div className="bg-white rounded-lg border border-gray-200 p-4">
            {/* Main Filters Row */}
            <div className="flex flex-wrap items-center gap-3">
                {/* Search Input */}
                <div className="relative flex-1 min-w-[200px]">
                    <HiOutlineSearch className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                        type="text"
                        placeholder="What are looking for"
                        value={filters.query}
                        onChange={(e) => handleFilterChange("query", e.target.value)}
                        className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-md text-sm focus:outline-none focus:border-[#1E3A5F]"
                    />
                </div>

                {/* Dropdowns */}
                <Dropdown label="Status" value={filters.status} options={statusOptions} filterKey="status" />
                <Dropdown label="Type" value={filters.type} options={typeOptions} filterKey="type" />
                <Dropdown label="Beds" value={filters.beds} options={bedsOptions} filterKey="beds" />
                <Dropdown label="Baths" value={filters.baths} options={bathsOptions} filterKey="baths" />

                {/* Action Buttons */}
                <button
                    onClick={handleReset}
                    className="p-2 rounded-md border border-gray-200 text-gray-500 hover:border-gray-300 hover:text-gray-700 transition-colors"
                    title="Reset filters"
                >
                    <HiOutlineRefresh className="w-5 h-5" />
                </button>

                <button
                    onClick={() => setShowAdvanced(!showAdvanced)}
                    className={`p-2 rounded-md border transition-colors ${showAdvanced
                        ? "bg-[#1E3A5F] border-[#1E3A5F] text-white"
                        : "border-gray-200 text-gray-500 hover:border-gray-300"
                        }`}
                    title="Advanced filters"
                >
                    <HiOutlineAdjustments className="w-5 h-5" />
                </button>

                <button
                    onClick={handleSearch}
                    className="px-6 py-2 bg-[#1E3A5F] text-white text-sm font-medium rounded-md hover:bg-[#1a3354] transition-colors"
                >
                    Search
                </button>
            </div>

            {/* Advanced Filters Row */}
            {showAdvanced && (
                <div className="mt-4 pt-4 border-t border-gray-200">
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        {/* Price Range */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Price</label>
                            <div className="flex items-center gap-2">
                                <input
                                    type="number"
                                    placeholder="Min Price"
                                    value={filters.minPrice}
                                    onChange={(e) => handleFilterChange("minPrice", e.target.value)}
                                    className="flex-1 px-3 py-2 border border-gray-200 rounded-md text-sm focus:outline-none focus:border-[#1E3A5F]"
                                />
                                <span className="text-gray-400">to</span>
                                <input
                                    type="number"
                                    placeholder="Max Price"
                                    value={filters.maxPrice}
                                    onChange={(e) => handleFilterChange("maxPrice", e.target.value)}
                                    className="flex-1 px-3 py-2 border border-gray-200 rounded-md text-sm focus:outline-none focus:border-[#1E3A5F]"
                                />
                            </div>
                        </div>

                        {/* Area Range */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Area</label>
                            <div className="flex items-center gap-2">
                                <input
                                    type="number"
                                    placeholder="Min Area"
                                    value={filters.minArea}
                                    onChange={(e) => handleFilterChange("minArea", e.target.value)}
                                    className="flex-1 px-3 py-2 border border-gray-200 rounded-md text-sm focus:outline-none focus:border-[#1E3A5F]"
                                />
                                <span className="text-gray-400">to</span>
                                <input
                                    type="number"
                                    placeholder="Max Area"
                                    value={filters.maxArea}
                                    onChange={(e) => handleFilterChange("maxArea", e.target.value)}
                                    className="flex-1 px-3 py-2 border border-gray-200 rounded-md text-sm focus:outline-none focus:border-[#1E3A5F]"
                                />
                            </div>
                        </div>

                        {/* Year Built Range */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Year Built</label>
                            <div className="flex items-center gap-2">
                                <input
                                    type="number"
                                    placeholder="Min Year"
                                    value={filters.minYear}
                                    onChange={(e) => handleFilterChange("minYear", e.target.value)}
                                    className="flex-1 px-3 py-2 border border-gray-200 rounded-md text-sm focus:outline-none focus:border-[#1E3A5F]"
                                />
                                <span className="text-gray-400">to</span>
                                <input
                                    type="number"
                                    placeholder="Max Year"
                                    value={filters.maxYear}
                                    onChange={(e) => handleFilterChange("maxYear", e.target.value)}
                                    className="flex-1 px-3 py-2 border border-gray-200 rounded-md text-sm focus:outline-none focus:border-[#1E3A5F]"
                                />
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
