import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Separator } from "./ui/separator";
import { 
  Facebook, 
  Instagram, 
  Twitter, 
  Youtube,
  MapPin,
  Phone,
  Mail,
  CreditCard,
  Shield,
  Truck
} from "lucide-react";

const footerSections = [
  {
    title: "Shop",
    links: [
      { name: "New Arrivals", href: "#new" },
      { name: "Best Sellers", href: "#bestsellers" },
      { name: "Men's Fragrances", href: "#men" },
      { name: "Women's Fragrances", href: "#women" },
      { name: "Unisex", href: "#unisex" },
      { name: "Gift Sets", href: "#gifts" }
    ]
  },
  {
    title: "Brands",
    links: [
      { name: "Tom Ford", href: "#tomford" },
      { name: "Creed", href: "#creed" },
      { name: "Maison Margiela", href: "#maisonmargiela" },
      { name: "Byredo", href: "#byredo" },
      { name: "Le Labo", href: "#lelabo" },
      { name: "View All Brands", href: "#brands" }
    ]
  },
  {
    title: "Support",
    links: [
      { name: "Contact Us", href: "#contact" },
      { name: "Size Guide", href: "#size-guide" },
      { name: "Shipping Info", href: "#shipping" },
      { name: "Returns", href: "#returns" },
      { name: "FAQ", href: "#faq" },
      { name: "Track Order", href: "#track" }
    ]
  },
  {
    title: "Company",
    links: [
      { name: "About Us", href: "#about" },
      { name: "Careers", href: "#careers" },
      { name: "Press", href: "#press" },
      { name: "Sustainability", href: "#sustainability" },
      { name: "Privacy Policy", href: "#privacy" },
      { name: "Terms of Service", href: "#terms" }
    ]
  }
];

const socialLinks = [
  { icon: Facebook, href: "#facebook", label: "Facebook" },
  { icon: Instagram, href: "#instagram", label: "Instagram" },
  { icon: Twitter, href: "#twitter", label: "Twitter" },
  { icon: Youtube, href: "#youtube", label: "YouTube" }
];

const trustFeatures = [
  { icon: Shield, text: "Authentic Products" },
  { icon: Truck, text: "Free Shipping $75+" },
  { icon: CreditCard, text: "Secure Payment" }
];

export function FragranceFooter() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="max-w-7xl mx-auto px-6">
        {/* Main Footer Content */}
        <div className="py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8">
            {/* Brand Section */}
            <div className="lg:col-span-2">
              <h3 className="text-xl font-medium tracking-wide mb-4">
                Essence<span className="italic">Luxe</span>
              </h3>
              <p className="text-primary-foreground/80 mb-6 leading-relaxed">
                Your destination for authentic luxury fragrances. Discover your signature scent 
                from our curated collection of the world's finest perfumes.
              </p>
              
              {/* Contact Info */}
              <div className="space-y-2 mb-6">
                <div className="flex items-center gap-2 text-sm">
                  <MapPin className="h-4 w-4" />
                  <span>123 Fragrance Ave, New York, NY 10001</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Phone className="h-4 w-4" />
                  <span>+1 (555) 123-4567</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Mail className="h-4 w-4" />
                  <span>hello@essenceluxe.com</span>
                </div>
              </div>
              
              {/* Social Links */}
              <div className="flex gap-3">
                {socialLinks.map((social) => (
                  <Button 
                    key={social.label}
                    variant="outline" 
                    size="sm"
                    className="border-primary-foreground/20 text-primary-foreground hover:bg-primary-foreground hover:text-primary"
                  >
                    <social.icon className="h-4 w-4" />
                  </Button>
                ))}
              </div>
            </div>
            
            {/* Footer Links */}
            {footerSections.map((section) => (
              <div key={section.title}>
                <h4 className="font-medium mb-4">{section.title}</h4>
                <ul className="space-y-2">
                  {section.links.map((link) => (
                    <li key={link.name}>
                      <a 
                        href={link.href}
                        className="text-sm text-primary-foreground/80 hover:text-primary-foreground transition-colors"
                      >
                        {link.name}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
        
        <Separator className="bg-primary-foreground/20" />
        
        {/* Trust Features */}
        <div className="py-8">
          <div className="flex flex-wrap justify-center gap-8">
            {trustFeatures.map((feature) => (
              <div key={feature.text} className="flex items-center gap-2 text-sm">
                <feature.icon className="h-4 w-4" />
                <span>{feature.text}</span>
              </div>
            ))}
          </div>
        </div>
        
        <Separator className="bg-primary-foreground/20" />
        
        {/* Bottom Footer */}
        <div className="py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-primary-foreground/80">
              © 2024 EssenceLuxe. All rights reserved.
            </p>
            <div className="flex items-center gap-4 text-sm text-primary-foreground/80">
              <span>We accept:</span>
              <div className="flex gap-2">
                {["Visa", "MC", "Amex", "PayPal"].map((payment) => (
                  <div 
                    key={payment}
                    className="bg-primary-foreground/10 px-2 py-1 rounded text-xs"
                  >
                    {payment}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}