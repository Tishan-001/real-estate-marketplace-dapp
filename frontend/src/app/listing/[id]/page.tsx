"use client";

import { useState, useEffect } from "react";
import toast from "react-hot-toast";
import Image from "next/image";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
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
import { useWeb3 } from "@/context/Web3Context";

const floorPlanTabs = ["Main Floor Plan", "First Floor Plan", "2nd Floor Plan", "3rd Floor Plan"];

export default function PropertyDetailPage() {
    const params = useParams();
    const router = useRouter();
    const { id } = params;
    const { getProperty, getAllProperties, getUser, getProductReviews, buyProperty, addReview, currentAccount, ethPrice } = useWeb3();
    const [property, setProperty] = useState<any>(null);
    const [similarProperties, setSimilarProperties] = useState<any[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    const [isFavorite, setIsFavorite] = useState(false);
    const [selectedImage, setSelectedImage] = useState(0);
    const [isMessageModalOpen, setIsMessageModalOpen] = useState(false);

    // Review Form State
    const [showReviewForm, setShowReviewForm] = useState(false);
    const [reviewRating, setReviewRating] = useState(5);
    const [reviewComment, setReviewComment] = useState("");
    const [isSubmittingReview, setIsSubmittingReview] = useState(false);
    const [isBuying, setIsBuying] = useState(false);

    useEffect(() => {
        const fetchPropertyData = async () => {
            if (!id) return;
            setIsLoading(true);

            // Fetch current property
            const data = await getProperty(Number(id));

            if (data) {
                // Fetch Owner Profile
                let ownerName = "Blockchain Seller";
                let ownerEmail = "";
                const ownerProfile = await getUser(data.owner);
                if (ownerProfile) {
                    if (ownerProfile.username) ownerName = ownerProfile.username;
                    if (ownerProfile.email) ownerEmail = ownerProfile.email;
                }

                // Fetch Reviews
                const reviewsData = await getProductReviews(Number(id));
                const formattedReviews = await Promise.all(reviewsData.map(async (review: any) => {
                    const reviewerProfile = await getUser(review.reviewer);
                    return {
                        id: review.reviewer + review.productId, // pseudo unique id
                        name: reviewerProfile?.username || "Anonymous User",
                        rating: review.rating,
                        comment: review.comment,
                        image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150",
                        reviewerAddress: review.reviewer
                    };
                }));

                // Map contract data to UI format
                const mappedProperty = {
                    id: data.propertyId.toString(),
                    title: data.title,
                    location: data.location,
                    price: parseFloat(data.price),
                    rawPrice: data.price, // Store raw price for buying
                    pricePerSqft: data.sqft > 0 ? Math.round(parseFloat(data.price) / data.sqft) : 0,
                    beds: data.beds,
                    baths: data.baths,
                    parking: data.parking,
                    sqft: data.sqft,
                    propertyId: `PROP-${data.propertyId}`,
                    yearBuilt: data.yearBuilt,
                    status: data.status,
                    type: data.category,
                    images: data.images && data.images.length > 0 ? data.images : ["https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800"],
                    information: {
                        type: data.category,
                        status: data.status,
                        kitchen: data.kitchen.toString(),
                        parking: data.parking > 0 ? "Yes" : "No",
                        beds: data.beds.toString(),
                        baths: data.baths.toString(),
                        area: `${data.sqft.toLocaleString()} Sq Ft`,
                        builtYear: data.yearBuilt.toString(),
                    },
                    amenities: data.amenities,
                    description: data.description,
                    agent: {
                        name: ownerName,
                        address: data.owner,
                        email: ownerEmail,
                        phone: "Contact via Email",
                        image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=200", // placeholder
                        rating: 5,
                        reviews: formattedReviews.length,
                    },
                    reviews: formattedReviews,
                };
                setProperty(mappedProperty);

                // Fetch similar properties
                const allProps = await getAllProperties();
                const similar = allProps
                    .filter((p: any) => p.propertyId !== Number(id))
                    .slice(0, 3)
                    .map((item: any) => ({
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

                setSimilarProperties(similar);
            }

            setIsLoading(false);
        };

        fetchPropertyData();
    }, [id, getProperty, getAllProperties, getUser, getProductReviews]);

    const handleBuyProperty = async () => {
        if (!currentAccount) {
            toast.error("Please sign in to buy property");
            return router.push("/signin");
        }

        try {
            // Check if user is registered
            const user = await getUser(currentAccount);
            if (!user || !user.isRegistered) {
                toast.error("Please register your account to buy property");
                return router.push("/signin");
            }

            const loadingToast = toast.loading("Processing purchase...");
            setIsBuying(true);
            await buyProperty(Number(id), property.rawPrice);
            toast.success("Property purchased successfully!", { id: loadingToast });
            // Refresh data
            window.location.reload();
        } catch (error) {
            console.error(error);
            toast.error("Error purchasing property");
        } finally {
            setIsBuying(false);
        }
    };

    const handleSubmitReview = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!currentAccount) return toast.error("Please connect wallet");

        try {
            const loadingToast = toast.loading("Submitting review...");
            setIsSubmittingReview(true);
            await addReview(Number(id), reviewRating, reviewComment);
            toast.success("Review added successfully!", { id: loadingToast });
            setReviewComment("");
            setShowReviewForm(false);
            // Refresh data
            window.location.reload();
        } catch (error) {
            console.error(error);
            toast.error("Error adding review");
        } finally {
            setIsSubmittingReview(false);
        }
    };

    if (isLoading) {
        return <div className="min-h-screen flex items-center justify-center">Loading Property Details...</div>;
    }

    if (!property) {
        return <div className="min-h-screen flex items-center justify-center">Property not found.</div>;
    }

    const formattedPrice = `${Number(property.price).toLocaleString(undefined, { minimumFractionDigits: 3, maximumFractionDigits: 6 })} ETH`;
    const usdPrice = ethPrice ? (property.price * ethPrice).toLocaleString("en-US", { style: "currency", currency: "USD" }) : null;

    const isOwner = currentAccount && property.agent.address && currentAccount.toLowerCase() === property.agent.address.toLowerCase();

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
                        {usdPrice && <p className="text-sm text-gray-500">~ {usdPrice}</p>}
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
                        {property.images.slice(1, 4).map((image: string, index: number) => (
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
                                        <p className="text-sm text-gray-500">Sq Ft</p>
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
                                        <p className="font-medium text-gray-900">{value as React.ReactNode}</p>
                                    </div>
                                ))}
                            </div>

                            {/* Amenities */}
                            <div className="mt-6 pt-6 border-t border-gray-200">
                                <div className="flex flex-wrap gap-6">
                                    {(property.amenities as string[]).map((amenity: string) => (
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

                        {/* Reviews */}
                        <div className="bg-white rounded-lg p-6 shadow-sm">
                            <div className="flex items-center justify-between mb-6">
                                <h2 className="text-xl font-semibold text-gray-900">What Our Customers Say</h2>
                                <div className="flex items-center gap-2">
                                    <span className="text-lg font-bold text-gray-900">5.0</span>
                                    <div className="flex">
                                        <HiStar className="w-5 h-5 text-yellow-400" />
                                    </div>
                                    <span className="text-sm text-gray-500">({property.reviews.length} Reviews)</span>
                                </div>
                                <button
                                    onClick={() => setShowReviewForm(!showReviewForm)}
                                    className="px-4 py-2 bg-[#1E3A5F] text-white text-sm font-medium rounded-md hover:bg-[#1a3354] transition-colors"
                                >
                                    {showReviewForm ? "Cancel" : "Add Review"}
                                </button>
                            </div>

                            {/* Add Review Form */}
                            {showReviewForm && (
                                <form onSubmit={handleSubmitReview} className="mb-8 p-4 bg-gray-50 rounded-lg">
                                    <div className="mb-4">
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Rating</label>
                                        <div className="flex gap-2">
                                            {[1, 2, 3, 4, 5].map((star) => (
                                                <button
                                                    key={star}
                                                    type="button"
                                                    onClick={() => setReviewRating(star)}
                                                    className="focus:outline-none"
                                                >
                                                    <HiStar className={`w-6 h-6 ${star <= reviewRating ? 'text-yellow-400' : 'text-gray-300'}`} />
                                                </button>
                                            ))}
                                        </div>
                                    </div>
                                    <div className="mb-4">
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Comment</label>
                                        <textarea
                                            value={reviewComment}
                                            onChange={(e) => setReviewComment(e.target.value)}
                                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-[#1E3A5F]"
                                            rows={3}
                                            placeholder="Write your review here..."
                                            required
                                        />
                                    </div>
                                    <button
                                        type="submit"
                                        disabled={isSubmittingReview}
                                        className="px-4 py-2 bg-[#1E3A5F] text-white text-sm font-medium rounded-md hover:bg-[#1a3354] transition-colors disabled:opacity-50"
                                    >
                                        {isSubmittingReview ? "Submitting..." : "Submit Review"}
                                    </button>
                                </form>
                            )}

                            <div className="space-y-4">
                                {(property.reviews as any[]).map((review: any) => (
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
                            {usdPrice && <p className="text-sm text-gray-500 mb-1">~ {usdPrice}</p>}
                            <p className="text-sm text-gray-500 mb-6">${property.pricePerSqft}/sq ft</p>

                            <div className="space-y-3">
                                {isOwner ? (
                                    <div className="space-y-3">
                                        <div className="w-full py-3 bg-gray-100 text-gray-700 text-sm font-medium rounded-md text-center">
                                            You own this property
                                        </div>
                                        {property.status === "Sold" && (
                                            <Link
                                                href={`/resell-listing/${id}`}
                                                className="w-full py-3 bg-[#F59E0B] text-white text-sm font-medium rounded-md hover:bg-[#d98c0a] transition-colors flex items-center justify-center gap-2"
                                            >
                                                Resell This Property
                                            </Link>
                                        )}
                                    </div>
                                ) : (
                                    <button
                                        onClick={handleBuyProperty}
                                        disabled={isBuying || property.status === "Sold"}
                                        className="w-full py-3 bg-[#1E3A5F] text-white text-sm font-medium rounded-md hover:bg-[#1a3354] transition-colors flex items-center justify-center gap-2 disabled:opacity-50"
                                    >
                                        {property.status === "Sold" ? "Sold Out" : (isBuying ? "Processing..." : "Buy Property")}
                                    </button>
                                )}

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
