"use client";

import { useState, useRef } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { HiArrowLeft, HiOutlinePhotograph, HiOutlineTag, HiOutlineDocumentText } from "react-icons/hi";
import { createBlogPost } from "../../actions/blog";
import toast from "react-hot-toast";
import axios from "axios";
import Image from "next/image";

export default function CreateBlogPage() {
    const router = useRouter();
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [imagePreview, setImagePreview] = useState<string | null>(null);
    const [selectedFile, setSelectedFile] = useState<File | null>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            setSelectedFile(file);
            const reader = new FileReader();
            reader.onloadend = () => {
                setImagePreview(reader.result as string);
            };
            reader.readAsDataURL(file);
        }
    };

    const uploadToCloudinary = async (file: File) => {
        const uploadPreset = process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET || "";
        const cloudName = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME || "";

        const formData = new FormData();
        formData.append("file", file);
        formData.append("upload_preset", uploadPreset);
        formData.append("cloud_name", cloudName);

        try {
            const res = await axios.post(
                `https://api.cloudinary.com/v1_1/${cloudName}/image/upload`,
                formData
            );
            return res.data.secure_url;
        } catch (error: any) {
            console.error("Error uploading image:", error);
            if (error.response) {
                console.error("Cloudinary Error Details:", error.response.data);
            }
            return null;
        }
    };

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setIsSubmitting(true);
        const loadingToast = toast.loading("Publishing blog post...");

        try {
            const formData = new FormData(e.currentTarget);

            // Upload to Cloudinary if a file is selected
            if (selectedFile) {
                toast.loading("Uploading image to Cloudinary...", { id: loadingToast });
                const imageUrl = await uploadToCloudinary(selectedFile);
                if (!imageUrl) {
                    throw new Error("Cloudinary upload failed");
                }
                formData.set("image", imageUrl);
            }

            toast.loading("Publishing blog post...", { id: loadingToast });
            await createBlogPost(formData);

            toast.success("Blog post published successfully!", { id: loadingToast });
            router.push("/blog");
        } catch (error: any) {
            console.error("Error creating blog:", error);
            toast.error(error.message || "Failed to publish blog post.", { id: loadingToast });
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="bg-gray-50 min-h-screen py-12">
            <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Back Link */}
                <Link href="/blog" className="inline-flex items-center text-sm text-gray-500 hover:text-[#1E3A5F] transition-colors mb-8">
                    <HiArrowLeft className="w-4 h-4 mr-1" />
                    Back to Blog
                </Link>

                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                    <div className="bg-[#1E3A5F] px-8 py-10 text-white">
                        <h1 className="text-3xl font-bold">Create New Blog Post</h1>
                        <p className="mt-2 text-blue-100 opacity-80">Share your real estate insights with the community.</p>
                    </div>

                    <form onSubmit={handleSubmit} className="p-8 space-y-6">
                        {/* Title */}
                        <div>
                            <label htmlFor="title" className="block text-sm font-semibold text-gray-700 mb-2 flex items-center gap-2">
                                <HiOutlineDocumentText className="w-4 h-4 text-blue-500" />
                                Post Title
                            </label>
                            <input
                                type="text"
                                id="title"
                                name="title"
                                required
                                placeholder="e.g. 5 Tips for First-Time Homebuyers"
                                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#1E3A5F] focus:ring-1 focus:ring-[#1E3A5F] outline-none transition-all"
                            />
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {/* Category */}
                            <div>
                                <label htmlFor="category" className="block text-sm font-semibold text-gray-700 mb-2 flex items-center gap-2">
                                    <HiOutlineTag className="w-4 h-4 text-blue-500" />
                                    Category
                                </label>
                                <select
                                    id="category"
                                    name="category"
                                    required
                                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#1E3A5F] focus:ring-1 focus:ring-[#1E3A5F] outline-none transition-all bg-white"
                                >
                                    <option value="Technology">Technology</option>
                                    <option value="Market Trends">Market Trends</option>
                                    <option value="Investment">Investment</option>
                                    <option value="Design">Interior Design</option>
                                    <option value="News">Industry News</option>
                                </select>
                            </div>

                            {/* Image Upload */}
                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-2 flex items-center gap-2">
                                    <HiOutlinePhotograph className="w-4 h-4 text-blue-500" />
                                    Cover Image
                                </label>
                                <div
                                    onClick={() => fileInputRef.current?.click()}
                                    className="relative h-32 w-full border-2 border-dashed border-gray-200 rounded-xl flex flex-col items-center justify-center cursor-pointer hover:border-[#1E3A5F] hover:bg-gray-50 transition-all overflow-hidden group"
                                >
                                    {imagePreview ? (
                                        <>
                                            <Image src={imagePreview} alt="Preview" fill className="object-cover" />
                                            <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                                                <span className="text-white text-xs font-bold">Change Image</span>
                                            </div>
                                        </>
                                    ) : (
                                        <>
                                            <HiOutlinePhotograph className="w-8 h-8 text-gray-300 mb-2" />
                                            <span className="text-xs text-gray-400">Click to upload image</span>
                                        </>
                                    )}
                                </div>
                                <input
                                    type="file"
                                    ref={fileInputRef}
                                    onChange={handleFileChange}
                                    accept="image/*"
                                    className="hidden"
                                />
                                <input type="hidden" name="image" value="" />
                            </div>
                        </div>

                        {/* Excerpt */}
                        <div>
                            <label htmlFor="excerpt" className="block text-sm font-semibold text-gray-700 mb-2">
                                Short Excerpt
                            </label>
                            <textarea
                                id="excerpt"
                                name="excerpt"
                                required
                                rows={2}
                                placeholder="A brief summary for the blog list view..."
                                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#1E3A5F] focus:ring-1 focus:ring-[#1E3A5F] outline-none transition-all resize-none"
                            />
                        </div>

                        {/* Content */}
                        <div>
                            <label htmlFor="content" className="block text-sm font-semibold text-gray-700 mb-2">
                                Full Content (HTML supported)
                            </label>
                            <textarea
                                id="content"
                                name="content"
                                required
                                rows={10}
                                placeholder="Write your full article here..."
                                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#1E3A5F] focus:ring-1 focus:ring-[#1E3A5F] outline-none transition-all resize-y"
                            />
                        </div>

                        {/* Tags */}
                        <div>
                            <label htmlFor="tags" className="block text-sm font-semibold text-gray-700 mb-2">
                                Tags (comma separated)
                            </label>
                            <input
                                type="text"
                                id="tags"
                                name="tags"
                                placeholder="Success, RealEstate, Tips"
                                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#1E3A5F] focus:ring-1 focus:ring-[#1E3A5F] outline-none transition-all"
                            />
                        </div>

                        {/* Action Buttons */}
                        <div className="pt-6 flex gap-4">
                            <button
                                type="submit"
                                disabled={isSubmitting}
                                className="flex-1 py-4 bg-[#1E3A5F] text-white rounded-xl font-bold text-lg hover:bg-[#1a3354] transition-all shadow-lg shadow-blue-900/10 disabled:opacity-50"
                            >
                                {isSubmitting ? "Publishing..." : "Publish Post"}
                            </button>
                            <Link
                                href="/blog"
                                className="px-8 py-4 border border-gray-200 rounded-xl font-bold text-gray-600 hover:bg-gray-50 transition-all text-center"
                            >
                                Cancel
                            </Link>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
}
