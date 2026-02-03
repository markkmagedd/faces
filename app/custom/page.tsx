"use client";

import { useState, useMemo } from "react";
import SectionWrapper from "@/components/SectionWrapper";
import Button from "@/components/Button";

// Pricing tiers
const pricingTiers = [
  {
    id: "basic",
    name: "Basic",
    price: { min: 150, max: 300 },
    color: "orange",
    features: [
      "Names & initials",
      "Short quotes",
      "Small symbols",
      "Minimalist line art",
    ],
  },
  {
    id: "standard",
    name: "Standard",
    price: { min: 350, max: 700 },
    color: "blue",
    features: [
      "Cartoon characters",
      "Floral designs",
      "Abstract art",
      "Medium calligraphy",
    ],
  },
  {
    id: "premium",
    name: "Premium",
    price: { min: 800, max: 1800 },
    color: "yellow",
    features: [
      "Full jacket back designs",
      "Portrait artwork",
      "Complex illustrations",
      "Multi-color designs",
    ],
    popular: true,
  },
  {
    id: "luxury",
    name: "Luxury",
    price: { min: 2000, max: 5000 },
    color: "purple",
    features: [
      "Hyper-realistic portraits",
      "Full clothing customization",
      "Limited edition collections",
      "Artist-level masterpieces",
    ],
  },
];

// Add-ons
const addOns = [
  {
    id: "sketch",
    name: "Digital Sketch Preview",
    price: { min: 50, max: 150 },
  },
  {
    id: "express",
    name: "Express Delivery (24-48h)",
    price: { min: 100, max: 150 },
  },
  { id: "gift", name: "Gift Packaging", price: { min: 50, max: 80 } },
  {
    id: "colors",
    name: "Extra Colors (Metallic/Neon)",
    price: { min: 50, max: 100 },
  },
  {
    id: "waterproof",
    name: "Waterproof Premium Coating",
    price: { min: 70, max: 70 },
  },
];

export default function Custom() {
  const [formData, setFormData] = useState({
    itemType: "",
    description: "",
    style: "",
    fileName: "",
    email: "",
    phone: "",
    pricingTier: "",
    selectedAddOns: [] as string[],
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.email && !formData.phone) {
      alert(
        "Please provide either an email address or phone number so we can contact you!",
      );
      return;
    }
    if (!formData.pricingTier) {
      alert("Please select a pricing tier for your custom piece!");
      return;
    }
    alert(
      "Thank you! Our design team will contact you soon to discuss your custom piece and confirm the final pricing.",
    );
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFormData({ ...formData, fileName: e.target.files[0].name });
    }
  };

  const toggleAddOn = (addOnId: string) => {
    setFormData((prev) => ({
      ...prev,
      selectedAddOns: prev.selectedAddOns.includes(addOnId)
        ? prev.selectedAddOns.filter((id) => id !== addOnId)
        : [...prev.selectedAddOns, addOnId],
    }));
  };

  // Calculate estimated price
  const estimatedPrice = useMemo(() => {
    const selectedTier = pricingTiers.find(
      (t) => t.id === formData.pricingTier,
    );
    if (!selectedTier) return null;

    const baseMin = selectedTier.price.min;
    const baseMax = selectedTier.price.max;

    const addOnsMin = formData.selectedAddOns.reduce((sum, id) => {
      const addOn = addOns.find((a) => a.id === id);
      return sum + (addOn?.price.min || 0);
    }, 0);

    const addOnsMax = formData.selectedAddOns.reduce((sum, id) => {
      const addOn = addOns.find((a) => a.id === id);
      return sum + (addOn?.price.max || 0);
    }, 0);

    return {
      min: baseMin + addOnsMin,
      max: baseMax + addOnsMax,
    };
  }, [formData.pricingTier, formData.selectedAddOns]);

  return (
    <>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-yellow-400 via-orange-300 to-orange-400 pt-32 pb-16 relative overflow-hidden">
        <div className="absolute top-20 left-20 w-56 h-56 blob-blue opacity-40 animate-pulse"></div>
        <div className="absolute bottom-10 right-20 w-72 h-72 blob-orange opacity-30"></div>

        <div className="max-w-7xl mx-auto px-6 text-center relative z-10">
          <h1 className="text-6xl md:text-8xl font-black text-black mb-6 uppercase italic">
            Customize Your Piece
          </h1>
          <p className="text-xl md:text-2xl text-black/80 max-w-3xl mx-auto font-bold">
            Tell us your vision. Our artists will create a one-of-a-kind
            wearable art piece just for you.
          </p>
        </div>
      </section>

      {/* Form Section */}
      <SectionWrapper backgroundColor="warm">
        <div className="max-w-3xl mx-auto">
          <form onSubmit={handleSubmit} className="space-y-8">
            {/* Item Type */}
            <div>
              <label className="block text-lg font-black text-black mb-4 uppercase tracking-wider">
                Select Item Type *
              </label>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {["Jacket", "Jeans", "Bag"].map((type) => (
                  <button
                    key={type}
                    type="button"
                    onClick={() => setFormData({ ...formData, itemType: type })}
                    className={`p-8 border-4 text-center transition-all rounded-3xl shadow-lg ${
                      formData.itemType === type
                        ? "border-orange-500 bg-gradient-to-br from-orange-500 to-orange-600 text-white scale-105"
                        : "border-orange-300 bg-white hover:border-orange-500 hover:scale-105"
                    }`}
                  >
                    <span className="text-5xl mb-3 block">
                      {type === "Jacket" && "🧥"}
                      {type === "Jeans" && "👖"}
                      {type === "Bag" && "👜"}
                    </span>
                    <span className="text-xl font-black uppercase">{type}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Description */}
            <div>
              <label
                htmlFor="description"
                className="block text-lg font-black text-black mb-4 uppercase tracking-wider"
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
                placeholder="E.g., 'I want Egyptian hieroglyphics mixed with modern street art on the back of a denim jacket, with a sunset color palette...'"
                className="w-full px-6 py-4 border-4 border-orange-300 focus:border-orange-500 focus:outline-none transition-colors resize-none rounded-2xl text-lg font-medium"
                required
              />
            </div>

            {/* Style Preference */}
            <div>
              <label className="block text-lg font-black text-black mb-4 uppercase tracking-wider">
                Style Preference *
              </label>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {["Abstract", "Doodle", "Cultural", "Bold"].map((style) => (
                  <button
                    key={style}
                    type="button"
                    onClick={() => setFormData({ ...formData, style })}
                    className={`px-6 py-4 text-sm font-black uppercase border-4 transition-all rounded-full shadow-md ${
                      formData.style === style
                        ? "border-blue-500 bg-gradient-to-r from-blue-500 to-blue-600 text-white scale-110"
                        : "border-blue-300 bg-white text-blue-600 hover:border-blue-500 hover:scale-105"
                    }`}
                  >
                    {style}
                  </button>
                ))}
              </div>
            </div>

            {/* Pricing Tier Selection */}
            <div>
              <label className="block text-lg font-black text-black mb-4 uppercase tracking-wider">
                Select Pricing Tier *
              </label>
              <div className="grid md:grid-cols-2 gap-6">
                {pricingTiers.map((tier) => (
                  <button
                    key={tier.id}
                    type="button"
                    onClick={() =>
                      setFormData({ ...formData, pricingTier: tier.id })
                    }
                    className={`relative p-6 border-4 text-left transition-all rounded-3xl shadow-lg ${
                      formData.pricingTier === tier.id
                        ? `border-${tier.color}-500 bg-gradient-to-br from-${tier.color}-50 to-${tier.color}-100 scale-105`
                        : "border-zinc-300 bg-white hover:border-zinc-400 hover:scale-102"
                    }`}
                  >
                    {tier.popular && (
                      <div className="absolute -top-3 right-4 bg-orange-600 text-white text-xs font-black px-3 py-1 rounded-full uppercase">
                        Popular
                      </div>
                    )}
                    <h3 className="text-2xl font-black text-black mb-2 uppercase">
                      {tier.name}
                    </h3>
                    <div
                      className="text-3xl font-black mb-3"
                      style={{ color: `var(--${tier.color}-600, #000)` }}
                    >
                      {tier.price.min}-{tier.price.max} EGP
                    </div>
                    <ul className="space-y-1 text-sm text-zinc-700">
                      {tier.features.map((feature, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-2 font-medium"
                        >
                          <span className="text-lg">✓</span>
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </button>
                ))}
              </div>
            </div>

            {/* Add-Ons Selection */}
            <div>
              <label className="block text-lg font-black text-black mb-4 uppercase tracking-wider">
                Add-Ons (Optional)
              </label>
              <div className="grid md:grid-cols-2 gap-4">
                {addOns.map((addOn) => (
                  <button
                    key={addOn.id}
                    type="button"
                    onClick={() => toggleAddOn(addOn.id)}
                    className={`p-5 border-4 text-left transition-all rounded-2xl shadow-md ${
                      formData.selectedAddOns.includes(addOn.id)
                        ? "border-green-500 bg-gradient-to-br from-green-50 to-green-100"
                        : "border-zinc-300 bg-white hover:border-zinc-400"
                    }`}
                  >
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <div
                          className={`w-6 h-6 rounded-md border-3 flex items-center justify-center ${
                            formData.selectedAddOns.includes(addOn.id)
                              ? "bg-green-500 border-green-600"
                              : "bg-white border-zinc-300"
                          }`}
                        >
                          {formData.selectedAddOns.includes(addOn.id) && (
                            <span className="text-white text-sm font-black">
                              ✓
                            </span>
                          )}
                        </div>
                        <h4 className="font-black text-black text-base">
                          {addOn.name}
                        </h4>
                      </div>
                    </div>
                    <div className="text-xl font-black text-orange-600">
                      +
                      {addOn.price.min === addOn.price.max
                        ? addOn.price.min
                        : `${addOn.price.min}-${addOn.price.max}`}{" "}
                      EGP
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Estimated Price Display */}
            {estimatedPrice && (
              <div className="bg-gradient-to-br from-orange-500 to-yellow-500 p-8 rounded-3xl shadow-2xl text-center">
                <h3 className="text-2xl font-black text-white mb-3 uppercase">
                  Estimated Price Range
                </h3>
                <div className="text-6xl font-black text-white mb-2">
                  {estimatedPrice.min}-{estimatedPrice.max} EGP
                </div>
                <p className="text-white/90 text-lg font-bold">
                  Final price will be confirmed after design consultation
                </p>
              </div>
            )}

            {/* Contact Information */}
            <div className="border-4 border-orange-400 bg-gradient-to-br from-orange-50 to-yellow-50 p-8 rounded-3xl shadow-lg">
              <h3 className="text-lg font-black text-black mb-4 uppercase tracking-wider">
                Contact Information *
              </h3>
              <p className="text-base text-zinc-700 mb-6 font-bold">
                Provide at least one way for our design team to reach you
              </p>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-bold text-black mb-2 uppercase"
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
                    className="w-full px-4 py-3 border-3 border-orange-300 focus:border-orange-500 focus:outline-none transition-colors rounded-xl font-medium"
                  />
                </div>

                <div>
                  <label
                    htmlFor="phone"
                    className="block text-sm font-bold text-black mb-2 uppercase"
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
                    className="w-full px-4 py-3 border-3 border-orange-300 focus:border-orange-500 focus:outline-none transition-colors rounded-xl font-medium"
                  />
                </div>
              </div>
            </div>

            {/* Reference Image Upload */}
            <div>
              <label className="block text-lg font-black text-black mb-4 uppercase tracking-wider">
                Upload Reference Image (Optional)
              </label>
              <div className="border-4 border-dashed border-orange-300 bg-white p-10 text-center hover:border-orange-500 transition-colors rounded-3xl">
                <input
                  type="file"
                  id="fileUpload"
                  accept="image/*"
                  onChange={handleFileChange}
                  className="hidden"
                />
                <label htmlFor="fileUpload" className="cursor-pointer">
                  <svg
                    className="w-16 h-16 mx-auto mb-4 text-orange-400"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={3}
                      d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
                    />
                  </svg>
                  <p className="text-zinc-700 mb-2 font-bold text-lg">
                    {formData.fileName
                      ? formData.fileName
                      : "Click to upload or drag and drop"}
                  </p>
                  <p className="text-sm text-zinc-600 font-medium">
                    PNG, JPG, or JPEG (max. 10MB)
                  </p>
                </label>
              </div>
            </div>

            {/* Submit Button */}
            <div className="pt-4">
              <Button
                type="submit"
                variant="primary"
                className="w-full text-lg py-5"
              >
                Submit Custom Request
              </Button>
              <p className="mt-6 text-center text-base text-zinc-600 font-bold">
                This is a concept request. Our team will contact you later to
                discuss details and confirm your order.
              </p>
            </div>
          </form>
        </div>
      </SectionWrapper>

      {/* How It Works */}
      <SectionWrapper backgroundColor="blue">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-5xl md:text-6xl font-black text-black mb-12 text-center uppercase italic">
            How It Works
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center bg-white p-8 rounded-3xl shadow-xl">
              <div className="w-20 h-20 bg-gradient-to-br from-orange-500 to-orange-600 rounded-full mx-auto mb-6 flex items-center justify-center text-white text-3xl font-black shadow-lg">
                1
              </div>
              <h3 className="text-2xl font-black mb-3 uppercase">
                Submit Request
              </h3>
              <p className="text-zinc-700 text-base font-medium">
                Fill out the form with your design vision
              </p>
            </div>
            <div className="text-center bg-white p-8 rounded-3xl shadow-xl">
              <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full mx-auto mb-6 flex items-center justify-center text-white text-3xl font-black shadow-lg">
                2
              </div>
              <h3 className="text-2xl font-black mb-3 uppercase">
                Design Consultation
              </h3>
              <p className="text-zinc-700 text-base font-medium">
                Our team contacts you to refine the design
              </p>
            </div>
            <div className="text-center bg-white p-8 rounded-3xl shadow-xl">
              <div className="w-20 h-20 bg-gradient-to-br from-yellow-500 to-yellow-600 rounded-full mx-auto mb-6 flex items-center justify-center text-white text-3xl font-black shadow-lg">
                3
              </div>
              <h3 className="text-2xl font-black mb-3 uppercase">
                Hand-Painted Creation
              </h3>
              <p className="text-zinc-700 text-base font-medium">
                Receive your unique piece in 2-4 weeks
              </p>
            </div>
          </div>
        </div>
      </SectionWrapper>
    </>
  );
}
