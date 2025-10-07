import { Card, CardContent } from "./ui/card";
import { Button } from "./ui/button";
import { Star, Heart } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

const featuredFragrances = [
  {
    id: 1,
    name: "Midnight Rose",
    brand: "Élégance Noir",
    price: "$89",
    originalPrice: "$120",
    rating: 4.8,
    reviews: 124,
    image: "https://images.unsplash.com/photo-1743309043742-9b4976a16478?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmcmFncmFuY2UlMjBib3R0bGVzJTIwbWluaW1hbHxlbnwxfHx8fDE3NTkzMzk4MzR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    description: "A captivating blend of rose petals and dark woods",
    notes: ["Rose", "Sandalwood", "Amber"]
  },
  {
    id: 2,
    name: "Ocean Breeze",
    brand: "Aqua Luxe",
    price: "$65",
    originalPrice: "",
    rating: 4.6,
    reviews: 89,
    image: "https://images.unsplash.com/photo-1673442598728-71caf1f15820?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwZXJmdW1lJTIwY29sbGVjdGlvbiUyMGRpc3BsYXl8ZW58MXx8fHwxNzU5MzM5ODM2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    description: "Fresh and invigorating marine-inspired fragrance",
    notes: ["Sea Salt", "Citrus", "Driftwood"]
  },
  {
    id: 3,
    name: "Golden Sunset",
    brand: "Sol Dorado",
    price: "$95",
    originalPrice: "",
    rating: 4.9,
    reviews: 203,
    image: "https://images.unsplash.com/photo-1655500061669-1f8ac338a319?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBwZXJmdW1lJTIwYm90dGxlcyUyMGVsZWdhbnR8ZW58MXx8fHwxNzU5MzI0MDc0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    description: "Warm and luxurious with golden amber and vanilla",
    notes: ["Amber", "Vanilla", "Tonka Bean"]
  }
];

export function FeaturedProducts() {
  return (
    <section className="py-20 px-6 bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="mb-4 text-3xl md:text-4xl">Featured Fragrances</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Discover our most beloved scents, carefully selected for their exceptional quality and unique character.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {featuredFragrances.map((fragrance) => (
            <Card key={fragrance.id} className="group hover:shadow-lg transition-shadow duration-300">
              <CardContent className="p-0">
                <div className="relative overflow-hidden rounded-t-lg">
                  <ImageWithFallback 
                    src={fragrance.image}
                    alt={fragrance.name}
                    className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <Button
                    size="sm"
                    variant="outline"
                    className="absolute top-4 right-4 bg-white/90 hover:bg-white"
                  >
                    <Heart className="h-4 w-4" />
                  </Button>
                </div>
                
                <div className="p-6">
                  <div className="mb-2">
                    <span className="text-sm text-muted-foreground">{fragrance.brand}</span>
                    <h3 className="font-medium">{fragrance.name}</h3>
                  </div>
                  
                  <p className="text-sm text-muted-foreground mb-3">
                    {fragrance.description}
                  </p>
                  
                  <div className="flex flex-wrap gap-1 mb-3">
                    {fragrance.notes.map((note) => (
                      <span key={note} className="text-xs bg-accent text-accent-foreground px-2 py-1 rounded">
                        {note}
                      </span>
                    ))}
                  </div>
                  
                  <div className="flex items-center gap-2 mb-4">
                    <div className="flex items-center gap-1">
                      <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                      <span className="text-sm">{fragrance.rating}</span>
                    </div>
                    <span className="text-sm text-muted-foreground">({fragrance.reviews} reviews)</span>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="font-medium">{fragrance.price}</span>
                      {fragrance.originalPrice && (
                        <span className="text-sm text-muted-foreground line-through">
                          {fragrance.originalPrice}
                        </span>
                      )}
                    </div>
                    <Button size="sm">Add to Cart</Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
        
        <div className="text-center">
          <Button size="lg" variant="outline">
            View All Fragrances
          </Button>
        </div>
      </div>
    </section>
  );
}