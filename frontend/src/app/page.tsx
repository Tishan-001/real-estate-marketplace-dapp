"use client";

import Image from "next/image";
import Link from "next/link";
import { HiOutlineSearch, HiOutlineLocationMarker } from "react-icons/hi";
import { BsHouseDoor, BsBuilding, BsKey } from "react-icons/bs";
import { useState, useEffect } from "react";
import PropertyCard from "@/components/PropertyCard";
import { useWeb3 } from "@/context/Web3Context";

// Mock data
const latestProperties = [
  {
    id: "1",
    title: "High-Rise Townhouse",
    location: "Southwestern Ontario, Ontario, Canada",
    beds: 41,
    baths: 32,
    sqft: 122280,
    price: 1239,
    priceType: "month" as const,
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800",
    status: "rent" as const,
  },
  {
    id: "2",
    title: "High-Rise Townhouse",
    location: "Southwestern Ontario, Ontario, Canada",
    beds: 41,
    baths: 32,
    sqft: 122280,
    price: 3389,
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
    price: 3319,
    priceType: "month" as const,
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800",
    status: "rent" as const,
  },
];

const propertyTypes = [
  {
    name: "High-Rise Townhouse",
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=600",
  },
  {
    name: "Townhouse",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600",
  },
  {
    name: "Condo",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=600",
  },
  {
    name: "Apartment",
    image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=600",
  },
];

const agents = [
  {
    name: "Sarah Johnson",
    role: "Senior Agent",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400",
  },
  {
    name: "Michael Chen",
    role: "Property Expert",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400",
  },
];

const blogPosts = [
  {
    id: "1",
    title: "The Essential Guide to Buying Your First Home",
    excerpt: "Learn the key steps and tips for first-time homebuyers...",
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=600",
    date: "Jan 15, 2026",
  },
  {
    id: "2",
    title: "Top 10 Home Staging Tips to Sell Your Property Fast",
    excerpt: "Discover professional staging techniques that attract buyers...",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=600",
    date: "Jan 12, 2026",
  },
  {
    id: "3",
    title: "Real Estate Market Trends to Watch in 2026",
    excerpt: "Stay ahead with insights into the evolving property market...",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=600",
    date: "Jan 10, 2026",
  },
];

const services = [
  {
    icon: BsHouseDoor,
    title: "Rent A Property",
    description: "Find your perfect rental home from our extensive collection of properties.",
  },
  {
    icon: BsBuilding,
    title: "Sell A Property",
    description: "List your property with us and reach thousands of potential buyers.",
  },
  {
    icon: BsKey,
    title: "Buy A Property",
    description: "Discover your dream home with our curated selection of properties.",
  },
];

export default function HomePage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeTab, setActiveTab] = useState<"rent" | "sale">("rent");
  const { getAllProperties, getUser } = useWeb3();
  const [recentProperties, setRecentProperties] = useState<any[]>([]);
  const [agents, setAgents] = useState<any[]>([]);
  const [categories, setCategories] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      setIsLoading(true);
      const allProperties = await getAllProperties();

      // 1. Recent Listings (Last 3)
      // Reverse copy of array to get specific latest
      const reversedProps = [...allProperties].reverse();
      const recent = reversedProps.slice(0, 3).map((item: any) => ({
        id: item.propertyId.toString(),
        title: item.title,
        location: item.location,
        beds: item.beds,
        baths: item.baths,
        sqft: item.sqft,
        price: parseFloat(item.price),
        priceType: item.priceType || "month",
        image: item.images && item.images.length > 0 ? item.images[0] : "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800",
        status: item.status,
        owner: item.owner,
      }));
      setRecentProperties(recent);

      // 2. Agents (Unique Owners)
      const uniqueOwners = Array.from(new Set(allProperties.map((p: any) => p.owner)));
      const agentsData = await Promise.all(
        uniqueOwners.map(async (address: unknown) => {
          const user = await getUser(address as string);
          return {
            name: user?.username || "Unknown Agent",
            role: "Real Estate Agent", // Default role
            image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400", // Placeholder agent image
            address: address
          };
        })
      );
      // Limit to 4 agents for display
      setAgents(agentsData.slice(0, 4));

      // 3. Explore (Categories)
      // Simple static mapping for now, or dynamic if we want only used categories
      // Let's stick to the visible categories but maybe verify if they exist? 
      // For now, let's keep the static categories but ensure they link to search
      // Actually, user requested "update based on blockchain", so let's try to derive them or keep generic if empty
      const distinctCategories = Array.from(new Set(allProperties.map((p: any) => p.category)));
      // If we have data, use it, else fallback to static constants for better UI on empty state
      if (distinctCategories.length > 0) {
        const dynamicCats = distinctCategories.map((cat: any) => {
          const name = cat.charAt(0).toUpperCase() + cat.slice(1);
          let image = "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=600"; // Generic image

          // Specific images based on category name
          if (name === "Apartment") {
            image = "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=600";
          } else if (name === "Villa") {
            image = "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=600";
          } else if (name === "House") {
            image = "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600";
          } else if (name === "Condo") {
            image = "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=600";
          }

          return { name, image };
        });
        setCategories(dynamicCats.slice(0, 4));
      } else {
        setCategories([
          { name: "Apartment", image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=600" },
          { name: "House", image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600" },
          { name: "Villa", image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=600" },
          { name: "Condo", image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=600" },
        ]);
      }

      setIsLoading(false);
    };

    fetchData();
  }, [getAllProperties, getUser]);

  return (
    <div>
      {/* Hero Section */}
      <section className="relative bg-gray-900 min-h-[600px] flex items-center">
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1920"
            alt="Hero background"
            fill
            className="object-cover opacity-40"
          />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="max-w-2xl">
            <p className="text-[#F59E0B] text-sm font-medium mb-4 uppercase tracking-wider">
              Real Estate • Your Dream, Our Mission
            </p>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
              FIND YOUR NEXT<br />
              PERFECT <span className="text-[#F59E0B]">PLACE</span>
            </h1>

            {/* Search Box */}
            <div className="bg-white rounded-lg p-4 shadow-xl">
              <div className="flex gap-2 mb-4">
                <button
                  onClick={() => setActiveTab("rent")}
                  className={`px-4 py-2 text-sm font-medium rounded-md transition-colors ${activeTab === "rent"
                    ? "bg-[#1E3A5F] text-white"
                    : "text-gray-600 hover:bg-gray-100"
                    }`}
                >
                  For Rent
                </button>
                <button
                  onClick={() => setActiveTab("sale")}
                  className={`px-4 py-2 text-sm font-medium rounded-md transition-colors ${activeTab === "sale"
                    ? "bg-[#1E3A5F] text-white"
                    : "text-gray-600 hover:bg-gray-100"
                    }`}
                >
                  For Sale
                </button>
              </div>
              <div className="flex flex-col sm:flex-row gap-3">
                <div className="relative flex-1">
                  <HiOutlineLocationMarker className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Enter location, city, or neighborhood"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-md text-sm focus:outline-none focus:border-[#1E3A5F]"
                  />
                </div>
                <Link
                  href={`/listing?q=${encodeURIComponent(searchQuery)}&status=${activeTab === "rent" ? "For Rent" : "For Sale"}`}
                  className="px-8 py-3 bg-[#1E3A5F] text-white text-sm font-medium rounded-md hover:bg-[#1a3354] transition-colors flex items-center justify-center gap-2"
                >
                  <HiOutlineSearch className="w-5 h-5" />
                  Search
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Latest Properties Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <p className="text-sm text-[#1E3A5F] font-medium uppercase tracking-wider mb-2">
              Recent Listings
            </p>
            <h2 className="text-3xl font-bold text-gray-900">Latest Property</h2>
          </div>
          {isLoading ? (
            <div className="text-center py-10">Loading listings...</div>
          ) : recentProperties.length === 0 ? (
            <div className="text-center py-10 text-gray-500">No properties listed yet.</div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {recentProperties.map((property) => (
                <PropertyCard key={property.id} {...property} viewMode="grid" />
              ))}
            </div>
          )}
          <div className="text-center mt-8">
            <Link
              href="/listing"
              className="inline-block px-8 py-3 bg-[#1E3A5F] text-white text-sm font-medium rounded-md hover:bg-[#1a3354] transition-colors"
            >
              View All Properties
            </Link>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <p className="text-sm text-[#1E3A5F] font-medium uppercase tracking-wider mb-2">
              Our Services
            </p>
            <h2 className="text-3xl font-bold text-gray-900">What We Are Providing</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {services.map((service) => (
              <div
                key={service.title}
                className="bg-white rounded-lg p-8 text-center shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="w-16 h-16 bg-[#1E3A5F]/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <service.icon className="w-8 h-8 text-[#1E3A5F]" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{service.title}</h3>
                <p className="text-sm text-gray-600">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Experts Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="relative h-[400px] rounded-lg overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800"
                alt="Property expertise"
                fill
                className="object-cover"
              />
            </div>
            <div>
              <p className="text-sm text-[#1E3A5F] font-medium uppercase tracking-wider mb-2">
                Why Choose Us
              </p>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">The Experts In Property</h2>
              <p className="text-gray-600 mb-8">
                With years of experience in the real estate market, we provide exceptional service
                and expertise to help you find your perfect property.
              </p>
              <div className="grid grid-cols-3 gap-6">
                <div>
                  <p className="text-3xl font-bold text-[#1E3A5F]">20+</p>
                  <p className="text-sm text-gray-500">Years Experience</p>
                </div>
                <div>
                  <p className="text-3xl font-bold text-[#1E3A5F]">500+</p>
                  <p className="text-sm text-gray-500">Customer Reviews</p>
                </div>
                <div>
                  <p className="text-3xl font-bold text-[#1E3A5F]">50+</p>
                  <p className="text-sm text-gray-500">Expert Agents</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Property Types Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <p className="text-sm text-[#1E3A5F] font-medium uppercase tracking-wider mb-2">
              Explore
            </p>
            <h2 className="text-3xl font-bold text-gray-900">Property In Your Area</h2>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {categories.map((type) => (
              <Link
                key={type.name}
                href="/listing"
                className="group relative h-48 sm:h-64 rounded-lg overflow-hidden"
              >
                <Image
                  src={type.image}
                  alt={type.name}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                <div className="absolute bottom-4 left-4">
                  <h3 className="text-white font-semibold">{type.name}</h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Agents Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-10">
            <div>
              <p className="text-sm text-[#1E3A5F] font-medium uppercase tracking-wider mb-2">
                Our Team
              </p>
              <h2 className="text-3xl font-bold text-gray-900">Meet Our Agents</h2>
            </div>
            {/* View All Agents link if we had an agents page */}
          </div>
          {agents.length === 0 ? (
            <div className="text-center py-10 text-gray-500">No agents registered yet.</div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {agents.map((agent: any) => (
                <div
                  key={agent.address}
                  className="bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow"
                >
                  <div className="relative h-64">
                    <Image
                      src={agent.image}
                      alt={agent.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="p-4 text-center">
                    <h3 className="font-semibold text-gray-900">{agent.name}</h3>
                    <p className="text-sm text-gray-500">{agent.role}</p>
                    <p className="text-xs text-gray-400 mt-1 truncate px-4">{agent.address}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-16 bg-[#1E3A5F]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
            <div className="text-white">
              <p className="text-sm font-medium uppercase tracking-wider mb-2 text-gray-300">
                RealPro
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold mb-2">
                Explore More Premium Features And<br />
                Dynamic Layouts With RealPro
              </h2>
            </div>
            <Link
              href="/listing"
              className="inline-block px-8 py-3 bg-white text-[#1E3A5F] text-sm font-medium rounded-md hover:bg-gray-100 transition-colors"
            >
              Explore Now
            </Link>
          </div>
        </div>
      </section>

      {/* Blog Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <p className="text-sm text-[#1E3A5F] font-medium uppercase tracking-wider mb-2">
              Latest News
            </p>
            <h2 className="text-3xl font-bold text-gray-900">Our Blog</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {blogPosts.map((post) => (
              <article
                key={post.id}
                className="bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="relative h-48">
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="p-5">
                  <p className="text-xs text-gray-500 mb-2">{post.date}</p>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2 line-clamp-2">
                    {post.title}
                  </h3>
                  <p className="text-sm text-gray-600 line-clamp-2">{post.excerpt}</p>
                  <Link
                    href={`/blog/${post.id}`}
                    className="inline-block mt-4 text-[#1E3A5F] text-sm font-medium hover:underline"
                  >
                    Read More →
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
