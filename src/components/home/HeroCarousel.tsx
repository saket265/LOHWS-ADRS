'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Heart, ChevronLeft, ChevronRight, BookOpen, Stethoscope, Users } from 'lucide-react';

interface Slide {
  id: number;
  chip: string;
  titlePrefix: string;
  titleHighlight: string;
  description: string;
  quote?: string;
  primaryBtn: { text: string; href: string };
  secondaryBtn: { text: string; href: string };
  bgImage: string;
}

const slides: Slide[] = [
  {
    id: 1,
    chip: 'Serving Jabalpur since 2016 · 100% Volunteer-run',
    titlePrefix: 'We Serve ',
    titleHighlight: 'Humanity',
    description: 'Lohws is a volunteer-run NGO founded in Jabalpur, giving underprivileged children free education, healthcare and a brighter future.',
    quote: '“No religion is higher than humanity.”',
    primaryBtn: { text: 'Donate Now', href: '#donate' },
    secondaryBtn: { text: 'Join as a Volunteer', href: '#volunteer' },
    bgImage: 'https://lohws.netlify.app/images/field/hero.jpg'
  },
  {
    id: 2,
    chip: 'Education',
    titlePrefix: 'Free Education for ',
    titleHighlight: 'Every Child',
    description: 'Teaching, mentoring and school-kit distribution for children from slums, villages and orphanages.',
    primaryBtn: { text: 'See our programs', href: '#programs' },
    secondaryBtn: { text: 'Sponsor a school kit', href: '#donate' },
    bgImage: 'https://lohws.netlify.app/images/field/edu1.jpg'
  },
  {
    id: 3,
    chip: 'Healthcare',
    titlePrefix: 'Health Camps & ',
    titleHighlight: 'Blood-Donation Drives',
    description: 'Health awareness, check-up camps, blood-donation drives and basic care for people who need it most.',
    primaryBtn: { text: 'Join a drive', href: '#volunteer' },
    secondaryBtn: { text: 'Donate', href: '#donate' },
    bgImage: 'https://lohws.netlify.app/images/field/health1.jpg'
  }
];

export default function HeroCarousel() {
  const [current, setCurrent] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 6500);
    return () => clearInterval(interval);
  }, [isPaused]);

  const prevSlide = () => {
    setCurrent((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const nextSlide = () => {
    setCurrent((prev) => (prev + 1) % slides.length);
  };

  return (
    <div className="relative">
      {/* HERO SLIDER SECTION */}
      <section
        id="home"
        aria-label="Highlights"
        className="relative text-white overflow-hidden min-h-[580px] md:min-h-[640px] flex items-center"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        {slides.map((slide, index) => {
          const isActive = index === current;
          return (
            <article
              key={slide.id}
              className={`absolute inset-0 flex items-center transition-opacity duration-1000 ${
                isActive ? 'opacity-100 visible z-10' : 'opacity-0 invisible z-0'
              }`}
              style={{
                background: `linear-gradient(105deg, rgba(20, 12, 8, 0.92) 0%, rgba(20, 12, 8, 0.55) 100%), url('${slide.bgImage}') center/cover no-repeat, linear-gradient(120deg, #7c2d12, #e8562a)`
              }}
            >
              <div className="container-custom py-16 md:py-24 max-w-3xl space-y-4">
                {/* Chip */}
                <div className="inline-block bg-white/15 border border-white/35 px-4 py-1.5 rounded-full text-xs font-medium text-amber-300 backdrop-blur-sm">
                  {slide.chip}
                </div>

                {/* Heading */}
                <h1 className="text-3xl sm:text-5xl md:text-6xl font-extrabold tracking-tight leading-[1.12]">
                  {slide.titlePrefix}
                  <span className="text-[#f5a623]">{slide.titleHighlight}</span>
                </h1>

                {/* Subtitle */}
                <p className="text-sm sm:text-base md:text-lg text-neutral-200 max-w-xl leading-relaxed">
                  {slide.description}
                </p>

                {/* Quote if present */}
                {slide.quote && (
                  <blockquote className="border-l-4 border-[#f5a623] pl-4 py-1 italic text-neutral-300 text-sm sm:text-base">
                    {slide.quote}
                  </blockquote>
                )}

                {/* Buttons */}
                <div className="flex flex-wrap items-center gap-3.5 pt-4">
                  <Link
                    href={slide.primaryBtn.href}
                    className="px-7 py-3 rounded-full text-sm font-bold bg-[#e8562a] hover:bg-[#c4411a] text-white shadow-lg shadow-[#e8562a]/35 transition-all transform hover:-translate-y-0.5 flex items-center gap-2"
                  >
                    <Heart className="w-4 h-4 fill-white" />
                    {slide.primaryBtn.text}
                  </Link>
                  <Link
                    href={slide.secondaryBtn.href}
                    className="px-6 py-3 rounded-full text-sm font-semibold border-2 border-white/70 hover:bg-white hover:text-[#1c120d] text-white backdrop-blur-sm transition-all"
                  >
                    {slide.secondaryBtn.text}
                  </Link>
                </div>
              </div>
            </article>
          );
        })}

        {/* Arrow Controls */}
        <button
          onClick={prevSlide}
          aria-label="Previous slide"
          className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/20 hover:bg-white/40 text-white text-2xl flex items-center justify-center backdrop-blur-sm transition-all z-20"
        >
          ‹
        </button>
        <button
          onClick={nextSlide}
          aria-label="Next slide"
          className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/20 hover:bg-white/40 text-white text-2xl flex items-center justify-center backdrop-blur-sm transition-all z-20"
        >
          ›
        </button>

        {/* Dot Indicators */}
        <div className="absolute bottom-16 md:bottom-20 left-1/2 -translate-x-1/2 flex items-center gap-2 z-20">
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              aria-label={`Go to slide ${i + 1}`}
              className={`h-2.5 rounded-full transition-all duration-300 ${
                i === current ? 'w-8 bg-white' : 'w-2.5 bg-white/45 hover:bg-white/70'
              }`}
            />
          ))}
        </div>
      </section>

      {/* OVERLAPPING STATS BAR (Matches mockup.html) */}
      <div className="relative z-30 -mt-10 md:-mt-12 container-custom">
        <div className="bg-white rounded-2xl shadow-xl border border-[#f1dfd4] grid grid-cols-2 md:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-[#f1dfd4] py-5 px-4 text-center">
          <div className="p-3">
            <b className="text-2xl sm:text-3xl font-extrabold text-[#e8562a] block leading-tight">
              10+
            </b>
            <span className="text-xs sm:text-sm text-neutral-500 font-medium">
              Years of service
            </span>
          </div>
          <div className="p-3">
            <b className="text-2xl sm:text-3xl font-extrabold text-[#e8562a] block leading-tight">
              1000s
            </b>
            <span className="text-xs sm:text-sm text-neutral-500 font-medium">
              Children helped
            </span>
          </div>
          <div className="p-3">
            <b className="text-2xl sm:text-3xl font-extrabold text-[#e8562a] block leading-tight">
              100%
            </b>
            <span className="text-xs sm:text-sm text-neutral-500 font-medium">
              Volunteer-run
            </span>
          </div>
          <div className="p-3">
            <b className="text-2xl sm:text-3xl font-extrabold text-[#e8562a] block leading-tight">
              0%
            </b>
            <span className="text-xs sm:text-sm text-neutral-500 font-medium">
              Govt funds
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
