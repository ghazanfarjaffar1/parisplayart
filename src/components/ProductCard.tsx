import { Star } from 'lucide-react';
import { Product } from '@/src/types';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <Card className="overflow-hidden daraz-card-hover border-none daraz-shadow group cursor-pointer h-full flex flex-col">
      <div className="relative aspect-square overflow-hidden bg-gray-100">
        <img 
          src={product.image} 
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          referrerPolicy="no-referrer"
        />
        {product.discount && (
          <Badge className="absolute top-2 left-2 bg-daraz-orange text-white border-none rounded-sm px-1.5 py-0.5 text-[10px]">
            -{product.discount}%
          </Badge>
        )}
      </div>
      <CardContent className="p-3 flex-grow">
        <h3 className="text-sm font-normal line-clamp-2 mb-2 group-hover:text-daraz-orange transition-colors">
          {product.name}
        </h3>
        <div className="flex flex-col gap-1">
          <div className="flex items-baseline gap-2">
            <span className="text-lg font-semibold text-daraz-orange">
              Rs. {product.price.toLocaleString()}
            </span>
          </div>
          {product.originalPrice && (
            <div className="flex items-center gap-2 text-xs text-gray-400">
              <span className="line-through">Rs. {product.originalPrice.toLocaleString()}</span>
              <span>-{product.discount}%</span>
            </div>
          )}
        </div>
      </CardContent>
      <CardFooter className="p-3 pt-0 flex items-center gap-1">
        <div className="flex items-center gap-0.5">
          {[...Array(5)].map((_, i) => (
            <Star 
              key={i} 
              size={12} 
              className={i < Math.floor(product.rating) ? "fill-yellow-400 text-yellow-400" : "text-gray-300"} 
            />
          ))}
        </div>
        <span className="text-[10px] text-gray-500">({product.reviews})</span>
      </CardFooter>
    </Card>
  );
}
