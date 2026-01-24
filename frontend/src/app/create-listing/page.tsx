"use client";

import { useState } from "react";
import Link from "next/link";
import { HiArrowLeft, HiUpload } from "react-icons/hi";

import { useWeb3 } from "@/context/Web3Context";
import { useRouter } from "next/navigation";
import axios from "axios";
import toast from "react-hot-toast";

export default function CreateListingPage() {
    const { listProperty, currentAccount, ethPrices } = useWeb3();
    const router = useRouter();
    const [isLoading, setIsLoading] = useState(false);

    const [formData, setFormData] = useState({
        title: "",
        location: "",
        propertyType: "apartment",
        status: "rent",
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
    });

    const [images, setImages] = useState<File[]>([]);
    const [uploading, setUploading] = useState(false);

    const amenitiesList = [
        "HVAC", "Barbecue", "Laundry", "Dryer", "Pool", "Gym", "Elevator", "Wifi", "Parking"
    ];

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

    const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files) {
            setImages((prev) => [...prev, ...Array.from(e.target.files!)]);
        }
    };

    const uploadToCloudinary = async (file: File) => {
        const uploadPreset = process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET || "";
        const cloudName = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME || "";

        console.log("DEBUG: Cloudinary Config:", { cloudName, uploadPreset });

        const formData = new FormData();
        formData.append("file", file);
        formData.append("upload_preset", uploadPreset);
        formData.append("cloud_name", cloudName);

        try {
            const res = await axios.post(
                `https://api.cloudinary.com/v1_1/${process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME}/image/upload`,
                formData
            );
            return res.data.secure_url;
        } catch (error: any) {
            console.error("Error uploading image:", error);
            if (error.response) {
                console.error("Cloudinary Error Details:", error.response.data);
                alert(`Upload Failed: ${error.response.data.error?.message || "Unknown Error"}`);
            }
            return null;
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!currentAccount) {
            toast.error("Please connect your wallet first!");
            return;
        }

        setIsLoading(true);
        setUploading(true);

        const loadingToast = toast.loading("Uploading images...");

        try {
            // Upload images first
            const uploadedImageUrls = await Promise.all(
                images.map(async (img) => {
                    const url = await uploadToCloudinary(img);
                    return url;
                })
            );

            // Filter out failed uploads
            const validImageUrls = uploadedImageUrls.filter((url) => url !== null);

            if (validImageUrls.length === 0 && images.length > 0) {
                toast.error("Failed to upload images. Check connection.", { id: loadingToast });
                return;
            }

            toast.loading("Creating listing on blockchain...", { id: loadingToast });

            const formToSubmit = {
                title: formData.title,
                propertyType: formData.propertyType,
                price: formData.price,
                description: formData.description,
                location: formData.location,
                status: formData.status,
                currency: formData.currency,
                priceType: formData.status === 'rent' ? formData.priceType : "",
                beds: Number(formData.beds),
                baths: formData.baths, // passing as string
                sqft: Number(formData.sqft),
                parking: Number(formData.parking),
                kitchen: Number(formData.kitchen),
                yearBuilt: Number(formData.yearBuilt),
                amenities: formData.features,
                images: validImageUrls.length > 0 ? validImageUrls : ["https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=400"]
            };

            await listProperty(formToSubmit);
            toast.success("Property listed successfully!", { id: loadingToast });
            router.push("/");
        } catch (error) {
            console.error("Error creating listing:", error);
            toast.error("Failed to create listing.", { id: loadingToast });
        } finally {
            setIsLoading(false);
            setUploading(false);
        }
    };

    return (
        <div className="bg-gray-50 min-h-screen py-10">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header with Back Button */}
                <div className="mb-8">
                    <Link href="/" className="inline-flex items-center text-sm text-gray-500 hover:text-[#1E3A5F] transition-colors mb-4">
                        <HiArrowLeft className="w-4 h-4 mr-1" />
                        Back to Home
                    </Link>
                    <h1 className="text-3xl font-bold text-gray-900">Create a New Listing</h1>
                    <p className="mt-2 text-gray-600">Fill in the details below to publish your property.</p>
                </div>

                <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                    <div className="p-8 space-y-8">
                        {/* Section 1: Basic Details */}
                        <div>
                            <h2 className="text-xl font-semibold text-gray-900 mb-4 pb-2 border-b border-gray-100">Basic Details</h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="col-span-2">
                                    <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-1">Property Title</label>
                                    <input
                                        type="text"
                                        id="title"
                                        name="title"
                                        value={formData.title}
                                        onChange={handleChange}
                                        placeholder="e.g. Modern Apartment in City Center"
                                        className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-[#1E3A5F] focus:ring-1 focus:ring-[#1E3A5F] outline-none transition-all placeholder:text-gray-400"
                                        required
                                    />
                                </div>
                                <div className="col-span-2">
                                    <label htmlFor="location" className="block text-sm font-medium text-gray-700 mb-1">Location</label>
                                    <input
                                        type="text"
                                        id="location"
                                        name="location"
                                        value={formData.location}
                                        onChange={handleChange}
                                        placeholder="e.g. 123 Main St, New York, NY"
                                        className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-[#1E3A5F] focus:ring-1 focus:ring-[#1E3A5F] outline-none transition-all placeholder:text-gray-400"
                                        required
                                    />
                                </div>
                                <div>
                                    <label htmlFor="propertyType" className="block text-sm font-medium text-gray-700 mb-1">Property Type</label>
                                    <select
                                        id="propertyType"
                                        name="propertyType"
                                        value={formData.propertyType}
                                        onChange={handleChange}
                                        className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-[#1E3A5F] focus:ring-1 focus:ring-[#1E3A5F] outline-none transition-all bg-white"
                                    >
                                        <option value="apartment">Apartment</option>
                                        <option value="house">House</option>
                                        <option value="condo">Condo</option>
                                        <option value="townhouse">Townhouse</option>
                                        <option value="villa">Villa</option>
                                    </select>
                                </div>
                                <div>
                                    <label htmlFor="status" className="block text-sm font-medium text-gray-700 mb-1">Status</label>
                                    <select
                                        id="status"
                                        name="status"
                                        value={formData.status}
                                        onChange={handleChange}
                                        className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-[#1E3A5F] focus:ring-1 focus:ring-[#1E3A5F] outline-none transition-all bg-white"
                                    >
                                        <option value="rent">For Rent</option>
                                        <option value="sale">For Sale</option>
                                    </select>
                                </div>
                                <div>
                                    <label htmlFor="yearBuilt" className="block text-sm font-medium text-gray-700 mb-1">Year Built</label>
                                    <input
                                        type="number"
                                        id="yearBuilt"
                                        name="yearBuilt"
                                        value={formData.yearBuilt}
                                        onChange={handleChange}
                                        min="1800"
                                        placeholder="e.g. 2024"
                                        className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-[#1E3A5F] focus:ring-1 focus:ring-[#1E3A5F] outline-none transition-all placeholder:text-gray-400"
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Section 2: Pricing */}
                        <div>
                            <h2 className="text-xl font-semibold text-gray-900 mb-4 pb-2 border-b border-gray-100">Pricing</h2>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                <div>
                                    <label htmlFor="price" className="block text-sm font-medium text-gray-700 mb-1">Price</label>
                                    <input
                                        type="number"
                                        id="price"
                                        name="price"
                                        value={formData.price}
                                        onChange={handleChange}
                                        min="0"
                                        placeholder="0.00"
                                        className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-[#1E3A5F] focus:ring-1 focus:ring-[#1E3A5F] outline-none transition-all placeholder:text-gray-400"
                                        required
                                    />
                                </div>
                                <div>
                                    <label htmlFor="currency" className="block text-sm font-medium text-gray-700 mb-1">Currency</label>
                                    <select
                                        id="currency"
                                        name="currency"
                                        value={formData.currency}
                                        onChange={handleChange}
                                        className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-[#1E3A5F] focus:ring-1 focus:ring-[#1E3A5F] outline-none transition-all bg-white"
                                    >
                                        <option value="USD">USD</option>
                                        <option value="EUR">EUR</option>
                                        <option value="GBP">GBP</option>
                                        <option value="CAD">CAD</option>
                                    </select>
                                </div>
                                {formData.status === 'rent' && (
                                    <div>
                                        <label htmlFor="priceType" className="block text-sm font-medium text-gray-700 mb-1">Period</label>
                                        <select
                                            id="priceType"
                                            name="priceType"
                                            value={formData.priceType}
                                            onChange={handleChange}
                                            className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-[#1E3A5F] focus:ring-1 focus:ring-[#1E3A5F] outline-none transition-all bg-white"
                                        >
                                            <option value="month">Per Month</option>
                                            <option value="week">Per Week</option>
                                            <option value="night">Per Night</option>
                                            <option value="year">Per Year</option>
                                        </select>
                                    </div>
                                )}
                            </div>
                            {(formData.price && ethPrices[formData.currency.toLowerCase()]) ? (
                                <div className="mt-4 p-3 bg-blue-50 border border-blue-100 rounded-lg flex items-center justify-between">
                                    <span className="text-sm font-medium text-blue-700">Estimated Blockchain Price:</span>
                                    <span className="text-lg font-bold text-[#1E3A5F]">
                                        ≈ {(Number(formData.price) / ethPrices[formData.currency.toLowerCase()]).toLocaleString(undefined, { minimumFractionDigits: 3, maximumFractionDigits: 6 })} ETH
                                    </span>
                                </div>
                            ) : formData.price ? (
                                <div className="mt-4 text-xs text-amber-600 bg-amber-50 p-2 rounded border border-amber-100">
                                    Fetching current exchange rates... Blockchain price will be calculated in ETH.
                                </div>
                            ) : null}
                        </div>

                        {/* Section 3: Property Specs */}
                        <div>
                            <h2 className="text-xl font-semibold text-gray-900 mb-4 pb-2 border-b border-gray-100">Specs & Features</h2>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                <div>
                                    <label htmlFor="beds" className="block text-sm font-medium text-gray-700 mb-1">Bedrooms</label>
                                    <input
                                        type="number"
                                        id="beds"
                                        name="beds"
                                        value={formData.beds}
                                        onChange={handleChange}
                                        min="0"
                                        className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-[#1E3A5F] focus:ring-1 focus:ring-[#1E3A5F] outline-none transition-all"
                                        required
                                    />
                                </div>
                                <div>
                                    <label htmlFor="baths" className="block text-sm font-medium text-gray-700 mb-1">Bathrooms</label>
                                    <input
                                        type="number"
                                        id="baths"
                                        name="baths"
                                        value={formData.baths}
                                        onChange={handleChange}
                                        min="0"
                                        step="0.5"
                                        className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-[#1E3A5F] focus:ring-1 focus:ring-[#1E3A5F] outline-none transition-all"
                                        required
                                    />
                                </div>
                                <div>
                                    <label htmlFor="sqft" className="block text-sm font-medium text-gray-700 mb-1">Square Footage</label>
                                    <input
                                        type="number"
                                        id="sqft"
                                        name="sqft"
                                        value={formData.sqft}
                                        onChange={handleChange}
                                        min="0"
                                        className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-[#1E3A5F] focus:ring-1 focus:ring-[#1E3A5F] outline-none transition-all"
                                        required
                                    />
                                </div>
                                <div>
                                    <label htmlFor="parking" className="block text-sm font-medium text-gray-700 mb-1">Parking Spots</label>
                                    <input
                                        type="number"
                                        id="parking"
                                        name="parking"
                                        value={formData.parking}
                                        onChange={handleChange}
                                        min="0"
                                        className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-[#1E3A5F] focus:ring-1 focus:ring-[#1E3A5F] outline-none transition-all"
                                    />
                                </div>
                                <div>
                                    <label htmlFor="kitchen" className="block text-sm font-medium text-gray-700 mb-1">Kitchens</label>
                                    <input
                                        type="number"
                                        id="kitchen"
                                        name="kitchen"
                                        value={formData.kitchen}
                                        onChange={handleChange}
                                        min="0"
                                        className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-[#1E3A5F] focus:ring-1 focus:ring-[#1E3A5F] outline-none transition-all"
                                    />
                                </div>
                            </div>

                            {/* Amenities Checkboxes */}
                            <div className="mt-6">
                                <label className="block text-sm font-medium text-gray-700 mb-3">Amenities</label>
                                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                                    {amenitiesList.map((amenity) => (
                                        <label key={amenity} className="flex items-center gap-2 cursor-pointer group">
                                            <div className="relative flex items-center">
                                                <input
                                                    type="checkbox"
                                                    className="peer sr-only"
                                                    checked={formData.features.includes(amenity)}
                                                    onChange={() => handleFeatureChange(amenity)}
                                                />
                                                <div className="w-5 h-5 border-2 border-gray-300 rounded bg-white peer-checked:bg-[#1E3A5F] peer-checked:border-[#1E3A5F] transition-all"></div>
                                                <svg
                                                    className="absolute w-3 h-3 text-white left-1 pointer-events-none opacity-0 peer-checked:opacity-100 transition-opacity"
                                                    fill="none"
                                                    viewBox="0 0 24 24"
                                                    stroke="currentColor"
                                                >
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
                                                </svg>
                                            </div>
                                            <span className="text-sm text-gray-700 group-hover:text-gray-900 transition-colors">{amenity}</span>
                                        </label>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Section 4: Description */}
                        <div>
                            <h2 className="text-xl font-semibold text-gray-900 mb-4 pb-2 border-b border-gray-100">Description</h2>
                            <textarea
                                id="description"
                                name="description"
                                value={formData.description}
                                onChange={handleChange}
                                rows={5}
                                placeholder="Describe the property, its features, and the neighborhood..."
                                className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-[#1E3A5F] focus:ring-1 focus:ring-[#1E3A5F] outline-none transition-all placeholder:text-gray-400 resize-y"
                                required
                            />
                        </div>

                        {/* Section 5: Media */}
                        <div>
                            <h2 className="text-xl font-semibold text-gray-900 mb-4 pb-2 border-b border-gray-100">Photos</h2>
                            <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:bg-gray-50 transition-colors">
                                <input
                                    type="file"
                                    multiple
                                    onChange={handleImageUpload}
                                    accept="image/*"
                                    className="hidden"
                                    id="image-upload"
                                />
                                <label htmlFor="image-upload" className="cursor-pointer flex flex-col items-center">
                                    <HiUpload className="w-10 h-10 text-gray-400 mb-2" />
                                    <span className="text-sm font-medium text-gray-900">Click to upload images</span>
                                    <span className="text-xs text-gray-500 mt-1">PNG, JPG, up to 10MB</span>
                                </label>
                                {images.length > 0 && (
                                    <div className="mt-4 flex flex-wrap gap-2 justify-center">
                                        {images.map((file, idx) => (
                                            <span key={idx} className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-xs">
                                                {file.name}
                                            </span>
                                        ))}
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Footer Actions */}
                    <div className="bg-gray-50 px-8 py-6 border-t border-gray-100 flex justify-end gap-4">
                        <Link
                            href="/"
                            className="px-6 py-2.5 rounded-lg text-gray-700 bg-white border border-gray-300 hover:bg-gray-50 font-medium transition-colors"
                        >
                            Cancel
                        </Link>
                        <button
                            type="submit"
                            className="px-6 py-2.5 rounded-lg text-white bg-[#1E3A5F] hover:bg-[#162c46] font-medium shadow-sm transition-colors"
                        >
                            Create Listing
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
