import { Star } from "lucide-react";

const testimonials = [
  {
    id: 1,
    name: "Sarah Chen",
    initials: "SC",
    rating: 5,
    text: "Found my signature scent here! The staff was incredibly knowledgeable and helped me discover fragrances I never would have tried on my own. The quality is exceptional.",
    fragrance: "Midnight Rose"
  },
  {
    id: 2,
    name: "Marcus Rodriguez",
    initials: "MR",
    rating: 5,
    text: "Amazing selection and authentic products. I've been a customer for 3 years and they never disappoint. Fast shipping and beautiful packaging too.",
    fragrance: "Ocean Breeze"
  },
  {
    id: 3,
    name: "Emily Johnson",
    initials: "EJ",
    rating: 5,
    text: "The fragrance consultation was game-changing. They helped me understand my preferences and now I have a collection of scents I absolutely love.",
    fragrance: "Golden Sunset"
  },
  {
    id: 4,
    name: "David Kim",
    initials: "DK",
    rating: 5,
    text: "Excellent customer service and genuine products. The prices are competitive and the variety is impressive. Highly recommend to any fragrance enthusiast.",
    fragrance: "Various"
  }
];

export function SimpleTestimonials() {
  return (
    <section className="py-20 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="mb-4 text-3xl md:text-4xl">What Our Customers Say</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Join thousands of satisfied customers who've found their perfect fragrance with us.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {testimonials.map((testimonial) => (
            <div key={testimonial.id} className="h-full bg-white border border-gray-200 rounded-lg p-6">
              <div className="flex items-center gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              
              <p className="text-sm text-gray-600 mb-4 leading-relaxed">
                "{testimonial.text}"
              </p>
              
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 bg-black text-white rounded-full flex items-center justify-center">
                  <span className="text-sm">{testimonial.initials}</span>
                </div>
                <div>
                  <p className="font-medium text-sm">{testimonial.name}</p>
                  <p className="text-xs text-gray-500">
                    Purchased: {testimonial.fragrance}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="text-center bg-gray-50 rounded-lg p-8">
          <h3 className="mb-2 text-xl">Over 10,000+ Happy Customers</h3>
          <p className="text-gray-600 mb-4">
            Join our community of fragrance lovers and discover your signature scent today.
          </p>
          <div className="flex justify-center items-center gap-1">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="h-5 w-5 fill-yellow-400 text-yellow-400" />
            ))}
            <span className="ml-2 font-medium">4.9 average rating</span>
          </div>
        </div>
      </div>
    </section>
  );
}