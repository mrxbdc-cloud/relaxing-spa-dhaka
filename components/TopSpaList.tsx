"use client";

import { useState } from "react";
import Link from "next/link";
import {
  CheckCircle2,
  Clock,
  ExternalLink,
  MapPin,
  MessageSquare,
  Minus,
  Plus,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { getWhatsAppUrl } from "@/lib/utils";

export interface SpaEntry {
  rank: number;
  name: string;
  area: string;
  address: string;
  bestFor: string;
  servicesSummary: string;
  priceSummary: string;
  hours: string;
  website: string;
  anchorText: string;
  isOwnSpa?: boolean;
  highlights: string[];
  descriptionParagraphs: string[];
}

export interface GuideFaq {
  id: string;
  question: string;
  answer: string;
}

interface TopSpaListProps {
  spas: SpaEntry[];
  faqs: GuideFaq[];
}

export default function TopSpaList({ spas, faqs }: TopSpaListProps) {
  const [openFaqId, setOpenFaqId] = useState<string | null>(faqs[0]?.id ?? null);

  const toggleFaq = (id: string) => {
    setOpenFaqId((prev) => (prev === id ? null : id));
  };

  return (
    <div className="bg-[#0B0B0B] text-[#F5F1E8]">
      {/* Intro, Quick Answer & Disclosure */}
      <section className="py-16 md:py-20 border-b border-[#C9A45C]/20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          {/* Editorial Disclosure */}
          <div className="p-4 sm:p-5 bg-[#151515] border border-[#C9A45C]/30 rounded-sm flex items-start gap-3">
            <ShieldCheck className="w-5 h-5 text-[#C9A45C] shrink-0 mt-0.5" />
            <p className="text-xs sm:text-sm text-[#A8A8A8] font-light leading-relaxed">
              <strong className="text-[#F5F1E8] font-medium">Editorial Disclosure:</strong>{" "}
              Relaxing Spa Dhaka is one of the spas listed. All details for the other centers in
              this guide are compiled strictly from publicly published information on their official
              websites; any unverified or unlisted figure is marked as &ldquo;Not published.&rdquo;
            </p>
          </div>

          {/* Intro Prose */}
          <div className="space-y-4">
            <span className="text-[11px] tracking-[0.35em] text-[#C9A45C] uppercase font-semibold block">
              2026 DHAKA WELLNESS OVERVIEW
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-normal text-[#F5F1E8]">
              Navigating Professional Spa &amp; Massage Centers in Dhaka
            </h2>
            <p className="text-sm sm:text-base text-[#A8A8A8] font-light leading-relaxed">
              Dhaka&apos;s pace—from long commutes along Airport Road and Kemal Ataturk Avenue to
              back-to-back corporate schedules in Gulshan and Banani—has made structured wellness
              care an essential part of urban life. Whether you are seeking traditional Thai
              stretching to relieve desk-related posture stiffness, warm herbal oil therapy for
              deeper sleep, or a quiet couple&apos;s suite away from city noise, choosing a
              reputable center matters.
            </p>
            <p className="text-sm sm:text-base text-[#A8A8A8] font-light leading-relaxed">
              This 2026 guide compares five established spa centers operating across Banani and
              Gulshan. Instead of relying on vague marketing claims, we focus on verifiable
              location details, published service menus, transparent starting rates, and stated
              operating hours so you can book with clarity and confidence.
            </p>
          </div>

          {/* Quick Answer Box */}
          <div className="p-6 sm:p-8 bg-[#151515] border border-[#C9A45C]/40 rounded-sm">
            <div className="flex items-center gap-2 mb-4">
              <Sparkles className="w-4 h-4 text-[#C9A45C]" />
              <span className="text-[11px] tracking-[0.25em] text-[#C9A45C] uppercase font-semibold">
                QUICK ANSWER: TOP 5 SPAS IN DHAKA (2026)
              </span>
            </div>
            <p className="text-sm text-[#A8A8A8] font-light leading-relaxed mb-5">
              For guests seeking a private, Thai-inspired wellness sanctuary in Dhaka&apos;s
              diplomatic and commercial belt, <strong className="text-[#F5F1E8]">Relaxing Spa Dhaka</strong>{" "}
              (Banani) leads our 2026 list for transparent pricing, dedicated private suites, and
              daily 10:00 AM – 11:00 PM hours. Four Gulshan-based alternatives—Lux Thai Spa,
              Meditative Spa, Dhaka Spa Centre, and True Thai Spa—round out the top five depending
              on your preferred schedule and treatment style.
            </p>
            <ol className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm">
              {spas.map((spa) => (
                <li
                  key={spa.rank}
                  className="flex items-center justify-between gap-3 px-4 py-3 bg-[#0B0B0B] border border-white/10 rounded-sm"
                >
                  <div className="flex items-center gap-2.5">
                    <span className="text-[#C9A45C] font-serif text-base font-semibold">
                      #{spa.rank}
                    </span>
                    <a
                      href={`#spa-${spa.rank}`}
                      className="text-[#F5F1E8] hover:text-[#C9A45C] transition-colors font-medium"
                    >
                      {spa.name}
                    </a>
                  </div>
                  <span className="text-[#A8A8A8] text-xs">{spa.area}</span>
                </li>
              ))}
            </ol>
          </div>

          {/* How We Ranked */}
          <div className="space-y-4">
            <h2 className="font-serif text-2xl sm:text-3xl font-normal text-[#F5F1E8]">
              How We Ranked These Dhaka Spa Centers
            </h2>
            <p className="text-sm sm:text-base text-[#A8A8A8] font-light leading-relaxed">
              Every center featured in this guide was evaluated using observable, guest-facing
              criteria rather than unverified third-party claims. When comparing wellness providers
              in Dhaka, five practical factors make the biggest difference to your session:
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
              <div className="p-5 bg-[#151515] border border-white/10 rounded-sm space-y-1.5">
                <h3 className="font-serif text-lg text-[#F5F1E8]">
                  1. Location &amp; Accessibility
                </h3>
                <p className="text-xs sm:text-sm text-[#A8A8A8] font-light leading-relaxed">
                  Proximity to central Banani and Gulshan corridors, clear street addresses, and
                  ease of arrival for guests commuting from Baridhara, Mohakhali, or Uttara.
                </p>
              </div>
              <div className="p-5 bg-[#151515] border border-white/10 rounded-sm space-y-1.5">
                <h3 className="font-serif text-lg text-[#F5F1E8]">
                  2. Published Price Transparency
                </h3>
                <p className="text-xs sm:text-sm text-[#A8A8A8] font-light leading-relaxed">
                  Centers that publish clear starting BDT rates and session durations upfront allow
                  guests to plan without surprise add-ons.
                </p>
              </div>
              <div className="p-5 bg-[#151515] border border-white/10 rounded-sm space-y-1.5">
                <h3 className="font-serif text-lg text-[#F5F1E8]">
                  3. Treatment Breadth &amp; Specialization
                </h3>
                <p className="text-xs sm:text-sm text-[#A8A8A8] font-light leading-relaxed">
                  Availability of both traditional oil-free Thai bodywork and restorative oil, hot
                  stone, deep tissue, or couple suite therapies.
                </p>
              </div>
              <div className="p-5 bg-[#151515] border border-white/10 rounded-sm space-y-1.5">
                <h3 className="font-serif text-lg text-[#F5F1E8]">
                  4. Privacy &amp; Scheduling Clarity
                </h3>
                <p className="text-xs sm:text-sm text-[#A8A8A8] font-light leading-relaxed">
                  Private treatment rooms, clear appointment confirmation channels, and consistent
                  daily operating hours.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Comparison Table */}
      <section className="py-16 md:py-20 bg-[#151515] border-b border-[#C9A45C]/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10">
            <span className="text-[11px] tracking-[0.35em] text-[#C9A45C] uppercase font-semibold block mb-2">
              SIDE-BY-SIDE COMPARISON
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-normal text-[#F5F1E8] mb-3">
              Dhaka Top 5 Spa Comparison Table
            </h2>
            <p className="text-sm text-[#A8A8A8] font-light max-w-3xl">
              Compare verified areas, core specialties, published starting prices, and operating
              hours across all five centers before choosing your session.
            </p>
          </div>

          <div className="overflow-x-auto border border-[#C9A45C]/25 rounded-sm bg-[#0B0B0B]">
            <table className="w-full text-left border-collapse min-w-[880px]">
              <thead>
                <tr className="border-b border-[#C9A45C]/30 bg-[#151515] text-[11px] tracking-[0.18em] uppercase text-[#C9A45C]">
                  <th className="py-4 px-4 font-semibold">Spa</th>
                  <th className="py-4 px-4 font-semibold">Area</th>
                  <th className="py-4 px-4 font-semibold">Best for</th>
                  <th className="py-4 px-4 font-semibold">Services</th>
                  <th className="py-4 px-4 font-semibold">Price</th>
                  <th className="py-4 px-4 font-semibold">Hours</th>
                  <th className="py-4 px-4 font-semibold">Website</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10 text-xs sm:text-sm font-light">
                {spas.map((spa) => (
                  <tr
                    key={spa.rank}
                    className={
                      spa.isOwnSpa
                        ? "bg-[#C9A45C]/5 hover:bg-[#C9A45C]/10 transition-colors"
                        : "hover:bg-white/[0.02] transition-colors"
                    }
                  >
                    <td className="py-4 px-4 font-medium text-[#F5F1E8] whitespace-nowrap">
                      <span className="text-[#C9A45C] mr-1.5">#{spa.rank}</span>
                      {spa.name}
                    </td>
                    <td className="py-4 px-4 text-[#A8A8A8]">{spa.area}</td>
                    <td className="py-4 px-4 text-[#A8A8A8]">{spa.bestFor}</td>
                    <td className="py-4 px-4 text-[#A8A8A8]">{spa.servicesSummary}</td>
                    <td className="py-4 px-4 text-[#F5F1E8] whitespace-nowrap">
                      {spa.priceSummary}
                    </td>
                    <td className="py-4 px-4 text-[#A8A8A8]">{spa.hours}</td>
                    <td className="py-4 px-4 whitespace-nowrap">
                      <a
                        href={spa.website}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-[#C9A45C] hover:text-[#E2C889] underline underline-offset-4 transition-colors"
                      >
                        <span>{spa.anchorText}</span>
                        <ExternalLink size={12} />
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Detailed Spa Sections */}
      <section className="py-16 md:py-24 border-b border-[#C9A45C]/20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div>
            <span className="text-[11px] tracking-[0.35em] text-[#C9A45C] uppercase font-semibold block mb-2">
              DETAILED PROFILES
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-normal text-[#F5F1E8]">
              In-Depth Look at the Top 5 Spas in Dhaka City
            </h2>
          </div>

          <div className="space-y-10">
            {spas.map((spa) => (
              <article
                key={spa.rank}
                id={`spa-${spa.rank}`}
                className={`p-6 sm:p-8 rounded-sm border transition-all ${
                  spa.isOwnSpa
                    ? "bg-[#151515] border-[#C9A45C]/50 shadow-[0_0_30px_rgba(201,164,92,0.08)]"
                    : "bg-[#151515]/70 border-white/10"
                }`}
              >
                <div className="flex flex-wrap items-start justify-between gap-4 mb-5 pb-5 border-b border-white/10">
                  <div>
                    <span className="text-[11px] tracking-[0.25em] text-[#C9A45C] uppercase font-semibold block mb-1.5">
                      RANK #{spa.rank} {spa.isOwnSpa ? "• FEATURED BANANI SANCTUARY" : "• DHAKA"}
                    </span>
                    <h3 className="font-serif text-2xl sm:text-3xl font-normal text-[#F5F1E8]">
                      {spa.rank}. {spa.name}
                    </h3>
                  </div>

                  <a
                    href={spa.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold tracking-[0.15em] uppercase text-[#0B0B0B] bg-[#C9A45C] hover:bg-[#E2C889] transition-colors rounded-sm"
                  >
                    <span>{spa.anchorText}</span>
                    <ExternalLink size={13} />
                  </a>
                </div>

                {/* Key Metadata Row */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6 text-xs text-[#A8A8A8]">
                  <div className="flex items-start gap-2">
                    <MapPin size={14} className="text-[#C9A45C] shrink-0 mt-0.5" />
                    <span>{spa.address}</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <Clock size={14} className="text-[#C9A45C] shrink-0 mt-0.5" />
                    <span>{spa.hours}</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <Sparkles size={14} className="text-[#C9A45C] shrink-0 mt-0.5" />
                    <span>{spa.priceSummary}</span>
                  </div>
                </div>

                {/* Narrative Paragraphs */}
                <div className="space-y-4 text-sm sm:text-base text-[#A8A8A8] font-light leading-relaxed mb-6">
                  {spa.descriptionParagraphs.map((paragraph, pIdx) => (
                    <p key={pIdx}>{paragraph}</p>
                  ))}
                </div>

                {/* Verified Highlights */}
                <div className="pt-4 border-t border-white/10">
                  <h4 className="text-xs tracking-[0.2em] uppercase text-[#C9A45C] font-semibold mb-3">
                    Verified Highlights
                  </h4>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {spa.highlights.map((item, hIdx) => (
                      <li
                        key={hIdx}
                        className="flex items-start gap-2 text-xs sm:text-sm text-[#F5F1E8]/90 font-light"
                      >
                        <CheckCircle2 size={14} className="text-[#C9A45C] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {spa.isOwnSpa && (
                  <div className="mt-6 pt-5 border-t border-[#C9A45C]/20 flex flex-wrap items-center gap-4">
                    <a
                      href={getWhatsAppUrl(
                        "Hello Relaxing Spa Dhaka, I read your Top 5 Spa guide and would like to book a session."
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-3 text-xs font-semibold tracking-[0.16em] uppercase text-[#0B0B0B] bg-[#C9A45C] hover:bg-[#E2C889] transition-colors rounded-sm"
                    >
                      <MessageSquare size={14} />
                      <span>Book on WhatsApp</span>
                    </a>
                    <Link
                      href="/services"
                      className="inline-flex items-center gap-2 px-5 py-3 text-xs font-semibold tracking-[0.16em] uppercase text-[#F5F1E8] border border-[#C9A45C]/40 hover:border-[#C9A45C] transition-colors rounded-sm"
                    >
                      <span>View Full Treatment Menu</span>
                    </Link>
                  </div>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* How to Choose a Spa in Dhaka */}
      <section className="py-16 md:py-20 bg-[#151515] border-b border-[#C9A45C]/20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <span className="text-[11px] tracking-[0.35em] text-[#C9A45C] uppercase font-semibold block">
            GUEST BUYING GUIDE
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-normal text-[#F5F1E8]">
            How to Choose the Right Spa in Dhaka
          </h2>
          <p className="text-sm sm:text-base text-[#A8A8A8] font-light leading-relaxed">
            Because Banani and Gulshan sit only minutes apart, your best choice usually comes down
            to three practical considerations: treatment goal, scheduling window, and room setup.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2">
            <div className="p-6 bg-[#0B0B0B] border border-[#C9A45C]/20 rounded-sm space-y-2.5">
              <h3 className="font-serif text-xl text-[#F5F1E8]">Match the Modality</h3>
              <p className="text-xs sm:text-sm text-[#A8A8A8] font-light leading-relaxed">
                Choose Traditional Thai or Dry Massage for mobility and oil-free acupressure. Opt
                for Aroma Body, Hot Oil, or Hot Stone therapy when your goal is nervous-system calm
                and muscle warmth.
              </p>
            </div>
            <div className="p-6 bg-[#0B0B0B] border border-[#C9A45C]/20 rounded-sm space-y-2.5">
              <h3 className="font-serif text-xl text-[#F5F1E8]">Confirm Suite Privacy</h3>
              <p className="text-xs sm:text-sm text-[#A8A8A8] font-light leading-relaxed">
                Ask ahead whether your session includes a fully private, climate-controlled room
                with an en-suite shower, especially if you are booking an oil-based or couple
                treatment.
              </p>
            </div>
            <div className="p-6 bg-[#0B0B0B] border border-[#C9A45C]/20 rounded-sm space-y-2.5">
              <h3 className="font-serif text-xl text-[#F5F1E8]">Verify Rates Before Arrival</h3>
              <p className="text-xs sm:text-sm text-[#A8A8A8] font-light leading-relaxed">
                Always confirm your exact 60-, 90-, or 120-minute rate and slot availability via
                WhatsApp or phone before traveling through Dhaka traffic.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 8 FAQs Accordion */}
      <section className="py-16 md:py-24 bg-[#0B0B0B] border-b border-[#C9A45C]/20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-[11px] tracking-[0.35em] text-[#C9A45C] uppercase font-semibold block mb-3">
              FREQUENTLY ASKED QUESTIONS
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-normal text-[#F5F1E8] mb-3">
              Dhaka Spa Guide FAQs
            </h2>
            <p className="text-sm text-[#A8A8A8] font-light">
              Common questions about pricing, booking etiquette, hygiene, and choosing a spa in
              Dhaka City.
            </p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq) => {
              const isOpen = openFaqId === faq.id;
              return (
                <div
                  key={faq.id}
                  className="bg-[#151515] border border-[#C9A45C]/20 hover:border-[#C9A45C]/50 rounded-sm transition-all overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => toggleFaq(faq.id)}
                    className="w-full px-6 py-5 flex items-center justify-between text-left focus:outline-none focus:bg-[#151515]"
                    aria-expanded={isOpen}
                    aria-controls={`top-spa-faq-${faq.id}`}
                  >
                    <span className="font-serif text-lg sm:text-xl font-normal text-[#F5F1E8] hover:text-[#C9A45C] transition-colors">
                      {faq.question}
                    </span>
                    <span className="ml-4 p-1.5 rounded-full bg-[#0B0B0B] text-[#C9A45C] shrink-0">
                      {isOpen ? <Minus size={16} /> : <Plus size={16} />}
                    </span>
                  </button>
                  {isOpen && (
                    <div
                      id={`top-spa-faq-${faq.id}`}
                      className="px-6 pb-6 pt-2 text-xs sm:text-sm text-[#A8A8A8] font-light leading-relaxed border-t border-[#C9A45C]/10"
                    >
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
