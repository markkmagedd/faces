"use client";

import { useState } from "react";
import SectionWrapper from "@/components/SectionWrapper";
import Button from "@/components/Button";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert(
      "Thank you for reaching out! We will get back to you within 24-48 hours.",
    );
    setFormData({ name: "", email: "", subject: "", message: "" });
  };

  return (
    <>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-400 via-blue-300 to-orange-400 pt-32 pb-16 relative overflow-hidden">
        <div className="absolute top-10 left-10 w-72 h-72 blob-yellow opacity-30 animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-56 h-56 blob-orange opacity-40"></div>

        <div className="max-w-7xl mx-auto px-6 text-center relative z-10">
          <h1 className="text-6xl md:text-8xl font-black text-black mb-6 uppercase italic">
            Get In Touch
          </h1>
          <p className="text-xl md:text-2xl text-black/80 max-w-3xl mx-auto font-bold">
            Questions? Ideas? Collaborations? We'd love to hear from you.
          </p>
        </div>
      </section>

      {/* Contact Form + Info */}
      <SectionWrapper backgroundColor="warm">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div>
              <h2 className="text-4xl md:text-5xl font-black text-black mb-8 uppercase italic">
                Send Us A Message
              </h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-lg font-black text-black mb-3 uppercase tracking-wider"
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
                    placeholder="John Doe"
                    className="w-full px-6 py-4 border-4 border-orange-300 focus:border-orange-500 focus:outline-none transition-colors rounded-2xl text-lg font-medium"
                    required
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block text-lg font-black text-black mb-3 uppercase tracking-wider"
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
                    placeholder="john@example.com"
                    className="w-full px-6 py-4 border-4 border-orange-300 focus:border-orange-500 focus:outline-none transition-colors rounded-2xl text-lg font-medium"
                    required
                  />
                </div>

                <div>
                  <label
                    htmlFor="subject"
                    className="block text-lg font-black text-black mb-3 uppercase tracking-wider"
                  >
                    Subject *
                  </label>
                  <select
                    id="subject"
                    value={formData.subject}
                    onChange={(e) =>
                      setFormData({ ...formData, subject: e.target.value })
                    }
                    className="w-full px-6 py-4 border-4 border-orange-300 focus:border-orange-500 focus:outline-none transition-colors rounded-2xl text-lg font-medium bg-white"
                    required
                  >
                    <option value="">Select a subject</option>
                    <option value="general">General Inquiry</option>
                    <option value="custom">Custom Order Question</option>
                    <option value="shipping">Shipping & Delivery</option>
                    <option value="collaboration">
                      Collaboration Opportunity
                    </option>
                    <option value="press">Press & Media</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block text-lg font-black text-black mb-3 uppercase tracking-wider"
                  >
                    Your Message *
                  </label>
                  <textarea
                    id="message"
                    rows={6}
                    value={formData.message}
                    onChange={(e) =>
                      setFormData({ ...formData, message: e.target.value })
                    }
                    placeholder="Tell us how we can help..."
                    className="w-full px-6 py-4 border-4 border-orange-300 focus:border-orange-500 focus:outline-none transition-colors resize-none rounded-2xl text-lg font-medium"
                    required
                  />
                </div>

                <Button
                  type="submit"
                  variant="primary"
                  className="w-full text-lg py-5"
                >
                  Send Message
                </Button>
              </form>
            </div>

            {/* Contact Info */}
            <div className="space-y-8">
              <div>
                <h2 className="text-4xl md:text-5xl font-black text-black mb-8 uppercase italic">
                  Reach Us Directly
                </h2>
                <div className="space-y-6">
                  <div className="bg-gradient-to-br from-orange-100 to-orange-50 p-8 rounded-3xl border-4 border-orange-300 shadow-lg">
                    <h3 className="text-2xl font-black text-black mb-4 uppercase flex items-center gap-3">
                      <span className="text-3xl">📧</span> Email
                    </h3>
                    <p className="text-lg text-zinc-800 font-bold">
                      hello@faces-denim.com
                    </p>
                  </div>

                  <div className="bg-gradient-to-br from-blue-100 to-blue-50 p-8 rounded-3xl border-4 border-blue-300 shadow-lg">
                    <h3 className="text-2xl font-black text-black mb-4 uppercase flex items-center gap-3">
                      <span className="text-3xl">💬</span> Social Media
                    </h3>
                    <div className="space-y-2 text-lg text-zinc-800 font-bold">
                      <p>Instagram: @faces.denim</p>
                      <p>TikTok: @faces.official</p>
                      <p>Facebook: /facesdenim</p>
                    </div>
                  </div>

                  <div className="bg-gradient-to-br from-yellow-100 to-yellow-50 p-8 rounded-3xl border-4 border-yellow-300 shadow-lg">
                    <h3 className="text-2xl font-black text-black mb-4 uppercase flex items-center gap-3">
                      <span className="text-3xl">📍</span> Our Studio
                    </h3>
                    <div className="text-base text-zinc-800 font-medium">
                      <p className="font-black text-orange-600 mb-2 text-lg">
                        🇪🇬 Cairo, Egypt
                      </p>
                      <p className="mb-4">Zamalek District, Cairo</p>
                      <p className="text-sm text-zinc-600 leading-relaxed">
                        All our pieces are hand-painted in our Cairo studio and
                        shipped worldwide.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Response Time */}
              <div className="bg-white p-8 rounded-3xl shadow-xl border-4 border-zinc-200">
                <h3 className="text-xl font-black text-black mb-3 uppercase">
                  ⏱️ Response Time
                </h3>
                <p className="text-base text-zinc-700 font-medium">
                  We typically respond within{" "}
                  <strong className="font-black text-orange-600">
                    24-48 hours
                  </strong>{" "}
                  during business days. For urgent custom orders, please mention
                  "URGENT" in your subject line.
                </p>
              </div>
            </div>
          </div>
        </div>
      </SectionWrapper>

      {/* FAQ Section */}
      <SectionWrapper backgroundColor="blue">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-5xl md:text-6xl font-black text-black mb-16 text-center uppercase italic">
            Frequently Asked Questions
          </h2>
          <div className="space-y-6">
            <div className="bg-white p-8 rounded-3xl shadow-xl">
              <h3 className="text-2xl font-black text-black mb-3 uppercase">
                How long does a custom order take?
              </h3>
              <p className="text-base text-zinc-700 font-medium leading-relaxed">
                Custom orders typically take{" "}
                <strong className="font-bold">2-4 weeks</strong> from design
                approval to completion, plus shipping time. Rush orders may be
                available—contact us to discuss.
              </p>
            </div>

            <div className="bg-white p-8 rounded-3xl shadow-xl">
              <h3 className="text-2xl font-black text-black mb-3 uppercase">
                Do you ship internationally?
              </h3>
              <p className="text-base text-zinc-700 font-medium leading-relaxed">
                Yes! We ship worldwide from our Cairo studio. Shipping costs and
                times vary by location. International orders typically arrive
                within <strong className="font-bold">7-14 business days</strong>
                .
              </p>
            </div>

            <div className="bg-white p-8 rounded-3xl shadow-xl">
              <h3 className="text-2xl font-black text-black mb-3 uppercase">
                Can I provide my own denim item to be painted?
              </h3>
              <p className="text-base text-zinc-700 font-medium leading-relaxed">
                Absolutely! We love working on pieces with personal
                significance. Simply ship your item to our Cairo studio, and
                we'll transform it. Contact us first to discuss condition
                requirements and pricing.
              </p>
            </div>

            <div className="bg-white p-8 rounded-3xl shadow-xl">
              <h3 className="text-2xl font-black text-black mb-3 uppercase">
                What if I'm not satisfied with my order?
              </h3>
              <p className="text-base text-zinc-700 font-medium leading-relaxed">
                Customer satisfaction is our priority. We provide design
                previews before finalizing custom orders. If there's an issue
                with your piece, contact us within{" "}
                <strong className="font-bold">7 days of delivery</strong>, and
                we'll work to make it right.
              </p>
            </div>

            <div className="bg-white p-8 rounded-3xl shadow-xl">
              <h3 className="text-2xl font-black text-black mb-3 uppercase">
                Do you offer wholesale or collaboration opportunities?
              </h3>
              <p className="text-base text-zinc-700 font-medium leading-relaxed">
                Yes! We're open to wholesale partnerships, boutique
                collaborations, and artist collaborations. Please email us at{" "}
                <strong className="font-bold">
                  partnerships@faces-denim.com
                </strong>{" "}
                with your proposal.
              </p>
            </div>

            <div className="bg-white p-8 rounded-3xl shadow-xl">
              <h3 className="text-2xl font-black text-black mb-3 uppercase">
                How do I care for my hand-painted denim?
              </h3>
              <p className="text-base text-zinc-700 font-medium leading-relaxed">
                Wash inside out in cold water, air dry or tumble dry on low, and
                avoid bleach. Our eco-friendly paints are durable and designed
                to last with proper care. Full care instructions are included
                with every order. Check our{" "}
                <a
                  href="/sustainability"
                  className="text-orange-600 font-black underline"
                >
                  Sustainability page
                </a>{" "}
                for detailed care tips.
              </p>
            </div>
          </div>
        </div>
      </SectionWrapper>

      {/* Business Hours */}
      <SectionWrapper backgroundColor="orange">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-5xl md:text-6xl font-black text-black mb-12 text-center uppercase italic">
            Studio Hours
          </h2>
          <div className="max-w-md mx-auto">
            <div className="bg-white p-10 rounded-3xl shadow-xl text-center">
              <div className="text-6xl mb-6">🇪🇬</div>
              <h3 className="text-2xl font-black text-orange-600 mb-4 uppercase">
                Cairo Studio
              </h3>
              <p className="text-lg text-zinc-700 font-bold mb-2">
                Sunday - Thursday
              </p>
              <p className="text-lg text-zinc-700 font-medium mb-4">
                10:00 AM - 7:00 PM EET
              </p>
              <p className="text-sm text-zinc-600 font-medium">
                Closed on Fridays and Saturdays
              </p>
            </div>
          </div>
        </div>
      </SectionWrapper>
    </>
  );
}
