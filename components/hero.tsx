"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/reveal";
import { landingImages } from "@/lib/images";

export function Hero() {
  return (
    <section className="relative min-h-[90vh] overflow-hidden pt-24 pb-20">
      {/* Hero image: full-bleed background so no blank real estate */}
      <div className="absolute inset-0">
        <Image
          src={landingImages.hero.src}
          alt={landingImages.hero.alt}
          fill
          className="object-cover object-center"
          sizes="100vw"
          priority
        />
      </div>
      {/* Overlay: dark gradient so headline stays readable, mesh for depth */}
      <div className="absolute inset-0 bg-zinc-950/70" />
      <div className="gradient-mesh absolute inset-0 opacity-60" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_20%,oklch(0.4_0.05_260/.25),transparent_60%)]" />
      {/* Stronger gradient from left where the banner sits */}
      <div className="absolute inset-0 bg-linear-to-r from-zinc-950/90 via-zinc-950/50 to-transparent" />
      <Particles />

      <div className="relative mx-auto max-w-6xl px-6">
        <Reveal delayIndex={0}>
          <p className="mb-4 text-sm font-medium uppercase tracking-widest text-zinc-500">
            Digital Studio
          </p>
        </Reveal>
        <Reveal delayIndex={1}>
          <h1 className="max-w-4xl text-4xl font-bold leading-[1.1] tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl">
            From Concept to Code.{" "}
            <span className="text-gradient-hero">FourTrix.</span>
          </h1>
        </Reveal>
        <Reveal delayIndex={2}>
          <p className="mt-6 max-w-xl text-lg text-zinc-400 sm:text-xl">
            We craft digital products that scale—brands, apps, and experiences
            built with precision.
          </p>
        </Reveal>
        <Reveal delayIndex={3}>
          <div className="mt-10 flex flex-wrap gap-4">
            <Button
              asChild
              size="lg"
              className="rounded-full bg-white px-8 text-black hover:bg-zinc-200"
            >
              <Link href="#contact" className="inline-flex items-center gap-2">
                Start a Project
                <ArrowRight className="size-4" />
              </Link>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="rounded-full border-white/20 bg-white/5 text-white hover:bg-white/10 hover:text-white"
            >
              <Link href="#services">View Services</Link>
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Particles() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  if (!mounted) return null;

  const count = 40;
  return (
    <div className="pointer-events-none absolute inset-0">
      {Array.from({ length: count }).map((_, i) => (
        <motion.div
          key={i}
          className="absolute h-1 w-1 rounded-full bg-white/20"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }}
          animate={{
            opacity: [0.2, 0.6, 0.2],
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 3 + Math.random() * 2,
            repeat: Infinity,
            delay: Math.random() * 2,
          }}
        />
      ))}
    </div>
  );
}
