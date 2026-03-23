"use client";

import { useState } from "react";
import Link from "next/link";
import Navbar from "./components/navbar";

const services = [
  {
    title: "Oyun Kartı Tasarımı",
    description:
      "Kart ölçüleri, taşma alanı, kesim payı ve baskı uyumluluğu ile profesyonel oyun kartı tasarımı.",
    href: "/oyun-karti-tasarimi",
    buttonText: "Oyun Kartı Sayfasına Git",
    accent: "from-white to-white",
    buttonClass: "bg-[#2958da] hover:bg-[#1f45b4]",
    visual: "card",
  },
  {
    title: "Ambalaj Kutu Tasarımı",
    description:
      "Mukavva, insert ve yüzey uygulama seçenekleriyle üretime uygun ambalaj kutu tasarım planlaması.",
    href: "/kutu-tasarimi",
    buttonText: "Ambalaj Kutu Tasarımı Sayfasına Git",
    accent: "from-white to-white",
    buttonClass: "bg-[#2958da] hover:bg-[#1f45b4]",
    visual: "box",
  },
];

const orderSteps = [
  {
    number: "1",
    title: "Ürün Seç",
    description:
      "Menüden ihtiyacın olan ürünü seç. Miktar, kâğıt ve baskı sonrası işlem seçeneklerini belirle.",
    icon: "product",
  },
  {
    number: "2",
    title: "Tasarımını Yap",
    description:
      "Hazır tasarımını yükle ya da RKO Tasarım ekibiyle tasarımını birlikte oluştur.",
    icon: "design",
  },
  {
    number: "3",
    title: "Baskı Öncesi Kontrol",
    description:
      "Tasarımın baskı öncesi kontrol edilir ve hatalı yerler düzenlenerek onay için sistemden gönderilir.",
    icon: "check",
  },
  {
    number: "4",
    title: "Hızlı Teslimat",
    description:
      "RKO Tasarım siparişini planlanan sürede Kargo / Kurye / Ofisten Teslim seçenekleriyle teslim eder.",
    icon: "delivery",
  },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-white text-slate-900">
      <Navbar currentPath="/" />

      <main className="mx-auto flex w-full max-w-7xl flex-col gap-8 px-4 py-8 sm:px-6 sm:py-10 lg:gap-10 lg:px-10 lg:py-14">
        <section className="space-y-4 rounded-3xl border border-[#2958da]/20 bg-white p-5 sm:p-7 lg:p-10">
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[#2958da]">
            Profesyonel Üretim Hazırlığı
          </p>
          <h2 className="text-2xl font-bold leading-tight sm:text-3xl md:text-5xl">
            Oyun Kartı ve Ambalaj Kutu Tasarımı
          </h2>
          <p className="max-w-3xl text-sm text-slate-600 sm:text-base">
            İhtiyacınız olan tasarım türünü seçin, detaylı forma ilgili hizmet sayfasından ulaşın.
          </p>
        </section>

        <section className="grid gap-5 md:grid-cols-2 md:gap-6">
          {services.map((service) => (
            <article
              key={service.href}
              className={`flex h-full flex-col rounded-3xl border border-[#2958da]/20 bg-gradient-to-br ${service.accent} p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md`}
            >
              <ServiceVisual type={service.visual} />
              <div className="flex-1">
                <h3 className="min-h-[48px] text-xl font-bold text-slate-900 sm:min-h-[64px] sm:text-2xl">
                  {service.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-700">{service.description}</p>
              </div>
              <Link
                href={service.href}
                className={`mt-6 inline-flex self-start rounded-xl px-4 py-2.5 text-xs font-semibold text-white transition sm:px-5 sm:text-sm ${service.buttonClass}`}
              >
                {service.buttonText}
              </Link>
            </article>
          ))}
        </section>

        <section className="rounded-3xl border border-[#2958da]/20 bg-white p-5 shadow-sm sm:p-7 lg:p-10">
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[#2958da]">
            Sipariş Süreci
          </p>
          <h2 className="mt-2 text-xl font-bold text-slate-900 sm:text-2xl md:text-3xl">
            4 Adımda Kolay Sipariş
          </h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {orderSteps.map((step) => (
              <article
                key={step.number}
                className="rounded-2xl border border-[#2958da]/15 bg-white p-5"
              >
                <div className="flex items-start gap-3">
                  <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#2958da] text-sm font-bold text-white">
                    {step.number}
                  </span>
                  <div className="mt-0.5">
                    <StepIcon type={step.icon} />
                  </div>
                  <h3 className="text-lg font-semibold text-slate-900">{step.title}</h3>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-slate-700">{step.description}</p>
              </article>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}

function StepIcon({ type }) {
  const className = "h-5 w-5 text-[#2958da]";

  if (type === "product") {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className}>
        <path d="M4 7.5 12 3l8 4.5-8 4.5-8-4.5Z" />
        <path d="M4 7.5V16.5L12 21l8-4.5V7.5" />
      </svg>
    );
  }

  if (type === "design") {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className}>
        <path d="M12 20h9" />
        <path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5Z" />
      </svg>
    );
  }

  if (type === "check") {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className}>
        <path d="M9 11 12 14 22 4" />
        <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className}>
      <path d="M3 7h13" />
      <path d="M3 12h9" />
      <path d="M3 17h13" />
      <circle cx="18" cy="12" r="3" />
      <path d="m20.5 14.5 1.8 1.8" />
    </svg>
  );
}

function ServiceVisual({ type }) {
  const cardBase =
    "mb-5 flex h-[250px] flex-col overflow-hidden rounded-2xl border border-[#2958da]/20 bg-gradient-to-br from-[#f7f9ff] to-white p-3 sm:h-[290px] sm:p-4";
  const [activeIndex, setActiveIndex] = useState(0);

  const slides =
    type === "card"
      ? [
          { title: "Ön Yüz", content: <CardFrontFace /> },
          { title: "Arka Yüz", content: <CardBackFace /> },
        ]
      : [
          { title: "Açı 1", content: <BoxAngleOne /> },
          { title: "Açı 2", content: <BoxAngleTwo /> },
        ];

  const currentSlide = slides[activeIndex];

  const goPrev = () => {
    setActiveIndex((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const goNext = () => {
    setActiveIndex((prev) => (prev + 1) % slides.length);
  };

  return (
    <div className={cardBase}>
      <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#2958da]">
        <span className="inline-flex h-2 w-2 rounded-full bg-[#2958da]" />
        {type === "card" ? "Oyun Kartı Önizleme" : "Kutu Maketi"}
      </div>
      <div className="mt-4 flex flex-1 items-center justify-center gap-2 sm:gap-3">
        <SliderArrow direction="left" onClick={goPrev} />
        <div className="flex h-[170px] w-[110px] flex-col items-center justify-center rounded-xl border border-[#2958da]/20 bg-white/80 p-2 shadow-sm sm:h-[210px] sm:w-[140px]">
          {currentSlide.content}
        </div>
        <SliderArrow direction="right" onClick={goNext} />
      </div>
      <p className="mt-2 text-center text-[11px] font-semibold uppercase tracking-[0.12em] text-[#2958da]">
        {currentSlide.title}
      </p>
    </div>
  );
}

function SliderArrow({ direction, onClick }) {
  const isLeft = direction === "left";
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={isLeft ? "Önceki görsel" : "Sonraki görsel"}
      className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-[#2958da]/25 bg-white text-[#2958da] transition hover:bg-[#2958da] hover:text-white"
    >
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-4 w-4">
        {isLeft ? <path d="m15 6-6 6 6 6" /> : <path d="m9 6 6 6-6 6" />}
      </svg>
    </button>
  );
}

function CardFrontFace() {
  return (
    <div className="relative h-full w-full overflow-hidden rounded-lg border border-white/40 bg-gradient-to-br from-[#2958da] to-[#1f45b4] p-2 text-white">
      <span className="absolute right-1.5 top-1.5 rounded-full bg-white/90 px-1.5 py-0.5 text-[9px] font-bold text-[#1f45b4]">
        RKO
      </span>
      <div className="flex h-full flex-col justify-between">
        <div className="h-6 w-6 rounded-md border border-white/60 bg-white/20" />
        <div>
          <p className="text-[9px] font-bold uppercase tracking-[0.1em]">Ejderha Serisi</p>
          <div className="mt-1 h-1 w-full rounded bg-white/40" />
          <div className="mt-1 h-1 w-3/4 rounded bg-white/30" />
        </div>
      </div>
    </div>
  );
}

function CardBackFace() {
  return (
    <div className="relative h-full w-full overflow-hidden rounded-lg border border-white/40 bg-gradient-to-br from-[#1d2f70] to-[#101b45]">
      <div className="absolute inset-2 rounded-md border border-white/25" />
      <div className="absolute inset-4 rounded-md border border-white/20" />
      <div className="absolute left-1/2 top-1/2 h-10 w-10 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white/65" />
      <div className="absolute left-1/2 top-1/2 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/70" />
    </div>
  );
}

function BoxAngleOne() {
  return (
    <svg viewBox="0 0 120 150" className="h-full w-full">
      <defs>
        <linearGradient id="boxA-flap" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#b8cbff" />
          <stop offset="100%" stopColor="#89a9ff" />
        </linearGradient>
        <linearGradient id="boxA-front" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#4f7bff" />
          <stop offset="100%" stopColor="#2958da" />
        </linearGradient>
        <linearGradient id="boxA-side" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#315fdf" />
          <stop offset="100%" stopColor="#1f45b4" />
        </linearGradient>
      </defs>
      <polygon points="32,24 74,14 92,25 50,35" fill="url(#boxA-flap)" />
      <rect x="26" y="34" width="52" height="84" rx="5" fill="url(#boxA-front)" />
      <polygon points="78,34 94,26 94,108 78,118" fill="url(#boxA-side)" />
      <rect x="30" y="44" width="38" height="52" rx="4" fill="#ffffff" fillOpacity="0.16" />
      <rect x="34" y="52" width="22" height="3" rx="1.5" fill="#ffffff" fillOpacity="0.7" />
      <rect x="34" y="58" width="28" height="2.5" rx="1.2" fill="#ffffff" fillOpacity="0.5" />
      <rect x="34" y="64" width="18" height="2.5" rx="1.2" fill="#ffffff" fillOpacity="0.4" />
      <text x="33" y="104" fill="#ffffff" fontSize="8" fontWeight="700">
        RKO BOX
      </text>
    </svg>
  );
}

function BoxAngleTwo() {
  return (
    <svg viewBox="0 0 120 150" className="h-full w-full">
      <defs>
        <linearGradient id="boxB-flap" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#b3c7ff" />
          <stop offset="100%" stopColor="#6f96ff" />
        </linearGradient>
        <linearGradient id="boxB-front" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#2d57d4" />
          <stop offset="100%" stopColor="#1a3fa6" />
        </linearGradient>
        <linearGradient id="boxB-side" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#5179ee" />
          <stop offset="100%" stopColor="#2d57d4" />
        </linearGradient>
      </defs>
      <polygon points="36,28 78,18 96,29 54,39" fill="url(#boxB-flap)" />
      <rect x="30" y="38" width="50" height="82" rx="5" fill="url(#boxB-front)" />
      <polygon points="80,38 96,30 96,110 80,120" fill="url(#boxB-side)" />
      <rect x="34" y="48" width="36" height="22" rx="4" fill="#ffffff" fillOpacity="0.16" />
      <circle cx="64" cy="86" r="8" fill="#ffffff" fillOpacity="0.2" />
      <path d="M61.5 86.5 63 88l3-4" fill="none" stroke="#fff" strokeWidth="1.5" />
      <text x="38" y="106" fill="#dce6ff" fontSize="7.5" letterSpacing="1">
        PREMIUM
      </text>
    </svg>
  );
}
