import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Award, Users, Globe, Sparkles } from "lucide-react";

const features = [
  {
    icon: Award,
    title: "Premium Quality",
    description: "Sourced from the finest perfumers and houses worldwide"
  },
  {
    icon: Users,
    title: "Expert Guidance",
    description: "Our fragrance consultants help you find your perfect match"
  },
  {
    icon: Globe,
    title: "Global Collection",
    description: "Curated selection from renowned brands across continents"
  },
  {
    icon: Sparkles,
    title: "Authentic Experience",
    description: "Every bottle guaranteed authentic with proper storage"
  }
];

export function FragranceAbout() {
  return (
    <section className="py-20 px-6 bg-muted/30">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="mb-6 text-3xl md:text-4xl">
              Crafting Olfactory 
              <span className="block italic text-primary">Experiences</span>
            </h2>
            <p className="mb-8 text-muted-foreground leading-relaxed">
              For over two decades, we've been passionate about the art of fragrance. 
              Our carefully curated collection represents the finest in perfumery, 
              from legendary classics to contemporary masterpieces.
            </p>
            <p className="mb-8 text-muted-foreground leading-relaxed">
              We believe that fragrance is more than just scent—it's a form of 
              self-expression, a memory maker, and a confidence booster. Our mission 
              is to help you discover the fragrance that becomes uniquely yours.
            </p>
            
            <div className="grid sm:grid-cols-2 gap-6">
              {features.map((feature) => (
                <div key={feature.title} className="flex gap-3">
                  <div className="flex-shrink-0">
                    <feature.icon className="h-6 w-6 text-primary mt-1" />
                  </div>
                  <div>
                    <h4 className="mb-1">{feature.title}</h4>
                    <p className="text-sm text-muted-foreground">
                      {feature.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <div className="relative">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <ImageWithFallback 
                  src="https://images.unsplash.com/photo-1743309043742-9b4976a16478?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmcmFncmFuY2UlMjBib3R0bGVzJTIwbWluaW1hbHxlbnwxfHx8fDE3NTkzMzk4MzR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                  alt="Fragrance collection"
                  className="w-full h-48 object-cover rounded-lg"
                />
                <ImageWithFallback 
                  src="https://images.unsplash.com/photo-1673442598728-71caf1f15820?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwZXJmdW1lJTIwY29sbGVjdGlvbiUyMGRpc3BsYXl8ZW58MXx8fHwxNzU5MzM5ODM2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                  alt="Perfume bottles display"
                  className="w-full h-32 object-cover rounded-lg"
                />
              </div>
              <div className="space-y-4 pt-8">
                <ImageWithFallback 
                  src="https://images.unsplash.com/photo-1655500061669-1f8ac338a319?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBwZXJmdW1lJTIwYm90dGxlcyUyMGVsZWdhbnR8ZW58MXx8fHwxNzU5MzI0MDc0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                  alt="Luxury perfume bottles"
                  className="w-full h-32 object-cover rounded-lg"
                />
                <ImageWithFallback 
                  src="https://images.unsplash.com/photo-1743309043742-9b4976a16478?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmcmFncmFuY2UlMjBib3R0bGVzJTIwbWluaW1hbHxlbnwxfHx8fDE3NTkzMzk4MzR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                  alt="Elegant fragrance bottles"
                  className="w-full h-48 object-cover rounded-lg"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}