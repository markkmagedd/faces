"use client";

import { useState } from "react";
import SectionWrapper from "@/components/SectionWrapper";
import GalleryCard from "@/components/GalleryCard";

type Category = "All" | "Jackets" | "Jeans" | "Bags";

const galleryItems = [
  {
    id: 1,
    image: "/placeholder.svg",
    title: "Egyptian Sunset Jacket",
    caption: "Bold abstract patterns inspired by Cairo sunsets",
    category: "Jackets" as const,
  },
  {
    id: 2,
    image: "/placeholder.svg",
    title: "Pop Art Dreams",
    caption: "Pop-art doodles with street culture vibes",
    category: "Jeans" as const,
  },
  {
    id: 3,
    image: "/placeholder.svg",
    title: "Urban Streetwear Bag",
    caption: "Minimalist design with urban edge",
    category: "Bags" as const,
  },
  {
    id: 4,
    image: "/placeholder.svg",
    title: "Pharaoh Denim Jacket",
    caption: "Ancient Egyptian symbols reimagined",
    category: "Jackets" as const,
  },
  {
    id: 5,
    image: "/placeholder.svg",
    title: "Night City Jeans",
    caption: "Neon-inspired abstract art",
    category: "Jeans" as const,
  },
  {
    id: 6,
    image: "/placeholder.svg",
    title: "Cultural Fusion Tote",
    caption: "Mix of traditional Egyptian patterns and modern design",
    category: "Bags" as const,
  },
  {
    id: 7,
    image: "/placeholder.svg",
    title: "Desert Rose Jacket",
    caption: "Floral motifs with Egyptian color palette",
    category: "Jackets" as const,
  },
  {
    id: 8,
    image: "/placeholder.svg",
    title: "Vibrant Spirit Jeans",
    caption: "Bold geometric shapes and vibrant colors",
    category: "Jeans" as const,
  },
  {
    id: 9,
    image: "/placeholder.svg",
    title: "Abstract Waves Bag",
    caption: "Abstract waves with contemporary style",
    category: "Bags" as const,
  },
];

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState<Category>("All");

  const filteredItems =
    activeCategory === "All"
      ? galleryItems
      : galleryItems.filter((item) => item.category === activeCategory);

  const categories: Category[] = ["All", "Jackets", "Jeans", "Bags"];

  return (
    <>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-400 via-blue-300 to-blue-200 pt-32 pb-16 relative overflow-hidden">
        <div className="absolute top-10 right-10 w-48 h-48 blob-orange opacity-40"></div>
        <div className="absolute bottom-10 left-10 w-64 h-64 blob-yellow opacity-30"></div>

        <div className="max-w-7xl mx-auto px-6 text-center relative z-10">
          <h1 className="text-6xl md:text-8xl font-black text-black mb-6 uppercase italic">
            Gallery
          </h1>
          <p className="text-xl md:text-2xl text-black/80 max-w-2xl mx-auto font-bold">
            Explore our collection of hand-painted denim pieces. Each one is
            unique, each one tells a story.
          </p>
        </div>
      </section>

      {/* Filter & Gallery */}
      <SectionWrapper backgroundColor="warm">
        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-4 mb-16">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-8 py-4 text-sm font-black uppercase tracking-wide transition-all rounded-full shadow-lg ${
                activeCategory === category
                  ? "bg-gradient-to-r from-orange-500 to-orange-600 text-white scale-110"
                  : "bg-white text-orange-600 hover:bg-orange-50 hover:scale-105"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12">
          {filteredItems.map((item) => (
            <GalleryCard
              key={item.id}
              image={item.image}
              title={item.title}
              caption={item.caption}
              category={item.category}
            />
          ))}
        </div>

        {/* Empty State */}
        {filteredItems.length === 0 && (
          <div className="text-center py-20">
            <p className="text-zinc-600 text-xl font-bold">
              No items found in this category.
            </p>
          </div>
        )}
      </SectionWrapper>

      {/* CTA Section */}
      <SectionWrapper backgroundColor="orange">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-5xl md:text-6xl font-black text-black mb-6 uppercase italic">
            Want Something Custom?
          </h2>
          <p className="text-zinc-800 text-xl mb-8 font-bold">
            These are just examples. Let us create a unique piece tailored to
            your vision.
          </p>
          <a
            href="/custom"
            className="inline-flex items-center justify-center px-8 py-4 text-sm font-bold uppercase tracking-wide transition-all duration-300 rounded-full shadow-lg hover:shadow-xl transform hover:-translate-y-1 bg-gradient-to-r from-blue-500 to-blue-600 text-white hover:from-blue-600 hover:to-blue-700"
          >
            Customize Your Piece
          </a>
        </div>
      </SectionWrapper>
    </>
  );
}
