import Link from "next/link";
import Image from "next/image";
import { HiOutlineChevronRight, HiOutlineSearch, HiPlus } from "react-icons/hi";
import { IoChevronDown } from "react-icons/io5";
import { fetchPaginatedBlogs } from "@/app/actions/blog";
import BlogSearch from "@/components/BlogSearch";

export default async function BlogPage({ searchParams }: { searchParams: { page?: string, q?: string } }) {
    const params = await searchParams;
    const currentPage = parseInt(params.page || "1");
    const query = params.q || "";
    const limit = 3;
    const { blogs: blogPosts, totalPages } = await fetchPaginatedBlogs(currentPage, limit, query);

    return (
        <div className="bg-white min-h-screen">
            {/* Breadcrumb Header */}
            <div className="bg-[#1E3A5F] py-4">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
                    <nav className="flex items-center gap-2 text-sm text-gray-300">
                        <Link href="/" className="hover:text-white transition-colors">Home</Link>
                        <HiOutlineChevronRight className="w-4 h-4" />
                        <span className="text-white">Blog</span>
                    </nav>
                    <Link
                        href="/blog/create"
                        className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg text-xs font-bold hover:bg-blue-700 transition-all shadow-lg shadow-blue-900/20"
                    >
                        <HiPlus className="w-3 h-3" />
                        Create Post
                    </Link>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="text-center mb-12">
                    <h1 className="text-4xl font-bold text-gray-900">Our Blog</h1>
                </div>

                {blogPosts.length > 0 && (
                    <>
                        {/* Featured Section (Only on Page 1) */}
                        {currentPage === 1 && (
                            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
                                {/* Large Featured Card */}
                                <div className="lg:col-span-2">
                                    <Link href={`/blog/${blogPosts[0].id}`} className="group block relative h-[400px] rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300">
                                        <Image
                                            src={blogPosts[0].image}
                                            alt={blogPosts[0].title}
                                            fill
                                            className="object-cover group-hover:scale-105 transition-transform duration-500"
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                                        <div className="absolute bottom-0 p-8 text-white">
                                            <div className="flex items-center gap-4 text-sm mb-3">
                                                <span className="opacity-80 flex items-center gap-1">
                                                    <span className="text-[#F59E0B]">📅</span> {blogPosts[0].date}
                                                </span>
                                                <span className="opacity-80 flex items-center gap-1">
                                                    <span className="text-[#F59E0B]">🏷️</span> {blogPosts[0].category}
                                                </span>
                                            </div>
                                            <h2 className="text-3xl font-bold mb-4 line-clamp-2 leading-tight group-hover:text-[#F59E0B] transition-colors">
                                                {blogPosts[0].title}
                                            </h2>
                                            <p className="text-gray-200 line-clamp-2 text-sm max-w-2xl">
                                                {blogPosts[0].excerpt}
                                            </p>
                                        </div>
                                    </Link>
                                </div>

                                {/* Smaller Recent Vertical List */}
                                <div className="flex flex-col gap-6">
                                    {blogPosts.slice(1, 4).map((post) => (
                                        <Link key={post.id} href={`/blog/${post.id}`} className="flex gap-4 group">
                                            <div className="relative w-32 h-24 flex-shrink-0 rounded-lg overflow-hidden">
                                                <Image src={post.image} alt={post.title} fill className="object-cover group-hover:scale-110 transition-transform duration-300" />
                                            </div>
                                            <div className="flex flex-col justify-center">
                                                <h3 className="text-sm font-bold text-gray-900 line-clamp-2 group-hover:text-[#1E3A5F] transition-colors mb-2">
                                                    {post.title}
                                                </h3>
                                                <div className="flex items-center gap-3 text-[10px] text-gray-400">
                                                    <span>{post.date}</span>
                                                    <span>{post.category}</span>
                                                </div>
                                            </div>
                                        </Link>
                                    ))}
                                </div>
                            </div>
                        )}
                    </>
                )}

                {/* Filter Bar */}
                <BlogSearch />

                {/* Blog Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {blogPosts.map((post, index) => {
                        // Insert a CTA card at index 4 (middle of second row) only on page 1
                        if (currentPage === 1 && index === 4) {
                            return (
                                <div key="cta" className="relative h-full min-h-[400px] rounded-2xl overflow-hidden shadow-lg group">
                                    <Image
                                        src="https://images.unsplash.com/photo-1554232456-8727aae0cfa4?w=800"
                                        alt="CTA"
                                        fill
                                        className="object-cover transition-transform duration-500 group-hover:scale-110"
                                    />
                                    <div className="absolute inset-0 bg-[#1E3A5F]/90" />
                                    <div className="absolute inset-0 p-8 flex flex-col items-center justify-center text-center text-white">
                                        <h2 className="text-3xl font-bold mb-4">New Template</h2>
                                        <p className="text-sm opacity-80 mb-6">
                                            Advertise your real estate to a wider audience with our landing page.
                                        </p>
                                        <button className="px-8 py-3 bg-blue-600 rounded-lg text-sm font-semibold hover:bg-blue-700 transition-colors shadow-lg">
                                            Try It Now
                                        </button>
                                    </div>
                                    <div className="absolute bottom-4 left-0 right-0 p-4 flex justify-center gap-2">
                                        <div className="w-16 h-10 bg-white/10 rounded flex items-center justify-center">🏠</div>
                                        <div className="w-16 h-10 bg-white/10 rounded flex items-center justify-center">🏢</div>
                                        <div className="w-16 h-10 bg-white/10 rounded flex items-center justify-center">🏘️</div>
                                    </div>
                                </div>
                            );
                        }

                        return (
                            <Link key={post.id} href={`/blog/${post.id}`} className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 flex flex-col">
                                <div className="relative h-64 overflow-hidden">
                                    <Image
                                        src={post.image}
                                        alt={post.title}
                                        fill
                                        className="object-cover group-hover:scale-110 transition-transform duration-500"
                                    />
                                    <div className="absolute top-4 left-4">
                                        <span className="px-4 py-1.5 bg-white/90 backdrop-blur-sm shadow-sm rounded-full text-[10px] font-bold text-[#1E3A5F] uppercase tracking-wider">
                                            {post.category}
                                        </span>
                                    </div>
                                </div>
                                <div className="p-6 flex flex-col flex-1">
                                    <div className="flex items-center gap-2 text-[10px] text-gray-400 mb-4 font-medium uppercase tracking-widest">
                                        <span>📅 {post.date}</span>
                                        <span>•</span>
                                        <span>🏷️ {post.category}</span>
                                    </div>
                                    <h3 className="text-lg font-bold text-gray-900 mb-4 line-clamp-2 group-hover:text-[#1E3A5F] transition-colors leading-relaxed">
                                        {post.title}
                                    </h3>
                                    <p className="text-gray-500 text-sm line-clamp-3 mb-6 flex-1">
                                        {post.excerpt}
                                    </p>
                                    <div className="pt-4 border-t border-gray-100 flex items-center justify-between">
                                        <span className="text-xs font-bold text-[#1E3A5F] group-hover:underline flex items-center gap-1 transition-all">
                                            Read More <HiOutlineChevronRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                                        </span>
                                    </div>
                                </div>
                            </Link>
                        );
                    })}
                </div>

                {/* Pagination */}
                {totalPages > 1 && (
                    <div className="mt-16 flex justify-center items-center gap-2">
                        <Link
                            href={`/blog?page=${Math.max(1, currentPage - 1)}`}
                            className={`w-10 h-10 flex items-center justify-center rounded-full border border-gray-200 hover:border-[#1E3A5F] transition-colors ${currentPage === 1 ? 'pointer-events-none opacity-50' : ''}`}
                        >
                            <HiOutlineChevronRight className="w-5 h-5 rotate-180" />
                        </Link>

                        {Array.from({ length: totalPages }, (_, i) => i + 1).map((pageNum) => (
                            <Link
                                key={pageNum}
                                href={`/blog?page=${pageNum}`}
                                className={`w-10 h-10 flex items-center justify-center rounded-full transition-colors ${currentPage === pageNum
                                    ? 'bg-[#1E3A5F] text-white shadow-lg shadow-blue-900/20'
                                    : 'hover:bg-gray-100 text-gray-600'
                                    }`}
                            >
                                {pageNum}
                            </Link>
                        ))}

                        <Link
                            href={`/blog?page=${Math.min(totalPages, currentPage + 1)}`}
                            className={`w-10 h-10 flex items-center justify-center rounded-full border border-gray-200 hover:border-[#1E3A5F] transition-colors ${currentPage === totalPages ? 'pointer-events-none opacity-50' : ''}`}
                        >
                            <HiOutlineChevronRight className="w-5 h-5" />
                        </Link>
                    </div>
                )}
            </div>
        </div>
    );
}
