import * as Icons from 'lucide-react';
import { CATEGORIES } from '@/src/data/products';

export default function CategoryBar() {
  return (
    <div className="container mx-auto px-4 py-6">
      <div className="bg-white rounded-xl p-6 daraz-shadow">
        <h2 className="text-xl font-semibold mb-6">Categories</h2>
        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-4">
          {CATEGORIES.map((category) => {
            const IconComponent = (Icons as any)[category.icon];
            return (
              <div 
                key={category.id} 
                className="flex flex-col items-center gap-3 group cursor-pointer"
              >
                <div className="w-16 h-16 rounded-full bg-daraz-bg flex items-center justify-center group-hover:bg-daraz-orange group-hover:text-white transition-all duration-300">
                  {IconComponent && <IconComponent size={32} />}
                </div>
                <span className="text-sm font-medium text-center group-hover:text-daraz-orange transition-colors">
                  {category.name}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
