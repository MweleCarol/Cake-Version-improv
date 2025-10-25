import { Star } from 'lucide-react'

const testimonials = [
  {
    id: 1,
    name: 'Sarah Johnson',
    role: 'Wedding Customer',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop',
    text: 'The wedding cake was absolutely stunning! It tasted even better than it looked.',
    rating: 5,
  },
  {
    id: 2,
    name: 'Michael Chen',
    role: 'Birthday Party',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
    text: 'Ordered a custom chocolate cake for my daughter. The detail was incredible!',
    rating: 5,
  },
  {
    id: 3,
    name: 'Emily Rodriguez',
    role: 'Anniversary Celebration',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop',
    text: 'Best bakery in town! The red velvet cake was moist and beautifully decorated.',
    rating: 5,
  },
]

export default function Testimonials() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl sm:text-5xl font-bold">What Our Customers Say</h2>
          <p className="text-xl text-gray-600 mt-4">Real feedback from happy cake lovers</p>
        </div>

        {/* Testimonials */}
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <div
              key={t.id}
              className="bg-gradient-to-br from-pink-50 to-white p-8 rounded-2xl border hover:border-pink-500 hover:shadow-xl transition"
            >
              {/* Rating */}
              <div className="flex space-x-1 mb-4" aria-label={`${t.rating} out of 5 stars`}>
                {[...Array(t.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-pink-600 text-pink-600" />
                ))}
              </div>

              {/* Text */}
              <p className="text-gray-800 mb-6 italic">"{t.text}"</p>

              {/* Author */}
              <div className="flex items-center space-x-3 pt-6 border-t">
                <img src={t.image} alt={t.name} className="w-12 h-12 rounded-full object-cover border-2 border-pink-600" />
                <div>
                  <div className="font-semibold text-gray-900">{t.name}</div>
                  <div className="text-sm text-gray-600">{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Stats */}
        <div className="mt-16 bg-gradient-to-r from-pink-50 to-pink-100 rounded-2xl p-8 grid sm:grid-cols-3 gap-8 text-center">
          <div>
            <div className="font-serif text-4xl font-bold text-pink-600 mb-2">1000+</div>
            <div className="text-gray-600">Happy Customers</div>
          </div>
          <div>
            <div className="font-serif text-4xl font-bold text-pink-600 mb-2">5000+</div>
            <div className="text-gray-600">Cakes Delivered</div>
          </div>
          <div>
            <div className="font-serif text-4xl font-bold text-pink-600 mb-2">4.9★</div>
            <div className="text-gray-600">Average Rating</div>
          </div>
        </div>
      </div>
    </section>
  )
}
