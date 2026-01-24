"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { HiOutlineEye, HiOutlineEyeOff } from "react-icons/hi";
import toast from "react-hot-toast";

import { useWeb3 } from "@/context/Web3Context";

export default function SignUpPage() {
    const router = useRouter();
    const { connectWallet, currentAccount, registerUser } = useWeb3();
    const [formData, setFormData] = useState({
        username: "",
        email: "",
        password: "",
        repeatPassword: "",
    });
    const [showPassword, setShowPassword] = useState(false);
    const [showRepeatPassword, setShowRepeatPassword] = useState(false);
    const [errors, setErrors] = useState<Record<string, string>>({});
    const [isLoading, setIsLoading] = useState(false);
    const [status, setStatus] = useState("");

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
        // Clear error for this field
        if (errors[name]) {
            setErrors((prev) => ({ ...prev, [name]: "" }));
        }
    };

    const validate = () => {
        const newErrors: Record<string, string> = {};

        if (!formData.username.trim()) {
            newErrors.username = "Username is required";
        }

        if (!formData.email.trim()) {
            newErrors.email = "Email is required";
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
            newErrors.email = "Please enter a valid email address";
        }

        if (!formData.password) {
            newErrors.password = "Password is required";
        } else if (formData.password.length < 8) {
            newErrors.password = "Password must be at least 8 characters";
        }

        if (!formData.repeatPassword) {
            newErrors.repeatPassword = "Please confirm your password";
        } else if (formData.password !== formData.repeatPassword) {
            newErrors.repeatPassword = "Passwords do not match";
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!validate()) return;

        setIsLoading(true);
        const loadingToast = toast.loading("Checking Wallet...");

        try {
            // 1. Connect Wallet if not connected
            let account = currentAccount;
            if (!account) {
                await connectWallet();
                const accounts = await window.ethereum.request({ method: "eth_requestAccounts" });
                account = accounts[0];
            }

            if (!account) {
                toast.error("Please connect your MetaMask wallet.", { id: loadingToast });
                setIsLoading(false);
                return;
            }

            toast.loading("Registering User...", { id: loadingToast });
            await registerUser(formData.username, formData.email);

            toast.success("Success! Redirecting...", { id: loadingToast });
            console.log("Registered:", formData);
            // Redirect to home
            setTimeout(() => {
                router.push("/");
            }, 1000);

        } catch (error: any) {
            console.error("Registration failed", error);
            const errorMsg = error.message || "Registration failed. Please try again.";
            toast.error(errorMsg, { id: loadingToast });
            setErrors((prev) => ({ ...prev, global: errorMsg }));
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-[calc(100vh-200px)] flex items-center justify-center py-12 px-4">
            <div className="w-full max-w-md">
                <div className="bg-white rounded-lg shadow-sm border border-gray-100 p-8">
                    {/* Header */}
                    <div className="text-center mb-8">
                        <h1 className="text-2xl font-bold text-gray-900 mb-2">Sign Up</h1>
                        <p className="text-sm text-gray-500">
                            Please enter your details to create a new account.
                        </p>
                    </div>

                    {errors.global && (
                        <div className="mb-4 p-3 text-red-700 bg-red-100 rounded-md text-sm">
                            {errors.global}
                        </div>
                    )}

                    {/* Form */}
                    <form onSubmit={handleSubmit} className="space-y-5">
                        {/* Username Input */}
                        <div>
                            <input
                                type="text"
                                name="username"
                                placeholder="UserName"
                                value={formData.username}
                                onChange={handleChange}
                                className={`w-full px-4 py-3 border rounded-md text-sm focus:outline-none transition-colors ${errors.username
                                    ? "border-red-500 focus:border-red-500"
                                    : "border-gray-300 focus:border-[#1E3A5F]"
                                    }`}
                            />
                            {errors.username && (
                                <p className="mt-1 text-xs text-red-500">{errors.username}</p>
                            )}
                        </div>

                        {/* Email Input */}
                        <div>
                            <input
                                type="email"
                                name="email"
                                placeholder="Email"
                                value={formData.email}
                                onChange={handleChange}
                                className={`w-full px-4 py-3 border rounded-md text-sm focus:outline-none transition-colors ${errors.email
                                    ? "border-red-500 focus:border-red-500"
                                    : "border-gray-300 focus:border-[#1E3A5F]"
                                    }`}
                            />
                            {errors.email && (
                                <p className="mt-1 text-xs text-red-500">{errors.email}</p>
                            )}
                        </div>

                        {/* Password Input */}
                        <div>
                            <div className="relative">
                                <input
                                    type={showPassword ? "text" : "password"}
                                    name="password"
                                    placeholder="Password"
                                    value={formData.password}
                                    onChange={handleChange}
                                    className={`w-full px-4 py-3 pr-10 border rounded-md text-sm focus:outline-none transition-colors ${errors.password
                                        ? "border-red-500 focus:border-red-500"
                                        : "border-gray-300 focus:border-[#1E3A5F]"
                                        }`}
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
                            {errors.password && (
                                <p className="mt-1 text-xs text-red-500">{errors.password}</p>
                            )}
                        </div>

                        {/* Repeat Password Input */}
                        <div>
                            <div className="relative">
                                <input
                                    type={showRepeatPassword ? "text" : "password"}
                                    name="repeatPassword"
                                    placeholder="Repeat Password"
                                    value={formData.repeatPassword}
                                    onChange={handleChange}
                                    className={`w-full px-4 py-3 pr-10 border rounded-md text-sm focus:outline-none transition-colors ${errors.repeatPassword
                                        ? "border-red-500 focus:border-red-500"
                                        : "border-gray-300 focus:border-[#1E3A5F]"
                                        }`}
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowRepeatPassword(!showRepeatPassword)}
                                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                                >
                                    {showRepeatPassword ? (
                                        <HiOutlineEyeOff className="w-5 h-5" />
                                    ) : (
                                        <HiOutlineEye className="w-5 h-5" />
                                    )}
                                </button>
                            </div>
                            {errors.repeatPassword && (
                                <p className="mt-1 text-xs text-red-500">{errors.repeatPassword}</p>
                            )}
                        </div>

                        {/* Submit Button */}
                        <button
                            type="submit"
                            disabled={isLoading}
                            className="w-full py-3 bg-[#1E3A5F] text-white text-sm font-medium rounded-md hover:bg-[#1a3354] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {isLoading ? status || "Processing..." : "Sign Up"}
                        </button>
                    </form>

                    {/* Login Link */}
                    <p className="text-center text-sm text-gray-500 mt-6">
                        Are you a member?{" "}
                        <Link
                            href="/signin"
                            className="text-[#1E3A5F] font-medium hover:underline"
                        >
                            Login Now
                        </Link>
                    </p>
                </div>
            </div>
        </div>
    );
}
