'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  Users,
  MapPin,
  Package,
  Truck,
  CheckCircle2,
  Camera,
  ArrowLeft,
} from 'lucide-react';

export default function FieldOpsPage() {
  const [activeArea, setActiveArea] = useState<string>('All');

  const inspections = [
    {
      id: 'LOHWS-REQ-2026-0842',
      name: 'Sunita Bai (Family of 4)',
      area: 'Ranjhi',
      landmark: 'Near Ranjhi Bus Stand, opposite Primary School',
      assistance: '2 Thermal Blankets, 2 School Kits',
      urgency: 'HIGH',
      status: 'ASSIGNED',
    },
    {
      id: 'LOHWS-REQ-2026-0843',
      name: 'Mohan Lal (Elderly Patient)',
      area: 'Adhartal',
      landmark: 'Behind Adhartal Mandir, lane 3',
      assistance: 'Emergency Medication & Ration Kit',
      urgency: 'MEDIUM',
      status: 'VISIT_SCHEDULED',
    },
    {
      id: 'LOHWS-REQ-2026-0844',
      name: 'Deepak Patel (Student)',
      area: 'Garha',
      landmark: 'Near Sharda Devi Mandir',
      assistance: 'College Exam Fee Receipt Verification',
      urgency: 'HIGH',
      status: 'VERIFICATION_PENDING',
    },
  ];

  const warehouseInventory = [
    { item: 'Double Fleece Winter Blankets', count: 1250, location: 'Jabalpur Main Depot' },
    { item: 'Elementary School Bags & Kits', count: 320, location: 'Ranjhi Coaching Center' },
    { item: 'Emergency Dry Grocery Kits (10kg)', count: 140, location: 'Jabalpur Main Depot' },
  ];

  const filtered =
    activeArea === 'All' ? inspections : inspections.filter((i) => i.area === activeArea);

  return (
    <div className="min-h-screen bg-neutral-100 flex flex-col font-sans">
      <header className="bg-teal-900 text-white px-6 py-4 flex items-center justify-between shadow-sm">
        <div className="flex items-center gap-4">
          <Link href="/" className="text-xs text-teal-300 hover:text-white flex items-center gap-1 transition">
            <ArrowLeft className="w-4 h-4" /> Public Website
          </Link>
          <span className="text-teal-700">|</span>
          <div className="flex items-center gap-2">
            <Users className="w-5 h-5 text-teal-300" />
            <h1 className="font-bold text-base tracking-wide">
              LOHWS NGO Field Team Operations
            </h1>
          </div>
        </div>
        <div className="text-xs text-teal-200">
          Chapter: <b className="text-white">Jabalpur Central</b>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-6 py-8 flex-1 space-y-8 w-full">
        {/* Warehouse Live Stock Strip */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-neutral-200 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 font-bold text-sm text-[#1c120d]">
              <Package className="w-4 h-4 text-teal-700" />
              Warehouse Physical Goods & Stock Ledger
            </div>
            <span className="text-xs text-neutral-400">Live inventory count</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {warehouseInventory.map((w, idx) => (
              <div key={idx} className="p-4 rounded-xl bg-teal-50/60 border border-teal-100">
                <span className="text-xs text-neutral-600 block">{w.item}</span>
                <b className="text-2xl font-bold text-teal-900 block mt-1">{w.count.toLocaleString()}</b>
                <span className="text-[11px] text-teal-700">{w.location}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Field Inspection Queue */}
        <div className="space-y-4">
          <div className="flex flex-wrap justify-between items-center gap-4">
            <div>
              <h2 className="text-lg font-bold text-[#1c120d]">
                Ground Inspection Queue (In-Person Verification)
              </h2>
              <p className="text-xs text-neutral-500">
                Assigned home and school visits across Jabalpur wards.
              </p>
            </div>

            {/* Area filter */}
            <div className="flex gap-1.5 text-xs font-semibold">
              {['All', 'Ranjhi', 'Adhartal', 'Garha'].map((a) => (
                <button
                  key={a}
                  onClick={() => setActiveArea(a)}
                  className={`px-3 py-1.5 rounded-lg border transition ${
                    activeArea === a
                      ? 'bg-teal-700 text-white border-teal-700'
                      : 'bg-white text-neutral-600 border-neutral-300 hover:border-teal-700'
                  }`}
                >
                  {a}
                </button>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-sm border border-neutral-200 divide-y divide-neutral-100">
            {filtered.map((item) => (
              <div key={item.id} className="p-6 flex flex-wrap justify-between items-center gap-4">
                <div className="space-y-1 max-w-xl">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-mono font-bold text-teal-800">{item.id}</span>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-teal-100 text-teal-800">
                      {item.area}
                    </span>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-red-100 text-red-800">
                      {item.urgency}
                    </span>
                  </div>

                  <h3 className="font-bold text-base text-[#1c120d]">{item.name}</h3>

                  <div className="flex items-center gap-1 text-xs text-neutral-600">
                    <MapPin className="w-3.5 h-3.5 text-brand shrink-0" />
                    <span><b>Landmark:</b> {item.landmark}</span>
                  </div>

                  <div className="text-xs text-neutral-500">
                    <b>Requested Aid:</b> {item.assistance}
                  </div>
                </div>

                {/* Verification Action */}
                <div className="flex items-center gap-2">
                  <button
                    onClick={() =>
                      alert(`Opening Geotagged Visit Camera & Verification Form for ${item.id}`)
                    }
                    className="btn-teal px-4 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 shadow-sm"
                  >
                    <Camera className="w-3.5 h-3.5" />
                    Conduct Home Visit
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
