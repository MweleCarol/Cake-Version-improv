import { useState } from "react";
import { Menu, X, Cake } from "lucide-react";

export default function Navigation({ onOrderClick }) {
  const [isOpen, setIsOpen] = useState(false);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) element.scrollIntoView({ behavior: "smooth" });
    setIsOpen(false);
  };

  return (
    <nav className="fixed top-0 left-0 right-0 bg-white/95 backdrop-blur-sm z-50 border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <div
            className="flex items-center space-x-2 cursor-pointer"
            onClick={() => scrollToSection("hero")}
          >
            <Cake className="w-8 h-8 text-pink-600" />
            <span className="font-serif text-2xl font-bold text-gray-900">
              Sweet Treats
            </span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            <button
              onClick={() => scrollToSection("hero")}
              className="hover:text-pink-600 font-medium"
            >
              Home
            </button>
            <button
              onClick={() => scrollToSection("cakes")}
              className="hover:text-pink-600 font-medium"
            >
              Gallery
            </button>
            <button
              onClick={() => scrollToSection("about")}
              className="hover:text-pink-600 font-medium"
            >
              About
            </button>
            <button
              onClick={onOrderClick}
              className="bg-pink-600 text-white px-6 py-2.5 rounded-full font-medium hover:bg-pink-700 transition"
            >
              Order Now
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 rounded-lg hover:bg-gray-100"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-gray-200 animate-fade-in">
          <div className="px-4 py-4 space-y-3">
            <button
              onClick={() => scrollToSection("hero")}
              className="block w-full text-left px-4 py-3 hover:bg-gray-100 rounded-lg font-medium"
            >
              Home
            </button>
            <button
              onClick={() => scrollToSection("cakes")}
              className="block w-full text-left px-4 py-3 hover:bg-gray-100 rounded-lg font-medium"
            >
              Gallery
            </button>
            <button
              onClick={() => scrollToSection("about")}
              className="block w-full text-left px-4 py-3 hover:bg-gray-100 rounded-lg font-medium"
            >
              About
            </button>
            <button
              onClick={() => {
                onOrderClick();
                setIsOpen(false);
              }}
              className="block w-full bg-pink-600 text-white px-4 py-3 rounded-lg font-medium hover:bg-pink-700 transition"
            >
              Order Now
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
