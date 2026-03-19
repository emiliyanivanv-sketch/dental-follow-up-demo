"use client";

import { GlowingEffect } from "@/components/ui/glowing-effect";

const cards = [
  {
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
          d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
      </svg>
    ),
    title: "Missed Calls Cost Thousands",
    description: "15–20% of patients never show up. Every missed follow-up is money walking out the door.",
    color: "#ef4444",
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
          d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    title: "Staff Too Busy for Follow-Ups",
    description: "Your receptionist is juggling check-ins, calls, and paperwork. Follow-ups fall through the cracks.",
    color: "#f59e0b",
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
          d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
    title: "Patients Forget to Book",
    description: "They inquire, get distracted, and never come back. Without a reminder system, you lose them silently.",
    color: "#8b5cf6",
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
          d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
      </svg>
    ),
    title: "40–60% More Bookings",
    description: "Clinics using automated follow-up see dramatically higher conversion from inquiry to appointment.",
    color: "#10b981",
  },
];

export default function PainCards() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
      {cards.map((card) => (
        <div
          key={card.title}
          className="relative rounded-2xl p-6 border border-white/10 overflow-hidden"
          style={{ background: "rgba(255,255,255,0.04)" }}
        >
          <GlowingEffect
            disabled={false}
            spread={30}
            proximity={60}
            inactiveZone={0.1}
            borderWidth={1.5}
          />
          <div
            className="w-14 h-14 rounded-xl flex items-center justify-center mb-4"
            style={{ background: `${card.color}18`, color: card.color, border: `1px solid ${card.color}30` }}
          >
            {card.icon}
          </div>
          <h3 className="text-xl font-bold text-white mb-2">{card.title}</h3>
          <p className="text-slate-400 leading-relaxed">{card.description}</p>
        </div>
      ))}
    </div>
  );
}
