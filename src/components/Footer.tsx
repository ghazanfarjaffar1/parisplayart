import { Facebook, Instagram, Twitter, Youtube } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-white mt-12 pt-12 pb-8 border-t">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          <div>
            <h3 className="text-daraz-blue font-bold mb-4">Customer Care</h3>
            <ul className="space-y-2 text-sm text-gray-600">
              <li className="hover:text-daraz-orange cursor-pointer">Help Center</li>
              <li className="hover:text-daraz-orange cursor-pointer">How to Buy</li>
              <li className="hover:text-daraz-orange cursor-pointer">Returns & Refunds</li>
              <li className="hover:text-daraz-orange cursor-pointer">Contact Us</li>
            </ul>
          </div>
          <div>
            <h3 className="text-daraz-blue font-bold mb-4">PoP Paradise</h3>
            <ul className="space-y-2 text-sm text-gray-600">
              <li className="hover:text-daraz-orange cursor-pointer">About Us</li>
              <li className="hover:text-daraz-orange cursor-pointer">Digital Payments</li>
              <li className="hover:text-daraz-orange cursor-pointer">PoP Paradise Blog</li>
              <li className="hover:text-daraz-orange cursor-pointer">Terms & Conditions</li>
            </ul>
          </div>
          <div>
            <h3 className="text-daraz-blue font-bold mb-4">Payment Methods</h3>
            <div className="flex flex-wrap gap-2">
              <div className="w-12 h-8 bg-gray-100 rounded flex items-center justify-center text-[10px] font-bold">VISA</div>
              <div className="w-12 h-8 bg-gray-100 rounded flex items-center justify-center text-[10px] font-bold">MC</div>
              <div className="w-12 h-8 bg-gray-100 rounded flex items-center justify-center text-[10px] font-bold">COD</div>
              <div className="w-12 h-8 bg-gray-100 rounded flex items-center justify-center text-[10px] font-bold">Easypaisa</div>
            </div>
          </div>
          <div>
            <h3 className="text-daraz-blue font-bold mb-4">Follow Us</h3>
            <div className="flex gap-4">
              <Facebook className="text-gray-600 hover:text-daraz-orange cursor-pointer" />
              <Instagram className="text-gray-600 hover:text-daraz-orange cursor-pointer" />
              <Twitter className="text-gray-600 hover:text-daraz-orange cursor-pointer" />
              <Youtube className="text-gray-600 hover:text-daraz-orange cursor-pointer" />
            </div>
          </div>
        </div>
        
        <div className="border-t pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-daraz-orange rounded flex items-center justify-center text-white font-bold text-sm">
              P
            </div>
            <span className="text-lg font-bold text-daraz-orange">PoP Paradise</span>
          </div>
          <p className="text-xs text-gray-500">
            © {new Date().getFullYear()} PoP Paradise. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
