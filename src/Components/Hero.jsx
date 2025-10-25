import { ChevronRight } from "lucide-react";

export default function Hero({ onOrderClick }) {
  return (
    <section
      id="hero"
      className="relative pt-20 min-h-screen flex items-center bg-gradient-to-br from-pink-100 via-white to-pink-50"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <div className="space-y-8">
            {/* Badge */}
            <div className="inline-flex items-center space-x-2 bg-pink-100 text-pink-600 px-4 py-2 rounded-full text-sm font-medium">
              <span className="w-2 h-2 bg-pink-600 rounded-full animate-pulse"></span>
              <span>Handcrafted with Love</span>
            </div>

            {/* Heading */}
            <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl font-bold text-gray-900 leading-tight">
              Delicious Cakes
              <span className="block text-pink-600 mt-2">Made Fresh Daily</span>
            </h1>

            {/* Description */}
            <p className="text-xl text-gray-600 leading-relaxed max-w-xl">
              Experience the perfect blend of flavors and artistry. Each cake is
              crafted with premium ingredients and decorated with meticulous
              attention to detail.
            </p>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={onOrderClick}
                className="group bg-pink-600 text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-pink-700 transition-all hover:shadow-xl flex items-center justify-center space-x-2"
              >
                <span>Order Your Cake</span>
                <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <button
                onClick={() =>
                  document
                    .getElementById("cakes")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
                className="bg-white text-gray-900 px-8 py-4 rounded-full font-semibold text-lg border-2 border-gray-300 hover:border-pink-600 hover:text-pink-600 transition-all"
              >
                View Gallery
              </button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 pt-8 border-t border-gray-300">
              <div>
                <div className="font-serif text-3xl font-bold text-pink-600">
                  1000+
                </div>
                <div className="text-sm text-gray-500">Happy Customers</div>
              </div>
              <div>
                <div className="font-serif text-3xl font-bold text-pink-600">
                  50+
                </div>
                <div className="text-sm text-gray-500">Cake Varieties</div>
              </div>
              <div>
                <div className="font-serif text-3xl font-bold text-pink-600">
                  5★
                </div>
                <div className="text-sm text-gray-500">Average Rating</div>
              </div>
            </div>
          </div>

          {/* Image Section */}
          <div className="relative">
            {/* Glow background */}
            <div className="absolute inset-0 bg-gradient-to-tr from-pink-200 to-yellow-100 rounded-3xl blur-3xl"></div>

            {/* Cake Image */}
            <div className="relative bg-white rounded-3xl shadow-2xl overflow-hidden border-4 border-white">
              <img
                src="https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=800&h=900&fit=crop"
                alt="Beautiful decorated cake"
                className="w-full h-[500px] lg:h-[600px] object-cover hover:scale-105 transition-transform duration-700"
              />
            </div>

            {/* Floating Badge */}
            <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl shadow-xl p-6 border border-gray-200">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-pink-100 rounded-full flex items-center justify-center">
                  <span className="text-2xl">🎂</span>
                </div>
                <div>
                  <div className="font-semibold text-gray-900">Fresh Daily</div>
                  <div className="text-sm text-gray-500">Premium Quality</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
