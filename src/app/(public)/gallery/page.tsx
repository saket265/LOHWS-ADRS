'use client';

import { useState } from 'react';
import Topbar from '@/components/layout/Topbar';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import { Camera, X, ZoomIn } from 'lucide-react';

export default function GalleryPage() {
  const [filter, setFilter] = useState('ALL');
  const [activePhoto, setActivePhoto] = useState<string | null>(null);

  const photos = [
    { id: 1, title: 'Evening Free Coaching Class in Ranjhi', category: 'EDUCATION' },
    { id: 2, title: 'Winter Blanket Distribution at Jabalpur Railway Station', category: 'WINTER_RELIEF' },
    { id: 3, title: 'Medical Camp & Free Health Checkup in Adhartal Basti', category: 'HEALTH' },
    { id: 4, title: 'Notebooks, Geometry Boxes & School Bags Distribution', category: 'EDUCATION' },
    { id: 5, title: 'Food Rations & Warm Clothes Handover to Slum Families', category: 'WINTER_RELIEF' },
    { id: 6, title: 'Volunteer Blood Donation Camp at District Hospital', category: 'HEALTH' },
    { id: 7, title: 'Volunteer Training & Area Coordinators Meeting', category: 'COMMUNITY' },
    { id: 8, title: 'Children Drawing & Cultural Activity Session', category: 'EDUCATION' },
  ];

  const filtered = filter === 'ALL' ? photos : photos.filter((p) => p.category === filter);

  return (
    <div className="min-h-screen flex flex-col bg-[#ffffff] text-[#1f2937]">
      <Topbar />
      <Header />

      <section className="bg-gradient-to-r from-[#1c120d] to-[#3b1d10] text-white py-16 px-4">
        <div className="container-custom max-w-4xl text-center space-y-4">
          <span className="text-xs font-bold uppercase tracking-wider text-accent-amber">
            VERIFIED PHOTOGRAPHS
          </span>
          <h1 className="text-3xl md:text-5xl font-bold font-heading">
            LOHWS Field Activity Gallery
          </h1>
          <p className="text-neutral-300 text-sm md:text-base max-w-2xl mx-auto">
            High-resolution documentary photographs of our coaching classes, night blanket distributions, and emergency healthcare drives in Jabalpur.
          </p>
        </div>
      </section>

      <main className="container-custom py-14 max-w-6xl space-y-10 flex-1">
        {/* Filter Pills */}
        <div className="flex flex-wrap justify-center gap-2 text-xs font-semibold">
          {['ALL', 'EDUCATION', 'WINTER_RELIEF', 'HEALTH', 'COMMUNITY'].map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-4 py-2 rounded-full border transition ${
                filter === cat
                  ? 'bg-brand text-white border-brand shadow-sm'
                  : 'bg-white text-neutral-600 border-neutral-200 hover:border-brand'
              }`}
            >
              {cat === 'ALL' ? 'All Photographs' : cat.replace('_', ' ')}
            </button>
          ))}
        </div>

        {/* Photos Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filtered.map((item) => (
            <div
              key={item.id}
              onClick={() => setActivePhoto(item.title)}
              className="group relative rounded-2xl overflow-hidden bg-gradient-to-br from-orange-200 via-amber-100 to-teal-100 aspect-square flex items-end p-5 cursor-pointer shadow-sm hover:shadow-hover transition border border-orange-200"
            >
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/60 transition flex items-center justify-center opacity-0 group-hover:opacity-100">
                <ZoomIn className="w-8 h-8 text-white drop-shadow" />
              </div>
              <div className="relative z-10 space-y-1">
                <span className="text-[9px] uppercase font-bold tracking-wider px-2 py-0.5 rounded bg-black/50 text-white backdrop-blur">
                  {item.category.replace('_', ' ')}
                </span>
                <h4 className="text-xs font-bold text-white drop-shadow-md leading-tight">
                  {item.title}
                </h4>
              </div>
            </div>
          ))}
        </div>

        {/* Modal Lightbox */}
        {activePhoto && (
          <div
            onClick={() => setActivePhoto(null)}
            className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="bg-neutral-900 border border-neutral-700 text-white rounded-3xl p-6 max-w-xl w-full text-center space-y-4 relative"
            >
              <button
                onClick={() => setActivePhoto(null)}
                className="absolute top-4 right-4 text-neutral-400 hover:text-white"
              >
                <X className="w-6 h-6" />
              </button>

              <div className="w-full aspect-video rounded-2xl bg-gradient-to-br from-orange-400 to-amber-600 flex items-center justify-center">
                <Camera className="w-16 h-16 text-white/50" />
              </div>

              <div>
                <h3 className="font-bold text-base text-white">{activePhoto}</h3>
                <p className="text-xs text-neutral-400 mt-1">Light of Human Welfare Society • Jabalpur Field Work</p>
              </div>
            </div>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
