"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { HiArrowLeft, HiUpload } from "react-icons/hi";
import { useWeb3 } from "@/context/Web3Context";
import axios from "axios";
import toast from "react-hot-toast";

export default function ResellListingPage() {
    const { id } = useParams();
    const { getProperty, updateProperty, currentAccount } = useWeb3();
    const router = useRouter();
    const [isLoading, setIsLoading] = useState(true);
    const [isSubmitting, setIsSubmitting] = useState(false);

    const [formData, setFormData] = useState({
        title: "",
        location: "",
        propertyType: "apartment",
        status: "sale",
        price: "",
        currency: "USD",
        priceType: "month",
        beds: "",
        baths: "",
        sqft: "",
        parking: "",
        kitchen: "",
        yearBuilt: "",
        description: "",
        features: [] as string[],
        images: [] as string[],
    });

    const amenitiesList = [
        "HVAC", "Barbecue", "Laundry", "Dryer", "Pool", "Gym", "Elevator", "Wifi", "Parking"
    ];

    useEffect(() => {
        const fetchProperty = async () => {
            if (!id) return;
            setIsLoading(true);
            try {
                const data = await getProperty(Number(id));
                if (data) {
                    setFormData({
                        title: data.title,
                        location: data.location,
                        propertyType: data.category.toLowerCase(),
                        status: "sale", // Default to sale for resale
                        price: data.price,
                        currency: data.currency,
                        priceType: data.priceType,
                        beds: data.beds.toString(),
                        baths: data.baths.toString(),
                        sqft: data.sqft.toString(),
                        parking: data.parking.toString(),
                        kitchen: data.kitchen.toString(),
                        yearBuilt: data.yearBuilt.toString(),
                        description: data.description,
                        features: data.amenities || [],
                        images: data.images || [],
                    });
                }
            } catch (error) {
                console.error("Error fetching property:", error);
                toast.error("Failed to load property details.");
            } finally {
                setIsLoading(false);
            }
        };

        fetchProperty();
    }, [id, getProperty]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleFeatureChange = (amenity: string) => {
        setFormData((prev) => {
            const features = prev.features.includes(amenity)
                ? prev.features.filter(f => f !== amenity)
                : [...prev.features, amenity];
            return { ...prev, features };
        });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!currentAccount) {
            toast.error("Please connect your wallet first!");
            return;
        }

        setIsSubmitting(true);
        const loadingToast = toast.loading("Updating listing on blockchain...");

        try {
            const formToSubmit = {
                propertyId: Number(id),
                title: formData.title,
                propertyType: formData.propertyType,
                price: formData.price,
                description: formData.description,
                location: formData.location,
                status: formData.status,
                currency: formData.currency,
                priceType: formData.status === 'rent' ? formData.priceType : "",
                beds: Number(formData.beds),
                baths: formData.baths,
                sqft: Number(formData.sqft),
                parking: Number(formData.parking),
                kitchen: Number(formData.kitchen),
                yearBuilt: Number(formData.yearBuilt),
                amenities: formData.features,
                images: formData.images
            };

            await updateProperty(formToSubmit);
            toast.success("Property relisted successfully!", { id: loadingToast });
            router.push(`/listing/${id}`);
        } catch (error) {
            console.error("Error updating listing:", error);
            toast.error("Failed to relist property.", { id: loadingToast });
        } finally {
            setIsSubmitting(false);
        }
    };

    if (isLoading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gray-50">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#1E3A5F]"></div>
            </div>
        );
    }

    return (
        <div className="bg-gray-50 min-h-screen py-10">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="mb-8">
                    <Link href={`/listing/${id}`} className="inline-flex items-center text-sm text-gray-500 hover:text-[#1E3A5F] transition-colors mb-4">
                        <HiArrowLeft className="w-4 h-4 mr-1" />
                        Back to Property
                    </Link>
                    <h1 className="text-3xl font-bold text-gray-900">Resell Property</h1>
                    <p className="mt-2 text-gray-600">Update the details and price to relist this property on the market.</p>
                </div>

                <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                    <div className="p-8 space-y-8">
                        <div>
                            <h2 className="text-xl font-semibold text-gray-900 mb-4 pb-2 border-b border-gray-100">Listing Details</h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="col-span-2">
                                    <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-1">Property Title</label>
                                    <input
                                        type="text"
                                        id="title"
                                        name="title"
                                        value={formData.title}
                                        onChange={handleChange}
                                        className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-[#1E3A5F] focus:ring-1 focus:ring-[#1E3A5F] outline-none transition-all"
                                        required
                                    />
                                </div>
                                <div>
                                    <label htmlFor="status" className="block text-sm font-medium text-gray-700 mb-1">New Status</label>
                                    <select
                                        id="status"
                                        name="status"
                                        value={formData.status}
                                        onChange={handleChange}
                                        className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-[#1E3A5F] focus:ring-1 focus:ring-[#1E3A5F] outline-none transition-all bg-white"
                                    >
                                        <option value="sale">For Sale</option>
                                        <option value="rent">For Rent</option>
                                    </select>
                                </div>
                                <div>
                                    <label htmlFor="price" className="block text-sm font-medium text-gray-700 mb-1">New Price (ETH)</label>
                                    <input
                                        type="number"
                                        id="price"
                                        name="price"
                                        value={formData.price}
                                        onChange={handleChange}
                                        min="0"
                                        step="0.0001"
                                        placeholder="0.00"
                                        className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-[#1E3A5F] focus:ring-1 focus:ring-[#1E3A5F] outline-none transition-all"
                                        required
                                    />
                                </div>
                            </div>
                        </div>

                        <div>
                            <h2 className="text-xl font-semibold text-gray-900 mb-4 pb-2 border-b border-gray-100">Description</h2>
                            <textarea
                                id="description"
                                name="description"
                                value={formData.description}
                                onChange={handleChange}
                                rows={5}
                                className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-[#1E3A5F] focus:ring-1 focus:ring-[#1E3A5F] outline-none transition-all resize-y"
                                required
                            />
                        </div>
                    </div>

                    <div className="bg-gray-50 px-8 py-6 border-t border-gray-100 flex justify-end gap-4">
                        <Link
                            href={`/listing/${id}`}
                            className="px-6 py-2.5 rounded-lg text-gray-700 bg-white border border-gray-300 hover:bg-gray-50 font-medium transition-colors"
                        >
                            Cancel
                        </Link>
                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className={`px-6 py-2.5 rounded-lg text-white font-medium shadow-sm transition-colors ${isSubmitting ? "bg-gray-400 cursor-not-allowed" : "bg-[#1E3A5F] hover:bg-[#162c46]"}`}
                        >
                            {isSubmitting ? "Updating..." : "Relist Property"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
