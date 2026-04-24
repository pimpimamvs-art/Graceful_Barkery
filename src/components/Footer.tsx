import React from 'react';
import { Wheat, MapPin, Phone, Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-stone-900 text-stone-100 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Wheat className="w-6 h-6 text-amber-500" />
              <h3 className="text-xl font-serif font-bold">Graceful Farm</h3>
            </div>
            <p className="text-stone-400 text-sm">
              Baked with love, rooted in the land. Artisanal breads and pastries crafted fresh daily.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-serif font-semibold mb-4">Hours</h4>
            <ul className="space-y-2 text-sm text-stone-400">
              <li>Monday - Friday: 7am - 6pm</li>
              <li>Saturday: 8am - 5pm</li>
              <li>Sunday: Closed</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-lg font-serif font-semibold mb-4">Contact</h4>
            <div className="space-y-3 text-sm text-stone-400">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 flex-shrink-0" />
                <span>123 Farm Road, Countryside</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 flex-shrink-0" />
                <span>(555) 123-4567</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 flex-shrink-0" />
                <span>hello@gracetulfarm.com</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-stone-800 pt-8">
          <p className="text-center text-stone-500 text-sm">
            © {new Date().getFullYear()} Graceful Farm. Baked fresh daily.
          </p>
        </div>
      </div>
    </footer>
  );
}
