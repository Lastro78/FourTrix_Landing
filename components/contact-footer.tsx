"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Twitter, Linkedin, Github } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Reveal } from "@/components/reveal";
import { landingImages } from "@/lib/images";

const socials = [
  { href: "https://twitter.com", icon: Twitter, label: "Twitter" },
  { href: "https://linkedin.com", icon: Linkedin, label: "LinkedIn" },
  { href: "https://github.com", icon: Github, label: "GitHub" },
];

export function ContactFooter() {
  const [email, setEmail] = useState("");
  return (
    <section id="contact" className="relative border-t border-white/10 py-24">
      {/* Soft background - keeps form readable */}
      <div className="absolute inset-0 overflow-hidden">
        <Image
          src={landingImages.contact.src}
          alt=""
          fill
          className="object-cover object-center opacity-15"
          sizes="100vw"
          aria-hidden
        />
        <div className="absolute inset-0 bg-zinc-950/80" />
      </div>
      <div className="relative mx-auto max-w-6xl px-6">
        <Reveal>
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Let&apos;s build something.
          </h2>
          <p className="mt-2 max-w-md text-zinc-400">
            Share your email and we&apos;ll get back within 24 hours.
          </p>
        </Reveal>

        <Reveal delayIndex={1}>
          <form
            className="mt-8 flex max-w-md flex-col gap-4 sm:flex-row"
            onSubmit={(e) => e.preventDefault()}
          >
            <Input
              type="email"
              placeholder="you@company.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="h-12 rounded-full border-white/20 bg-white/5 px-6 text-white placeholder:text-zinc-500 focus-visible:ring-white/30"
            />
            <Button
              type="submit"
              size="lg"
              className="rounded-full bg-white px-8 text-black hover:bg-zinc-200"
            >
              Get in touch
            </Button>
          </form>
        </Reveal>

        <Reveal delayIndex={2}>
          <div className="mt-16 flex items-center justify-between border-t border-white/10 pt-12">
            <span className="text-sm text-zinc-500">© {new Date().getFullYear()} FourTrix.</span>
            <div className="flex gap-6">
              {socials.map(({ href, icon: Icon, label }) => (
                <Link
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-zinc-400 transition-colors hover:text-white"
                  aria-label={label}
                >
                  <Icon className="size-5" />
                </Link>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
