'use client';

import { useState } from 'react';
import SectionWrapper from '@/components/SectionWrapper';
import Button from '@/components/Button';

export default function Custom() {
  const [formData, setFormData] = useState({
    itemType: '',
    description: '',
    style: '',
    fileName: '',
    email: '',
    phone: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.email && !formData.phone) {
      alert('Please provide either an email address or phone number so we can contact you!');
      return;
    }
    alert('Thank you! Our design team will contact you soon to discuss your custom piece.');
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFormData({ ...formData, fileName: e.target.files[0].name });
    }
  };

  return (
    <>
      {/* Hero Section */}
      <section className="bg-[#F5F1E8] pt-24 pb-16">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h1 className="text-5xl md:text-7xl font-bold text-black mb-6">
            Customize Your Piece
          </h1>
          <p className="text-lg md:text-xl text-zinc-700 max-w-2xl mx-auto">
            Tell us your vision. Our artists will create a one-of-a-kind wearable art piece
            just for you.
          </p>
        </div>
      </section>

      {/* Form Section */}
      <SectionWrapper backgroundColor="white">
        <div className="max-w-3xl mx-auto">
          <form onSubmit={handleSubmit} className="space-y-8">
            {/* Item Type */}
            <div>
              <label className="block text-sm font-semibold text-black mb-3 uppercase tracking-wider">
                Select Item Type *
              </label>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {['Jacket', 'Jeans', 'Bag'].map((type) => (
                  <button
                    key={type}
                    type="button"
                    onClick={() => setFormData({ ...formData, itemType: type })}
                    className={`p-6 border-2 text-center transition-all ${
                      formData.itemType === type
                        ? 'border-black bg-black text-white'
                        : 'border-zinc-300 hover:border-black'
                    }`}
                  >
                    <span className="text-4xl mb-2 block">
                      {type === 'Jacket' && '🧥'}
                      {type === 'Jeans' && '👖'}
                      {type === 'Bag' && '👜'}
                    </span>
                    <span className="text-lg font-medium">{type}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Description */}
            <div>
              <label
                htmlFor="description"
                className="block text-sm font-semibold text-black mb-3 uppercase tracking-wider"
              >
                Describe What You Want Us to Draw *
              </label>
              <textarea
                id="description"
                rows={6}
                value={formData.description}
                onChange={(e) =>
                  setFormData({ ...formData, description: e.target.value })
                }
                placeholder="E.g., 'I want Egyptian hieroglyphics mixed with Tokyo street art on the back of a denim jacket, with a sunset color palette...'"
                className="w-full px-4 py-3 border-2 border-zinc-300 focus:border-black focus:outline-none transition-colors resize-none"
                required
              />
            </div>

            {/* Style Preference */}
            <div>
              <label className="block text-sm font-semibold text-black mb-3 uppercase tracking-wider">
                Style Preference *
              </label>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {['Abstract', 'Doodle', 'Cultural', 'Bold'].map((style) => (
                  <button
                    key={style}
                    type="button"
                    onClick={() => setFormData({ ...formData, style })}
                    className={`px-6 py-3 text-sm font-medium border-2 transition-all ${
                      formData.style === style
                        ? 'border-black bg-black text-white'
                        : 'border-zinc-300 hover:border-black'
                    }`}
                  >
                    {style}
                  </button>
                ))}
              </div>
            </div>

            {/* Contact Information */}
            <div className="border-2 border-zinc-300 p-6">
              <h3 className="text-sm font-semibold text-black mb-4 uppercase tracking-wider">
                Contact Information *
              </h3>
              <p className="text-sm text-zinc-600 mb-4">
                Provide at least one way for our design team to reach you
              </p>
              
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-medium text-black mb-2"
                  >
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    placeholder="your.email@example.com"
                    className="w-full px-4 py-3 border-2 border-zinc-300 focus:border-black focus:outline-none transition-colors"
                  />
                </div>

                <div>
                  <label
                    htmlFor="phone"
                    className="block text-sm font-medium text-black mb-2"
                  >
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    value={formData.phone}
                    onChange={(e) =>
                      setFormData({ ...formData, phone: e.target.value })
                    }
                    placeholder="+44 7XXX XXXXXX"
                    className="w-full px-4 py-3 border-2 border-zinc-300 focus:border-black focus:outline-none transition-colors"
                  />
                </div>
              </div>
            </div>

            {/* Reference Image Upload */}
            <div>
              <label className="block text-sm font-semibold text-black mb-3 uppercase tracking-wider">
                Upload Reference Image (Optional)
              </label>
              <div className="border-2 border-dashed border-zinc-300 p-8 text-center hover:border-black transition-colors">
                <input
                  type="file"
                  id="fileUpload"
                  accept="image/*"
                  onChange={handleFileChange}
                  className="hidden"
                />
                <label htmlFor="fileUpload" className="cursor-pointer">
                  <svg
                    className="w-12 h-12 mx-auto mb-4 text-zinc-400"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
                    />
                  </svg>
                  <p className="text-zinc-600 mb-2">
                    {formData.fileName
                      ? formData.fileName
                      : 'Click to upload or drag and drop'}
                  </p>
                  <p className="text-sm text-zinc-500">
                    PNG, JPG, or JPEG (max. 10MB)
                  </p>
                </label>
              </div>
            </div>

            {/* Pricing Info */}
            <div className="bg-[#F5F1E8] p-6 rounded-sm">
              <h3 className="font-semibold text-black mb-3">Pricing Guide</h3>
              <ul className="space-y-2 text-sm text-zinc-700">
                <li>
                  <strong>Jeans:</strong> £90-£130 (London) / ¥15,000-¥20,000
                  (Tokyo)
                </li>
                <li>
                  <strong>Jackets:</strong> £150-£250 (London) / ¥25,000-¥35,000
                  (Tokyo)
                </li>
                <li>
                  <strong>Bags:</strong> £60-£100 (London) / ¥10,000-¥15,000
                  (Tokyo)
                </li>
              </ul>
            </div>

            {/* Submit Button */}
            <div className="pt-4">
              <Button type="submit" variant="primary" className="w-full">
                Submit Custom Request
              </Button>
              <p className="mt-4 text-center text-sm text-zinc-500">
                This is a concept request. Our team will contact you later to discuss
                details and confirm your order.
              </p>
            </div>
          </form>
        </div>
      </SectionWrapper>

      {/* How It Works */}
      <SectionWrapper backgroundColor="beige">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-black mb-12 text-center">
            How It Works
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-black rounded-full mx-auto mb-4 flex items-center justify-center text-white text-2xl font-bold">
                1
              </div>
              <h3 className="text-xl font-semibold mb-2">Submit Request</h3>
              <p className="text-zinc-600 text-sm">
                Fill out the form with your design vision
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-black rounded-full mx-auto mb-4 flex items-center justify-center text-white text-2xl font-bold">
                2
              </div>
              <h3 className="text-xl font-semibold mb-2">Design Consultation</h3>
              <p className="text-zinc-600 text-sm">
                Our team contacts you to refine the design
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-black rounded-full mx-auto mb-4 flex items-center justify-center text-white text-2xl font-bold">
                3
              </div>
              <h3 className="text-xl font-semibold mb-2">Hand-Painted Creation</h3>
              <p className="text-zinc-600 text-sm">
                Receive your unique piece in 2-4 weeks
              </p>
            </div>
          </div>
        </div>
      </SectionWrapper>
    </>
  );
}
