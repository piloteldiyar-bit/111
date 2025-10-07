import React, { useState } from "react";
import { Search, ShoppingBag, User, Heart, Menu, X } from "lucide-react";

const navigationItems = [
  { name: "Shop", href: "#shop" },
  { name: "Collections", href: "#collections" },
  { name: "Brands", href: "#brands" },
  { name: "Gifts", href: "#gifts" },
  { name: "About", href: "#about" }
];

export function SimpleFragranceHeader() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center">
            <h1 className="text-xl font-medium tracking-wide">
              Essence<span className="text-black italic">Luxe</span>
            </h1>
          </div>
          
          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            {navigationItems.map((item) => (
              <a 
                key={item.name}
                href={item.href}
                className="text-sm hover:text-black transition-colors"
              >
                {item.name}
              </a>
            ))}
          </nav>
          
          {/* Actions */}
          <div className="flex items-center gap-4">
            <button className="hidden sm:flex p-2 hover:bg-gray-100 rounded-md transition-colors">
              <Search className="h-4 w-4" />
            </button>
            
            <button className="hidden sm:flex p-2 hover:bg-gray-100 rounded-md transition-colors">
              <Heart className="h-4 w-4" />
            </button>
            
            <button className="relative p-2 hover:bg-gray-100 rounded-md transition-colors">
              <ShoppingBag className="h-4 w-4" />
              <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                2
              </span>
            </button>
            
            <button className="hidden sm:flex p-2 hover:bg-gray-100 rounded-md transition-colors">
              <User className="h-4 w-4" />
            </button>
            
            {/* Mobile Menu Button */}
            <button 
              className="md:hidden p-2 hover:bg-gray-100 rounded-md transition-colors"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-white border-b border-gray-200 shadow-lg">
          <div className="p-6">
            <div className="flex flex-col gap-4 mb-6">
              {navigationItems.map((item) => (
                <a 
                  key={item.name}
                  href={item.href}
                  className="text-lg hover:text-black transition-colors"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {item.name}
                </a>
              ))}
            </div>
            
            <div className="border-t pt-6">
              <div className="flex flex-col gap-3">
                <button className="flex items-center justify-start gap-2 p-2 border border-gray-300 rounded-md hover:bg-gray-50 transition-colors">
                  <Search className="h-4 w-4" />
                  Search
                </button>
                <button className="flex items-center justify-start gap-2 p-2 border border-gray-300 rounded-md hover:bg-gray-50 transition-colors">
                  <Heart className="h-4 w-4" />
                  Wishlist
                </button>
                <button className="flex items-center justify-start gap-2 p-2 border border-gray-300 rounded-md hover:bg-gray-50 transition-colors">
                  <User className="h-4 w-4" />
                  Account
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}