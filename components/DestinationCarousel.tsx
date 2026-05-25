"use client";

import { useState } from "react";
import { X, MapPin, Compass, ArrowRight, Sparkles } from "lucide-react";
import Image from "next/image";

interface Destination {
  id: number;
  title: string;
  location: string;
  type: string;
  description: string;
  image: string;
  tags: string[];
}

const DESTINATIONS: Destination[] = [
  {
    id: 1,
    title: "Everest Base Camp Trek",
    location: "Sagarmatha Region, Nepal",
    type: "Adventure & Trekking",
    description: "Walk in the footsteps of legends. Stand before the world's tallest peak, witnessing majestic snow-capped giants, ancient monasteries, and vibrant Sherpa culture.",
    image: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=600&auto=format&fit=crop&q=80",
    tags: ["Hiking", "High Altitude", "Culture"],
  },
  {
    id: 2,
    title: "Tropical Bali Escape",
    location: "Bali, Indonesia",
    type: "Relaxation & Nature",
    description: "Immerse yourself in rich heritage, emerald rice terraces, and golden beaches. Explore mystical water temples and experience tranquil wellness retreats.",
    image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=600&auto=format&fit=crop&q=80",
    tags: ["Beaches", "Temples", "Wellness"],
  },
  {
    id: 3,
    title: "Luxury Lagoon Retreat",
    location: "Maldives Islands",
    type: "Luxury & Beach",
    description: "Redefine luxury in overwater villas suspended above crystal-clear turquoise lagoons. Swim with manta rays and dine under the stars on private sandbanks.",
    image: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=600&auto=format&fit=crop&q=80",
    tags: ["Ocean", "Honeymoon", "Overwater Resort"],
  },
  {
    id: 4,
    title: "Scenic Swiss Alps Journey",
    location: "Zermatt, Switzerland",
    type: "Alpine & Leisure",
    description: "Experience alpine magic near the iconic Matterhorn. Indulge in scenic train rides, cozy chalets, Swiss chocolate tastings, and world-class ski slopes.",
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&auto=format&fit=crop&q=80",
    tags: ["Mountains", "Train Tours", "Winter"],
  },
];

export default function DestinationCarousel() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeTab, setActiveTab] = useState(0);

  return (
    <div className="flex justify-center mt-6">
      {/* Sneak Peek Button */}
      <button
        onClick={() => setIsOpen(true)}
        className="group px-6 py-3 rounded-full border border-white/20 hover:border-brand-orange/40 bg-white/5 hover:bg-white/10 text-white text-sm font-semibold tracking-wide transition-all duration-300 flex items-center gap-2.5 active:scale-95 shadow-md cursor-pointer"
      >
        <Sparkles className="w-4 h-4 text-brand-orange group-hover:animate-pulse" />
        <span>Sneak Peek Destinations</span>
        <ArrowRight className="w-4 h-4 text-white/70 group-hover:translate-x-1 transition-transform" />
      </button>

      {/* Drawer Overlay */}
      {isOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity duration-300"
            onClick={() => setIsOpen(false)}
          />

          {/* Sidebar Drawer */}
          <div className="relative w-full max-w-xl h-full glass-panel-dark shadow-2xl flex flex-col z-10 border-l border-white/10 animate-fade-in-up md:animate-none md:translate-x-0">
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-white/10">
              <div className="flex items-center gap-2">
                <Compass className="w-5 h-5 text-brand-orange animate-spin-slow" />
                <h2 className="text-xl font-bold text-white tracking-wide">Featured Destinations</h2>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="w-9 h-9 rounded-full bg-white/5 hover:bg-white/15 border border-white/10 flex items-center justify-center text-white/80 hover:text-white transition-all cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Sidebar Body */}
            <div className="flex-1 overflow-y-auto custom-scrollbar p-6 space-y-6">
              <p className="text-sm text-white/70">
                Here's a glimpse of the dream vacations we are curating. Once launched, you'll be able to book tailormade packages for these and many more!
              </p>

              {/* Destination Selector Tabs */}
              <div className="flex gap-2 overflow-x-auto pb-2 custom-scrollbar">
                {DESTINATIONS.map((dest, idx) => (
                  <button
                    key={dest.id}
                    onClick={() => setActiveTab(idx)}
                    className={`whitespace-nowrap px-4 py-2 text-xs font-semibold rounded-full border transition-all cursor-pointer ${
                      activeTab === idx
                        ? "bg-brand-orange border-brand-orange text-white"
                        : "bg-white/5 border-white/10 text-white/75 hover:bg-white/10"
                    }`}
                  >
                    {dest.title.split(" ")[0]}
                  </button>
                ))}
              </div>

              {/* Active Destination Card */}
              <div className="rounded-2xl overflow-hidden glass-panel border-white/10 flex flex-col">
                <div className="relative w-full h-56 sm:h-64 bg-slate-900">
                  <Image
                    src={DESTINATIONS[activeTab].image}
                    alt={DESTINATIONS[activeTab].title}
                    fill
                    className="object-cover transition-transform duration-700 hover:scale-105"
                    sizes="(max-width: 640px) 100vw, 600px"
                    unoptimized
                  />
                  {/* Overlay shadow */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
                  
                  {/* Badge */}
                  <span className="absolute top-4 left-4 bg-brand-orange/90 text-white text-[10px] font-extrabold tracking-wider uppercase px-2.5 py-1 rounded-full backdrop-blur-sm shadow-md">
                    {DESTINATIONS[activeTab].type}
                  </span>

                  {/* Title and Location in overlay */}
                  <div className="absolute bottom-4 left-4 right-4">
                    <div className="flex items-center gap-1.5 text-xs text-white/85 font-medium mb-1">
                      <MapPin className="w-3.5 h-3.5 text-brand-orange shrink-0" />
                      <span>{DESTINATIONS[activeTab].location}</span>
                    </div>
                    <h3 className="text-xl font-bold text-white leading-tight">
                      {DESTINATIONS[activeTab].title}
                    </h3>
                  </div>
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between bg-black/20">
                  <p className="text-sm text-white/80 leading-relaxed mb-4">
                    {DESTINATIONS[activeTab].description}
                  </p>

                  <div className="flex flex-wrap gap-1.5 mt-auto">
                    {DESTINATIONS[activeTab].tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-[10px] font-semibold bg-white/5 border border-white/10 text-white/60 px-2 py-0.5 rounded"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="p-6 border-t border-white/10 bg-black/40 flex items-center justify-between text-xs text-white/50">
              <span>Launching in 45 Days</span>
              <a
                href="mailto:info@gantabyatravels.com"
                className="text-brand-orange hover:underline font-semibold"
              >
                Inquire Early →
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
