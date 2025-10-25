import { Award, Clock, Heart, Users } from "lucide-react";

export default function About() {
  const features = [
    {
      icon: Heart,
      title: "Made with Love",
      description: "Every cake is crafted with passion and attention to detail",
    },
    {
      icon: Award,
      title: "Premium Quality",
      description: "Only the finest ingredients for exceptional taste",
    },
    {
      icon: Clock,
      title: "Fresh Daily",
      description: "Baked fresh every morning for maximum freshness",
    },
    {
      icon: Users,
      title: "Customer First",
      description: "Your satisfaction is our top priority",
    },
  ];

  return (
    <section id="about" className="py-24 bg-gradient-to-br from-pink-100 via-white to-pink-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Images */}
          <div className="relative">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <img
                  src="https://images.unsplash.com/photo-1557925923-cd4648e211a0?w=400&h=300&fit=crop"
                  alt="Baking process"
                  className="rounded-2xl shadow-xl w-full h-48 object-cover hover:scale-105 transition-transform duration-500"
                />
                <img
                  src="https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?w=400&h=400&fit=crop"
                  alt="Cake decoration"
                  className="rounded-2xl shadow-xl w-full h-64 object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="space-y-4 pt-8">
                <img
                  src="https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=400&h=400&fit=crop"
                  alt="Beautiful cakes"
                  className="rounded-2xl shadow-xl w-full h-64 object-cover hover:scale-105 transition-transform duration-500"
                />
                <img
                  src="https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=400&h=300&fit=crop"
                  alt="Cake ingredients"
                  className="rounded-2xl shadow-xl w-full h-48 object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <h2 className="font-serif text-4xl sm:text-5xl font-bold text-gray-900">
                Our Sweet Story
              </h2>
              <p className="text-lg text-gray-600 leading-relaxed">
                For over a decade, Sweet Treats has been creating memorable
                moments through exceptional cakes. What started as a small
                family bakery has grown into a beloved destination for cake
                lovers.
              </p>
              <p className="text-lg text-gray-600 leading-relaxed">
                We believe that every celebration deserves a cake that's as
                special as the occasion. That's why we combine traditional
                baking techniques with creative innovation to deliver cakes that
                taste as amazing as they look.
              </p>
            </div>

            {/* Features Grid */}
            <div className="grid sm:grid-cols-2 gap-6 pt-8">
              {features.map((feature, index) => (
                <div
                  key={index}
                  className="flex space-x-4 p-4 rounded-xl bg-white/70 border hover:border-pink-400 hover:shadow-lg transition-all"
                >
                  <div className="flex-shrink-0 w-12 h-12 bg-pink-100 rounded-xl flex items-center justify-center">
                    <feature.icon className="w-6 h-6 text-pink-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">
                      {feature.title}
                    </h3>
                    <p className="text-sm text-gray-600">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
