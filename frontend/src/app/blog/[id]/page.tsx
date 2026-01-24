import Link from "next/link";
import Image from "next/image";
import { HiOutlineChevronRight, HiArrowLeft, HiArrowRight } from "react-icons/hi";
import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn } from "react-icons/fa";
import { fetchBlogById, fetchBlogs, fetchAdjacentBlogs } from "@/app/actions/blog";
import { notFound } from "next/navigation";
import { BlogPost } from "@/lib/blogs";

interface Comment {
    id: number;
    user: string;
    date: string;
    image: string;
    text: string;
    replies?: {
        id: number;
        user: string;
        date: string;
        image: string;
        text: string;
    }[];
}

const mockComments: Comment[] = [
    {
        id: 1,
        user: "Pandora Perla",
        date: "2 months ago",
        image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100",
        text: "The post was so informative about the real estate market. Thanks for sharing your expert info and making our search easier. Looking forward to more informative posts like these!",
        replies: [
            {
                id: 2,
                user: "Brandon Tailor",
                date: "2 months ago",
                image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100",
                text: "Thanks for reading! We're glad you found it helpful. Feel free to reach out if you have any more questions about the current property trends."
            }
        ]
    },
    {
        id: 3,
        user: "Pandora Perla",
        date: "10 Minutes Ago",
        image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100",
        text: "The post was so informative about properties for sale. Thanks for sharing your expert info and making our search easier. It’s exactly what we been looking for!"
    }
];

export default async function BlogDetailPage({ params }: { params: { id: string } }) {
    const { id } = await params;
    const post = await fetchBlogById(id);

    if (!post) {
        notFound();
    }

    const { older, newer } = await fetchAdjacentBlogs(id);
    const allBlogs = await fetchBlogs();
    const featuredArticles = allBlogs.filter((b: BlogPost) => b.id !== id).slice(0, 3);

    return (
        <div className="bg-white min-h-screen">
            {/* Breadcrumb Header */}
            <div className="bg-gray-50 border-b border-gray-100 py-4">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                    <nav className="flex items-center gap-2 text-sm text-gray-500">
                        <Link href="/" className="hover:text-[#1E3A5F]">Home</Link>
                        <HiOutlineChevronRight className="w-4 h-4" />
                        <Link href="/blog" className="hover:text-[#1E3A5F]">Blog</Link>
                        <HiOutlineChevronRight className="w-4 h-4" />
                        <span className="text-gray-400 truncate max-w-[200px]">{post.title}</span>
                    </nav>
                </div>
            </div>

            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                {/* Post Header */}
                <div className="text-center mb-8">
                    <div className="flex items-center justify-center gap-4 text-sm text-gray-400 mb-4 font-medium">
                        <span className="flex items-center gap-1">📅 {post.date}</span>
                        <span>•</span>
                        <span className="flex items-center gap-1">⏱️ {post.readTime}</span>
                    </div>
                    <h1 className="text-3xl md:text-5xl font-bold text-gray-900 leading-tight mb-8">
                        {post.title}
                    </h1>
                </div>

                {/* Main Image */}
                <div className="relative h-[400px] md:h-[500px] rounded-3xl overflow-hidden shadow-lg mb-12">
                    <Image
                        src={post.image}
                        alt={post.title}
                        fill
                        className="object-cover"
                    />
                </div>

                {/* Post Content */}
                <article className="prose prose-lg max-w-none text-gray-600 leading-relaxed overflow-hidden">
                    <div dangerouslySetInnerHTML={{ __html: post.content }} />
                </article>

                {/* Tags and Share */}
                <div className="mt-12 py-8 border-y border-gray-100 flex flex-col sm:flex-row justify-between items-center gap-6">
                    <div className="flex items-center gap-3">
                        <span className="text-sm font-bold text-gray-900">Tags:</span>
                        <div className="flex gap-2">
                            {post.tags.map((tag: string) => (
                                <span key={tag} className="px-4 py-1.5 bg-gray-50 rounded-lg text-xs font-medium text-gray-600 border border-gray-100 hover:border-[#1E3A5F] transition-colors cursor-pointer">
                                    {tag}
                                </span>
                            ))}
                        </div>
                    </div>
                    <div className="flex items-center gap-3">
                        <span className="text-sm font-bold text-gray-900">Share:</span>
                        <div className="flex gap-2">
                            {[FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn].map((Icon, i) => (
                                <button key={i} className="w-9 h-9 flex items-center justify-center rounded-full bg-gray-50 text-gray-500 hover:bg-[#1E3A5F] hover:text-white transition-all shadow-sm">
                                    <Icon className="w-4 h-4" />
                                </button>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Post Navigation */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 py-10">
                    {older ? (
                        <Link href={`/blog/${older.id}`} className="flex items-center gap-4 p-6 rounded-2xl border border-gray-100 hover:bg-gray-50 transition-colors group text-left">
                            <div className="w-10 h-10 flex items-center justify-center rounded-full bg-white shadow-sm transition-transform group-hover:-translate-x-1">
                                <HiArrowLeft className="w-5 h-5 text-[#1E3A5F]" />
                            </div>
                            <div>
                                <span className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">Previous</span>
                                <span className="block text-sm font-bold text-gray-900 line-clamp-1">{older.title}</span>
                            </div>
                        </Link>
                    ) : (
                        <div className="p-6 rounded-2xl border border-gray-50 opacity-40 bg-gray-50 flex items-center gap-4 cursor-not-allowed">
                            <div className="w-10 h-10 flex items-center justify-center rounded-full bg-white shadow-sm">
                                <HiArrowLeft className="w-5 h-5 text-gray-300" />
                            </div>
                            <div>
                                <span className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">Previous</span>
                                <span className="block text-sm font-bold text-gray-300 line-clamp-1">No older posts</span>
                            </div>
                        </div>
                    )}

                    {newer ? (
                        <Link href={`/blog/${newer.id}`} className="flex items-center justify-end gap-4 p-6 rounded-2xl border border-gray-100 hover:bg-gray-50 transition-colors group text-right">
                            <div>
                                <span className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">Next</span>
                                <span className="block text-sm font-bold text-gray-900 line-clamp-1">{newer.title}</span>
                            </div>
                            <div className="w-10 h-10 flex items-center justify-center rounded-full bg-white shadow-sm transition-transform group-hover:translate-x-1">
                                <HiArrowRight className="w-5 h-5 text-[#1E3A5F]" />
                            </div>
                        </Link>
                    ) : (
                        <div className="p-6 rounded-2xl border border-gray-50 opacity-40 bg-gray-50 flex items-center justify-end gap-4 cursor-not-allowed">
                            <div className="text-right">
                                <span className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">Next</span>
                                <span className="block text-sm font-bold text-gray-300 line-clamp-1">No newer posts</span>
                            </div>
                            <div className="w-10 h-10 flex items-center justify-center rounded-full bg-white shadow-sm">
                                <HiArrowRight className="w-5 h-5 text-gray-300" />
                            </div>
                        </div>
                    )}
                </div>

                {/* Comments Section */}
                <div className="mt-16">
                    <h3 className="text-2xl font-bold text-gray-900 mb-10">Comments</h3>
                    <div className="space-y-10">
                        {mockComments.map((comment) => (
                            <div key={comment.id} className="flex gap-6">
                                <div className="relative w-12 h-12 flex-shrink-0 rounded-full overflow-hidden border-2 border-white shadow-sm ring-1 ring-gray-100">
                                    <Image src={comment.image} alt={comment.user} fill className="object-cover" />
                                </div>
                                <div className="flex-1">
                                    <div className="flex items-center justify-between mb-2">
                                        <div>
                                            <h4 className="font-bold text-gray-900">{comment.user}</h4>
                                            <span className="text-[10px] font-medium text-gray-400 uppercase tracking-widest">{comment.date}</span>
                                        </div>
                                        <button className="text-xs font-bold text-[#1E3A5F] hover:underline uppercase tracking-widest">Reply</button>
                                    </div>
                                    <p className="text-gray-600 text-[15px] leading-relaxed mb-8">{comment.text}</p>

                                    {comment.replies && (
                                        <div className="mt-8 pt-8 border-t border-gray-50 space-y-8 pl-12 border-l-2 border-gray-50">
                                            {comment.replies.map((reply: any) => (
                                                <div key={reply.id} className="flex gap-6">
                                                    <div className="relative w-10 h-10 flex-shrink-0 rounded-full overflow-hidden">
                                                        <Image src={reply.image} alt={reply.user} fill className="object-cover" />
                                                    </div>
                                                    <div>
                                                        <div className="flex items-center justify-between mb-1">
                                                            <div>
                                                                <h4 className="font-bold text-gray-900 text-sm">{reply.user}</h4>
                                                                <span className="text-[10px] font-medium text-gray-400 uppercase tracking-widest">{reply.date}</span>
                                                            </div>
                                                            <button className="text-[10px] font-bold text-[#1E3A5F] hover:underline uppercase tracking-widest">Reply</button>
                                                        </div>
                                                        <p className="text-gray-600 text-sm leading-relaxed">{reply.text}</p>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Contact Form Section */}
                <div className="mt-20">
                    <h3 className="text-2xl font-bold text-gray-900 mb-8">Leave A Comment</h3>
                    <form className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <input
                                type="text"
                                placeholder="Name"
                                required
                                className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-[#1E3A5F] focus:ring-1 focus:ring-[#1E3A5F] outline-none text-sm bg-white"
                            />
                            <input
                                type="email"
                                placeholder="Email"
                                required
                                className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-[#1E3A5F] focus:ring-1 focus:ring-[#1E3A5F] outline-none text-sm bg-white"
                            />
                        </div>
                        <textarea
                            rows={6}
                            placeholder="Comment"
                            required
                            className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-[#1E3A5F] focus:ring-1 focus:ring-[#1E3A5F] outline-none text-sm bg-white resize-none"
                        />
                        <button className="px-8 py-3 bg-[#1E3A5F] text-white rounded-lg text-sm font-bold shadow-lg shadow-blue-900/10 hover:bg-[#1a3354] transition-all transform hover:-translate-y-0.5">
                            Post Comment
                        </button>
                    </form>
                </div>
            </div>

            {/* Featured Articles Section */}
            <section className="bg-gray-50 py-16 mt-12">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl font-bold text-gray-900 mb-2">Featured Articles</h2>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {featuredArticles.map((article: BlogPost) => (
                            <Link key={article.id} href={`/blog/${article.id}`} className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100">
                                <div className="relative h-56">
                                    <Image src={article.image} alt={article.title} fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
                                </div>
                                <div className="p-6">
                                    <h3 className="text-lg font-bold text-gray-900 mb-3 line-clamp-2 leading-relaxed group-hover:text-[#1E3A5F] transition-colors">
                                        {article.title}
                                    </h3>
                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center gap-3 text-[10px] text-gray-400 font-medium uppercase tracking-widest">
                                            <span>📅 {article.date}</span>
                                            <span>⏱️ {article.readTime}</span>
                                        </div>
                                    </div>
                                    <p className="mt-4 text-xs font-bold text-[#1E3A5F] group-hover:underline uppercase tracking-widest inline-flex items-center gap-1">Read More <HiOutlineChevronRight className="w-3 h-3" /></p>
                                </div>
                            </Link>
                        ))}
                    </div>
                    <div className="text-center mt-12">
                        <Link href="/blog" className="inline-flex items-center justify-center px-10 py-3 bg-[#1E3A5F] text-white rounded-full text-sm font-bold hover:bg-[#1a3354] transition-all transform hover:-translate-y-0.5 shadow-lg shadow-blue-900/10">
                            Read All
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
}
