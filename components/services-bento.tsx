"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Megaphone, Smartphone, Cloud, Globe } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { cn } from "@/lib/utils";
import { landingImages } from "@/lib/images";

const services = [
  {
    title: "Digital Resonance",
    description:
      "Beyond vanity metrics. We deploy data-driven social strategies that convert brand noise into market authority.",
    icon: Megaphone,
    image: landingImages.services.digitalResonance,
  },
  {
    title: "Product Engineering",
    description:
      "Engineering fluid, native-feel experiences. We build scalable applications that bridge the gap between complex logic and human intuition.",
    icon: Smartphone,
    image: landingImages.services.productEngineering,
  },
  {
    title: "SaaS Architecture",
    description:
      "From multi-tenant infrastructures to seamless API ecosystems. We translate business logic into robust, high-availability cloud products.",
    icon: Cloud,
    image: landingImages.services.saasArchitecture,
  },
  {
    title: "Digital Flagships",
    description:
      "High-performance web experiences. We combine aesthetic minimalism with technical speed to maximize conversion and SEO dominance.",
    icon: Globe,
    image: landingImages.services.digitalFlagships,
  },
];

export function ServicesBento() {
  return (
    <section id="services" className="relative py-24">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <h2 className="font-mono text-3xl font-bold tracking-tight text-white sm:text-4xl">
            What we do
          </h2>
          <p className="mt-2 max-w-lg text-muted-foreground">
            End-to-end digital craftsmanship for brands and products.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((item, i) => (
            <Reveal key={item.title} delayIndex={i}>
              <BentoCard
                title={item.title}
                description={item.description}
                icon={item.icon}
                image={item.image}
              />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function BentoCard({
  title,
  description,
  icon: Icon,
  image,
}: {
  title: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
  image: { src: string; alt: string };
}) {
  return (
    <motion.div
      className={cn(
        "group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md transition-colors",
        "hover:border-primary/30 hover:shadow-[0_0_24px_-4px] hover:shadow-primary/10"
      )}
      whileHover={{ scale: 1.02 }}
      transition={{ type: "spring", stiffness: 300, damping: 25 }}
    >
      <div className="relative h-36 w-full shrink-0 overflow-hidden border-b border-white/10">
        <Image
          src={image.src}
          alt={image.alt}
          fill
          className="object-cover opacity-80 transition-opacity group-hover:opacity-90"
          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
        />
        <div className="absolute inset-0 bg-linear-to-t from-zinc-950/60 to-transparent" />
        <div className="absolute bottom-3 left-4 flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-white backdrop-blur-sm transition-colors group-hover:bg-white/20">
          <Icon className="size-5" />
        </div>
      </div>
      <div className="flex flex-col gap-3 p-5">
        <h3 className="font-mono text-lg font-semibold tracking-tight text-white">
          {title}
        </h3>
        <p className="text-sm leading-relaxed text-muted-foreground">
          {description}
        </p>
      </div>
    </motion.div>
  );
}
