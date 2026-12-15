import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  Building2,
  Cpu,
  CreditCard,
  Gem,
  Globe,
  Leaf,
  MapPin,
  Network,
  Store,
} from "lucide-react";
import { StorefrontLayout } from "@/components/storefront/StorefrontLayout";
import { FragranceCard } from "@/components/storefront/FragranceCard";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import {
  BOUTIQUE_IMAGE_URL,
  CTA_BOTTLE_IMAGE_URL,
  INTERNATIONAL_HUBS,
  VENDING_IMAGE_URL,
} from "@/lib/data/hardcoded-seed";
import {
  getCollections,
  getProducts,
  getSiteSettings,
} from "@/lib/data/repository";
import { buildWhatsAppUrl } from "@/lib/utils";

export const dynamic = "force-dynamic";

const FLAG_EMOJI: Record<string, string> = {
  CH: "🇨🇭",
  CA: "🇨🇦",
  FR: "🇫🇷",
  AU: "🇦🇺",
};

export default async function HomePage() {
  const [settings, collections, featuredProducts] = await Promise.all([
    getSiteSettings(),
    getCollections({ featuredOnly: true }),
    getProducts({ featuredOnly: true }),
  ]);

  const whatsappUrl = buildWhatsAppUrl(
    settings.whatsapp_number,
    settings.whatsapp_default_message
  );

  const bannerDesktop = settings.hero_banner_url?.trim() || "";
  const bannerMobile = settings.hero_banner_mobile_url?.trim() || bannerDesktop;
  const rawBannerLink = (settings.hero_banner_link ?? "/collections").trim();
  const resolvedBannerHref =
    rawBannerLink === "none" || !rawBannerLink
      ? null
      : rawBannerLink === "whatsapp"
      ? whatsappUrl
      : rawBannerLink;
  const isExternalBannerLink = Boolean(
    resolvedBannerHref && /^https?:\/\//i.test(resolvedBannerHref)
  );

  const bannerMedia = bannerDesktop ? (
    <>
      <img
        src={bannerDesktop}
        alt={settings.hero_banner_alt || `${settings.brand_name} Banner`}
        className="hidden sm:block w-full h-auto max-h-[82vh] object-cover"
      />
      <img
        src={bannerMobile}
        alt={settings.hero_banner_alt || `${settings.brand_name} Banner`}
        className="block sm:hidden w-full min-h-[242px] h-auto object-cover object-center"
      />
    </>
  ) : (
    <div className="flex min-h-[320px] sm:min-h-[460px] w-full items-center justify-center bg-[#06132B] px-6 text-center text-[#A9BAD6]">
      <p className="text-sm">
        Upload your Hero Banner in{" "}
        <span className="font-semibold text-white">
          Admin → Contact &amp; Settings
        </span>
      </p>
    </div>
  );

  return (
    <StorefrontLayout settings={settings}>
      {/* =====================================================================
          FULL-WIDTH CLICKABLE CMS HERO BANNER (NO OVERLAY TEXT OR BUTTONS)
      ===================================================================== */}
      <section className="w-full overflow-hidden bg-[#06132B]">
        {resolvedBannerHref ? (
          isExternalBannerLink ? (
            <a
              href={resolvedBannerHref}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={settings.hero_banner_alt || "Hero Banner"}
              className="block w-full focus:outline-none"
            >
              {bannerMedia}
            </a>
          ) : (
            <Link
              href={resolvedBannerHref}
              aria-label={settings.hero_banner_alt || "Hero Banner"}
              className="block w-full focus:outline-none"
            >
              {bannerMedia}
            </Link>
          )
        ) : (
          <div className="block w-full">{bannerMedia}</div>
        )}
      </section>

      {/* =====================================================================
          4-PILLAR TRUST BAR
      ===================================================================== */}
      <section className="border-y border-[#DCE4F0] bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-7">
          <div className="grid grid-cols-2 gap-5 lg:grid-cols-4 lg:divide-x lg:divide-[#DCE4F0]">
            {[
              { icon: Gem, title: "1000+", subtitle: "Fragrance Variations" },
              { icon: Globe, title: "Global", subtitle: "Ingredient Sourcing" },
              { icon: Network, title: "B2B & B2C", subtitle: "Kiosk & Retail Network" },
              { icon: Leaf, title: "Premium", subtitle: "Long-Lasting Oils" },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="flex items-center gap-3 lg:justify-center lg:px-4"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#EEF3FA] text-[#0B2E8A]">
                    <Icon className="h-4 w-4" strokeWidth={1.8} />
                  </div>
                  <div>
                    <p className="font-sans text-sm font-bold text-[#0B1324]">
                      {item.title}
                    </p>
                    <p className="text-xs text-[#52607A]">{item.subtitle}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* =====================================================================
          SIGNATURE COLLECTIONS
      ===================================================================== */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 sm:mb-10">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[#0B2E8A]">
              OUR COLLECTIONS
            </p>
            <h2 className="mt-1.5 font-serif text-3xl sm:text-5xl font-semibold text-[#0B1324]">
              Explore Signature Collections
            </h2>
          </div>
          <Link
            href="/collections"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#0B2E8A] hover:text-[#082268] transition-colors"
          >
            View All Collections
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {collections.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-[#CBD6E6] bg-white p-12 text-center">
            <p className="font-serif text-2xl text-[#0B1324]">
              No collections published yet
            </p>
            <p className="mt-1 text-sm text-[#52607A]">
              Add your signature collections from the Admin CMS to showcase them here.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {collections.slice(0, 3).map((col) => (
              <Link
                key={col.id}
                href={`/collections/${col.slug}`}
                className="group relative flex aspect-[4/3] overflow-hidden rounded-2xl border border-[#DCE4F0] bg-[#06132B] shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-[#0B2E8A]/12"
              >
                <img
                  src={col.image_url || "/images/redwan-bottle.jpg"}
                  alt={col.name}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-4 bg-gradient-to-t from-black/75 via-black/35 to-transparent px-5 pb-5 pt-12 sm:px-6 sm:pb-5">
                  <h3 className="font-serif text-xl sm:text-2xl font-semibold leading-tight text-white">
                    {col.name}
                  </h3>
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/40 bg-black/20 text-white backdrop-blur-xs transition-transform duration-300 group-hover:translate-x-1 group-hover:border-[#D8B282] group-hover:text-[#D8B282]">
                    <ArrowRight className="h-4 w-4" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>

      {/* =====================================================================
          FEATURED FRAGRANCES (B2C CATALOGUE PREVIEW)
      ===================================================================== */}
      {featuredProducts.length > 0 && (
        <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-16 sm:pb-20">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 sm:mb-10">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[#0B2E8A]">
                CURATED CREATIONS
              </p>
              <h2 className="mt-1.5 font-serif text-3xl sm:text-4xl font-semibold text-[#0B1324]">
                Featured Fragrances
              </h2>
            </div>
            <Link
              href="/products"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#0B2E8A] hover:text-[#082268] transition-colors"
            >
              Browse Complete Catalogue
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
            {featuredProducts.slice(0, 4).map((product) => (
              <FragranceCard
                key={product.id}
                product={product}
                settings={settings}
              />
            ))}
          </div>
        </section>
      )}

      {/* =====================================================================
          INTERNATIONAL EXPERTISE (DEEP ROYAL NAVY BAND)
      ===================================================================== */}
      <section className="bg-[#06132B] text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4 space-y-4">
              <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[#D8B282]">
                CRAFTED THROUGH
              </p>
              <h2 className="font-serif text-3xl sm:text-5xl font-semibold leading-tight text-white">
                International Expertise
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-[#A9BAD6]">
                Our fragrances are developed with world-class ingredient houses
                and perfumery partners across global fragrance capitals.
              </p>
              <div className="pt-2">
                <Link
                  href="/about"
                  className="inline-flex h-11 items-center gap-2.5 rounded-full border border-[#D8B282]/50 px-6 text-sm font-medium text-white hover:bg-[#D8B282] hover:text-[#06132B] transition-colors"
                >
                  Our Craft Story
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-8">
              <div className="grid grid-cols-2 gap-3.5 sm:gap-4 sm:grid-cols-4">
                {INTERNATIONAL_HUBS.map((hub) => (
                  <Link
                    key={hub.country}
                    href="/about"
                    className="group overflow-hidden rounded-2xl border border-white/10 bg-[#0A1D42] transition-transform duration-300 hover:-translate-y-1"
                  >
                    <div className="aspect-[4/3] overflow-hidden">
                      <img
                        src={hub.image_url}
                        alt={hub.country}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <div className="flex items-center justify-center gap-2 px-3 py-3 text-xs sm:text-sm font-medium text-white">
                      <span aria-hidden="true">{FLAG_EMOJI[hub.flagCode]}</span>
                      <span>{hub.country}</span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          BUSINESS OPPORTUNITY (REAL REDWAN KIOSK SHOWCASE)
      ===================================================================== */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-[24px] border border-[#DCE4F0] bg-[#06132B] shadow-xl shadow-[#0B2E8A]/10">
              <img
                src={BOUTIQUE_IMAGE_URL}
                alt="REDWAN Perfume Retail Kiosk Experience"
                className="aspect-[4/5] w-full object-cover object-top"
              />
            </div>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[#0B2E8A]">
              BUSINESS OPPORTUNITY
            </p>
            <h2 className="font-serif text-3xl sm:text-5xl font-semibold text-[#0B1324]">
              Grow With REDWAN
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-[#52607A]">
              Be a part of a fast-growing luxury fragrance brand with proven
              retail appeal. Launch a signature royal-blue &amp; white REDWAN
              kiosk or partner as an authorized distributor in your region.
            </p>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 pt-1">
              <Link
                href="/business#distributor"
                className="group flex items-center gap-3.5 rounded-2xl border border-[#DCE4F0] bg-white p-4 transition-all hover:border-[#0B2E8A] hover:shadow-md"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#EEF3FA] text-[#0B2E8A]">
                  <Store className="h-5 w-5" strokeWidth={1.6} />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="font-semibold text-sm text-[#0B1324]">
                    Distributor
                  </p>
                  <span className="mt-0.5 inline-flex items-center gap-1 text-xs font-medium text-[#52607A] group-hover:text-[#0B2E8A]">
                    Wholesale
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>

              <Link
                href="/business#franchise"
                className="group flex items-center gap-3.5 rounded-2xl border border-[#DCE4F0] bg-white p-4 transition-all hover:border-[#0B2E8A] hover:shadow-md"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#EEF3FA] text-[#0B2E8A]">
                  <Building2 className="h-5 w-5" strokeWidth={1.6} />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="font-semibold text-sm text-[#0B1324]">
                    Franchise Kiosk
                  </p>
                  <span className="mt-0.5 inline-flex items-center gap-1 text-xs font-medium text-[#52607A] group-hover:text-[#0B2E8A]">
                    Retail model
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>

              <Link
                href="/vending"
                className="group flex items-center gap-3.5 rounded-2xl border border-[#DCE4F0] bg-white p-4 transition-all hover:border-[#0B2E8A] hover:shadow-md"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#0B2E8A] text-[#EBD2AF]">
                  <Cpu className="h-5 w-5" strokeWidth={1.6} />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="font-semibold text-sm text-[#0B1324]">
                    Smart Vending
                  </p>
                  <span className="mt-0.5 inline-flex items-center gap-1 text-xs font-medium text-[#52607A] group-hover:text-[#0B2E8A]">
                    24/7 automated
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SMART AUTOMATED RETAIL — REDWAN PERFUME VENDING MACHINE
      ===================================================================== */}
      <section className="border-t border-[#DCE4F0] bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6 space-y-5 order-2 lg:order-1">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#D4DFEE] bg-[#F8FAFD] px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#0B2E8A]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#D8B282]" />
                SMART AUTOMATED RETAIL
              </div>
              <h2 className="font-serif text-3xl sm:text-5xl font-semibold leading-tight text-[#0B1324]">
                REDWAN Smart Perfume Vending
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-[#52607A]">
                Experience the future of luxury fragrance retail. Our illuminated
                smart vending machines deliver 24/7 automated 50 ml perfume sales
                with zero staff overhead—built for high-footfall malls, airports,
                luxury hotels, and lounges.
              </p>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 pt-1">
                {[
                  { icon: Cpu, title: "24/7 Automated", sub: "Zero staff needed" },
                  { icon: CreditCard, title: "QR & Card Pay", sub: "Instant checkout" },
                  { icon: MapPin, title: "Prime Venues", sub: "Malls & airports" },
                ].map((feat) => {
                  const Icon = feat.icon;
                  return (
                    <div
                      key={feat.title}
                      className="rounded-xl border border-[#DCE4F0] bg-[#F8FAFD] p-3.5"
                    >
                      <Icon className="h-4 w-4 text-[#0B2E8A]" />
                      <p className="mt-2 text-xs font-bold text-[#0B1324]">
                        {feat.title}
                      </p>
                      <p className="text-[11px] text-[#52607A]">{feat.sub}</p>
                    </div>
                  );
                })}
              </div>

              <div className="flex flex-col sm:flex-row flex-wrap gap-3 pt-2">
                <Link
                  href="/vending"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#0B2E8A] px-7 py-3.5 text-sm font-semibold text-white hover:bg-[#082268] transition-all active:scale-[0.98] shadow-sm shadow-[#0B2E8A]/20"
                >
                  Explore Vending Model
                  <ArrowRight className="h-4 w-4 text-[#D8B282]" />
                </Link>
                <a
                  href={buildWhatsAppUrl(
                    settings.whatsapp_number,
                    `Hello ${settings.brand_name}, I would like to enquire about placing a REDWAN Smart Perfume Vending Machine.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-[#CBD6E6] bg-white px-7 py-3.5 text-sm font-semibold text-[#0B1324] hover:border-[#169C46] hover:text-[#169C46] transition-all active:scale-[0.98]"
                >
                  <WhatsAppIcon className="h-4 w-4 text-[#169C46]" />
                  WhatsApp Vending Desk
                </a>
              </div>
            </div>

            <div className="lg:col-span-6 order-1 lg:order-2 flex justify-center lg:justify-end">
              <div className="w-full max-w-md lg:max-w-lg overflow-hidden rounded-[24px] border border-[#DCE4F0] bg-[#06132B] shadow-xl shadow-[#0B2E8A]/12">
                <img
                  src={VENDING_IMAGE_URL}
                  alt="REDWAN Perfume Smart Automated Vending Machine"
                  className="aspect-[4/4] sm:aspect-[4/4] w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          BOTTOM LUXURY CTA BANNER
      ===================================================================== */}
      <section className="relative overflow-hidden bg-[#06132B] text-white">
        <img
          src={CTA_BOTTLE_IMAGE_URL}
          alt="REDWAN Cobalt Fragrance"
          className="absolute inset-0 h-full w-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#06132B] via-[#06132B]/90 to-[#0B2E8A]/45" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-22">
          <div className="max-w-xl space-y-5">
            <h2 className="font-serif text-3xl sm:text-5xl font-semibold leading-tight text-white">
              Let&apos;s Build Something Fragrant Together.
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-[#C8D4E8]">
              Whether you are ordering your next signature bottle or launching a
              REDWAN retail partnership, our desk is one message away.
            </p>
            <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 pt-2">
              <Link
                href="/enquiry"
                className="inline-flex h-12 items-center justify-center gap-2.5 rounded-full bg-[#D8B282] px-7 text-sm font-semibold text-[#06132B] hover:bg-[#CAA06C] transition-colors shadow-md"
              >
                Partner Enquiry
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 items-center justify-center gap-2.5 rounded-full border border-white/25 bg-white/10 px-6 text-sm font-semibold text-white backdrop-blur-xs hover:bg-[#169C46] hover:border-[#169C46] transition-colors"
              >
                <WhatsAppIcon className="h-4 w-4" />
                WhatsApp Direct
              </a>
            </div>
          </div>
        </div>
      </section>
    </StorefrontLayout>
  );
}
