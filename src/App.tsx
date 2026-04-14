/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import CategoryBar from './components/CategoryBar';
import ProductCard from './components/ProductCard';
import Footer from './components/Footer';
import { PRODUCTS } from './data/products';
import { Button } from '@/components/ui/button';
import { ChevronRight } from 'lucide-react';

export default function App() {
  const flashSaleProducts = PRODUCTS.slice(0, 4);
  const justForYouProducts = PRODUCTS;

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-grow">
        <Hero />
        <CategoryBar />

        {/* Flash Sale Section */}
        <section className="container mx-auto px-4 py-6">
          <div className="bg-white rounded-xl daraz-shadow overflow-hidden">
            <div className="bg-white px-6 py-4 border-b flex justify-between items-center">
              <div className="flex items-center gap-4">
                <h2 className="text-xl font-semibold text-daraz-orange">Flash Sale</h2>
                <div className="flex items-center gap-2">
                  <span className="text-sm text-gray-500">Ending in</span>
                  <div className="flex gap-1">
                    <span className="bg-daraz-orange text-white px-1.5 py-0.5 rounded text-sm font-bold">04</span>
                    <span className="text-daraz-orange font-bold">:</span>
                    <span className="bg-daraz-orange text-white px-1.5 py-0.5 rounded text-sm font-bold">12</span>
                    <span className="text-daraz-orange font-bold">:</span>
                    <span className="bg-daraz-orange text-white px-1.5 py-0.5 rounded text-sm font-bold">45</span>
                  </div>
                </div>
              </div>
              <Button variant="outline" className="text-daraz-orange border-daraz-orange hover:bg-daraz-orange hover:text-white">
                SHOP ALL PRODUCTS
              </Button>
            </div>
            <div className="p-6 grid grid-cols-2 md:grid-cols-4 gap-4">
              {flashSaleProducts.map((product) => (
                <div key={product.id}>
                  <ProductCard product={product} />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Just For You Section */}
        <section className="container mx-auto px-4 py-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-semibold">Just For You</h2>
            <Button variant="ghost" className="text-daraz-orange hover:text-orange-700 font-medium">
              View More <ChevronRight size={16} />
            </Button>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {justForYouProducts.map((product) => (
              <div key={product.id}>
                <ProductCard product={product} />
              </div>
            ))}
          </div>
          
          <div className="mt-12 flex justify-center">
            <Button className="bg-white text-daraz-orange border border-daraz-orange hover:bg-daraz-orange hover:text-white px-12 py-6 text-lg font-semibold daraz-shadow">
              LOAD MORE
            </Button>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
