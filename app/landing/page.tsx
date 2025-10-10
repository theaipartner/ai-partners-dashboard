"use client";

import { Button } from "@/components/ui/button";
import { LayoutTextFlip } from "@/components/ui/layout-text-flip";
import { Spotlight } from "@/components/ui/spotlight-new";
import Link from "next/link";
import Image from "next/image";

export default function LandingPage() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-[#0A0A0A]">
      <Spotlight
        gradientFirst="radial-gradient(68.54% 68.72% at 55.02% 31.46%, hsla(217, 91%, 60%, .12) 0, hsla(217, 91%, 55%, .04) 50%, hsla(217, 91%, 45%, 0) 80%)"
        gradientSecond="radial-gradient(50% 50% at 50% 50%, hsla(217, 91%, 60%, .08) 0, hsla(217, 91%, 55%, .03) 80%, transparent 100%)"
        gradientThird="radial-gradient(50% 50% at 50% 50%, hsla(217, 91%, 60%, .06) 0, hsla(217, 91%, 45%, .02) 80%, transparent 100%)"
        translateY={-300}
        width={600}
        height={1400}
        smallWidth={280}
        duration={8}
        xOffset={120}
      />
      
      {/* Gradient overlay for depth */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#0A0A0A]/60" />

      {/* Top bar brand - Apple-style frosted glass */}
      <header className="sticky top-0 z-50 flex items-center justify-between border-b border-white/[0.06] bg-white/[0.02] px-6 py-4 backdrop-blur-2xl backdrop-saturate-150 shadow-[0_1px_0_0_rgba(255,255,255,0.03)_inset] md:px-8">
        <div className="flex items-center gap-3">
          <Image 
            src="/logo-aip.png" 
            alt="The AI Partner Logo" 
            width={40} 
            height={40}
            className="rounded-lg"
            priority
          />
          <span className="text-lg font-semibold tracking-tight text-white drop-shadow-sm">theaipartner</span>
        </div>
        <div className="flex items-center gap-3">
          <Link href="/signin">
            <Button 
              size="sm" 
              variant="ghost" 
              className="text-sm font-medium text-white/80 hover:bg-white/10 hover:text-white transition-all"
            >
              Sign In
            </Button>
          </Link>
        </div>
      </header>

      {/* Hero */}
      <main className="relative z-10 flex min-h-[calc(100vh-73px)] flex-col items-center justify-center px-6">
        {/* Text flip */}
        <div className="mb-6 flex flex-wrap items-center justify-center gap-3 text-white md:gap-4">
          <LayoutTextFlip
            text="You can create"
            words={[
              "VSL Scripts",
              "Sales Materials",
              "Offers",
              "Landing Pages",
              "Cold Emails",
              "Email Sequences",
              "Sales Scripts",
              "Call Reviews",
            ]}
            duration={2200}
          />
        </div>

        {/* Tagline */}
        <p className="mb-12 max-w-2xl text-center text-base text-white/50 md:text-lg">
          Ship content and sales assets faster than ever
        </p>

        {/* CTA */}
        <div className="flex flex-col items-center gap-4">
          <Link href="/signin">
            <Button 
              size="lg" 
              className="rounded-full bg-white px-8 py-6 text-base font-medium text-black shadow-lg transition-all hover:bg-white/90 hover:shadow-xl"
            >
              Get started
            </Button>
          </Link>
          <p className="text-xs text-white/40">No credit card required</p>
        </div>
      </main>
    </div>
  );
}
