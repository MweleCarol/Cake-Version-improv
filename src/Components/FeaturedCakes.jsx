import { useState } from "react";
import { Heart, ShoppingCart } from "lucide-react";

const cakes = [
  {
    id: 1,
    name: "Chocolate Dream",
    flavor: "Chocolate",
    description: "Rich dark chocolate layers with silky ganache",
    price: "$45",
    image:
      "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400&h=400&fit=crop",
  },
  {
    id: 2,
    name: "Strawberry Bliss",
    flavor: "Strawberry",
    description: "Fresh strawberries with vanilla cream",
    price: "$42",
    image:
      "https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=400&h=400&fit=crop",
  },
  {
    id: 3,
    name: "Red Velvet Delight",
    flavor: "Red Velvet",
    description: "Classic red velvet with cream cheese frosting",
    price: "$48",
    image:
      "https://images.unsplash.com/photo-1586788680434-30d324b2d46f?w=400&h=400&fit=crop",
  },
  {
    id: 4,
    name: "Vanilla Elegance",
    flavor: "Vanilla",
    description: "Light vanilla sponge with buttercream",
    price: "$40",
    image:
      "https://images.unsplash.com/photo-1621303837174-89787a7d4729?w=400&h=400&fit=crop",
  },
  {
    id: 5,
    name: "Lemon Zest",
    flavor: "Lemon",
    description: "Tangy lemon cake with citrus glaze",
    price: "$43",
    image:
      "https://images.unsplash.com/photo-1519869325930-281384150729?w=400&h=400&fit=crop",
  },
  {
    id: 6,
    name: "Caramel Heaven",
    flavor: "Caramel",
    description: "Salted caramel layers with toffee crunch",
    price: "$46",
    image:
      "https://images.unsplash.com/photo-1588195538326-c5b1e5b80d0d?w=400&h=400&fit=crop",
  },
];

const categories = [
  "All",
  "Chocolate",
  "Vanilla",
  "Strawberry",
  "Red Velvet",
  "Lemon",
  "Caramel",
];

export default function FeaturedCakes({ onOrderClick }) {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [favorites, setFavorites] = useState([]);

  const filteredCakes =
    selectedCategory === "All"
      ? cakes
      : cakes.filter((cake) => cake.flavor === selectedCategory);

  const toggleFavorite = (id) => {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((fav) => fav !== id) : [...prev, id]
    );
  };

  return (
    <section id="cakes" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center space-y-4 mb-16">
          <h2 className="font-serif text-4xl sm:text-5xl font-bold text-gray-900">
            Our Signature Cakes
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Each cake is a masterpiece, crafted with love and the finest
            ingredients
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-6 py-2.5 rounded-full font-medium transition-all ${
                selectedCategory === category
                  ? "bg-pink-600 text-white shadow-lg scale-105"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Cakes Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredCakes.map((cake, index) => (
            <div
              key={cake.id}
              className="group bg-white rounded-2xl overflow-hidden border hover:border-pink-500 hover:shadow-2xl transition-all duration-300"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Image */}
              <div className="relative overflow-hidden">
                <img
                  src={cake.image}
                  alt={cake.name}
                  className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <button
                  onClick={() => toggleFavorite(cake.id)}
                  className="absolute top-4 right-4 w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform"
                >
                  <Heart
                    className={`w-5 h-5 ${
                      favorites.includes(cake.id)
                        ? "fill-pink-600 text-pink-600"
                        : "text-gray-400"
                    }`}
                  />
                </button>
                <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1.5 rounded-full text-sm font-semibold text-pink-600">
                  {cake.flavor}
                </div>
              </div>

              {/* Content */}
              <div className="p-6 space-y-4">
                <div>
                  <h3 className="font-serif text-2xl font-bold text-gray-900 mb-2">
                    {cake.name}
                  </h3>
                  <p className="text-gray-600">{cake.description}</p>
                </div>

                <div className="flex items-center justify-between pt-4 border-t">
                  <span className="font-serif text-2xl font-bold text-pink-600">
                    {cake.price}
                  </span>
                  <button
                    onClick={onOrderClick}
                    className="flex items-center space-x-2 bg-pink-600 text-white px-5 py-2.5 rounded-full font-medium hover:bg-pink-500 transition-all hover:shadow-lg group"
                  >
                    <ShoppingCart className="w-4 h-4" />
                    <span>Order</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
