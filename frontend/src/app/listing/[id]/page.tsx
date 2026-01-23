"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";
import {
    HiOutlineLocationMarker,
    HiOutlineHeart,
    HiHeart,
    HiOutlinePhone,
    HiOutlineMail,
    HiOutlineShare,
    HiChevronRight,
    HiOutlineCheck,
    HiOutlineStar,
    HiStar,
} from "react-icons/hi";
import { IoBedOutline, IoLayersOutline, IoCarOutline } from "react-icons/io5";
import { LuBath } from "react-icons/lu";
import PropertyCard from "@/components/PropertyCard";
import SendMessageModal from "@/components/SendMessageModal";

// Mock property data
const mockProperty = {
    id: "1",
    title: "High-Rise Townhouse In California",
    location: "Southwestern Ontario, Ontario, Canada",
    price: 425000,
    pricePerSqft: 1200,
    beds: 2,
    baths: 2,
    parking: 2,
    sqft: 1200,
    propertyId: "HZ24",
    yearBuilt: 2020,
    status: "For Sale",
    type: "Townhouse",
    images: [
        "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800",
        "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800",
        "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800",
        "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800",
        "https://images.unsplash.com/photo-1600573472550-8090b5e0745e?w=800",
    ],
    information: {
        type: "Townhouse",
        status: "For Sale",
        kitchen: "2",
        parking: "Yes",
        beds: "4",
        baths: "2",
        area: "1,435 Sq Ft",
        builtYear: "2020",
    },
    amenities: ["HVAC", "Barbecue", "Laundry", "Dryer"],
    description: `Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed diam nonummy nibh euismod tincidunt ut laoreet dolore magna aliquam erat volutpat. Ut wisi enim ad minim veniam, quis nostrud exerci tation ullamcorper suscipit lobortis nisl ut aliquip ex ea commodo consequat.

Duis autem vel eum iriure dolor in hendrerit in vulputate velit esse molestie consequat, vel illum dolore eu feugiat nulla facilisis at vero eros et accumsan et iusto odio dignissim...`,
    agent: {
        name: "Rachel Dan",
        phone: "0485.526.258",
        image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200",
        rating: 5,
        reviews: 2,
    },
    reviews: [
        {
            id: "1",
            name: "Rachel Dan",
            rating: 5,
            comment: "Proin eu volutpat lorem. Donec efficitur dolor tempor consequat...",
            image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100",
        },
        {
            id: "2",
            name: "Rachel Dan",
            rating: 5,
            comment: "Proin eu volutpat lorem. Donec efficitur dolor tempor consequat...",
            image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100",
        },
    ],
};

const similarProperties = [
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
        price: 3389,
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
];

const floorPlanTabs = ["Main Floor Plan", "First Floor Plan", "2nd Floor Plan", "3rd Floor Plan"];

export default function PropertyDetailPage() {
    const params = useParams();
    const [isFavorite, setIsFavorite] = useState(false);
    const [selectedImage, setSelectedImage] = useState(0);
    const [activeFloorPlan, setActiveFloorPlan] = useState(0);
    const [isMessageModalOpen, setIsMessageModalOpen] = useState(false);

    const property = mockProperty;

    const formattedPrice = new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "USD",
        minimumFractionDigits: 0,
        maximumFractionDigits: 0,
    }).format(property.price);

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
                        <Link href="/listing" className="text-gray-300 hover:text-white transition-colors">
                            Listing
                        </Link>
                        <HiChevronRight className="w-4 h-4 text-gray-400" />
                        <span className="text-white">Detail</span>
                    </nav>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                {/* Header */}
                <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4 mb-6">
                    <div>
                        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">
                            {property.title}
                        </h1>
                        <div className="flex items-center gap-1 text-gray-500">
                            <HiOutlineLocationMarker className="w-5 h-5" />
                            <span>{property.location}</span>
                        </div>
                    </div>
                    <div className="text-right">
                        <p className="text-2xl sm:text-3xl font-bold text-[#1E3A5F]">{formattedPrice}</p>
                    </div>
                </div>

                {/* Image Gallery */}
                <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 mb-8">
                    <div className="lg:col-span-2 relative h-64 sm:h-80 lg:h-96 rounded-lg overflow-hidden">
                        <Image
                            src={property.images[selectedImage]}
                            alt={property.title}
                            fill
                            className="object-cover"
                        />
                    </div>
                    <div className="lg:col-span-2 grid grid-cols-3 gap-2">
                        {property.images.slice(1, 4).map((image, index) => (
                            <div
                                key={index}
                                className="relative h-32 lg:h-44 rounded-lg overflow-hidden cursor-pointer"
                                onClick={() => setSelectedImage(index + 1)}
                            >
                                <Image
                                    src={image}
                                    alt={`${property.title} ${index + 2}`}
                                    fill
                                    className="object-cover hover:scale-105 transition-transform"
                                />
                            </div>
                        ))}
                        {property.images.length > 4 && (
                            <div className="relative h-32 lg:h-44 rounded-lg overflow-hidden cursor-pointer">
                                <Image
                                    src={property.images[4]}
                                    alt={`${property.title} 5`}
                                    fill
                                    className="object-cover"
                                />
                                <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                                    <span className="text-white text-xl font-semibold">
                                        +{property.images.length - 4}
                                    </span>
                                </div>
                            </div>
                        )}
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Main Content */}
                    <div className="lg:col-span-2 space-y-8">
                        {/* Overview */}
                        <div className="bg-white rounded-lg p-6 shadow-sm">
                            <div className="flex items-center justify-between mb-4">
                                <h2 className="text-xl font-semibold text-gray-900">Overview</h2>
                                <span className="text-sm text-gray-500">Property ID: {property.propertyId}</span>
                            </div>
                            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
                                <div className="flex items-center gap-3">
                                    <IoBedOutline className="w-6 h-6 text-gray-400" />
                                    <div>
                                        <p className="text-lg font-semibold text-gray-900">{property.beds}</p>
                                        <p className="text-sm text-gray-500">Bedrooms</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-3">
                                    <LuBath className="w-6 h-6 text-gray-400" />
                                    <div>
                                        <p className="text-lg font-semibold text-gray-900">{property.baths}</p>
                                        <p className="text-sm text-gray-500">Bathrooms</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-3">
                                    <IoCarOutline className="w-6 h-6 text-gray-400" />
                                    <div>
                                        <p className="text-lg font-semibold text-gray-900">{property.parking}</p>
                                        <p className="text-sm text-gray-500">Parking</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-3">
                                    <IoLayersOutline className="w-6 h-6 text-gray-400" />
                                    <div>
                                        <p className="text-lg font-semibold text-gray-900">{property.sqft.toLocaleString()}</p>
                                        <p className="text-sm text-gray-500">Sqft</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Information */}
                        <div className="bg-white rounded-lg p-6 shadow-sm">
                            <h2 className="text-xl font-semibold text-gray-900 mb-4">Information</h2>
                            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                                {Object.entries(property.information).map(([key, value]) => (
                                    <div key={key} className="border-b border-gray-100 pb-3">
                                        <p className="text-sm text-gray-500 capitalize">{key.replace(/([A-Z])/g, ' $1').trim()}</p>
                                        <p className="font-medium text-gray-900">{value}</p>
                                    </div>
                                ))}
                            </div>

                            {/* Amenities */}
                            <div className="mt-6 pt-6 border-t border-gray-200">
                                <div className="flex flex-wrap gap-6">
                                    {property.amenities.map((amenity) => (
                                        <div key={amenity} className="flex items-center gap-2">
                                            <HiOutlineCheck className="w-5 h-5 text-[#1E3A5F]" />
                                            <span className="text-sm text-gray-700">{amenity}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Description */}
                        <div className="bg-white rounded-lg p-6 shadow-sm">
                            <p className="text-gray-600 leading-relaxed whitespace-pre-line">
                                {property.description}
                            </p>
                        </div>

                        {/* Map Location */}
                        <div className="bg-white rounded-lg p-6 shadow-sm">
                            <h2 className="text-xl font-semibold text-gray-900 mb-4">Map Location</h2>
                            <div className="h-64 bg-gray-200 rounded-lg flex items-center justify-center">
                                <p className="text-gray-500">Map placeholder</p>
                            </div>
                        </div>

                        {/* Floor Plans */}
                        <div className="bg-white rounded-lg p-6 shadow-sm">
                            <h2 className="text-xl font-semibold text-gray-900 mb-4">Floor Plans</h2>
                            <div className="flex flex-wrap gap-2 mb-4">
                                {floorPlanTabs.map((tab, index) => (
                                    <button
                                        key={tab}
                                        onClick={() => setActiveFloorPlan(index)}
                                        className={`px-4 py-2 text-sm rounded-md transition-colors ${activeFloorPlan === index
                                                ? "bg-[#1E3A5F] text-white"
                                                : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                                            }`}
                                    >
                                        {tab}
                                    </button>
                                ))}
                            </div>
                            <div className="h-64 bg-gray-100 rounded-lg flex items-center justify-center">
                                <p className="text-gray-500">Floor plan {activeFloorPlan + 1} image</p>
                            </div>
                        </div>

                        {/* Video */}
                        <div className="bg-white rounded-lg p-6 shadow-sm">
                            <h2 className="text-xl font-semibold text-gray-900 mb-4">Video</h2>
                            <div className="relative h-64 sm:h-80 bg-gray-900 rounded-lg flex items-center justify-center">
                                <div className="text-center text-white">
                                    <div className="w-16 h-16 bg-red-600 rounded-full flex items-center justify-center mx-auto mb-2">
                                        <span className="text-2xl">▶</span>
                                    </div>
                                    <p className="text-sm text-gray-300">Property Video Tour</p>
                                </div>
                            </div>
                        </div>

                        {/* Reviews */}
                        <div className="bg-white rounded-lg p-6 shadow-sm">
                            <div className="flex items-center justify-between mb-6">
                                <h2 className="text-xl font-semibold text-gray-900">What Our Customers Say</h2>
                                <button className="px-4 py-2 bg-[#1E3A5F] text-white text-sm font-medium rounded-md hover:bg-[#1a3354] transition-colors">
                                    Add Review
                                </button>
                            </div>
                            <div className="flex items-center gap-4 mb-6">
                                <div className="flex items-center">
                                    {[...Array(5)].map((_, i) => (
                                        <HiStar key={i} className="w-5 h-5 text-yellow-400" />
                                    ))}
                                </div>
                                <span className="text-sm text-gray-500">5.0 • {property.reviews.length} Reviews</span>
                            </div>
                            <div className="space-y-4">
                                {property.reviews.map((review) => (
                                    <div key={review.id} className="flex gap-4 pb-4 border-b border-gray-100 last:border-0">
                                        <div className="relative w-12 h-12 rounded-full overflow-hidden flex-shrink-0">
                                            <Image
                                                src={review.image}
                                                alt={review.name}
                                                fill
                                                className="object-cover"
                                            />
                                        </div>
                                        <div>
                                            <div className="flex items-center gap-2 mb-1">
                                                <h4 className="font-medium text-gray-900">{review.name}</h4>
                                                <div className="flex">
                                                    {[...Array(review.rating)].map((_, i) => (
                                                        <HiStar key={i} className="w-4 h-4 text-yellow-400" />
                                                    ))}
                                                </div>
                                            </div>
                                            <p className="text-sm text-gray-600">{review.comment}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Sidebar */}
                    <div className="space-y-6">
                        {/* Agent Card */}
                        <div className="bg-white rounded-lg p-6 shadow-sm sticky top-20">
                            <div className="flex items-center gap-3 mb-4">
                                <div className="relative w-14 h-14 rounded-full overflow-hidden">
                                    <Image
                                        src={property.agent.image}
                                        alt={property.agent.name}
                                        fill
                                        className="object-cover"
                                    />
                                </div>
                                <div>
                                    <h3 className="font-semibold text-gray-900">{property.agent.name}</h3>
                                    <div className="flex items-center gap-1">
                                        {[...Array(property.agent.rating)].map((_, i) => (
                                            <HiStar key={i} className="w-4 h-4 text-yellow-400" />
                                        ))}
                                        <span className="text-xs text-gray-500 ml-1">({property.agent.reviews} Reviews)</span>
                                    </div>
                                </div>
                            </div>

                            <div className="flex items-center gap-1 text-gray-600 mb-4">
                                <HiOutlineLocationMarker className="w-4 h-4" />
                                <span className="text-sm">{property.location}</span>
                            </div>

                            <div className="text-2xl font-bold text-[#1E3A5F] mb-1">{formattedPrice}</div>
                            <p className="text-sm text-gray-500 mb-6">${property.pricePerSqft}/sq ft</p>

                            <div className="space-y-3">
                                <button className="w-full py-3 bg-[#1E3A5F] text-white text-sm font-medium rounded-md hover:bg-[#1a3354] transition-colors flex items-center justify-center gap-2">
                                    <HiOutlinePhone className="w-5 h-5" />
                                    Call Us Now !
                                </button>
                                <button
                                    onClick={() => setIsMessageModalOpen(true)}
                                    className="w-full py-3 border border-[#1E3A5F] text-[#1E3A5F] text-sm font-medium rounded-md hover:bg-[#1E3A5F] hover:text-white transition-colors flex items-center justify-center gap-2"
                                >
                                    <HiOutlineMail className="w-5 h-5" />
                                    Send A Message
                                </button>
                            </div>

                            <div className="flex items-center justify-center gap-4 mt-6 pt-6 border-t border-gray-200">
                                <button
                                    onClick={() => setIsFavorite(!isFavorite)}
                                    className="flex items-center gap-1 text-sm text-gray-600 hover:text-[#1E3A5F] transition-colors"
                                >
                                    {isFavorite ? (
                                        <HiHeart className="w-5 h-5 text-red-500" />
                                    ) : (
                                        <HiOutlineHeart className="w-5 h-5" />
                                    )}
                                    <span>Save</span>
                                </button>
                                <button className="flex items-center gap-1 text-sm text-gray-600 hover:text-[#1E3A5F] transition-colors">
                                    <HiOutlineShare className="w-5 h-5" />
                                    <span>Share</span>
                                </button>
                            </div>
                        </div>

                        {/* New Template Promo */}
                        <div className="relative h-48 rounded-lg overflow-hidden">
                            <Image
                                src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=600"
                                alt="Promo"
                                fill
                                className="object-cover"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex flex-col justify-end p-4">
                                <h3 className="text-white font-semibold mb-1">New Template</h3>
                                <p className="text-gray-200 text-sm mb-3">
                                    Advertise your real estate to a wider audience with our landing page.
                                </p>
                                <button className="w-fit px-4 py-2 bg-[#1E3A5F] text-white text-sm font-medium rounded-md hover:bg-[#1a3354] transition-colors">
                                    Try It Now
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Similar Properties */}
                <div className="mt-12">
                    <h2 className="text-2xl font-bold text-gray-900 text-center mb-8">Similar Properties</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {similarProperties.map((property) => (
                            <PropertyCard key={property.id} {...property} viewMode="grid" />
                        ))}
                    </div>
                </div>
            </div>

            {/* Send Message Modal */}
            <SendMessageModal
                isOpen={isMessageModalOpen}
                onClose={() => setIsMessageModalOpen(false)}
                agent={property.agent}
            />
        </div>
    );
}
