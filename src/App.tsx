import React from "react";
import { SimpleFragranceHeader } from "./components/SimpleFragranceHeader";
import { SimpleFragranceHero } from "./components/SimpleFragranceHero";
import { SimpleFeaturedProducts } from "./components/SimpleFeaturedProducts";
import { FragranceAbout } from "./components/FragranceAbout";
import { SimpleTestimonials } from "./components/SimpleTestimonials";
import { SimpleNewsletter } from "./components/SimpleNewsletter";
import { FragranceFooter } from "./components/FragranceFooter";

export default function App() {
  return (
    <div className="min-h-screen">
      <SimpleFragranceHeader />
      <main>
        <SimpleFragranceHero />
        <SimpleFeaturedProducts />
        <FragranceAbout />
        <SimpleTestimonials />
        <SimpleNewsletter />
      </main>
      <FragranceFooter />
    </div>
  );
}