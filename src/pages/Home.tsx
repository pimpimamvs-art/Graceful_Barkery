import React from 'react';
import { ArrowRight, Leaf } from 'lucide-react';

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
      <section className="relative bg-gradient-to-b from-stone-50 to-amber-50 min-h-[600px] md:min-h-[700px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-20 left-10 w-72 h-72 bg-sage-300 rounded-full mix-blend-multiply filter blur-3xl"></div>
          <div className="absolute bottom-20 right-10 w-72 h-72 bg-amber-300 rounded-full mix-blend-multiply filter blur-3xl"></div>
        </div>

        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center py-20">
          <div className="flex justify-center mb-6">
            <Leaf className="w-12 h-12 text-sage-700" />
          </div>
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-serif font-bold text-stone-900 mb-6 leading-tight">
            Baked with Love
            <span className="block text-amber-700">Rooted in the Land</span>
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
          <div className="gallery-frame aspect-square">
            <div className="text-center text-stone-400">
              <div className="text-6xl mb-2">🌾</div>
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
      <section className="bg-stone-100 py-20">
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
                    <span className="text-amber-700 font-semibold text-lg">{product.price}</span>
                    <button
                      onClick={() => onNavigate('order')}
                      className="text-amber-600 hover:text-amber-700 font-medium text-sm"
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
      <section className="bg-gradient-to-r from-amber-700 to-amber-800 py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-white mb-6">
            Ready to Order?
          </h2>
          <p className="text-amber-100 text-lg mb-8 max-w-xl mx-auto">
            Please allow 48 hours for custom orders. Items can be picked up during our regular hours.
          </p>
          <button
            onClick={() => onNavigate('order')}
            className="bg-white text-amber-700 hover:bg-stone-50 px-8 py-4 rounded-lg font-semibold text-lg transition-colors duration-200"
          >
            Place Your Order Now
          </button>
        </div>
      </section>
    </div>
  );
}
