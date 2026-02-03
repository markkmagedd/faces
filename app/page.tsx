import Button from '@/components/Button';
import SectionWrapper from '@/components/SectionWrapper';

export default function Home() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center bg-[#F5F1E8]">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight text-black mb-6">
            Wear Art. <br />
            Own Identity.
          </h1>
          <p className="text-lg md:text-xl text-zinc-700 max-w-2xl mx-auto mb-12 leading-relaxed">
            Hand-painted denim pieces inspired by Egyptian artistry and global culture.
            Every piece is one-of-a-kind.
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
      </section>

      {/* Brand Introduction */}
      <SectionWrapper backgroundColor="white">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold text-black mb-6">
              Wearable Art for the Bold
            </h2>
            <p className="text-zinc-600 leading-relaxed mb-6">
              Faces is a niche fashion brand offering hand-painted designs on denim clothing—jackets,
              jeans, and bags. Each piece features unique shapes, patterns, and artistic doodles that
              celebrate individuality and self-expression.
            </p>
            <p className="text-zinc-600 leading-relaxed">
              Originally established in Cairo, our brand is expanding internationally to fashion-forward
              cities like London and Tokyo, targeting global customers who value authenticity, wearable
              art, and sustainability.
            </p>
          </div>
          <div className="aspect-square bg-zinc-200 rounded-sm"></div>
        </div>
      </SectionWrapper>

      {/* Hand-Painted Process */}
      <SectionWrapper backgroundColor="beige">
        <div className="text-center max-w-4xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-black mb-6">
            The Hand-Painted Process
          </h2>
          <p className="text-zinc-700 text-lg leading-relaxed mb-12">
            Every Faces piece is meticulously hand-painted by skilled artists. We blend Egyptian
            cultural elements with contemporary streetwear aesthetics from London and Tokyo, creating
            truly unique designs that tell a story.
          </p>
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <div className="w-16 h-16 bg-black rounded-full mx-auto mb-4 flex items-center justify-center text-white text-2xl font-bold">
                1
              </div>
              <h3 className="text-xl font-semibold mb-2">Select Your Piece</h3>
              <p className="text-zinc-600 text-sm">
                Choose from jackets, jeans, or bags as your canvas
              </p>
            </div>
            <div>
              <div className="w-16 h-16 bg-black rounded-full mx-auto mb-4 flex items-center justify-center text-white text-2xl font-bold">
                2
              </div>
              <h3 className="text-xl font-semibold mb-2">Design Consultation</h3>
              <p className="text-zinc-600 text-sm">
                Share your vision and cultural inspiration
              </p>
            </div>
            <div>
              <div className="w-16 h-16 bg-black rounded-full mx-auto mb-4 flex items-center justify-center text-white text-2xl font-bold">
                3
              </div>
              <h3 className="text-xl font-semibold mb-2">Hand-Painted Creation</h3>
              <p className="text-zinc-600 text-sm">
                Our artists bring your unique piece to life
              </p>
            </div>
          </div>
        </div>
      </SectionWrapper>

      {/* Sustainability */}
      <SectionWrapper backgroundColor="white">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="aspect-square bg-zinc-200 rounded-sm order-2 md:order-1"></div>
          <div className="order-1 md:order-2">
            <h2 className="text-4xl md:text-5xl font-bold text-black mb-6">
              Sustainability at Our Core
            </h2>
            <p className="text-zinc-600 leading-relaxed mb-6">
              We believe in fashion that respects the planet. Each Faces piece is made-to-order,
              reducing waste and overproduction. We also offer upcycling services—send us your old
              denim, and we'll transform it into wearable art.
            </p>
            <p className="text-zinc-600 leading-relaxed mb-8">
              By choosing Faces, you're supporting sustainable fashion and rejecting the fast-fashion
              model that harms our environment.
            </p>
            <Button href="/sustainability" variant="secondary">
              Learn More About Our Impact
            </Button>
          </div>
        </div>
      </SectionWrapper>

      {/* Global Inspiration */}
      <SectionWrapper backgroundColor="beige">
        <div className="text-center max-w-4xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-black mb-6">
            From Cairo to London & Tokyo
          </h2>
          <p className="text-zinc-700 text-lg leading-relaxed mb-12">
            Our designs are a cultural fusion—rooted in Egyptian artistry and expanded with the bold
            street style of London and the pop-art aesthetics of Tokyo's Harajuku scene. Art you can
            wear, no matter where you are.
          </p>
          <div className="grid md:grid-cols-3 gap-8 text-left">
            <div>
              <h3 className="text-2xl font-bold mb-3">🇪🇬 Cairo</h3>
              <p className="text-zinc-600 text-sm">
                Rich patterns, ancient symbols, and traditional Egyptian motifs
              </p>
            </div>
            <div>
              <h3 className="text-2xl font-bold mb-3">🇬🇧 London</h3>
              <p className="text-zinc-600 text-sm">
                Urban streetwear, thrift culture, and bold minimalist statements
              </p>
            </div>
            <div>
              <h3 className="text-2xl font-bold mb-3">🇯🇵 Tokyo</h3>
              <p className="text-zinc-600 text-sm">
                Harajuku pop-art, vibrant doodles, and experimental fashion
              </p>
            </div>
          </div>
        </div>
      </SectionWrapper>

      {/* CTA Section */}
      <SectionWrapper backgroundColor="white">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-black mb-6">
            Ready to Own Your Unique Piece?
          </h2>
          <p className="text-zinc-600 text-lg leading-relaxed mb-10">
            Explore our gallery of past creations or start designing your custom wearable art today.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button href="/gallery" variant="primary">
              Browse Gallery
            </Button>
            <Button href="/custom" variant="outline">
              Start Customizing
            </Button>
          </div>
        </div>
      </SectionWrapper>
    </>
  );
}
