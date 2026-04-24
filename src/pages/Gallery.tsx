import React, { useState } from 'react';
import { ArrowRight, Camera } from 'lucide-react';

interface GalleryProps {
  onNavigate: (page: string) => void;
}

interface GalleryItem {
  id: number;
  title: string;
  category: string;
  rowSpan: string;
  colSpan: string;
}

export default function Gallery({ onNavigate }: GalleryProps) {
  const [hoveredId, setHoveredId] = useState<number | null>(null);

  const galleryItems: GalleryItem[] = [
    { id: 1, title: 'Artisan Sourdough', category: 'Seasonal Loaves', rowSpan: 'md:row-span-2', colSpan: '' },
    { id: 2, title: 'Morning Pastries', category: 'Fresh Baked', rowSpan: '', colSpan: '' },
    { id: 3, title: 'Berry Tarts', category: 'Seasonal Pies', rowSpan: '', colSpan: '' },
    { id: 4, title: 'Custom Cakes', category: 'Celebrations', rowSpan: '', colSpan: 'md:col-span-2' },
    { id: 5, title: 'Croissants', category: 'European Classics', rowSpan: '', colSpan: '' },
    { id: 6, title: 'Focaccia Varieties', category: 'Savory Bread', rowSpan: 'md:row-span-2', colSpan: '' },
    { id: 7, title: 'Cinnamon Rolls', category: 'Sweet Treats', rowSpan: '', colSpan: '' },
    { id: 8, title: 'Whole Grain Selection', category: 'Healthy Options', rowSpan: '', colSpan: '' },
  ];

  return (
    <div className="page-transition">
      {/* Header Section */}
      <section className="bg-gradient-to-b from-sage-50 to-white py-20 border-b border-stone-100">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-6xl font-semibold text-stone-900 mb-5 tracking-tight">
            Our Gallery
          </h1>
          <p className="text-lg text-stone-600 max-w-2xl mx-auto leading-relaxed">
            A visual celebration of our craft. From fresh croissants to artisan loaves, discover
            the beauty in every bite.
          </p>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 auto-rows-max">
          {galleryItems.map((item) => (
            <div
              key={item.id}
              className={`gallery-frame aspect-square md:aspect-auto ${item.rowSpan} ${item.colSpan} relative overflow-hidden group cursor-pointer rounded-2xl`}
              onMouseEnter={() => setHoveredId(item.id)}
              onMouseLeave={() => setHoveredId(null)}
            >
              {/* Background frame */}
              <div className="absolute inset-0 bg-gradient-to-br from-sage-100 to-sage-200 group-hover:from-sage-200 group-hover:to-sage-300 transition-all duration-500" />

              {/* Camera icon and placeholder */}
              <div className="absolute inset-0 flex flex-col items-center justify-center group-hover:scale-105 transition-transform duration-500">
                <Camera className="w-12 h-12 text-stone-400 mb-3 group-hover:text-stone-500 transition-colors duration-300" />
                <p className="text-stone-500 font-medium text-sm group-hover:text-stone-600 transition-colors duration-300">
                  Gallery image
                </p>
              </div>

              {/* Overlay on hover */}
              <div
                className={`absolute inset-0 bg-gradient-to-t from-stone-900/90 via-stone-900/20 to-transparent flex flex-col justify-end p-6 transition-all duration-300 ${
                  hoveredId === item.id ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'
                }`}
              >
                <h3 className="text-white text-xl font-semibold mb-1">
                  {item.title}
                </h3>
                <p className="text-emerald-400 text-sm">{item.category}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-sage-50/50 py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-semibold text-stone-900 mb-6 tracking-tight">
            Inspired by What You See?
          </h2>
          <p className="text-lg text-stone-600 mb-10 max-w-xl mx-auto leading-relaxed">
            All of these items and more are available to order. We accept custom requests and
            special orders.
          </p>
          <button
            onClick={() => onNavigate('order')}
            className="btn-primary text-lg flex items-center justify-center gap-2 mx-auto"
          >
            Browse & Order
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </section>
    </div>
  );
}
