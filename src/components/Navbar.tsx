import { Search, ShoppingCart, User, Menu, Phone } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full bg-white daraz-shadow">
      {/* Top Bar */}
      <div className="hidden md:block bg-daraz-bg py-1">
        <div className="container mx-auto px-4 flex justify-between text-xs text-gray-600">
          <div className="flex gap-4">
            <span className="hover:text-daraz-orange cursor-pointer">Become a Seller</span>
            <span className="hover:text-daraz-orange cursor-pointer">Help & Support</span>
            <span className="hover:text-daraz-orange cursor-pointer">Daraz Affiliate Program</span>
          </div>
          <div className="flex gap-4 items-center">
            <Phone size={12} />
            <span>021-111-132-729</span>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="container mx-auto px-4 py-3 flex items-center gap-4 md:gap-8">
        {/* Mobile Menu */}
        <div className="md:hidden">
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon">
                <Menu />
              </Button>
            </SheetTrigger>
            <SheetContent side="left">
              <div className="flex flex-col gap-4 mt-8">
                <span className="text-lg font-semibold">Categories</span>
                <span className="hover:text-daraz-orange cursor-pointer">Kids World</span>
                <span className="hover:text-daraz-orange cursor-pointer">Home Decor</span>
                <span className="hover:text-daraz-orange cursor-pointer">Characters</span>
                <span className="hover:text-daraz-orange cursor-pointer">DIY Kits</span>
              </div>
            </SheetContent>
          </Sheet>
        </div>

        {/* Logo */}
        <div className="flex-shrink-0 flex items-center gap-2 cursor-pointer">
          <div className="w-10 h-10 bg-daraz-orange rounded-lg flex items-center justify-center text-white font-bold text-xl">
            P
          </div>
          <span className="hidden sm:block text-2xl font-bold text-daraz-orange">PoP Paradise</span>
        </div>

        {/* Search Bar */}
        <div className="flex-grow max-w-2xl relative">
          <Input 
            placeholder="Search in PoP Paradise" 
            className="w-full bg-daraz-bg border-none focus-visible:ring-daraz-orange h-11 pr-12"
          />
          <Button 
            className="absolute right-0 top-0 h-11 bg-daraz-orange hover:bg-orange-700 text-white rounded-l-none"
            size="icon"
          >
            <Search size={20} />
          </Button>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2 md:gap-6">
          <div className="hidden md:flex items-center gap-2 cursor-pointer hover:text-daraz-orange group">
            <User size={24} className="group-hover:scale-110 transition-transform" />
            <span className="text-sm font-medium">Login</span>
          </div>
          
          <div className="relative cursor-pointer hover:text-daraz-orange group">
            <ShoppingCart size={24} className="group-hover:scale-110 transition-transform" />
            <Badge className="absolute -top-2 -right-2 bg-daraz-orange text-white text-[10px] px-1.5 min-w-[18px] h-[18px] flex items-center justify-center border-2 border-white">
              0
            </Badge>
          </div>
        </div>
      </div>
    </header>
  );
}
