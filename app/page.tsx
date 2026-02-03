import Button from "@/components/Button";
import SectionWrapper from "@/components/SectionWrapper";

export default function Home() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="/hero-background.jpg"
            alt="Painted denim background"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/60 opacity-80"></div>
        </div>

        <div className="max-w-7xl mx-auto px-6 text-center relative z-10 scale-120">
          <h1 className="text-6xl md:text-8xl lg:text-9xl font-black tracking-tight text-white mb-6 uppercase italic drop-shadow-lg">
            FACES
          </h1>
          <p className="text-2xl md:text-3xl font-bold text-white max-w-3xl mx-auto mb-4">
            Wear Art. Own Identity.
          </p>
          <p className="text-lg md:text-xl text-white max-w-2xl mx-auto mb-12 leading-relaxed font-bold">
            Hand-painted denim pieces inspired by Egyptian artistry and global
            culture. Every piece is one-of-a-kind.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button href="/gallery" variant="transparent">
              View Our Work
            </Button>
            <Button href="/custom" variant="primary">
              Customize Your Piece
            </Button>
          </div>
        </div>
      </section>

      {/* Brand Introduction */}
      <SectionWrapper backgroundColor="warm">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-5xl md:text-6xl font-black text-black mb-6 uppercase italic">
              Wearable Art for the Bold
            </h2>
            <p className="text-zinc-700 leading-relaxed mb-6 text-lg">
              Faces is a niche fashion brand offering hand-painted designs on
              denim clothing—jackets, jeans, and bags. Each piece features
              unique shapes, patterns, and artistic doodles that celebrate
              individuality and self-expression.
            </p>
            <p className="text-zinc-700 leading-relaxed text-lg">
              Originally established in Cairo, Egypt, we create unique
              hand-painted denim pieces for global customers who value
              authenticity, wearable art, and sustainability.
            </p>
          </div>
          <div className="aspect-square bg-gradient-to-br from-blue-400 to-blue-300 rounded-[40%_60%_70%_30%/60%_30%_70%_40%] shadow-2xl"></div>
        </div>
      </SectionWrapper>

      {/* Hand-Painted Process */}
      <SectionWrapper backgroundColor="orange">
        <div className="text-center max-w-4xl mx-auto">
          <h2 className="text-5xl md:text-6xl font-black text-black mb-6 uppercase italic">
            The Hand-Painted Process
          </h2>
          <p className="text-zinc-800 text-lg leading-relaxed mb-12 font-medium">
            Every Faces piece is meticulously hand-painted by skilled artists.
            We blend Egyptian cultural heritage with contemporary streetwear
            aesthetics, creating truly unique designs that tell a story.
          </p>
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <div className="w-20 h-20 bg-gradient-to-br from-orange-500 to-orange-600 rounded-full mx-auto mb-4 flex items-center justify-center text-white text-3xl font-black shadow-lg">
                1
              </div>
              <h3 className="text-xl font-bold mb-2 uppercase">
                Select Your Piece
              </h3>
              <p className="text-zinc-700 text-sm font-medium">
                Choose from jackets, jeans, or bags as your canvas
              </p>
            </div>
            <div>
              <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full mx-auto mb-4 flex items-center justify-center text-white text-3xl font-black shadow-lg">
                2
              </div>
              <h3 className="text-xl font-bold mb-2 uppercase">
                Design Consultation
              </h3>
              <p className="text-zinc-700 text-sm font-medium">
                Share your vision and cultural inspiration
              </p>
            </div>
            <div>
              <div className="w-20 h-20 bg-gradient-to-br from-yellow-500 to-yellow-600 rounded-full mx-auto mb-4 flex items-center justify-center text-white text-3xl font-black shadow-lg">
                3
              </div>
              <h3 className="text-xl font-bold mb-2 uppercase">
                Hand-Painted Creation
              </h3>
              <p className="text-zinc-700 text-sm font-medium">
                Our artists bring your unique piece to life
              </p>
            </div>
          </div>
        </div>
      </SectionWrapper>

      {/* Sustainability */}
      <SectionWrapper backgroundColor="white">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="aspect-square bg-gradient-to-br from-yellow-400 to-orange-400 rounded-[60%_40%_30%_70%/40%_60%_40%_60%] shadow-2xl order-2 md:order-1"></div>
          <div className="order-1 md:order-2">
            <h2 className="text-5xl md:text-6xl font-black text-black mb-6 uppercase italic">
              Sustainability at Our Core
            </h2>
            <p className="text-zinc-700 leading-relaxed mb-6 text-lg">
              We believe in fashion that respects the planet. Each Faces piece
              is made-to-order, reducing waste and overproduction. We also offer
              upcycling services—send us your old denim, and we'll transform it
              into wearable art.
            </p>
            <p className="text-zinc-700 leading-relaxed mb-8 text-lg">
              By choosing Faces, you're supporting sustainable fashion and
              rejecting the fast-fashion model that harms our environment.
            </p>
            <Button href="/sustainability" variant="secondary">
              Learn More About Our Impact
            </Button>
          </div>
        </div>
      </SectionWrapper>

      {/* Egyptian Artistry */}
      <SectionWrapper backgroundColor="blue">
        <div className="text-center max-w-4xl mx-auto">
          <h2 className="text-5xl md:text-6xl font-black text-black mb-6 uppercase italic">
            Rooted in Egyptian Artistry
          </h2>
          <p className="text-zinc-800 text-lg leading-relaxed mb-12 font-medium">
            Our designs celebrate the rich cultural heritage of Egypt—from
            ancient hieroglyphics to modern Cairo street art. Each piece is a
            fusion of traditional craftsmanship and contemporary style, wearable
            art that tells a story.
          </p>
          <div className="grid md:grid-cols-3 gap-8 text-left">
            <div className="bg-white p-6 rounded-3xl shadow-lg">
              <h3 className="text-3xl font-black mb-3">
                🎨 Traditional Motifs
              </h3>
              <p className="text-zinc-700 text-sm font-medium">
                Ancient symbols, hieroglyphics, and patterns rooted in Egyptian
                history
              </p>
            </div>
            <div className="bg-white p-6 rounded-3xl shadow-lg">
              <h3 className="text-3xl font-black mb-3">🌆 Cairo Street Art</h3>
              <p className="text-zinc-700 text-sm font-medium">
                Contemporary urban aesthetics blended with cultural heritage
              </p>
            </div>
            <div className="bg-white p-6 rounded-3xl shadow-lg">
              <h3 className="text-3xl font-black mb-3">✨ Modern Expression</h3>
              <p className="text-zinc-700 text-sm font-medium">
                Bold, vibrant designs that celebrate individuality and
                self-expression
              </p>
            </div>
          </div>
        </div>
      </SectionWrapper>

      {/* CTA Section */}
      <SectionWrapper backgroundColor="yellow">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-5xl md:text-6xl font-black text-black mb-6 uppercase italic">
            Ready to Own Your Unique Piece?
          </h2>
          <p className="text-zinc-800 text-lg leading-relaxed mb-10 font-medium">
            Explore our gallery of past creations or start designing your custom
            wearable art today.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button href="/gallery" variant="primary">
              Browse Gallery
            </Button>
            <Button href="/custom" variant="secondary">
              Start Customizing
            </Button>
          </div>
        </div>
      </SectionWrapper>
    </>
  );
}
