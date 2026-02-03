import React from 'react';
import Image from 'next/image';

interface GalleryCardProps {
  image: string;
  title: string;
  caption: string;
  category: 'Jackets' | 'Jeans' | 'Bags';
}

const GalleryCard: React.FC<GalleryCardProps> = ({
  image,
  title,
  caption,
  category,
}) => {
  return (
    <div className="group cursor-pointer">
      <div className="relative aspect-3/4 bg-zinc-100 overflow-hidden">
        <Image
          src={image}
          alt={title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />
      </div>
      <div className="mt-4">
        <span className="text-xs uppercase tracking-wider text-zinc-500">
          {category}
        </span>
        <h3 className="mt-2 text-lg font-medium text-black">{title}</h3>
        <p className="mt-1 text-sm text-zinc-600 leading-relaxed">{caption}</p>
      </div>
    </div>
  );
};

export default GalleryCard;
