import SectionWrapper from '@/components/SectionWrapper';
import Button from '@/components/Button';

export default function Sustainability() {
  return (
    <>
      {/* Hero Section */}
      <section className="bg-[#F5F1E8] pt-24 pb-16">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h1 className="text-5xl md:text-7xl font-bold text-black mb-6">
            Sustainability
          </h1>
          <p className="text-lg md:text-xl text-zinc-700 max-w-2xl mx-auto">
            Fashion that respects the planet. Art that lasts a lifetime.
          </p>
        </div>
      </section>

      {/* Our Commitment */}
      <SectionWrapper backgroundColor="white">
        <div className="max-w-4xl mx-auto text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-black mb-6">
            Our Commitment to the Planet
          </h2>
          <p className="text-zinc-600 text-lg leading-relaxed">
            At Faces, we believe that fashion should be beautiful, meaningful, and
            sustainable. Every decision we make—from sourcing materials to our production
            process—is guided by our commitment to reducing environmental impact and
            promoting conscious consumption.
          </p>
        </div>

        {/* Key Pillars */}
        <div className="grid md:grid-cols-3 gap-8">
          <div className="text-center">
            <div className="w-20 h-20 bg-green-100 rounded-full mx-auto mb-6 flex items-center justify-center">
              <svg
                className="w-10 h-10 text-green-700"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
                />
              </svg>
            </div>
            <h3 className="text-2xl font-bold mb-3">Upcycling</h3>
            <p className="text-zinc-600">
              Send us your old denim, and we'll transform it into wearable art. Giving new
              life to forgotten pieces.
            </p>
          </div>

          <div className="text-center">
            <div className="w-20 h-20 bg-blue-100 rounded-full mx-auto mb-6 flex items-center justify-center">
              <svg
                className="w-10 h-10 text-blue-700"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            </div>
            <h3 className="text-2xl font-bold mb-3">Made-to-Order</h3>
            <p className="text-zinc-600">
              Every piece is created after you order. Zero waste from overproduction or
              unsold inventory.
            </p>
          </div>

          <div className="text-center">
            <div className="w-20 h-20 bg-purple-100 rounded-full mx-auto mb-6 flex items-center justify-center">
              <svg
                className="w-10 h-10 text-purple-700"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                />
              </svg>
            </div>
            <h3 className="text-2xl font-bold mb-3">Quality Materials</h3>
            <p className="text-zinc-600">
              Durable fabric paints and high-quality denim designed to last for years, not
              seasons.
            </p>
          </div>
        </div>
      </SectionWrapper>

      {/* Against Fast Fashion */}
      <SectionWrapper backgroundColor="beige">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold text-black mb-6">
              Standing Against Fast Fashion
            </h2>
            <p className="text-zinc-600 leading-relaxed mb-6">
              The fashion industry is one of the largest polluters globally. Mass-produced
              clothing ends up in landfills, water sources are contaminated, and workers are
              exploited. We reject this model entirely.
            </p>
            <p className="text-zinc-600 leading-relaxed mb-6">
              Faces operates on a slow fashion philosophy:
            </p>
            <ul className="space-y-3 text-zinc-600">
              <li className="flex items-start">
                <span className="mr-3 text-xl">✓</span>
                <span>No mass production or factory lines</span>
              </li>
              <li className="flex items-start">
                <span className="mr-3 text-xl">✓</span>
                <span>Hand-painted by skilled local artists</span>
              </li>
              <li className="flex items-start">
                <span className="mr-3 text-xl">✓</span>
                <span>Limited capsule collections to maintain exclusivity</span>
              </li>
              <li className="flex items-start">
                <span className="mr-3 text-xl">✓</span>
                <span>Pieces designed to last years, not one season</span>
              </li>
            </ul>
          </div>
          <div className="aspect-square bg-zinc-200 rounded-sm"></div>
        </div>
      </SectionWrapper>

      {/* Upcycling Service */}
      <SectionWrapper backgroundColor="white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-black mb-12 text-center">
            Our Upcycling Service
          </h2>
          <div className="bg-[#F5F1E8] p-8 md:p-12 mb-12">
            <h3 className="text-2xl font-bold mb-4">How It Works</h3>
            <ol className="space-y-4 text-zinc-700">
              <li className="flex items-start">
                <span className="font-bold mr-3 text-xl">1.</span>
                <span>
                  <strong>Send Your Old Denim:</strong> Mail us your old jeans, jacket, or
                  bag that you no longer wear.
                </span>
              </li>
              <li className="flex items-start">
                <span className="font-bold mr-3 text-xl">2.</span>
                <span>
                  <strong>Design Consultation:</strong> Tell us your vision or let our
                  artists create something unique for you.
                </span>
              </li>
              <li className="flex items-start">
                <span className="font-bold mr-3 text-xl">3.</span>
                <span>
                  <strong>Hand-Painted Transformation:</strong> We hand-paint your piece,
                  giving it a completely new life.
                </span>
              </li>
              <li className="flex items-start">
                <span className="font-bold mr-3 text-xl">4.</span>
                <span>
                  <strong>Receive Your Renewed Piece:</strong> Get back a one-of-a-kind
                  wearable art piece with a story.
                </span>
              </li>
            </ol>
            <div className="mt-8 pt-8 border-t border-zinc-300">
              <p className="text-zinc-600">
                <strong>Pricing:</strong> Starting at £40 / ¥7,000 (depending on design
                complexity)
              </p>
            </div>
          </div>
          <div className="text-center">
            <Button href="/custom" variant="primary">
              Start Your Upcycling Journey
            </Button>
          </div>
        </div>
      </SectionWrapper>

      {/* Environmental Impact */}
      <SectionWrapper backgroundColor="beige">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-black mb-12 text-center">
            Our Environmental Impact
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white p-8">
              <h3 className="text-xl font-bold mb-4 text-green-700">What We Do</h3>
              <ul className="space-y-3 text-zinc-600">
                <li>✓ Zero waste from overproduction</li>
                <li>✓ Eco-friendly, non-toxic fabric paints</li>
                <li>✓ Reduced carbon footprint (made-to-order)</li>
                <li>✓ Upcycling services to extend garment life</li>
                <li>✓ Limited drops to prevent excess consumption</li>
                <li>✓ Support local artists, not factories</li>
              </ul>
            </div>
            <div className="bg-white p-8">
              <h3 className="text-xl font-bold mb-4 text-red-700">What We Avoid</h3>
              <ul className="space-y-3 text-zinc-600">
                <li>✗ Mass production and factory exploitation</li>
                <li>✗ Harmful chemical dyes and treatments</li>
                <li>✗ Excessive inventory and landfill waste</li>
                <li>✗ Microplastic pollution from synthetics</li>
                <li>✗ Fast-fashion business models</li>
                <li>✗ Disposable, low-quality materials</li>
              </ul>
            </div>
          </div>
        </div>
      </SectionWrapper>

      {/* Customer Loyalty */}
      <SectionWrapper backgroundColor="white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-black mb-6">
            Built to Last, Made to Cherish
          </h2>
          <p className="text-zinc-600 text-lg leading-relaxed mb-8">
            When you invest in a Faces piece, you're not just buying clothing—you're
            acquiring wearable art that will remain unique and valuable for years to come.
            Our limited global drops and personalization ensure exclusivity and loyalty.
          </p>
          <p className="text-zinc-700 text-xl font-semibold italic">
            "Fashion fades. Art endures."
          </p>
        </div>
      </SectionWrapper>

      {/* CTA */}
      <SectionWrapper backgroundColor="beige">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-black mb-6">
            Join the Sustainable Fashion Movement
          </h2>
          <p className="text-zinc-700 text-lg mb-8">
            Every Faces piece is a step toward a more sustainable, ethical fashion industry.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button href="/gallery" variant="primary">
              View Our Work
            </Button>
            <Button href="/custom" variant="outline">
              Customize Your Piece
            </Button>
          </div>
        </div>
      </SectionWrapper>
    </>
  );
}
