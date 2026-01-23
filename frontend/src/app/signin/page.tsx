"use client";

import { useState } from "react";
import Link from "next/link";
import { HiOutlineExclamationCircle, HiOutlineEye, HiOutlineEyeOff } from "react-icons/hi";

export default function SignInPage() {
    const [formData, setFormData] = useState({
        account: "",
        password: "",
        rememberMe: false,
    });
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState("");
    const [isLoading, setIsLoading] = useState(false);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value, type, checked } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: type === "checkbox" ? checked : value,
        }));
        // Clear error when user starts typing
        if (error) setError("");
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        setError("");

        // Simulate API call
        await new Promise((resolve) => setTimeout(resolve, 1000));

        // Simulate validation error
        if (!formData.account.includes("@")) {
            setError("Unknown Email Address. Check Again Or Try Your Username.");
            setIsLoading(false);
            return;
        }

        console.log("Sign in:", formData);
        setIsLoading(false);
        // Redirect to home or dashboard
    };

    return (
        <div className="min-h-[calc(100vh-200px)] flex items-center justify-center py-12 px-4">
            <div className="w-full max-w-md">
                <div className="bg-white rounded-lg shadow-sm border border-gray-100 p-8">
                    {/* Header */}
                    <div className="text-center mb-8">
                        <h1 className="text-2xl font-bold text-gray-900 mb-2">Sign In</h1>
                        <p className="text-sm text-gray-500">
                            Please enter your information to proceed with login.
                        </p>
                    </div>

                    {/* Form */}
                    <form onSubmit={handleSubmit} className="space-y-5">
                        {/* Account/Email Input */}
                        <div>
                            <input
                                type="text"
                                name="account"
                                placeholder="Account"
                                value={formData.account}
                                onChange={handleChange}
                                className={`w-full px-4 py-3 border rounded-md text-sm focus:outline-none transition-colors ${error
                                        ? "border-red-500 focus:border-red-500"
                                        : "border-gray-300 focus:border-[#1E3A5F]"
                                    }`}
                            />
                            {error && (
                                <div className="flex items-center gap-1 mt-2 text-red-500">
                                    <HiOutlineExclamationCircle className="w-4 h-4" />
                                    <span className="text-xs">{error}</span>
                                </div>
                            )}
                        </div>

                        {/* Password Input */}
                        <div className="relative">
                            <input
                                type={showPassword ? "text" : "password"}
                                name="password"
                                placeholder="Password"
                                value={formData.password}
                                onChange={handleChange}
                                className="w-full px-4 py-3 pr-10 border border-gray-300 rounded-md text-sm focus:outline-none focus:border-[#1E3A5F]"
                            />
                            <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                            >
                                {showPassword ? (
                                    <HiOutlineEyeOff className="w-5 h-5" />
                                ) : (
                                    <HiOutlineEye className="w-5 h-5" />
                                )}
                            </button>
                        </div>

                        {/* Remember Me & Forgot Password */}
                        <div className="flex items-center justify-between">
                            <label className="flex items-center gap-2 cursor-pointer">
                                <input
                                    type="checkbox"
                                    name="rememberMe"
                                    checked={formData.rememberMe}
                                    onChange={handleChange}
                                    className="w-4 h-4 text-[#1E3A5F] rounded border-gray-300 focus:ring-[#1E3A5F]"
                                />
                                <span className="text-sm text-gray-600">Remember Me</span>
                            </label>
                            <Link
                                href="/reset-password"
                                className="text-sm text-gray-600 hover:text-[#1E3A5F] transition-colors"
                            >
                                Forgot Password?
                            </Link>
                        </div>

                        {/* Submit Button */}
                        <button
                            type="submit"
                            disabled={isLoading}
                            className="w-full py-3 bg-[#1E3A5F] text-white text-sm font-medium rounded-md hover:bg-[#1a3354] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {isLoading ? "Signing in..." : "Sign In"}
                        </button>
                    </form>

                    {/* Register Link */}
                    <p className="text-center text-sm text-gray-500 mt-6">
                        Not a member yet?{" "}
                        <Link
                            href="/signup"
                            className="text-[#1E3A5F] font-medium hover:underline"
                        >
                            Register Now
                        </Link>
                    </p>
                </div>
            </div>
        </div>
    );
}
