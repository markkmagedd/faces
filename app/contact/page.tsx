"use client";

import { useState } from "react";
import SectionWrapper from "@/components/SectionWrapper";
import Button from "@/components/Button";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert(
      "This is a static form. In production, this would send your message to our team!",
    );
  };

  return (
    <>
      {/* Hero Section */}
      <section className="bg-[#F5F1E8] pt-24 pb-16">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h1 className="text-5xl md:text-7xl font-bold text-black mb-6">
            Get in Touch
          </h1>
          <p className="text-lg md:text-xl text-zinc-700 max-w-2xl mx-auto">
            Have a question or want to collaborate? We'd love to hear from you.
          </p>
        </div>
      </section>

      {/* Contact Form & Info */}
      <SectionWrapper backgroundColor="white">
        <div className="grid md:grid-cols-2 gap-16">
          {/* Contact Form */}
          <div>
            <h2 className="text-3xl font-bold text-black mb-8">
              Send Us a Message
            </h2>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label
                  htmlFor="name"
                  className="block text-sm font-semibold text-black mb-2 uppercase tracking-wider"
                >
                  Your Name *
                </label>
                <input
                  type="text"
                  id="name"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  className="w-full px-4 py-3 border-2 border-zinc-300 focus:border-black focus:outline-none transition-colors"
                  required
                />
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-semibold text-black mb-2 uppercase tracking-wider"
                >
                  Email Address *
                </label>
                <input
                  type="email"
                  id="email"
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                  className="w-full px-4 py-3 border-2 border-zinc-300 focus:border-black focus:outline-none transition-colors"
                  required
                />
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block text-sm font-semibold text-black mb-2 uppercase tracking-wider"
                >
                  Message *
                </label>
                <textarea
                  id="message"
                  rows={6}
                  value={formData.message}
                  onChange={(e) =>
                    setFormData({ ...formData, message: e.target.value })
                  }
                  className="w-full px-4 py-3 border-2 border-zinc-300 focus:border-black focus:outline-none transition-colors resize-none"
                  required
                />
              </div>

              <Button type="submit" variant="primary" className="w-full">
                Send Message
              </Button>

              <p className="text-sm text-zinc-500 text-center">
                This is a static form for demonstration purposes.
              </p>
            </form>
          </div>

          {/* Contact Info */}
          <div>
            <h2 className="text-3xl font-bold text-black mb-8">
              Contact Information
            </h2>
            <div className="space-y-8">
              <div>
                <h3 className="text-xl font-semibold mb-2">Email</h3>
                <a
                  href="mailto:hello@faces-art.com"
                  className="text-zinc-600 hover:text-black transition-colors"
                >
                  hello@faces-art.com
                </a>
              </div>

              <div>
                <h3 className="text-xl font-semibold mb-2">Follow Us</h3>
                <div className="flex gap-4">
                  <a
                    href="https://instagram.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-zinc-600 hover:text-black transition-colors"
                    aria-label="Instagram"
                  >
                    <svg
                      className="w-8 h-8"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                    </svg>
                  </a>
                  <a
                    href="https://tiktok.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-zinc-600 hover:text-black transition-colors"
                    aria-label="TikTok"
                  >
                    <svg
                      className="w-8 h-8"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-5.2 1.74 2.89 2.89 0 012.31-4.64 2.93 2.93 0 01.88.13V9.4a6.84 6.84 0 00-1-.05A6.33 6.33 0 005 20.1a6.34 6.34 0 0010.86-4.43v-7a8.16 8.16 0 004.77 1.52v-3.4a4.85 4.85 0 01-1-.1z" />
                    </svg>
                  </a>
                </div>
              </div>

              <div>
                <h3 className="text-xl font-semibold mb-2">Based In</h3>
                <p className="text-zinc-600">Originally Cairo, Egypt</p>
              </div>

              <div>
                <h3 className="text-xl font-semibold mb-2">Response Time</h3>
                <p className="text-zinc-600">
                  We typically respond within 24-48 hours during business days.
                </p>
              </div>
            </div>

            {/* Social Proof */}
            <div className="mt-12 p-6 bg-[#F5F1E8]">
              <h3 className="font-semibold mb-3">Collaboration Inquiries</h3>
              <p className="text-sm text-zinc-600 mb-4">
                Interested in collaborating with Faces? We're open to
                partnerships with:
              </p>
              <ul className="text-sm text-zinc-600 space-y-2">
                <li>• Fashion influencers & micro-influencers</li>
                <li>• Pop-up event organizers</li>
                <li>• Concept stores & fashion boutiques</li>
                <li>• Artists & creatives</li>
              </ul>
            </div>
          </div>
        </div>
      </SectionWrapper>

      {/* FAQ Section */}
      <SectionWrapper backgroundColor="beige">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-black mb-12 text-center">
            Frequently Asked Questions
          </h2>
          <div className="space-y-6">
            <div className="bg-white p-6">
              <h3 className="text-xl font-semibold mb-2">
                How long does it take to create a custom piece?
              </h3>
              <p className="text-zinc-600">
                Custom pieces typically take 2-4 weeks from design approval to
                completion, depending on complexity and current demand.
              </p>
            </div>
            <div className="bg-white p-6">
              <h3 className="text-xl font-semibold mb-2">
                Do you ship internationally?
              </h3>
              <p className="text-zinc-600">
                Yes! We ship worldwide with special focus on London and Tokyo
                markets. Shipping times vary by location.
              </p>
            </div>
            <div className="bg-white p-6">
              <h3 className="text-xl font-semibold mb-2">
                Can I see the design before you paint it?
              </h3>
              <p className="text-zinc-600">
                Absolutely. We provide digital mockups or sketches for approval
                before starting the hand-painting process.
              </p>
            </div>
            <div className="bg-white p-6">
              <h3 className="text-xl font-semibold mb-2">
                How do I care for my hand-painted piece?
              </h3>
              <p className="text-zinc-600">
                We use high-quality fabric paints. Turn inside out, wash cold,
                and hang dry. Detailed care instructions come with every piece.
              </p>
            </div>
          </div>
        </div>
      </SectionWrapper>

      {/* CTA */}
      <SectionWrapper backgroundColor="white">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-black mb-6">
            Ready to Create Your Piece?
          </h2>
          <p className="text-zinc-600 text-lg mb-8">
            Start your journey to owning unique wearable art today.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button href="/gallery" variant="primary">
              View Gallery
            </Button>
            <Button href="/custom" variant="outline">
              Customize Now
            </Button>
          </div>
        </div>
      </SectionWrapper>
    </>
  );
}
