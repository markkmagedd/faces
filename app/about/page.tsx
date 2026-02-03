import SectionWrapper from "@/components/SectionWrapper";
import Button from "@/components/Button";
import Link from "next/link";

export default function About() {
  return (
    <>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-orange-400 via-orange-300 to-yellow-400 pt-32 pb-16 relative overflow-hidden">
        <div className="absolute top-10 right-10 w-64 h-64 blob-blue opacity-30 animate-pulse"></div>
        <div className="absolute bottom-20 left-10 w-80 h-80 blob-yellow opacity-40"></div>

        <div className="max-w-7xl mx-auto px-6 text-center relative z-10">
          <h1 className="text-6xl md:text-8xl font-black text-black mb-6 uppercase italic">
            About Faces
          </h1>
          <p className="text-xl md:text-2xl text-black/80 max-w-3xl mx-auto font-bold">
            From Cairo streets to global fashion. Hand-painted denim that tells
            your story.
          </p>
        </div>
      </section>

      {/* Origin Story */}
      <SectionWrapper backgroundColor="warm">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-5xl md:text-6xl font-black text-black mb-6 uppercase italic">
                Our Story
              </h2>
              <div className="space-y-6 text-lg text-zinc-800 font-medium leading-relaxed">
                <p>
                  <strong className="text-orange-600 font-black text-xl">
                    Faces
                  </strong>{" "}
                  was born in the vibrant streets of{" "}
                  <strong className="font-bold">Cairo, Egypt</strong>, where art
                  and culture blend seamlessly with everyday life. What started
                  as a personal passion for transforming ordinary denim into
                  wearable art has grown into a movement.
                </p>
                <p>
                  Every piece we create is{" "}
                  <strong className="font-bold">hand-painted</strong> by skilled
                  artists who pour their creativity and soul into each design.
                  We believe fashion should be personal, unique, and tell a
                  story—your story.
                </p>
                <p>
                  Based in Cairo, we're bringing authentic Egyptian artistry to
                  customers around the world, celebrating our cultural heritage
                  through every hand-painted piece.
                </p>
              </div>
            </div>
            <div className="relative">
              <div className="bg-gradient-to-br from-orange-500 to-yellow-500 p-8 rounded-3xl shadow-2xl">
                <div className="bg-white p-6 rounded-2xl">
                  <h3 className="text-3xl font-black text-black mb-4 uppercase">
                    Our Mission
                  </h3>
                  <p className="text-lg text-zinc-800 font-medium">
                    To transform everyday denim into extraordinary art pieces
                    that celebrate individuality, creativity, and cultural
                    heritage.
                  </p>
                </div>
              </div>
              <div className="absolute -bottom-8 -right-8 w-40 h-40 blob-blue opacity-40"></div>
            </div>
          </div>
        </div>
      </SectionWrapper>

      {/* Values */}
      <SectionWrapper backgroundColor="orange">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-5xl md:text-6xl font-black text-black mb-16 text-center uppercase italic">
            What We Stand For
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-10 rounded-3xl shadow-xl transform hover:scale-105 transition-transform">
              <div className="text-5xl mb-6">🎨</div>
              <h3 className="text-2xl font-black text-black mb-4 uppercase">
                Handcrafted Art
              </h3>
              <p className="text-zinc-700 text-base font-medium leading-relaxed">
                Every piece is painted by hand, making each item truly
                one-of-a-kind. No mass production, no prints—just pure artistic
                expression.
              </p>
            </div>
            <div className="bg-white p-10 rounded-3xl shadow-xl transform hover:scale-105 transition-transform">
              <div className="text-5xl mb-6">🌍</div>
              <h3 className="text-2xl font-black text-black mb-4 uppercase">
                Cultural Heritage
              </h3>
              <p className="text-zinc-700 text-base font-medium leading-relaxed">
                We celebrate Egyptian culture and artistry, blending traditional
                elements with contemporary streetwear to create designs that
                transcend borders.
              </p>
            </div>
            <div className="bg-white p-10 rounded-3xl shadow-xl transform hover:scale-105 transition-transform">
              <div className="text-5xl mb-6">♻️</div>
              <h3 className="text-2xl font-black text-black mb-4 uppercase">
                Sustainable Fashion
              </h3>
              <p className="text-zinc-700 text-base font-medium leading-relaxed">
                We upcycle quality denim and use eco-friendly paints, giving old
                pieces new life while minimizing waste.
              </p>
            </div>
          </div>
        </div>
      </SectionWrapper>

      {/* The Artists */}
      <SectionWrapper backgroundColor="white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-5xl md:text-6xl font-black text-black mb-8 text-center uppercase italic">
            The Artists Behind The Work
          </h2>
          <p className="text-center text-xl text-zinc-700 mb-16 max-w-3xl mx-auto font-medium">
            Our collective of talented Cairo-based artists brings diverse styles
            united by a passion for wearable art and Egyptian cultural
            expression.
          </p>
          <div className="grid md:grid-cols-3 gap-10">
            <div className="text-center">
              <div className="w-40 h-40 bg-gradient-to-br from-orange-400 to-orange-600 rounded-full mx-auto mb-6 flex items-center justify-center text-white text-6xl shadow-xl">
                👨‍🎨
              </div>
              <h3 className="text-2xl font-black text-black mb-2 uppercase">
                Traditional Artists
              </h3>
              <p className="text-zinc-600 font-bold mb-3 text-lg">
                Egyptian Heritage
              </p>
              <p className="text-zinc-700 text-base font-medium">
                Specializing in hieroglyphic-inspired designs and bold geometric
                patterns rooted in ancient Egyptian art and calligraphy.
              </p>
            </div>
            <div className="text-center">
              <div className="w-40 h-40 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full mx-auto mb-6 flex items-center justify-center text-white text-6xl shadow-xl">
                👩‍🎨
              </div>
              <h3 className="text-2xl font-black text-black mb-2 uppercase">
                Street Artists
              </h3>
              <p className="text-zinc-600 font-bold mb-3 text-lg">
                Urban Cairo Style
              </p>
              <p className="text-zinc-700 text-base font-medium">
                Bringing Cairo's urban edge and contemporary street art,
                blending graffiti aesthetics with traditional Egyptian motifs.
              </p>
            </div>
            <div className="text-center">
              <div className="w-40 h-40 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-full mx-auto mb-6 flex items-center justify-center text-white text-6xl shadow-xl">
                🧑‍🎨
              </div>
              <h3 className="text-2xl font-black text-black mb-2 uppercase">
                Modern Illustrators
              </h3>
              <p className="text-zinc-600 font-bold mb-3 text-lg">
                Contemporary Expression
              </p>
              <p className="text-zinc-700 text-base font-medium">
                Creating vibrant, modern designs with bold colors and expressive
                illustrations that celebrate individuality and self-expression.
              </p>
            </div>
          </div>
        </div>
      </SectionWrapper>

      {/* Our Studio */}
      <SectionWrapper backgroundColor="blue">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-5xl md:text-6xl font-black text-black mb-12 text-center uppercase italic">
            From Cairo to The World
          </h2>
          <div className="max-w-2xl mx-auto">
            <div className="bg-white p-10 rounded-3xl shadow-xl text-center">
              <h3 className="text-4xl font-black mb-4 text-orange-600 uppercase">
                🇪🇬 Cairo, Egypt
              </h3>
              <p className="text-zinc-800 text-lg font-bold mb-4">
                Where Art Meets Fashion
              </p>
              <p className="text-zinc-700 text-base font-medium leading-relaxed">
                Our studio in the heart of Cairo is where all the magic happens.
                Traditional Egyptian artistry meets modern streetwear, and every
                piece is hand-painted by our talented local artists. From Cairo,
                we ship our unique creations to customers worldwide who
                appreciate authentic, handcrafted wearable art.
              </p>
            </div>
          </div>
        </div>
      </SectionWrapper>

      {/* CTA */}
      <SectionWrapper backgroundColor="warm">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-5xl md:text-6xl font-black text-black mb-6 uppercase italic">
            Ready to Wear Your Story?
          </h2>
          <p className="text-xl text-zinc-700 mb-10 font-medium">
            Explore our gallery or design your own custom piece today
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Link href="/gallery">
              <Button variant="primary" className="text-lg">
                View Gallery
              </Button>
            </Link>
            <Link href="/custom">
              <Button variant="secondary" className="text-lg">
                Custom Order
              </Button>
            </Link>
          </div>
        </div>
      </SectionWrapper>
    </>
  );
}
