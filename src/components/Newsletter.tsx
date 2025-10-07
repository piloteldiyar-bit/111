import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Card, CardContent } from "./ui/card";
import { Mail, Gift } from "lucide-react";

export function Newsletter() {
  return (
    <section className="py-20 px-6 bg-primary text-primary-foreground">
      <div className="max-w-4xl mx-auto">
        <Card className="bg-white/10 border-white/20">
          <CardContent className="p-8 md:p-12 text-center">
            <div className="flex justify-center mb-6">
              <div className="bg-white/20 rounded-full p-4">
                <Mail className="h-8 w-8" />
              </div>
            </div>
            
            <h2 className="mb-4 text-3xl md:text-4xl text-white">
              Stay in the Scent Loop
            </h2>
            <p className="mb-8 text-white/80 max-w-2xl mx-auto">
              Be the first to discover new arrivals, exclusive offers, and fragrance tips. 
              Plus, get 10% off your first order when you subscribe.
            </p>
            
            <div className="max-w-md mx-auto mb-6">
              <div className="flex gap-2">
                <Input 
                  type="email" 
                  placeholder="Enter your email address"
                  className="bg-white/10 border-white/30 text-white placeholder:text-white/60"
                />
                <Button className="bg-white text-primary hover:bg-white/90">
                  Subscribe
                </Button>
              </div>
            </div>
            
            <div className="flex items-center justify-center gap-2 text-sm text-white/70">
              <Gift className="h-4 w-4" />
              <span>10% off your first order • Exclusive access • No spam, ever</span>
            </div>
            
            <div className="grid grid-cols-3 gap-8 mt-12 pt-8 border-t border-white/20">
              <div className="text-center">
                <p className="text-2xl font-medium text-white mb-1">500+</p>
                <p className="text-sm text-white/70">Premium Fragrances</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-medium text-white mb-1">50+</p>
                <p className="text-sm text-white/70">Luxury Brands</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-medium text-white mb-1">10k+</p>
                <p className="text-sm text-white/70">Happy Customers</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}