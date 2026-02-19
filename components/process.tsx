"use client";

import Image from "next/image";
import { Target, Code2, TrendingUp } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { landingImages } from "@/lib/images";

const steps = [
  {
    title: "Strategy",
    description: "We align on goals, audience, and success metrics.",
    icon: Target,
  },
  {
    title: "Build",
    description: "Design and development in tight, iterative cycles.",
    icon: Code2,
  },
  {
    title: "Scale",
    description: "Launch, optimize, and grow with confidence.",
    icon: TrendingUp,
  },
];

export function Process() {
  return (
    <section id="process" className="relative py-24">
      {/* Ambient process visual - subtle, doesn't overpower */}
      <div className="absolute inset-0 flex items-center justify-center overflow-hidden opacity-[0.07]">
        <div className="relative h-full w-full max-w-4xl">
          <Image
            src={landingImages.process.src}
            alt=""
            fill
            className="object-cover object-center"
            sizes="100vw"
            aria-hidden
          />
        </div>
      </div>
      <div className="relative mx-auto max-w-6xl px-6">
        <Reveal>
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Strategy → Build → Scale
          </h2>
          <p className="mt-2 max-w-lg text-zinc-400">
            A simple, proven path from idea to impact.
          </p>
        </Reveal>

        <div className="mt-16 grid gap-8 sm:grid-cols-3">
          {steps.map((step, i) => {
          const Icon = step.icon;
          return (
            <Reveal key={step.title} delayIndex={i}>
              <div className="relative flex flex-col">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-white">
                  <Icon className="size-6" />
                </div>
                {i < steps.length - 1 && (
                  <div
                    className="absolute left-6 top-14 hidden h-[2px] w-[calc(100%+2rem)] bg-linear-to-r from-white/20 to-transparent sm:block"
                    style={{ width: "calc(100% + 2rem)" }}
                    aria-hidden
                  />
                )}
                <h3 className="mt-4 text-xl font-semibold text-white">
                  {step.title}
                </h3>
                <p className="mt-2 text-zinc-400">{step.description}</p>
              </div>
            </Reveal>
          );
        })}
        </div>
      </div>
    </section>
  );
}
