"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import portraitImg from "../../public/gu.jpeg";
import { PROJECTS, SITE_CONTENT, type Lang } from "@/data/projects";

export default function HomePage() {
  const [lang, setLang] = useState<Lang>("pt");
  const t = SITE_CONTENT[lang];

  return (
    <div id="top" className="min-h-screen bg-white text-black">
      {/* Top Bar */}
      <header className="border-b border-black">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between px-6 py-4 md:px-12">
          <Link
            href="/"
            className="font-mono text-xs tracking-[0.12em] uppercase"
          >
            GUSTAVO ANTONIO
          </Link>

          <div className="flex items-center gap-6">
            <span className="hidden text-right font-mono text-[11px] leading-tight tracking-[0.08em] text-neutral-600 uppercase sm:block">
              {t.roleTop}
            </span>

            <button
              type="button"
              onClick={() => setLang(lang === "pt" ? "en" : "pt")}
              aria-label="Alternar idioma"
              className="flex items-center gap-2 border border-black px-3 py-1.5 font-mono text-xs uppercase transition-colors hover:bg-black hover:text-white"
            >
              <span>{lang.toUpperCase()}</span>
              <span className="text-[10px]">▾</span>
            </button>
          </div>
        </div>
      </header>

      {/* Split Hero */}
      <section className="border-b border-black">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 lg:grid-cols-12">
          {/* Left Column */}
          <div className="flex flex-col justify-between px-6 py-14 md:px-12 md:py-20 lg:col-span-6 lg:border-r lg:border-black">
            <div>
              <p className="font-mono text-xs tracking-[0.12em] text-neutral-500 uppercase">
                {t.profileTag}
              </p>

              <h1 className="mt-16 font-sans text-6xl font-medium tracking-[-0.04em] leading-[0.95] sm:text-7xl md:mt-24 md:text-[84px]">
                Gustavo
                <br />
                Antonio
              </h1>
            </div>

            <p className="mt-16 max-w-md font-serif text-lg leading-relaxed text-neutral-900 md:mt-28 md:text-xl">
              {t.intro}
            </p>
          </div>

          {/* Right Column: High-Contrast B&W Portrait */}
          <div className="relative flex min-h-[420px] flex-col justify-end bg-black text-white lg:col-span-6 lg:min-h-[640px]">
            {/* Substitua /public/ pela sua foto em preto e branco */}
            <Image
              src={portraitImg}
              alt="Gustavo Antonio"
              fill
              priority
              className="object-cover grayscale contrast-125 opacity-90"
            />
            <div className="relative z-10 flex items-center justify-between bg-gradient-to-t from-black/90 via-black/40 to-transparent px-6 py-4 font-mono text-[11px] tracking-[0.12em] uppercase">
              <span>GUSTAVO ANTONIO</span>
              <span className="text-neutral-400">0001 / B&amp;W</span>
            </div>
          </div>
        </div>
      </section>

      {/* 01 / ABOUT */}
      <section className="border-b border-black">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-10 px-6 py-20 md:px-12 md:py-28 lg:grid-cols-12">
          <div className="lg:col-span-3">
            <span className="font-mono text-xs tracking-[0.12em] text-neutral-500 uppercase">
              {t.aboutIndex}
            </span>
          </div>

          <div className="lg:col-span-9">
            <h2 className="max-w-xl font-serif text-4xl leading-[1.05] tracking-[-0.02em] sm:text-5xl md:text-6xl">
              {t.aboutTitle}
            </h2>

            <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 md:gap-12">
              <p className="max-w-md text-sm leading-relaxed text-neutral-800 md:text-base">
                {t.aboutCol1}
              </p>
              <p className="max-w-md text-sm leading-relaxed text-neutral-800 md:text-base">
                {t.aboutCol2}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 02 / SYSTEMS & PRODUCTS */}
      <section className="border-b border-black">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-10 px-6 pt-20 pb-8 md:px-12 md:pt-28 lg:grid-cols-12">
          <div className="lg:col-span-3">
            <span className="font-mono text-xs tracking-[0.12em] text-neutral-500 uppercase">
              {t.projectsIndex}
            </span>
          </div>

          <div className="lg:col-span-9">
            <h2 className="font-serif text-4xl leading-[1.05] tracking-[-0.02em] sm:text-5xl md:text-6xl">
              {t.projectsTitle}
            </h2>
          </div>
        </div>

        {/* Full-bleed horizontal rows */}
        <div className="mt-8 border-t border-black">
          {PROJECTS.map((project) => (
            <Link
              key={project.slug}
              href={`/work/${project.slug}`}
              className="group block border-b border-black transition-colors hover:bg-neutral-50"
            >
              <div className="mx-auto grid max-w-[1440px] grid-cols-1 items-center gap-4 px-6 py-9 md:px-12 lg:grid-cols-12">
                <div className="lg:col-span-3">
                  <span className="font-mono text-xs tracking-[0.1em] text-neutral-500 uppercase">
                    {project.category[lang]}
                  </span>
                </div>

                <div className="lg:col-span-4">
                  <h3 className="font-serif text-2xl tracking-[-0.01em] sm:text-3xl">
                    {project.title}
                  </h3>
                </div>

                <div className="lg:col-span-4">
                  <p className="max-w-sm text-sm leading-relaxed text-neutral-700">
                    {project.summary[lang]}
                  </p>
                </div>

                <div className="flex justify-end lg:col-span-1">
                  <span className="font-mono text-base transition-transform duration-200 group-hover:translate-x-1.5">
                    →
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 03 / PRESENCE */}
      <section className="border-b border-black">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-10 px-6 py-20 md:px-12 md:py-28 lg:grid-cols-12">
          <div className="lg:col-span-3">
            <span className="font-mono text-xs tracking-[0.12em] text-neutral-500 uppercase">
              {t.presenceIndex}
            </span>
          </div>

          <div className="lg:col-span-5">
            <h2 className="font-serif text-4xl leading-[1.05] tracking-[-0.02em] sm:text-5xl">
              {t.presenceTitle}
            </h2>

            <div className="mt-12 space-y-8">
              <div className="border-b border-neutral-200 pb-8">
                <p className="font-mono text-xs tracking-[0.1em] text-neutral-500 uppercase">
                  {t.eventsLabel}
                </p>
                <p className="mt-3 max-w-md text-sm leading-relaxed text-neutral-800">
                  {t.eventsText}
                </p>
              </div>

              <div>
                <p className="font-mono text-xs tracking-[0.1em] text-neutral-500 uppercase">
                  {t.talksLabel}
                </p>
                <p className="mt-3 max-w-md text-sm leading-relaxed text-neutral-800">
                  {t.talksText}
                </p>
              </div>
            </div>
          </div>

          {/* Boxed Contact CTA */}
          <div className="flex items-center lg:col-span-4 lg:justify-end">
            <div className="w-full max-w-sm border border-black p-8">
              <p className="font-serif text-2xl leading-snug">
                {t.contactHeadline}
              </p>

              <div className="mt-6 flex flex-col gap-2 font-mono text-xs tracking-[0.06em] uppercase">
                <a
                  href="https://github.com/gus-ant"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 hover:underline"
                >
                  <span>{t.contactAction}</span>
                  <span>↗</span>
                </a>
                <a
                  href="https://huggingface.co/gustant1"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 text-neutral-600 hover:text-black hover:underline"
                >
                  <span>HUGGINGFACE.CO/GUSTANT1</span>
                  <span>↗</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer>
        <div className="mx-auto flex max-w-[1440px] items-center justify-between px-6 py-5 font-mono text-[11px] tracking-[0.1em] uppercase md:px-12">
          <span className="text-neutral-500">© 2026 GUSTAVO ANTONIO</span>
          <a href="#top" className="underline underline-offset-4">
            {t.backToTop}
          </a>
        </div>
      </footer>
    </div>
  );
}
