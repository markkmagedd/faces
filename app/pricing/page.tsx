import SectionWrapper from "@/components/SectionWrapper";
import Button from "@/components/Button";
import Link from "next/link";

export default function Pricing() {
  return (
    <>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-yellow-400 via-orange-300 to-orange-500 pt-32 pb-16 relative overflow-hidden">
        <div className="absolute top-10 right-10 w-64 h-64 blob-blue opacity-30 animate-pulse"></div>
        <div className="absolute bottom-20 left-20 w-80 h-80 blob-yellow opacity-40"></div>

        <div className="max-w-7xl mx-auto px-6 text-center relative z-10">
          <h1 className="text-6xl md:text-8xl font-black text-black mb-6 uppercase italic">
            Pricing
          </h1>
          <p className="text-xl md:text-2xl text-black/80 max-w-3xl mx-auto font-bold">
            Transparent, fair pricing for handcrafted wearable art. Premium
            quality at affordable rates.
          </p>
        </div>
      </section>

      {/* Pricing Objectives */}
      <SectionWrapper backgroundColor="warm">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-5xl md:text-6xl font-black text-black mb-8 text-center uppercase italic">
            Our Pricing Philosophy
          </h2>
          <p className="text-center text-xl text-zinc-700 mb-12 max-w-4xl mx-auto font-medium leading-relaxed">
            We believe art should be accessible. Our prices reflect the true
            value of handcrafted, one-of-a-kind pieces while remaining
            affordable for Gen Z & Millennials.
          </p>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-3xl shadow-xl text-center transform hover:scale-105 transition-transform">
              <div className="text-5xl mb-4">🎨</div>
              <h3 className="text-2xl font-black text-black mb-3 uppercase">
                Premium Handmade Art
              </h3>
              <p className="text-zinc-700 text-base font-medium">
                Not cheap printing—real artists, real talent, real value
              </p>
            </div>
            <div className="bg-white p-8 rounded-3xl shadow-xl text-center transform hover:scale-105 transition-transform">
              <div className="text-5xl mb-4">💎</div>
              <h3 className="text-2xl font-black text-black mb-3 uppercase">
                Transparent Pricing
              </h3>
              <p className="text-zinc-700 text-base font-medium">
                Clear tiers, no hidden fees, building trust with every
                transaction
              </p>
            </div>
            <div className="bg-white p-8 rounded-3xl shadow-xl text-center transform hover:scale-105 transition-transform">
              <div className="text-5xl mb-4">🔄</div>
              <h3 className="text-2xl font-black text-black mb-3 uppercase">
                Maximize Value
              </h3>
              <p className="text-zinc-700 text-base font-medium">
                Bundle deals and seasonal offers to encourage repeat purchases
              </p>
            </div>
          </div>
        </div>
      </SectionWrapper>

      {/* Main Pricing Tiers */}
      <SectionWrapper backgroundColor="blue">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-5xl md:text-6xl font-black text-black mb-16 text-center uppercase italic">
            Pricing Tiers
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Tier 1 - Basic */}
            <div className="bg-white rounded-3xl shadow-2xl overflow-hidden transform hover:scale-105 transition-transform">
              <div className="bg-gradient-to-br from-orange-400 to-orange-500 p-6 text-center">
                <h3 className="text-3xl font-black text-white mb-2 uppercase">
                  Basic
                </h3>
                <p className="text-white/90 font-bold text-sm">
                  Simple & Minimal
                </p>
              </div>
              <div className="p-8">
                <div className="text-center mb-6">
                  <div className="text-5xl font-black text-orange-600 mb-2">
                    150-300
                  </div>
                  <div className="text-lg text-zinc-600 font-bold">
                    EGP per piece
                  </div>
                </div>
                <ul className="space-y-3 text-base text-zinc-700">
                  <li className="flex items-start gap-2 font-medium">
                    <span className="text-orange-500 text-xl">✓</span>
                    <span>Names & initials</span>
                  </li>
                  <li className="flex items-start gap-2 font-medium">
                    <span className="text-orange-500 text-xl">✓</span>
                    <span>Short quotes</span>
                  </li>
                  <li className="flex items-start gap-2 font-medium">
                    <span className="text-orange-500 text-xl">✓</span>
                    <span>Small symbols (hearts, stars)</span>
                  </li>
                  <li className="flex items-start gap-2 font-medium">
                    <span className="text-orange-500 text-xl">✓</span>
                    <span>Minimalist line art</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Tier 2 - Standard */}
            <div className="bg-white rounded-3xl shadow-2xl overflow-hidden transform hover:scale-105 transition-transform">
              <div className="bg-gradient-to-br from-blue-400 to-blue-500 p-6 text-center">
                <h3 className="text-3xl font-black text-white mb-2 uppercase">
                  Standard
                </h3>
                <p className="text-white/90 font-bold text-sm">
                  Medium Artwork
                </p>
              </div>
              <div className="p-8">
                <div className="text-center mb-6">
                  <div className="text-5xl font-black text-blue-600 mb-2">
                    350-700
                  </div>
                  <div className="text-lg text-zinc-600 font-bold">
                    EGP per piece
                  </div>
                </div>
                <ul className="space-y-3 text-base text-zinc-700">
                  <li className="flex items-start gap-2 font-medium">
                    <span className="text-blue-500 text-xl">✓</span>
                    <span>Cartoon characters</span>
                  </li>
                  <li className="flex items-start gap-2 font-medium">
                    <span className="text-blue-500 text-xl">✓</span>
                    <span>Floral designs</span>
                  </li>
                  <li className="flex items-start gap-2 font-medium">
                    <span className="text-blue-500 text-xl">✓</span>
                    <span>Abstract art</span>
                  </li>
                  <li className="flex items-start gap-2 font-medium">
                    <span className="text-blue-500 text-xl">✓</span>
                    <span>Medium calligraphy</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Tier 3 - Premium */}
            <div className="bg-white rounded-3xl shadow-2xl overflow-hidden transform hover:scale-105 transition-transform border-4 border-yellow-400">
              <div className="bg-gradient-to-br from-yellow-400 to-yellow-500 p-6 text-center relative">
                <div className="absolute top-2 right-2 bg-orange-600 text-white text-xs font-black px-3 py-1 rounded-full uppercase">
                  Popular
                </div>
                <h3 className="text-3xl font-black text-white mb-2 uppercase">
                  Premium
                </h3>
                <p className="text-white/90 font-bold text-sm">
                  Large & Detailed
                </p>
              </div>
              <div className="p-8">
                <div className="text-center mb-6">
                  <div className="text-5xl font-black text-yellow-600 mb-2">
                    800-1,800
                  </div>
                  <div className="text-lg text-zinc-600 font-bold">
                    EGP per piece
                  </div>
                </div>
                <ul className="space-y-3 text-base text-zinc-700">
                  <li className="flex items-start gap-2 font-medium">
                    <span className="text-yellow-500 text-xl">✓</span>
                    <span>Full jacket back designs</span>
                  </li>
                  <li className="flex items-start gap-2 font-medium">
                    <span className="text-yellow-500 text-xl">✓</span>
                    <span>Portrait artwork</span>
                  </li>
                  <li className="flex items-start gap-2 font-medium">
                    <span className="text-yellow-500 text-xl">✓</span>
                    <span>Complex illustrations</span>
                  </li>
                  <li className="flex items-start gap-2 font-medium">
                    <span className="text-yellow-500 text-xl">✓</span>
                    <span>Multi-color designs</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Tier 4 - Luxury */}
            <div className="bg-white rounded-3xl shadow-2xl overflow-hidden transform hover:scale-105 transition-transform">
              <div className="bg-gradient-to-br from-purple-500 to-pink-500 p-6 text-center">
                <h3 className="text-3xl font-black text-white mb-2 uppercase">
                  Luxury
                </h3>
                <p className="text-white/90 font-bold text-sm">Signature Art</p>
              </div>
              <div className="p-8">
                <div className="text-center mb-6">
                  <div className="text-5xl font-black text-purple-600 mb-2">
                    2,000-5,000
                  </div>
                  <div className="text-lg text-zinc-600 font-bold">
                    EGP per piece
                  </div>
                </div>
                <ul className="space-y-3 text-base text-zinc-700">
                  <li className="flex items-start gap-2 font-medium">
                    <span className="text-purple-500 text-xl">✓</span>
                    <span>Hyper-realistic portraits</span>
                  </li>
                  <li className="flex items-start gap-2 font-medium">
                    <span className="text-purple-500 text-xl">✓</span>
                    <span>Full clothing customization</span>
                  </li>
                  <li className="flex items-start gap-2 font-medium">
                    <span className="text-purple-500 text-xl">✓</span>
                    <span>Limited edition collections</span>
                  </li>
                  <li className="flex items-start gap-2 font-medium">
                    <span className="text-purple-500 text-xl">✓</span>
                    <span>Artist-level masterpieces</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </SectionWrapper>

      {/* Add-Ons */}
      <SectionWrapper backgroundColor="orange">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-5xl md:text-6xl font-black text-black mb-16 text-center uppercase italic">
            Add-Ons & Extras
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-2xl shadow-lg">
              <div className="flex justify-between items-start mb-3">
                <h3 className="text-xl font-black text-black uppercase">
                  Digital Sketch Preview
                </h3>
                <span className="text-2xl font-black text-orange-600">
                  50-150 EGP
                </span>
              </div>
              <p className="text-base text-zinc-700 font-medium">
                See a digital preview before we paint your design
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-lg">
              <div className="flex justify-between items-start mb-3">
                <h3 className="text-xl font-black text-black uppercase">
                  Express Delivery
                </h3>
                <span className="text-2xl font-black text-orange-600">
                  +100-150 EGP
                </span>
              </div>
              <p className="text-base text-zinc-700 font-medium">
                Rush your order in 24-48 hours
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-lg">
              <div className="flex justify-between items-start mb-3">
                <h3 className="text-xl font-black text-black uppercase">
                  Gift Packaging
                </h3>
                <span className="text-2xl font-black text-orange-600">
                  50-80 EGP
                </span>
              </div>
              <p className="text-base text-zinc-700 font-medium">
                Beautiful packaging perfect for gifting
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-lg">
              <div className="flex justify-between items-start mb-3">
                <h3 className="text-xl font-black text-black uppercase">
                  Extra Colors
                </h3>
                <span className="text-2xl font-black text-orange-600">
                  +50-100 EGP
                </span>
              </div>
              <p className="text-base text-zinc-700 font-medium">
                Metallic, neon, or special effect paints
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-lg">
              <div className="flex justify-between items-start mb-3">
                <h3 className="text-xl font-black text-black uppercase">
                  Waterproof Coating
                </h3>
                <span className="text-2xl font-black text-orange-600">
                  +70 EGP
                </span>
              </div>
              <p className="text-base text-zinc-700 font-medium">
                Premium protective coating for extra durability
              </p>
            </div>

            <div className="bg-gradient-to-br from-blue-100 to-blue-50 p-6 rounded-2xl shadow-lg border-3 border-blue-300">
              <div className="text-center">
                <div className="text-3xl mb-2">✨</div>
                <h3 className="text-lg font-black text-black uppercase mb-2">
                  Customize Your Add-Ons
                </h3>
                <p className="text-sm text-zinc-700 font-medium">
                  Mix and match to create your perfect order
                </p>
              </div>
            </div>
          </div>
        </div>
      </SectionWrapper>

      {/* Bundle Deals */}
      <SectionWrapper backgroundColor="warm">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-5xl md:text-6xl font-black text-black mb-8 text-center uppercase italic">
            Bundle Deals
          </h2>
          <p className="text-center text-xl text-zinc-700 mb-12 max-w-3xl mx-auto font-medium">
            Save more when you order multiple pieces. Perfect for gifts or
            building your collection!
          </p>

          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <div className="bg-gradient-to-br from-orange-500 to-orange-600 p-10 rounded-3xl shadow-2xl text-white">
              <div className="text-5xl mb-4">🎁</div>
              <h3 className="text-3xl font-black mb-4 uppercase">
                Paint 2 Items
              </h3>
              <div className="text-6xl font-black mb-4">10% OFF</div>
              <p className="text-lg font-medium mb-6">
                Order any two pieces and get an automatic discount on your total
              </p>
              <ul className="space-y-2 text-base">
                <li className="flex items-center gap-2">
                  <span className="text-2xl">✓</span>
                  <span>Great for matching sets</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-2xl">✓</span>
                  <span>Perfect for gifts</span>
                </li>
              </ul>
            </div>

            <div className="bg-gradient-to-br from-blue-500 to-blue-600 p-10 rounded-3xl shadow-2xl text-white">
              <div className="text-5xl mb-4">❤️</div>
              <h3 className="text-3xl font-black mb-4 uppercase">
                Couple Bundle
              </h3>
              <div className="text-6xl font-black mb-4">15% OFF</div>
              <p className="text-lg font-medium mb-6">
                Matching jackets or personalized his & hers designs
              </p>
              <ul className="space-y-2 text-base">
                <li className="flex items-center gap-2">
                  <span className="text-2xl">✓</span>
                  <span>Coordinated designs</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-2xl">✓</span>
                  <span>Valentine's & Anniversary special</span>
                </li>
              </ul>
            </div>

            <div className="bg-gradient-to-br from-yellow-500 to-yellow-600 p-10 rounded-3xl shadow-2xl text-white">
              <div className="text-5xl mb-4">👨‍👩‍👧‍👦</div>
              <h3 className="text-3xl font-black mb-4 uppercase">
                Family Bundle
              </h3>
              <div className="text-6xl font-black mb-4">20% OFF</div>
              <p className="text-lg font-medium mb-6">
                3-4 items customized for the whole family
              </p>
              <ul className="space-y-2 text-base">
                <li className="flex items-center gap-2">
                  <span className="text-2xl">✓</span>
                  <span>Biggest savings</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-2xl">✓</span>
                  <span>Perfect for family photos</span>
                </li>
              </ul>
            </div>

            <div className="bg-gradient-to-br from-green-500 to-green-600 p-10 rounded-3xl shadow-2xl text-white">
              <div className="text-5xl mb-4">🎄</div>
              <h3 className="text-3xl font-black mb-4 uppercase">
                Seasonal Bundles
              </h3>
              <div className="text-6xl font-black mb-4">VARIES</div>
              <p className="text-lg font-medium mb-6">
                Special themed bundles for holidays and celebrations
              </p>
              <ul className="space-y-2 text-base">
                <li className="flex items-center gap-2">
                  <span className="text-2xl">✓</span>
                  <span>Valentine's Day specials</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-2xl">✓</span>
                  <span>Mother's Day, Ramadan & more</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="bg-blue-50 p-8 rounded-3xl border-4 border-blue-300 text-center">
            <h3 className="text-2xl font-black text-black mb-3 uppercase">
              Why Bundles Work
            </h3>
            <div className="grid md:grid-cols-3 gap-6 text-base text-zinc-800 font-medium">
              <div>
                <div className="text-3xl mb-2">💰</div>
                <p>
                  <strong className="font-black">Maximum Value</strong> - Get
                  more art for less money
                </p>
              </div>
              <div>
                <div className="text-3xl mb-2">🎨</div>
                <p>
                  <strong className="font-black">Coordinated Style</strong> -
                  Build your collection with matching themes
                </p>
              </div>
              <div>
                <div className="text-3xl mb-2">🎁</div>
                <p>
                  <strong className="font-black">Perfect Gifting</strong> -
                  Ideal for special occasions
                </p>
              </div>
            </div>
          </div>
        </div>
      </SectionWrapper>

      {/* Introductory Offer */}
      <SectionWrapper backgroundColor="blue">
        <div className="max-w-5xl mx-auto">
          <div className="bg-gradient-to-br from-orange-500 via-orange-400 to-yellow-400 p-12 rounded-3xl shadow-2xl text-center relative overflow-hidden">
            <div className="absolute top-0 right-0 w-40 h-40 blob-blue opacity-20"></div>
            <div className="absolute bottom-0 left-0 w-48 h-48 blob-yellow opacity-20"></div>

            <div className="relative z-10">
              <div className="inline-block bg-white px-6 py-2 rounded-full mb-6">
                <span className="text-orange-600 font-black text-lg uppercase">
                  Limited Time Offer
                </span>
              </div>
              <h2 className="text-5xl md:text-6xl font-black text-black mb-6 uppercase italic">
                Introductory Special
              </h2>
              <div className="text-7xl md:text-8xl font-black text-white mb-6">
                10-15% OFF
              </div>
              <p className="text-2xl text-black/90 mb-8 font-bold">
                For the first 50 pieces ordered!
              </p>
              <p className="text-lg text-black/80 mb-10 max-w-2xl mx-auto font-medium">
                Be among our first customers and enjoy exclusive launch pricing.
                This offer won't last long!
              </p>
              <Link href="/custom">
                <Button variant="secondary" className="text-xl py-6 px-12">
                  Order Now & Save
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </SectionWrapper>

      {/* Pricing Model Explanation */}
      <SectionWrapper backgroundColor="white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-5xl md:text-6xl font-black text-black mb-12 text-center uppercase italic">
            Our Pricing Model
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-orange-50 p-8 rounded-3xl border-3 border-orange-200">
              <h3 className="text-2xl font-black text-orange-600 mb-4 uppercase">
                💎 Value-Based Pricing
              </h3>
              <p className="text-base text-zinc-800 font-medium leading-relaxed">
                You're paying for unique artistry, personalization, and
                one-of-a-kind pieces. Each design is created by skilled artists
                who pour their creativity into your custom order.
              </p>
            </div>

            <div className="bg-blue-50 p-8 rounded-3xl border-3 border-blue-200">
              <h3 className="text-2xl font-black text-blue-600 mb-4 uppercase">
                📊 Tiered Structure
              </h3>
              <p className="text-base text-zinc-800 font-medium leading-relaxed">
                Different price levels based on complexity, size, and time
                required. From simple initials to complex masterpieces, there's
                a tier for every budget and vision.
              </p>
            </div>

            <div className="bg-yellow-50 p-8 rounded-3xl border-3 border-yellow-200">
              <h3 className="text-2xl font-black text-yellow-600 mb-4 uppercase">
                ⚖️ Cost-Plus Approach
              </h3>
              <p className="text-base text-zinc-800 font-medium leading-relaxed">
                We ensure fair compensation for our artists while covering
                materials, labor, and maintaining sustainable business
                practices. Quality materials, fair wages, reasonable prices.
              </p>
            </div>

            <div className="bg-green-50 p-8 rounded-3xl border-3 border-green-200">
              <h3 className="text-2xl font-black text-green-600 mb-4 uppercase">
                📅 Seasonal Dynamics
              </h3>
              <p className="text-base text-zinc-800 font-medium leading-relaxed">
                During high-demand seasons (Valentine's, holidays, festivals),
                prices may adjust slightly to reflect increased demand. We
                announce these changes in advance and offer seasonal bundles.
              </p>
            </div>
          </div>
        </div>
      </SectionWrapper>

      {/* CTA Section */}
      <SectionWrapper backgroundColor="orange">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-5xl md:text-6xl font-black text-black mb-6 uppercase italic">
            Ready to Create?
          </h2>
          <p className="text-xl text-zinc-800 mb-10 font-medium">
            Choose your tier, pick your design, and let our artists bring your
            vision to life
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Link href="/custom">
              <Button variant="primary" className="text-lg">
                Start Custom Order
              </Button>
            </Link>
            <Link href="/gallery">
              <Button variant="secondary" className="text-lg">
                Browse Gallery
              </Button>
            </Link>
          </div>
          <p className="mt-8 text-base text-zinc-700 font-bold">
            Questions about pricing?{" "}
            <Link
              href="/contact"
              className="text-orange-600 underline font-black"
            >
              Contact us
            </Link>{" "}
            for personalized quotes
          </p>
        </div>
      </SectionWrapper>
    </>
  );
}
