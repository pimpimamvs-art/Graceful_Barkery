import React from 'react';
import { ArrowRight } from 'lucide-react';

interface HomeProps {
  onNavigate: (page: string) => void;
}

export default function Home({ onNavigate }: HomeProps) {
  const products = [
    {
      id: 1,
      name: 'Sourdough Loaf',
      description: 'Tangy, crusty, and perfectly chewy. Fermented for 48 hours.',
      price: '$8.99',
      image: 'bread-loaf',
    },
    {
      id: 2,
      name: 'Butter Croissants',
      description: 'Flaky layers of laminated dough. A European classic.',
      price: '$4.99',
      image: 'croissants',
    },
    {
      id: 3,
      name: 'Seasonal Pies',
      description: 'Made with fruit from local orchards. Available seasonally.',
      price: '$16.99',
      image: 'pie',
    },
    {
      id: 4,
      name: 'Cinnamon Rolls',
      description: 'Soft, gooey, and swirled with real cinnamon and brown sugar.',
      price: '$5.99',
      image: 'cinnamon-roll',
    },
  ];

  return (
    <div className="page-transition">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-b from-mint-100 via-mint-50 to-white min-h-[600px] md:min-h-[700px] flex items-center justify-center overflow-hidden">
        {/* Background Logo Watermark */}
        <div className="absolute inset-0 flex items-center justify-center opacity-5 pointer-events-none">
          <img 
            src="/images/logo.png" 
            alt="" 
            className="w-[600px] h-[600px] object-contain"
          />
        </div>

        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center py-20">
          {/* Large Logo */}
          <div className="flex justify-center mb-8">
            <img 
              src="/images/logo.png" 
              alt="Graceful Farm Logo" 
              className="w-48 h-48 md:w-64 md:h-64 object-contain"
            />
          </div>
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-serif font-bold text-stone-900 mb-6 leading-tight">
            Baked with Love
            <span className="block text-stone-700">Rooted in the Land</span>
          </h1>
          <p className="text-lg md:text-xl text-stone-700 mb-10 max-w-2xl mx-auto font-light">
            Artisanal breads, pastries, and desserts crafted fresh daily from the finest ingredients.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => onNavigate('order')}
              className="btn-primary text-lg flex items-center justify-center gap-2"
            >
              Place an Order
              <ArrowRight className="w-5 h-5" />
            </button>
            <button
              onClick={() => onNavigate('gallery')}
              className="btn-secondary text-lg"
            >
              View Gallery
            </button>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="gallery-frame aspect-square bg-gradient-to-br from-mint-50 to-mint-100 border border-mint-200">
            <div className="text-center text-stone-500">
              <img 
                src="/images/logo.png" 
                alt="Graceful Farm" 
                className="w-32 h-32 object-contain mx-auto mb-3 opacity-60"
              />
              <p className="font-medium">Farm imagery</p>
            </div>
          </div>
          <div>
            <h2 className="section-title">Our Story</h2>
            <p className="text-stone-700 text-lg mb-6 leading-relaxed">
              Graceful Farm started with a simple belief: that bread should taste like more than
              flour and water. Every loaf that leaves our ovens is a reflection of our commitment to
              quality, tradition, and the earth that sustains us.
            </p>
            <p className="text-stone-700 text-lg leading-relaxed">
              We source our ingredients from local farmers, use natural fermentation methods, and
              bake everything fresh to order. This is how bread was meant to taste—honest, nourishing,
              and full of character.
            </p>
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section className="bg-mint-50 py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="section-title text-center mb-4">Our Baked Goods</h2>
          <p className="text-center text-stone-700 text-lg mb-12 max-w-2xl mx-auto">
            A selection of our most-loved items. Custom orders available upon request.
          </p>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {products.map((product) => (
              <div key={product.id} className="product-card">
                <div className="gallery-frame aspect-square">
                  <div className="text-center text-stone-400 w-full">
                    <div className="text-5xl mb-2">🥐</div>
                    <p className="font-medium text-sm">{product.image}</p>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-lg font-serif font-semibold text-stone-900 mb-2">
                    {product.name}
                  </h3>
                  <p className="text-stone-600 text-sm mb-4 min-h-10">
                    {product.description}
                  </p>
                  <div className="flex justify-between items-center">
                    <span className="text-stone-800 font-semibold text-lg">{product.price}</span>
                    <button
                      onClick={() => onNavigate('order')}
                      className="text-stone-600 hover:text-stone-900 font-medium text-sm"
                    >
                      Order →
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-stone-800 to-stone-900 py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-white mb-6">
            Ready to Order?
          </h2>
          <p className="text-mint-200 text-lg mb-8 max-w-xl mx-auto">
            Please allow 48 hours for custom orders. Items can be picked up during our regular hours.
          </p>
          <button
            onClick={() => onNavigate('order')}
            className="bg-mint-300 text-stone-900 hover:bg-mint-400 px-8 py-4 rounded-lg font-semibold text-lg transition-colors duration-200"
          >
            Place Your Order Now
          </button>
        </div>
      </section>
    </div>
  );
}
