import { Cake, Mail, Phone, MapPin, Facebook, Instagram, Twitter } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-gradient-to-br from-gray-900 to-gray-800 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <Cake className="w-8 h-8 text-pink-500" />
              <span className="font-serif text-2xl font-bold">Sweet Treats</span>
            </div>
            <p className="text-gray-300 leading-relaxed">
              Creating sweet memories since 2014. Every cake tells a story, and
              we're honored to be part of yours.
            </p>
            <div className="flex space-x-3">
              <a
                href="#"
                className="w-10 h-10 bg-white/10 hover:bg-pink-500 rounded-full flex items-center justify-center transition-colors"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-white/10 hover:bg-pink-500 rounded-full flex items-center justify-center transition-colors"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-white/10 hover:bg-pink-500 rounded-full flex items-center justify-center transition-colors"
              >
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-serif text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-3">
              <li>
                <a
                  href="#hero"
                  className="text-gray-300 hover:text-pink-500 transition-colors"
                >
                  Home
                </a>
              </li>
              <li>
                <a
                  href="#cakes"
                  className="text-gray-300 hover:text-pink-500 transition-colors"
                >
                  Our Cakes
                </a>
              </li>
              <li>
                <a
                  href="#about"
                  className="text-gray-300 hover:text-pink-500 transition-colors"
                >
                  About Us
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-gray-300 hover:text-pink-500 transition-colors"
                >
                  Custom Orders
                </a>
              </li>
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h3 className="font-serif text-lg font-semibold mb-4">
              Business Hours
            </h3>
            <ul className="space-y-3 text-gray-300">
              <li className="flex justify-between">
                <span>Monday - Friday:</span>
                <span className="font-medium text-white">9am - 7pm</span>
              </li>
              <li className="flex justify-between">
                <span>Saturday:</span>
                <span className="font-medium text-white">10am - 6pm</span>
              </li>
              <li className="flex justify-between">
                <span>Sunday:</span>
                <span className="font-medium text-white">10am - 4pm</span>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-serif text-lg font-semibold mb-4">Contact Us</h3>
            <ul className="space-y-3">
              <li className="flex items-start space-x-3 text-gray-300">
                <MapPin className="w-5 h-5 text-pink-500 flex-shrink-0 mt-0.5" />
                <span>123 Bakery Street, Sweet City, SC 12345</span>
              </li>
              <li className="flex items-center space-x-3 text-gray-300">
                <Phone className="w-5 h-5 text-pink-500 flex-shrink-0" />
                <a
                  href="tel:+15550001234"
                  className="hover:text-pink-500 transition-colors"
                >
                  +1 (555) 000-1234
                </a>
              </li>
              <li className="flex items-center space-x-3 text-gray-300">
                <Mail className="w-5 h-5 text-pink-500 flex-shrink-0" />
                <a
                  href="mailto:hello@sweettreats.com"
                  className="hover:text-pink-500 transition-colors"
                >
                  hello@sweettreats.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-gray-700 text-center text-gray-400">
          <p>
            &copy; {new Date().getFullYear()} Sweet Treats. All rights
            reserved. Made with ❤️ and lots of sugar.
          </p>
        </div>
      </div>
    </footer>
  );
}
