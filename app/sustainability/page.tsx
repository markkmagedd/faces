import SectionWrapper from "@/components/SectionWrapper";
import Button from "@/components/Button";
import Link from "next/link";

export default function Sustainability() {
  return (
    <>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-400 via-green-300 to-green-400 pt-32 pb-16 relative overflow-hidden">
        <div className="absolute top-20 right-20 w-64 h-64 blob-yellow opacity-30 animate-pulse"></div>
        <div className="absolute bottom-10 left-10 w-80 h-80 blob-orange opacity-20"></div>

        <div className="max-w-7xl mx-auto px-6 text-center relative z-10">
          <h1 className="text-6xl md:text-8xl font-black text-black mb-6 uppercase italic">
            Sustainability
          </h1>
          <p className="text-xl md:text-2xl text-black/80 max-w-3xl mx-auto font-bold">
            Fashion with purpose. Art with responsibility. Creating beauty while
            protecting our planet.
          </p>
        </div>
      </section>

      {/* Our Commitment */}
      <SectionWrapper backgroundColor="warm">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-5xl md:text-6xl font-black text-black mb-8 text-center uppercase italic">
            Our Commitment
          </h2>
          <p className="text-center text-xl text-zinc-700 mb-16 max-w-4xl mx-auto font-medium leading-relaxed">
            At <strong className="text-orange-600 font-black">Faces</strong>, we
            believe that creating art shouldn't come at the cost of our
            environment. Every piece we make is a step toward more sustainable,
            ethical, and conscious fashion.
          </p>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-gradient-to-br from-orange-100 to-orange-50 p-10 rounded-3xl border-4 border-orange-300 shadow-xl">
              <div className="text-5xl mb-4">♻️</div>
              <h3 className="text-3xl font-black text-black mb-4 uppercase">
                Upcycling First
              </h3>
              <p className="text-zinc-800 text-base font-medium leading-relaxed">
                We source high-quality second-hand denim and give it new life.
                Rather than contributing to textile waste, we transform existing
                pieces into unique works of art. Every jacket, jean, or bag we
                paint is one less item in a landfill.
              </p>
            </div>

            <div className="bg-gradient-to-br from-blue-100 to-blue-50 p-10 rounded-3xl border-4 border-blue-300 shadow-xl">
              <div className="text-5xl mb-4">🎨</div>
              <h3 className="text-3xl font-black text-black mb-4 uppercase">
                Eco-Friendly Materials
              </h3>
              <p className="text-zinc-800 text-base font-medium leading-relaxed">
                We exclusively use{" "}
                <strong className="font-bold">
                  non-toxic, water-based fabric paints
                </strong>{" "}
                that are safe for both our artists and the environment. Our
                paints are long-lasting, washable, and free from harmful
                chemicals.
              </p>
            </div>
          </div>
        </div>
      </SectionWrapper>

      {/* Impact Stats */}
      <SectionWrapper backgroundColor="blue">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-5xl md:text-6xl font-black text-black mb-16 text-center uppercase italic">
            Our Impact
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-10 rounded-3xl shadow-xl text-center transform hover:scale-105 transition-transform">
              <div className="text-6xl font-black text-orange-600 mb-4">
                500+
              </div>
              <h3 className="text-2xl font-black text-black mb-3 uppercase">
                Items Upcycled
              </h3>
              <p className="text-zinc-700 text-base font-medium">
                Denim pieces saved from landfills and transformed into wearable
                art
              </p>
            </div>

            <div className="bg-white p-10 rounded-3xl shadow-xl text-center transform hover:scale-105 transition-transform">
              <div className="text-6xl font-black text-blue-600 mb-4">0%</div>
              <h3 className="text-2xl font-black text-black mb-3 uppercase">
                Mass Production
              </h3>
              <p className="text-zinc-700 text-base font-medium">
                Every piece is handmade to order, eliminating overproduction
                waste
              </p>
            </div>

            <div className="bg-white p-10 rounded-3xl shadow-xl text-center transform hover:scale-105 transition-transform">
              <div className="text-6xl font-black text-green-600 mb-4">
                100%
              </div>
              <h3 className="text-2xl font-black text-black mb-3 uppercase">
                Eco-Friendly Paints
              </h3>
              <p className="text-zinc-700 text-base font-medium">
                All our materials are water-based, non-toxic, and
                environmentally safe
              </p>
            </div>
          </div>
        </div>
      </SectionWrapper>

      {/* Process */}
      <SectionWrapper backgroundColor="white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-5xl md:text-6xl font-black text-black mb-16 text-center uppercase italic">
            Our Sustainable Process
          </h2>
          <div className="space-y-8">
            <div className="flex gap-6 items-start">
              <div className="flex-shrink-0 w-16 h-16 bg-gradient-to-br from-orange-500 to-orange-600 rounded-full flex items-center justify-center text-white text-2xl font-black shadow-lg">
                1
              </div>
              <div className="flex-1 bg-orange-50 p-8 rounded-3xl border-3 border-orange-200">
                <h3 className="text-2xl font-black text-black mb-3 uppercase">
                  Source Responsibly
                </h3>
                <p className="text-zinc-800 text-base font-medium leading-relaxed">
                  We carefully select high-quality second-hand denim from
                  trusted suppliers, inspecting each piece for durability and
                  potential. We prioritize vintage and pre-loved items that
                  still have years of life ahead.
                </p>
              </div>
            </div>

            <div className="flex gap-6 items-start">
              <div className="flex-shrink-0 w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center text-white text-2xl font-black shadow-lg">
                2
              </div>
              <div className="flex-1 bg-blue-50 p-8 rounded-3xl border-3 border-blue-200">
                <h3 className="text-2xl font-black text-black mb-3 uppercase">
                  Prepare with Care
                </h3>
                <p className="text-zinc-800 text-base font-medium leading-relaxed">
                  Each item is cleaned using eco-friendly detergents and
                  prepared for painting. Any minor repairs are made to ensure
                  longevity, maximizing the life of the garment.
                </p>
              </div>
            </div>

            <div className="flex gap-6 items-start">
              <div className="flex-shrink-0 w-16 h-16 bg-gradient-to-br from-yellow-500 to-yellow-600 rounded-full flex items-center justify-center text-white text-2xl font-black shadow-lg">
                3
              </div>
              <div className="flex-1 bg-yellow-50 p-8 rounded-3xl border-3 border-yellow-200">
                <h3 className="text-2xl font-black text-black mb-3 uppercase">
                  Hand-Paint Artistry
                </h3>
                <p className="text-zinc-800 text-base font-medium leading-relaxed">
                  Our artists use premium, water-based fabric paints that are
                  durable, non-toxic, and safe for the environment. Each design
                  is unique and created with passion and precision.
                </p>
              </div>
            </div>

            <div className="flex gap-6 items-start">
              <div className="flex-shrink-0 w-16 h-16 bg-gradient-to-br from-green-500 to-green-600 rounded-full flex items-center justify-center text-white text-2xl font-black shadow-lg">
                4
              </div>
              <div className="flex-1 bg-green-50 p-8 rounded-3xl border-3 border-green-200">
                <h3 className="text-2xl font-black text-black mb-3 uppercase">
                  Package Thoughtfully
                </h3>
                <p className="text-zinc-800 text-base font-medium leading-relaxed">
                  We use recycled and recyclable packaging materials. No plastic
                  wrapping, no excessive packaging—just what's necessary to
                  protect your art piece during shipping.
                </p>
              </div>
            </div>
          </div>
        </div>
      </SectionWrapper>

      {/* Future Goals */}
      <SectionWrapper backgroundColor="orange">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-5xl md:text-6xl font-black text-black mb-12 text-center uppercase italic">
            Our Goals for The Future
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white p-8 rounded-3xl shadow-xl">
              <div className="text-4xl mb-4">🌱</div>
              <h3 className="text-2xl font-black text-black mb-3 uppercase">
                Carbon Neutral by 2026
              </h3>
              <p className="text-zinc-700 text-base font-medium leading-relaxed">
                We're working to offset all carbon emissions from our studios
                and shipping through verified environmental programs and
                partnerships.
              </p>
            </div>

            <div className="bg-white p-8 rounded-3xl shadow-xl">
              <div className="text-4xl mb-4">🤝</div>
              <h3 className="text-2xl font-black text-black mb-3 uppercase">
                Community Workshops
              </h3>
              <p className="text-zinc-700 text-base font-medium leading-relaxed">
                We plan to host free workshops in Cairo teaching upcycling and
                sustainable fashion practices to our local community and
                visiting customers.
              </p>
            </div>

            <div className="bg-white p-8 rounded-3xl shadow-xl">
              <div className="text-4xl mb-4">💧</div>
              <h3 className="text-2xl font-black text-black mb-3 uppercase">
                Water Conservation
              </h3>
              <p className="text-zinc-700 text-base font-medium leading-relaxed">
                Implementing water recycling systems in our studios to minimize
                water waste during the cleaning and painting process.
              </p>
            </div>

            <div className="bg-white p-8 rounded-3xl shadow-xl">
              <div className="text-4xl mb-4">📚</div>
              <h3 className="text-2xl font-black text-black mb-3 uppercase">
                Transparency Reports
              </h3>
              <p className="text-zinc-700 text-base font-medium leading-relaxed">
                Publishing annual sustainability reports to track our progress
                and hold ourselves accountable to our environmental commitments.
              </p>
            </div>
          </div>
        </div>
      </SectionWrapper>

      {/* Care Instructions */}
      <SectionWrapper backgroundColor="warm">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-5xl md:text-6xl font-black text-black mb-12 text-center uppercase italic">
            Care for Your Piece
          </h2>
          <div className="bg-gradient-to-br from-blue-100 to-blue-50 p-10 rounded-3xl border-4 border-blue-300 shadow-xl">
            <p className="text-lg text-zinc-800 mb-6 font-medium leading-relaxed">
              To ensure your hand-painted piece lasts for years to come:
            </p>
            <ul className="space-y-4 text-base text-zinc-800">
              <li className="flex gap-4 font-medium">
                <span className="text-2xl">✓</span>
                <span>
                  <strong className="font-black">Wash inside out</strong> in
                  cold water on a gentle cycle
                </span>
              </li>
              <li className="flex gap-4 font-medium">
                <span className="text-2xl">✓</span>
                <span>
                  <strong className="font-black">Air dry</strong> or tumble dry
                  on low heat
                </span>
              </li>
              <li className="flex gap-4 font-medium">
                <span className="text-2xl">✓</span>
                <span>
                  <strong className="font-black">Avoid bleach</strong> and harsh
                  chemicals
                </span>
              </li>
              <li className="flex gap-4 font-medium">
                <span className="text-2xl">✓</span>
                <span>
                  <strong className="font-black">Iron on low</strong> if needed
                  (avoid direct contact with painted areas)
                </span>
              </li>
            </ul>
            <p className="mt-8 text-base text-zinc-700 font-bold">
              Proper care extends the life of your piece and reduces the need
              for replacement—better for you and the planet.
            </p>
          </div>
        </div>
      </SectionWrapper>

      {/* CTA */}
      <SectionWrapper backgroundColor="blue">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-5xl md:text-6xl font-black text-black mb-6 uppercase italic">
            Join The Movement
          </h2>
          <p className="text-xl text-zinc-800 mb-10 font-medium">
            Choose sustainable fashion. Choose unique art. Choose Faces.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Link href="/gallery">
              <Button variant="primary" className="text-lg">
                Shop Sustainable
              </Button>
            </Link>
            <Link href="/custom">
              <Button variant="secondary" className="text-lg">
                Design Your Own
              </Button>
            </Link>
          </div>
        </div>
      </SectionWrapper>
    </>
  );
}
