"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { HiOutlineHeart, HiHeart, HiOutlineLocationMarker } from "react-icons/hi";
import { IoBedOutline, IoLayersOutline } from "react-icons/io5";
import { LuBath } from "react-icons/lu";
import { TbArrowsSort } from "react-icons/tb";
import { useWeb3 } from "@/context/Web3Context";

interface PropertyCardProps {
    id: string;
    title: string;
    location: string;
    beds: number;
    baths: number;
    sqft: number;
    price: number;
    priceType?: "month" | "total";
    image: string;
    status: "rent" | "sale" | "Sold";
    owner?: string;
    viewMode?: "grid" | "list";
}

export default function PropertyCard({
    id,
    title,
    location,
    beds,
    baths,
    sqft,
    price,
    priceType = "month",
    image,
    status,
    owner,
    viewMode = "grid",
}: PropertyCardProps) {
    const [isFavorite, setIsFavorite] = useState(false);
    const [isHovered, setIsHovered] = useState(false);

    const { ethPrice, currentAccount } = useWeb3();
    const isOwner = currentAccount && owner && currentAccount.toLowerCase() === owner.toLowerCase();

    // Price is in ETH
    const formattedPrice = `${Number(price).toLocaleString(undefined, { minimumFractionDigits: 3, maximumFractionDigits: 6 })} ETH`;
    const usdPrice = ethPrice ? (price * ethPrice).toLocaleString("en-US", { style: "currency", currency: "USD" }) : null;

    if (viewMode === "list") {
        return (
            <div className="flex flex-col sm:flex-row bg-white rounded-lg overflow-hidden shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                {/* Image */}
                <div className="relative w-full sm:w-72 h-48 sm:h-auto flex-shrink-0">
                    <Image
                        src={image}
                        alt={title}
                        fill
                        className="object-cover"
                    />
                    <span className={`absolute top-3 left-3 px-3 py-1 text-xs font-medium rounded ${status === "rent" ? "bg-[#1E3A5F] text-white" : status === "Sold" ? "bg-red-500 text-white" : "bg-green-500 text-white"
                        }`}>
                        {status === "Sold" ? "Sold" : `For ${status === "rent" ? "Rent" : "Sale"}`}
                    </span>
                </div>

                {/* Content */}
                <div className="flex-1 p-5 flex flex-col justify-between">
                    <div>
                        <Link href={`/listing/${id}`}>
                            <h3 className="text-lg font-semibold text-[#1E3A5F] hover:text-[#2563EB] transition-colors mb-2">
                                {title}
                            </h3>
                        </Link>
                        <div className="flex items-center gap-1 text-gray-500 text-sm mb-4">
                            <HiOutlineLocationMarker className="w-4 h-4" />
                            <span>{location}</span>
                        </div>
                        <div className="flex items-center gap-4 text-gray-600 text-sm">
                            <div className="flex items-center gap-1">
                                <IoBedOutline className="w-4 h-4" />
                                <span>{beds}</span>
                            </div>
                            <span className="text-gray-300">|</span>
                            <div className="flex items-center gap-1">
                                <LuBath className="w-4 h-4" />
                                <span>{baths}</span>
                            </div>
                            <span className="text-gray-300">|</span>
                            <div className="flex items-center gap-1">
                                <IoLayersOutline className="w-4 h-4" />
                                <span>{sqft.toLocaleString()} Sq Ft</span>
                            </div>
                        </div>
                    </div>

                    <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-100">
                        <div>
                            <span className="text-xl font-bold text-[#1E3A5F]">{formattedPrice}</span>
                            {usdPrice && <span className="text-sm text-gray-500 ml-2">({usdPrice})</span>}
                            {priceType === "month" && (
                                <span className="text-sm text-gray-500">/Month</span>
                            )}
                        </div>
                        <div className="flex flex-col gap-2 items-end">
                            <div className="flex items-center gap-2">
                                <button
                                    onClick={() => setIsFavorite(!isFavorite)}
                                    className="p-2 rounded-full hover:bg-gray-100 transition-colors"
                                >
                                    {isFavorite ? (
                                        <HiHeart className="w-5 h-5 text-red-500" />
                                    ) : (
                                        <HiOutlineHeart className="w-5 h-5 text-gray-400" />
                                    )}
                                </button>
                                <button className="p-2 rounded-full hover:bg-gray-100 transition-colors">
                                    <TbArrowsSort className="w-5 h-5 text-gray-400" />
                                </button>
                                <Link
                                    href={`/listing/${id}`}
                                    className="ml-2 px-4 py-2 border border-[#1E3A5F] text-[#1E3A5F] text-sm font-medium rounded-md hover:bg-[#1E3A5F] hover:text-white transition-colors text-center min-w-[110px]"
                                >
                                    View Detail
                                </Link>
                            </div>
                            {status === "Sold" && isOwner && (
                                <Link
                                    href={`/resell-listing/${id}`}
                                    className="w-full sm:w-[110px] px-4 py-2 bg-[#F59E0B] text-white text-sm font-medium rounded-md hover:bg-[#d98c0a] transition-colors text-center"
                                >
                                    Resell
                                </Link>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    // Grid View
    return (
        <div
            className="bg-white rounded-lg overflow-hidden shadow-sm border border-gray-100 hover:shadow-md transition-shadow"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
        >
            {/* Image */}
            <div className="relative h-48">
                <Image
                    src={image}
                    alt={title}
                    fill
                    className="object-cover"
                />
                <span className={`absolute top-3 left-3 px-3 py-1 text-xs font-medium rounded ${status === "rent" ? "bg-[#1E3A5F] text-white" : status === "Sold" ? "bg-red-500 text-white" : "bg-green-500 text-white"
                    }`}>
                    {status === "Sold" ? "Sold" : `For ${status === "rent" ? "Rent" : "Sale"}`}
                </span>

                {/* Hover Actions */}
                <div className={`absolute top-3 right-3 flex flex-col gap-2 transition-opacity ${isHovered ? "opacity-100" : "opacity-0"
                    }`}>
                    <button
                        onClick={() => setIsFavorite(!isFavorite)}
                        className="p-2 bg-white rounded-full shadow-md hover:bg-gray-50 transition-colors"
                    >
                        {isFavorite ? (
                            <HiHeart className="w-4 h-4 text-red-500" />
                        ) : (
                            <HiOutlineHeart className="w-4 h-4 text-gray-600" />
                        )}
                    </button>
                    <button className="p-2 bg-white rounded-full shadow-md hover:bg-gray-50 transition-colors">
                        <TbArrowsSort className="w-4 h-4 text-gray-600" />
                    </button>
                </div>
            </div>

            {/* Content */}
            <div className="p-4">
                <Link href={`/listing/${id}`}>
                    <h3 className="text-base font-semibold text-gray-900 hover:text-[#1E3A5F] transition-colors mb-2">
                        {title}
                    </h3>
                </Link>
                <div className="flex items-center gap-1 text-gray-500 text-sm mb-3">
                    <HiOutlineLocationMarker className="w-4 h-4" />
                    <span className="truncate">{location}</span>
                </div>
                <div className="flex items-center gap-3 text-gray-600 text-sm mb-4">
                    <div className="flex items-center gap-1">
                        <IoBedOutline className="w-4 h-4" />
                        <span>{beds}</span>
                    </div>
                    <span className="text-gray-300">|</span>
                    <div className="flex items-center gap-1">
                        <LuBath className="w-4 h-4" />
                        <span>{baths}</span>
                    </div>
                    <span className="text-gray-300">|</span>
                    <div className="flex items-center gap-1">
                        <IoLayersOutline className="w-4 h-4" />
                        <span>{sqft.toLocaleString()} sqft</span>
                    </div>
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                    <div>
                        <span className="text-lg font-bold text-[#1E3A5F]">{formattedPrice}</span>
                        {usdPrice && <span className="text-xs text-gray-500 ml-1">({usdPrice})</span>}
                        {priceType === "month" && (
                            <span className="text-xs text-gray-500"> /Month</span>
                        )}
                    </div>
                    <div className="flex flex-col gap-2">
                        <Link
                            href={`/listing/${id}`}
                            className="px-3 py-1.5 border border-[#1E3A5F] text-[#1E3A5F] text-xs font-medium rounded-md hover:bg-[#1E3A5F] hover:text-white transition-colors text-center"
                        >
                            View Detail
                        </Link>
                        {status === "Sold" && isOwner && (
                            <Link
                                href={`/resell-listing/${id}`}
                                className="px-3 py-1.5 bg-[#F59E0B] text-white text-xs font-medium rounded-md hover:bg-[#d98c0a] transition-colors text-center"
                            >
                                Resell
                            </Link>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
