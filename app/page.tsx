"use client";

import Image from "next/image";
import { 
  Facebook, 
  Instagram
} from "lucide-react";

// Custom SVG icon for TikTok to match Lucide's style
function TikTokIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg
      stroke="currentColor"
      fill="currentColor"
      strokeWidth="0"
      viewBox="0 0 448 512"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M448,209.91a210.06,210.06,0,0,1-122.77-39.25V349.38A162.55,162.55,0,1,1,185,188.31V278.2a74.62,74.62,0,1,0,52.23,71.18V0l88,0a121.18,121.18,0,0,0,1.86,22.17h0A122.18,122.18,0,0,0,381,102.39a121.43,121.43,0,0,0,67,20.14Z"></path>
    </svg>
  );
}

export default function ComingSoon() {
  return (
    <main className="relative min-h-screen w-full flex flex-col justify-between items-center py-10 md:py-14 px-4 overflow-x-hidden select-none text-slate-800">
      {/* Background Layer (Bright and Vibrant) */}
      <div className="absolute inset-0 z-0 overflow-hidden bg-slate-100">
        <Image
          src="/gpt_bg.png"
          alt="Gantabya Travels Landscape Background"
          fill
          className="object-cover brightness-100 contrast-[1.02] animate-kenburns"
          priority
          unoptimized
        />
        {/* Soft, ultra-light overlays to keep tropical colors bright and alive */}
        <div className="absolute inset-0 bg-white/5" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/5 via-transparent to-black/15" />
      </div>

      {/* 1. Floating Logo Card at Top Center */}
      <header className="relative z-10 w-full flex justify-center animate-float">
        <div className="bg-white px-7 py-5 sm:px-10 sm:py-6 rounded-[24px] sm:rounded-[30px] shadow-[0_14px_44px_rgba(0,0,0,0.07)] border border-white/60 flex items-center justify-center transition-all duration-300 hover:scale-[1.03]">
          <div className="relative w-[140px] h-[52px] sm:w-[170px] sm:h-[62px]">
            <Image
              src="/logo.png"
              alt="Gantabya Travels Logo"
              fill
              className="object-cover"
              priority
              unoptimized
            />
          </div>
        </div>
      </header>

      {/* 2. Large Frosted-Glass Content Card in Middle */}
      <section className="relative z-10 w-full max-w-[600px] md:max-w-[660px] glass-panel-light rounded-[32px] sm:rounded-[40px] shadow-[0_24px_60px_rgba(0,0,0,0.05)] p-8 sm:p-12 md:p-14 text-center my-8 flex flex-col items-center justify-center border border-white/65 animate-fade-in-up">
        {/* Coming Soon Pill Badge */}
        <div className="inline-flex items-center justify-center px-6 py-2 rounded-full border-2 border-blue-500/35 text-blue-600 text-xs sm:text-sm font-extrabold tracking-[0.25em] uppercase mb-8 bg-blue-500/10 coming-soon-badge relative overflow-hidden">
          Coming Soon
        </div>

        {/* Elegant Headline */}
        <h1 className="text-4xl sm:text-5xl md:text-[54px] font-extrabold tracking-tight leading-[1.1] text-transparent bg-clip-text bg-gradient-to-br from-[#F97316] to-[#FB923C] mb-6 max-w-[460px] mx-auto">
          Your Next Great Adventure Awaits
        </h1>

        {/* Description Text */}
        <p className="text-sm sm:text-base text-blue-600 max-w-[480px] mx-auto font-medium leading-relaxed">
          We are crafting bespoke travel experiences, curated journeys, and seamless adventures. Get ready to connect with the world like never before.
        </p>
      </section>

      {/* 3. Small Floating Dark Glass Footer at Bottom Center */}
      <footer className="relative z-10 w-full max-w-[340px] sm:max-w-[380px] glass-panel-dark rounded-[24px] px-6 py-5 flex flex-col items-center gap-3.5 text-center text-white/70 shadow-[0_12px_36px_rgba(0,0,0,0.12)]">
        
        {/* Circular Social Icons */}
        <div className="flex items-center gap-4">
          <a
            href="https://www.facebook.com/gantabyatravelandtours?mibextid=ZbWKwL"
            target="_blank"
            rel="noopener noreferrer"
            className="w-9 h-9 rounded-full bg-white/5 border border-white/10 hover:border-white/35 flex items-center justify-center transition-all duration-300 hover:scale-110 hover:shadow-[0_0_12px_rgba(255,255,255,0.18)] hover:bg-white/10 cursor-pointer"
            title="Facebook"
          >
            <Facebook className="w-4 h-4 text-white/90" />
          </a>
          <a
            href="https://www.instagram.com/gantabyatravelandtours/"
            target="_blank"
            rel="noopener noreferrer"
            className="w-9 h-9 rounded-full bg-white/5 border border-white/10 hover:border-white/35 flex items-center justify-center transition-all duration-300 hover:scale-110 hover:shadow-[0_0_12px_rgba(255,255,255,0.18)] hover:bg-white/10 cursor-pointer"
            title="Instagram"
          >
            <Instagram className="w-4 h-4 text-white/90" />
          </a>
          <a
            href="https://www.tiktok.com/@gantabyatoursandtravels?is_from_webapp=1&sender_device=pc"
            target="_blank"
            rel="noopener noreferrer"
            className="w-9 h-9 rounded-full bg-white/5 border border-white/10 hover:border-white/35 flex items-center justify-center transition-all duration-300 hover:scale-110 hover:shadow-[0_0_12px_rgba(255,255,255,0.18)] hover:bg-white/10 cursor-pointer"
            title="TikTok"
          >
            <TikTokIcon className="w-4 h-4 text-white/90" />
          </a>
        </div>

        {/* Small Tagline & Copyright Info */}
        <div className="space-y-1">
          <p className="text-[10px] text-white/40 font-medium tracking-wider">
            &copy; 2028 Gantabya Travels. All rights reserved.
          </p>
          <p className="text-[10px] text-white/55 font-medium tracking-wide">
            Connecting you to the world.
          </p>
        </div>

      </footer>
    </main>
  );
}
