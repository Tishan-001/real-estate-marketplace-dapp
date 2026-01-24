import Link from "next/link";
import Image from "next/image";
import { HiOutlineUserGroup, HiOutlineLightBulb, HiOutlineGlobeAlt, HiOutlineChevronRight } from "react-icons/hi";
import { FaLinkedinIn, FaTwitter, FaInstagram } from "react-icons/fa";

export default function AboutPage() {
    const visionCards = [
        {
            icon: HiOutlineUserGroup,
            title: "Creating Lifelong Partnerships",
            description: "Foster trust and strong relationships for long-term success in real estate."
        },
        {
            icon: HiOutlineLightBulb,
            title: "Empowering Real Estate Decisions",
            description: "Provide expert insights to help you make confident, informed property choices."
        },
        {
            icon: HiOutlineGlobeAlt,
            title: "Innovating For A Better Tomorrow",
            description: "Driving change and sustainable solutions for a brighter, more accessible real estate future."
        }
    ];

    const team = [
        {
            name: "Rachel Dan",
            role: "CEO - Chief Executive Officer",
            image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=400&fit=crop",
            socials: [FaLinkedinIn]
        },
        {
            name: "Rachel Dan",
            role: "CFO - Chief Financial Officer",
            image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&h=400&fit=crop",
            socials: [FaLinkedinIn]
        },
        {
            name: "Rachel Dan",
            role: "Sales Director",
            image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&h=400&fit=crop",
            socials: [FaLinkedinIn]
        }
    ];

    return (
        <div className="bg-white min-h-screen">
            {/* Hero Section */}
            <section className="relative py-20 bg-gray-50 flex flex-col items-center">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-12">
                    <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">About Us</h1>
                    <p className="text-gray-500 max-w-2xl mx-auto text-lg">
                        We provide smart real estate solutions, connecting clients with their dream homes.
                    </p>
                </div>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
                    <div className="relative h-[400px] md:h-[500px] w-full rounded-3xl overflow-hidden shadow-2xl">
                        <Image
                            src="/images/about-hero.png"
                            alt="Our Team"
                            fill
                            className="object-cover"
                            priority
                        />
                    </div>
                </div>
            </section>

            {/* Vision Section */}
            <section className="py-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl font-bold text-gray-900">Our Vision</h2>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                        {visionCards.map((card, index) => (
                            <div key={index} className="flex flex-col items-center text-center group">
                                <div className="w-16 h-16 bg-blue-50 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-[#1E3A5F] group-hover:text-white transition-all duration-300">
                                    <card.icon className="w-8 h-8 text-[#1E3A5F] group-hover:text-white" />
                                </div>
                                <h3 className="text-xl font-bold text-gray-900 mb-4">{card.title}</h3>
                                <p className="text-gray-500 leading-relaxed text-sm">
                                    {card.description}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Our Story Section */}
            <section className="py-20 bg-gray-50 overflow-hidden">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex flex-col lg:flex-row items-center gap-16">
                        <div className="lg:w-1/2 relative">
                            <div className="relative h-[500px] w-full rounded-3xl overflow-hidden shadow-xl">
                                <Image
                                    src="https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&fit=crop"
                                    alt="Our Story"
                                    fill
                                    className="object-cover"
                                />
                            </div>
                        </div>
                        <div className="lg:w-1/2">
                            <h2 className="text-4xl font-bold text-gray-900 mb-6">Our Story</h2>
                            <p className="text-gray-600 mb-6 leading-relaxed">
                                RealPro is proud to be a trusted leader in real estate, offering comprehensive solutions and professional services in the property industry. With over 10 years of experience, we continue to innovate, upholding a tradition of quality and reliability.
                            </p>
                            <p className="text-gray-600 mb-8 leading-relaxed">
                                At RealPro, we are committed to putting clients first, dedicated to helping them find their dream homes or valuable investment opportunities. Our team of seasoned experts is always ready to share insights and knowledge to provide clients with the best options available.
                            </p>
                            <button className="px-8 py-3 bg-[#1E3A5F] text-white rounded-lg font-bold hover:bg-[#1a3354] transition-all transform hover:-translate-y-0.5 shadow-lg shadow-blue-900/10">
                                Learn More
                            </button>
                        </div>
                    </div>
                </div>
            </section>

            {/* Our Mission Section */}
            <section className="py-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex flex-col lg:flex-row-reverse items-center gap-16">
                        <div className="lg:w-1/2 relative">
                            <div className="relative h-[500px] w-full rounded-3xl overflow-hidden shadow-xl">
                                <Image
                                    src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&fit=crop"
                                    alt="Our Mission"
                                    fill
                                    className="object-cover"
                                />
                            </div>
                        </div>
                        <div className="lg:w-1/2 text-right lg:text-left">
                            <h2 className="text-4xl font-bold text-gray-900 mb-6">Our Mission</h2>
                            <p className="text-gray-600 mb-6 leading-relaxed">
                                At RealPro, our mission is to be a trusted partner in every real estate journey. We are committed to providing expert guidance and optimal solutions to help clients realize their dreams of a stable and rewarding investment or property.
                            </p>
                            <p className="text-gray-600 mb-8 leading-relaxed">
                                We redefine excellence in every step and strive to create sustainable value for both the community and the real estate market. RealPro is not just about building properties — we build trust, peace of mind, and a prosperous future for all our clients.
                            </p>
                            <button className="px-8 py-3 bg-blue-600 text-white rounded-lg font-bold hover:bg-blue-700 transition-all transform hover:-translate-y-0.5 shadow-lg shadow-blue-900/20">
                                Explore Now
                            </button>
                        </div>
                    </div>
                </div>
            </section>

            {/* Team Section */}
            <section className="py-20 bg-gray-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl font-bold text-gray-900 mb-4">Meet The Team</h2>
                        <p className="text-gray-500 max-w-2xl mx-auto text-sm">
                            Get to know the dedicated professionals behind RealPro — a team of seasoned experts passionate about guiding you through every step of your real estate journey.
                        </p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {team.map((member, index) => (
                            <div key={index} className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 group pb-4">
                                <div className="relative h-80 overflow-hidden">
                                    <Image
                                        src={member.image}
                                        alt={member.name}
                                        fill
                                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                                    />
                                </div>
                                <div className="p-6 flex justify-between items-end">
                                    <div>
                                        <h3 className="text-lg font-bold text-gray-900 mb-1">{member.name}</h3>
                                        <p className="text-xs text-gray-400 font-medium uppercase tracking-widest">{member.role}</p>
                                    </div>
                                    <div className="flex gap-2">
                                        <button className="w-8 h-8 flex items-center justify-center rounded-lg bg-gray-50 text-gray-500 hover:bg-[#1E3A5F] hover:text-white transition-colors">
                                            <FaLinkedinIn className="w-4 h-4" />
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}
