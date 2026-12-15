"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, Droplets, Globe } from "lucide-react";
import { CountryFlag } from "@/components/ui/CountryFlag";
import { cn } from "@/lib/utils";

interface OriginHub {
  code: "CH" | "CA" | "FR" | "AU";
  country: string;
  city: string;
  specialty: string;
  ingredientHighlight: string;
  description: string;
  tags: string[];
  imageUrl: string;
  pin: { x: number; y: number };
  labelOffset: { dx: number; dy: number; anchor: "start" | "middle" | "end" };
}

const ORIGIN_HUBS: OriginHub[] = [
  {
    code: "FR",
    country: "France",
    city: "Grasse, France",
    specialty: "Grasse Haute Parfumerie",
    ingredientHighlight: "Natural Rose & Jasmine Absolutes",
    description:
      "Partnering directly with heritage Grasse extraction houses, we source luminous Centifolia rose, nocturnal jasmine sambac, and iris butter for unmistakable floral depth.",
    tags: ["Centifolia Rose", "Jasmine Absolute", "Iris Butter"],
    imageUrl:
      "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=900&q=85",
    pin: { x: 506.1, y: 112.5 },
    labelOffset: { dx: -12, dy: 4, anchor: "end" },
  },
  {
    code: "CH",
    country: "Switzerland",
    city: "Geneva, Switzerland",
    specialty: "Precision Aroma Chemistry",
    ingredientHighlight: "IFRA-Certified Fine Molecules",
    description:
      "Swiss molecular perfumery labs refine ultra-pure aroma compounds and strict IFRA safety standards—giving every REDWAN 50 ml bottle crisp projection and 12+ hour longevity.",
    tags: ["Molecular Purity", "IFRA Compliant", "12+ Hr Longevity"],
    imageUrl:
      "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=900&q=85",
    pin: { x: 522.9, y: 110.6 },
    labelOffset: { dx: 10, dy: -12, anchor: "start" },
  },
  {
    code: "CA",
    country: "Canada",
    city: "Toronto, Canada",
    specialty: "Cold-Maceration & Packaging R&D",
    ingredientHighlight: "Small-Batch Thermal Stability",
    description:
      "Advanced cold-maceration research and heavy-flint glass engineering ensure our fragrances stay crystal-clear and true to note across every climate worldwide.",
    tags: ["Cold Maceration", "Heavy-Flint Glass", "Global Export"],
    imageUrl:
      "https://images.unsplash.com/photo-1517935706615-2717063c2225?auto=format&fit=crop&w=900&q=85",
    pin: { x: 231.1, y: 81.3 },
    labelOffset: { dx: 0, dy: -14, anchor: "middle" },
  },
  {
    code: "AU",
    country: "Australia",
    city: "Perth, Australia",
    specialty: "Rare Botanical Distillations",
    ingredientHighlight: "Ethical Australian Sandalwood",
    description:
      "Ethically cultivated Australian sandalwood, crisp eucalyptus, and vibrant native citrus oils create the creamy, velvety dry-down that defines REDWAN's signature trail.",
    tags: ["Australian Sandalwood", "Native Citrus", "Traceable Oils"],
    imageUrl:
      "https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?auto=format&fit=crop&w=900&q=85",
    pin: { x: 871.6, y: 337.1 },
    labelOffset: { dx: 0, dy: -14, anchor: "middle" },
  },
];

// Central REDWAN hub node (India)
const REDWAN_NODE = { x: 719.3, y: 193.0 };

export function InternationalExpertiseSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % ORIGIN_HUBS.length);
    }, 5500);
    return () => clearInterval(timer);
  }, [paused]);

  const active = ORIGIN_HUBS[activeIndex];

  function selectHub(idx: number) {
    setActiveIndex(idx);
    setPaused(true);
  }

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#040E21] via-[#071838] to-[#0A2254] text-white">
      {/* Ambient Royal Blue & Gold Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-[#1644B8]/25 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 bottom-0 h-80 w-80 rounded-full bg-[#D8B282]/12 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-22 space-y-10">
        {/* Top Header + Interactive World Map */}
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-5 space-y-4">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#D8B282]/35 bg-[#D8B282]/10 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.24em] text-[#EBD2AF]">
              <Globe className="h-3.5 w-3.5 text-[#D8B282]" />
              GLOBAL SOURCING ATLAS
            </div>
            <h2 className="font-serif text-3xl sm:text-5xl font-semibold leading-tight text-white">
              International Expertise,{" "}
              <span className="text-[#EBD2AF]">Bottled for You.</span>
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-[#B9CAE4]">
              Every REDWAN fragrance unites rare natural absolutes, Swiss
              molecular precision, and international R&amp;D across four global
              perfumery capitals.
            </p>
          </div>

          {/* Exact Natural Earth Geographic World Map + Interactive Pins */}
          <div className="lg:col-span-7">
            <div className="relative overflow-hidden rounded-2xl border border-white/12 bg-[#06132B]/80 p-3 sm:p-4 backdrop-blur-xs">
              <div className="relative w-full aspect-[1000/440]">
                <img
                  src="/images/world-map.svg"
                  alt="World Map"
                  className="pointer-events-none absolute inset-0 h-full w-full select-none object-contain"
                />
                <svg
                  viewBox="0 0 1000 440"
                  className="relative z-10 h-full w-full"
                  role="img"
                  aria-label="Global fragrance sourcing map connecting Canada, France, Switzerland, and Australia to REDWAN"
                >
                  <defs>
                    <radialGradient id="pinGlow" cx="50%" cy="50%" r="50%">
                      <stop offset="0%" stopColor="#EBD2AF" stopOpacity="0.95" />
                      <stop offset="100%" stopColor="#D8B282" stopOpacity="0" />
                    </radialGradient>
                    <linearGradient id="arcGold" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#D8B282" stopOpacity="0.35" />
                      <stop offset="50%" stopColor="#EBD2AF" stopOpacity="1" />
                      <stop offset="100%" stopColor="#D8B282" stopOpacity="0.45" />
                    </linearGradient>
                  </defs>

                  {/* Golden Sourcing Arcs from each Country to REDWAN */}
                  {ORIGIN_HUBS.map((hub, idx) => {
                    const isActive = idx === activeIndex;
                    const midX = (hub.pin.x + REDWAN_NODE.x) / 2;
                    const midY = Math.min(hub.pin.y, REDWAN_NODE.y) - 58;
                    return (
                      <path
                        key={hub.code}
                        d={`M ${hub.pin.x} ${hub.pin.y} Q ${midX} ${midY} ${REDWAN_NODE.x} ${REDWAN_NODE.y}`}
                        fill="none"
                        stroke={isActive ? "url(#arcGold)" : "rgba(216, 178, 130, 0.25)"}
                        strokeWidth={isActive ? 2.5 : 1.1}
                        strokeDasharray={isActive ? "none" : "4 4"}
                        className="transition-all duration-500"
                      />
                    );
                  })}

                  {/* Central REDWAN House Node */}
                  <g>
                    <circle cx={REDWAN_NODE.x} cy={REDWAN_NODE.y} r="20" fill="url(#pinGlow)" />
                    <circle
                      cx={REDWAN_NODE.x}
                      cy={REDWAN_NODE.y}
                      r="5.5"
                      fill="#0B2E8A"
                      stroke="#EBD2AF"
                      strokeWidth="2"
                    />
                    <text
                      x={REDWAN_NODE.x}
                      y={REDWAN_NODE.y + 22}
                      textAnchor="middle"
                      fill="#EBD2AF"
                      fontSize="11"
                      fontWeight="700"
                      letterSpacing="2"
                    >
                      REDWAN
                    </text>
                  </g>

                  {/* Clickable Country Pins (zero overlapping labels) */}
                  {ORIGIN_HUBS.map((hub, idx) => {
                    const isActive = idx === activeIndex;
                    return (
                      <g
                        key={hub.code}
                        onClick={() => selectHub(idx)}
                        className="cursor-pointer"
                      >
                        {isActive && (
                          <circle
                            cx={hub.pin.x}
                            cy={hub.pin.y}
                            r="24"
                            fill="url(#pinGlow)"
                            className="animate-pulse"
                          />
                        )}
                        <circle
                          cx={hub.pin.x}
                          cy={hub.pin.y}
                          r={isActive ? 6.5 : 4.5}
                          fill={isActive ? "#EBD2AF" : "#FFFFFF"}
                          stroke="#06132B"
                          strokeWidth="2"
                        />
                        <text
                          x={hub.pin.x + hub.labelOffset.dx}
                          y={hub.pin.y + hub.labelOffset.dy}
                          textAnchor={hub.labelOffset.anchor}
                          fill={isActive ? "#EBD2AF" : "#D6E1F2"}
                          fontSize={isActive ? "13" : "11"}
                          fontWeight={isActive ? "700" : "600"}
                        >
                          {hub.country}
                        </text>
                      </g>
                    );
                  })}
                </svg>
              </div>
            </div>
          </div>
        </div>

        {/* 4 Interactive SVG Flag Selector Pills */}
        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 sm:gap-3.5">
          {ORIGIN_HUBS.map((hub, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={hub.code}
                type="button"
                onClick={() => selectHub(idx)}
                className={cn(
                  "flex items-center gap-3 rounded-2xl border px-3.5 py-3 sm:px-4 sm:py-3.5 text-left transition-all duration-200 cursor-pointer",
                  isActive
                    ? "border-[#D8B282] bg-[#0B2E8A] text-white shadow-lg shadow-[#0B2E8A]/40"
                    : "border-white/12 bg-white/5 text-[#C8D4E8] hover:border-white/30 hover:bg-white/10"
                )}
              >
                <CountryFlag code={hub.code} className="h-4 w-6 shrink-0" />
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-white">
                    {hub.country}
                  </p>
                  <p
                    className={cn(
                      "truncate text-[11px]",
                      isActive ? "text-[#EBD2AF]" : "text-[#8FA4C7]"
                    )}
                  >
                    {hub.specialty}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Cinematic Spotlight Card */}
        <div className="overflow-hidden rounded-3xl border border-white/15 bg-[#081A3D]/90 shadow-2xl shadow-black/35 backdrop-blur-md">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
            {/* Landmark Visual */}
            <div className="lg:col-span-5 relative min-h-[240px] sm:min-h-[300px] overflow-hidden bg-[#06132B]">
              <img
                key={active.code}
                src={active.imageUrl}
                alt={`${active.city} — ${active.specialty}`}
                className="h-full w-full object-cover transition-all duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#06132B]/85 via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-[#081A3D]/60" />
              <div className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-full border border-white/25 bg-[#06132B]/80 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur-md">
                <CountryFlag code={active.code} className="h-3.5 w-5" />
                <span>{active.city}</span>
              </div>
            </div>

            {/* Perfume Connection Story */}
            <div className="lg:col-span-7 flex flex-col justify-between p-6 sm:p-8 lg:p-10 space-y-6">
              <div className="space-y-4">
                <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-[#D8B282]">
                  <Droplets className="h-4 w-4" />
                  INSIDE EVERY REDWAN BOTTLE · {active.ingredientHighlight}
                </div>

                <h3 className="font-serif text-2xl sm:text-4xl font-semibold text-white leading-tight">
                  {active.country} — {active.specialty}
                </h3>

                <p className="text-sm sm:text-base leading-relaxed text-[#C8D4E8]">
                  {active.description}
                </p>

                <div className="flex flex-wrap gap-2 pt-1">
                  {active.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-[#D8B282]/35 bg-[#D8B282]/10 px-3 py-1 text-xs font-medium text-[#EBD2AF]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-white/10 pt-5">
                <Link
                  href="/about"
                  className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-[#D8B282] px-6 py-2.5 text-xs sm:text-sm font-semibold text-[#06132B] hover:bg-[#CAA06C] transition-all active:scale-[0.98]"
                >
                  Discover Our Global Craft
                  <ArrowRight className="h-4 w-4" />
                </Link>

                <div className="flex items-center justify-center gap-2">
                  {ORIGIN_HUBS.map((hub, idx) => (
                    <button
                      key={hub.code}
                      type="button"
                      onClick={() => selectHub(idx)}
                      aria-label={`View ${hub.country}`}
                      className={cn(
                        "h-2 rounded-full transition-all cursor-pointer",
                        idx === activeIndex
                          ? "w-7 bg-[#D8B282]"
                          : "w-2 bg-white/25 hover:bg-white/50"
                      )}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
