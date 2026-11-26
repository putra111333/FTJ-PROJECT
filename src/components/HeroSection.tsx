"use client";

import Image from "next/image";

const HERO_BLUR_DATA_URL =
  "data:image/webp;base64,UklGRqYAAABXRUJQVlA4IJoAAACwBACdASoYABAAPtFUo0uoJKMhsAgBABoJZACdH8GJ/gQCld84cCuOgh5dN3tAAPyPoLgLidMZYIGrAmmDqgeQix+1eVnsi+FujsvbVdJPxTSl6HT0x5qOyE3EiPks2jxj32LRgT89Ny5kM415XqkiGGTa1qRThlNZGJ/dsF9WaqqIcGj7cdncAIj89U7AOvdbRaDTlLpR58AA";

interface HeroSectionProps {
  onOpenRoutePlanner: () => void;
  onExploreClick: () => void;
  selectedCount: number;
}

export function HeroSection({
  onOpenRoutePlanner,
  onExploreClick,
  selectedCount,
}: HeroSectionProps) {
  return (
    <section aria-label="Pengenalan Daerah" className="pt-4 sm:pt-5">
      <article className="relative flex min-h-[500px] flex-col justify-between overflow-hidden rounded-[28px] bg-[#051f20] p-5 shadow-[0_24px_64px_rgba(5,31,32,0.12)] sm:min-h-[540px] sm:rounded-[32px] sm:p-7 lg:h-[calc(100svh-112px)] lg:min-h-[540px] lg:max-h-[660px] lg:p-8">
        {/* High-detail optimized WebP panorama with instant blur placeholder */}
        <Image
          src="/images/hero-panorama.webp"
          alt="Panorama Telaga Warna dan Gunung Sindoro di Dataran Tinggi Dieng, Wonosobo"
          fill
          priority
          fetchPriority="high"
          quality={85}
          placeholder="blur"
          blurDataURL={HERO_BLUR_DATA_URL}
          sizes="(max-width: 1200px) 100vw, 1152px"
          className="object-cover object-center"
        />

        {/* Bottom Vignette & Contrast Gradient Overlay */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "linear-gradient(to top, rgba(5,31,32,0.88) 0%, rgba(5,31,32,0.48) 38%, rgba(5,31,32,0.12) 72%, rgba(5,31,32,0.32) 100%)",
          }}
        />

        {/* Top Bar inside Hero */}
        <div className="relative z-10 flex flex-wrap items-center justify-between gap-3">
          <span className="inline-flex items-center rounded-full bg-[#eaf6ed] px-3.5 py-1.5 text-xs font-medium tracking-[0.01em] text-[#163832] shadow-xs">
            Profil &amp; Sejarah Daerah
          </span>

          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-[#051f20]/60 px-3.5 py-1.5 text-xs font-medium tracking-[0.01em] text-white/95 backdrop-blur-sm">
            <svg
              className="h-3.5 w-3.5 shrink-0"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="m8 3 4 8 5-5 5 15H2L8 3z" />
            </svg>
            Latar Panorama Daerah
          </span>
        </div>

        {/* Bottom-Left Content Overlay Card */}
        <div className="relative z-10 mt-8 max-w-[660px] rounded-[24px] bg-white/95 p-5 shadow-[0_24px_64px_rgba(5,31,32,0.16)] backdrop-blur-[24px] sm:mt-10 sm:p-7">
          <h1 className="text-[28px] font-medium leading-[1.12] tracking-[-0.02em] text-[#051f20] sm:text-[38px] lg:text-[44px]">
            Mengenal Wonosobo:
            <br />
            Negeri di Atas Awan
          </h1>

          <p className="mt-3 text-[14px] font-normal leading-[1.6] text-[#3f5a53] sm:text-[15.5px]">
            Kabupaten di dataran tinggi Jawa Tengah yang memadukan panorama
            pegunungan Dieng, kekayaan kuliner hangat khas lereng gunung, serta
            tradisi seni budaya turun-temurun. Jelajahi kurasi terbaik untuk
            merencanakan perjalanan Anda.
          </p>

          <div className="mt-5 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onOpenRoutePlanner}
              className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#163832] px-5 py-3 text-sm font-medium tracking-[0.005em] text-white transition-colors hover:bg-[#235347] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#163832]"
            >
              <span>
                Mulai Susun Rute Jelajah
                {selectedCount > 0 ? ` (${selectedCount})` : ""}
              </span>
              <span aria-hidden="true">→</span>
            </button>

            <button
              type="button"
              onClick={onExploreClick}
              className="inline-flex cursor-pointer items-center rounded-full bg-[#daf1de] px-5 py-3 text-sm font-medium tracking-[0.005em] text-[#163832] transition-colors hover:bg-[#c8ead0] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#235347]"
            >
              Eksplorasi
            </button>
          </div>
        </div>
      </article>
    </section>
  );
}
