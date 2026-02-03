import SectionWrapper from '@/components/SectionWrapper';
import Button from '@/components/Button';

export default function About() {
  return (
    <>
      {/* Hero Section */}
      <section className="bg-[#F5F1E8] pt-24 pb-16">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h1 className="text-5xl md:text-7xl font-bold text-black mb-6">
            About Faces
          </h1>
          <p className="text-lg md:text-xl text-zinc-700 max-w-2xl mx-auto">
            Wearable art that bridges cultures and celebrates individuality.
          </p>
        </div>
      </section>

      {/* Brand Story */}
      <SectionWrapper backgroundColor="white">
        <div className="max-w-4xl mx-auto">
          <div className="mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-black mb-6">
              Our Story
            </h2>
            <div className="space-y-6 text-zinc-600 leading-relaxed">
              <p className="text-lg">
                Faces began in the vibrant streets of Cairo, where ancient artistry meets
                contemporary expression. What started as a passion for hand-painted denim
                has evolved into a global movement celebrating wearable art and cultural
                fusion.
              </p>
              <p className="text-lg">
                Our founder, inspired by the rich patterns and symbols of Egyptian heritage,
                wanted to create something that transcended borders—fashion that tells a
                story, carries meaning, and stands against the disposable culture of fast
                fashion.
              </p>
              <p className="text-lg">
                Today, Faces is expanding internationally to fashion-forward cities like
                London and Tokyo, bringing together the best of Egyptian artistry, British
                streetwear, and Japanese pop-art aesthetics.
              </p>
            </div>
          </div>

          {/* Quote */}
          <div className="bg-black text-white p-12 text-center">
            <blockquote className="text-2xl md:text-3xl font-bold italic mb-4">
              "Global Fashion. Local Artistry. <br />
              Every Piece One-of-a-Kind."
            </blockquote>
            <p className="text-zinc-400 text-sm uppercase tracking-wider">
              — Faces Brand Philosophy
            </p>
          </div>
        </div>
      </SectionWrapper>

      {/* Our Values */}
      <SectionWrapper backgroundColor="beige">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-black mb-12 text-center">
            What We Stand For
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-8">
              <h3 className="text-2xl font-bold mb-4">Authenticity</h3>
              <p className="text-zinc-600">
                Every piece is genuinely hand-painted by skilled artists. No mass production,
                no shortcuts. Just pure craftsmanship and artistic expression.
              </p>
            </div>
            <div className="bg-white p-8">
              <h3 className="text-2xl font-bold mb-4">Individuality</h3>
              <p className="text-zinc-600">
                We believe fashion should reflect who you are. Each Faces piece is unique,
                allowing you to own something truly personal and expressive.
              </p>
            </div>
            <div className="bg-white p-8">
              <h3 className="text-2xl font-bold mb-4">Sustainability</h3>
              <p className="text-zinc-600">
                Made-to-order and upcycling services mean less waste and more thoughtful
                consumption. Fashion that respects the planet and future generations.
              </p>
            </div>
          </div>
        </div>
      </SectionWrapper>

      {/* Craftsmanship */}
      <SectionWrapper backgroundColor="white">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold text-black mb-6">
              Craftsmanship & Artistry
            </h2>
            <p className="text-zinc-600 leading-relaxed mb-6">
              Each Faces piece is meticulously hand-painted using high-quality fabric paints
              that are durable, washable, and long-lasting. Our artists spend hours on each
              creation, ensuring every stroke adds to the story.
            </p>
            <p className="text-zinc-600 leading-relaxed mb-6">
              We draw inspiration from:
            </p>
            <ul className="space-y-3 text-zinc-600">
              <li className="flex items-start">
                <span className="mr-3 text-xl">🇪🇬</span>
                <span>
                  <strong>Egyptian Heritage:</strong> Ancient symbols, hieroglyphics, and
                  traditional patterns
                </span>
              </li>
              <li className="flex items-start">
                <span className="mr-3 text-xl">🇬🇧</span>
                <span>
                  <strong>London Streetwear:</strong> Urban minimalism, thrift culture,
                  and bold statements
                </span>
              </li>
              <li className="flex items-start">
                <span className="mr-3 text-xl">🇯🇵</span>
                <span>
                  <strong>Tokyo Pop-Art:</strong> Harajuku style, vibrant doodles, and
                  experimental fashion
                </span>
              </li>
            </ul>
          </div>
          <div className="aspect-square bg-zinc-200 rounded-sm"></div>
        </div>
      </SectionWrapper>

      {/* Limited Editions */}
      <SectionWrapper backgroundColor="beige">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-black mb-6">
            Limited Pieces. Global Reach.
          </h2>
          <p className="text-zinc-700 text-lg leading-relaxed mb-8">
            Faces operates on a limited-edition model. We create small capsule collections
            and custom pieces to maintain exclusivity and ensure every customer owns
            something truly rare. This approach also aligns with our sustainability
            commitment—fashion should be cherished, not disposable.
          </p>
          <div className="grid md:grid-cols-2 gap-8 text-left mt-12">
            <div className="bg-white p-6">
              <h3 className="text-xl font-bold mb-3">Target Markets</h3>
              <ul className="text-zinc-600 space-y-2 text-sm">
                <li>• London: Young professionals & creatives (18-35)</li>
                <li>• Tokyo: Youth subcultures (Harajuku, Shibuya)</li>
                <li>• Global: Fashion-forward individuals valuing art</li>
              </ul>
            </div>
            <div className="bg-white p-6">
              <h3 className="text-xl font-bold mb-3">Collection Drops</h3>
              <ul className="text-zinc-600 space-y-2 text-sm">
                <li>• Seasonal capsule collections (10-15 pieces)</li>
                <li>• Custom orders available year-round</li>
                <li>• Limited global drops for exclusivity</li>
              </ul>
            </div>
          </div>
        </div>
      </SectionWrapper>

      {/* CTA */}
      <SectionWrapper backgroundColor="white">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-black mb-6">
            Join the Faces Movement
          </h2>
          <p className="text-zinc-600 text-lg mb-8">
            Be part of a global community that values art, authenticity, and sustainability.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button href="/gallery" variant="primary">
              View Our Work
            </Button>
            <Button href="/custom" variant="outline">
              Create Your Piece
            </Button>
          </div>
        </div>
      </SectionWrapper>
    </>
  );
}
