'use client';

import { useState } from 'react';
import SectionWrapper from '@/components/SectionWrapper';
import GalleryCard from '@/components/GalleryCard';

type Category = 'All' | 'Jackets' | 'Jeans' | 'Bags';

const galleryItems = [
  {
    id: 1,
    image: '/placeholder.svg',
    title: 'Egyptian Sunset Jacket',
    caption: 'Bold abstract patterns inspired by Cairo sunsets',
    category: 'Jackets' as const,
  },
  {
    id: 2,
    image: '/placeholder.svg',
    title: 'Harajuku Dreams',
    caption: 'Pop-art doodles with Japanese street culture vibes',
    category: 'Jeans' as const,
  },
  {
    id: 3,
    image: '/placeholder.svg',
    title: 'London Streetwear Bag',
    caption: 'Minimalist design with urban edge',
    category: 'Bags' as const,
  },
  {
    id: 4,
    image: '/placeholder.svg',
    title: 'Pharaoh Denim Jacket',
    caption: 'Ancient Egyptian symbols reimagined',
    category: 'Jackets' as const,
  },
  {
    id: 5,
    image: '/placeholder.svg',
    title: 'Tokyo Night Jeans',
    caption: 'Neon-inspired abstract art',
    category: 'Jeans' as const,
  },
  {
    id: 6,
    image: '/placeholder.svg',
    title: 'Cultural Fusion Tote',
    caption: 'Mix of Cairo patterns and London minimalism',
    category: 'Bags' as const,
  },
  {
    id: 7,
    image: '/placeholder.svg',
    title: 'Desert Rose Jacket',
    caption: 'Floral motifs with Egyptian color palette',
    category: 'Jackets' as const,
  },
  {
    id: 8,
    image: '/placeholder.svg',
    title: 'Shibuya Spirit Jeans',
    caption: 'Bold geometric shapes and vibrant colors',
    category: 'Jeans' as const,
  },
  {
    id: 9,
    image: '/placeholder.svg',
    title: 'Thames River Bag',
    caption: 'Abstract waves inspired by London',
    category: 'Bags' as const,
  },
];

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState<Category>('All');

  const filteredItems =
    activeCategory === 'All'
      ? galleryItems
      : galleryItems.filter((item) => item.category === activeCategory);

  const categories: Category[] = ['All', 'Jackets', 'Jeans', 'Bags'];

  return (
    <>
      {/* Hero Section */}
      <section className="bg-[#F5F1E8] pt-24 pb-16">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h1 className="text-5xl md:text-7xl font-bold text-black mb-6">
            Gallery
          </h1>
          <p className="text-lg md:text-xl text-zinc-700 max-w-2xl mx-auto">
            Explore our collection of hand-painted denim pieces. Each one is unique,
            each one tells a story.
          </p>
        </div>
      </section>

      {/* Filter & Gallery */}
      <SectionWrapper backgroundColor="white">
        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-4 mb-16">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-6 py-3 text-sm font-medium transition-all ${
                activeCategory === category
                  ? 'bg-black text-white'
                  : 'bg-zinc-100 text-zinc-700 hover:bg-zinc-200'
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
            <p className="text-zinc-500 text-lg">
              No items found in this category.
            </p>
          </div>
        )}
      </SectionWrapper>

      {/* CTA Section */}
      <SectionWrapper backgroundColor="beige">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-black mb-6">
            Want Something Custom?
          </h2>
          <p className="text-zinc-700 text-lg mb-8">
            These are just examples. Let us create a unique piece tailored to your vision.
          </p>
          <a
            href="/custom"
            className="inline-flex items-center justify-center px-8 py-4 text-sm font-medium bg-black text-white hover:bg-zinc-800 transition-all"
          >
            Customize Your Piece
          </a>
        </div>
      </SectionWrapper>
    </>
  );
}
