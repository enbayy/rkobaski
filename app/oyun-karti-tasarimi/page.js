"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import Navbar from "../components/navbar";
import Image from "next/image";

export default function OyunKartiTasarimiPage() {
  const [olcu, setOlcu] = useState("6x9 cm");
  const [kagitCinsi, setKagitCinsi] = useState("Seç");
  const [previewFile, setPreviewFile] = useState(null);

  const showOzelBoyutInputs = olcu === "Özel boyut";
  const showSelefon = useMemo(
    () => ["350 gr. Kuşe", "400 gr. Kuşe", "250 gr. Kuşe"].includes(kagitCinsi),
    [kagitCinsi]
  );

  useEffect(() => {
    return () => {
      if (previewFile?.url?.startsWith("blob:")) {
        URL.revokeObjectURL(previewFile.url);
      }
    };
  }, [previewFile]);

  return (
    <div className="min-h-screen bg-white text-slate-900">
      <Navbar currentPath="/oyun-karti-tasarimi" />
      <main className="mx-auto w-full max-w-6xl space-y-8 px-4 py-8 sm:px-6 sm:py-10 lg:px-10">
        <header className="space-y-3">
          <Link href="/" className="text-sm font-semibold text-[#2958da] hover:text-[#1f45b4]">
            {"<- Ana sayfaya dön"}
          </Link>
          <h1 className="text-2xl font-bold sm:text-3xl md:text-4xl">Oyun Kartı Detay Sayfası</h1>
          <p className="text-sm text-slate-600">
            Sol tarafta ürün görseli, sağ tarafta fiyat hesaplama ve tasarım yükleme alanı bulunur.
          </p>
        </header>

        <section className="grid gap-6 lg:grid-cols-[1.1fr_1fr]">
          <article className="min-w-0 self-start overflow-hidden rounded-3xl border border-[#2958da]/20 bg-white shadow-sm">
            <div className="relative flex h-[180px] w-full items-center justify-center bg-transparent p-4 sm:h-[230px] sm:p-6 md:h-[280px]">
              <Image
                src="/rkologo.png"
                alt="Oyun kartı görseli"
                fill
                className="object-contain p-6 sm:p-10"
                priority
              />
            </div>
            <div className="space-y-3 border-t border-slate-200 p-4">
              <p className="text-sm font-semibold text-slate-700">İçerik Önizlemesi</p>
              <div className="relative h-[260px] overflow-hidden rounded-xl border border-slate-200 bg-slate-50 sm:h-[320px]">
                {!previewFile && (
                  <div className="flex h-full items-center justify-center px-4 text-center text-xs text-slate-500">
                    Tasarim dosyasi yuklendiginde burada gorunur.
                  </div>
                )}
                {previewFile?.type === "image" && (
                  <Image
                    src={previewFile.url}
                    alt="Yuklenen tasarim gorsel onizleme"
                    fill
                    className="object-contain"
                    unoptimized
                  />
                )}
                {previewFile?.type === "pdf" && (
                  <iframe
                    src={previewFile.url}
                    title="Yuklenen tasarim PDF onizleme"
                    className="h-full w-full border-0"
                  />
                )}
                {previewFile?.type === "unsupported" && (
                  <div className="flex h-full items-center justify-center px-4 text-center">
                    <div>
                      <p className="text-sm font-semibold text-slate-800">{previewFile.name}</p>
                      <p className="mt-1 text-xs text-slate-600">Bu dosya turu onizlenemiyor.</p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </article>

          <form className="min-w-0 space-y-4 rounded-3xl border border-[#2958da]/20 bg-white p-4 shadow-sm sm:p-6 lg:p-7">
            <h2 className="text-xl font-bold text-slate-900 sm:text-2xl">Fiyat Hesapla</h2>

            <Select
              label="Ölçü"
              value={olcu}
              onChange={(event) => setOlcu(event.target.value)}
              options={["6x9 cm", "5x8.5 cm", "7x10 cm", "Özel boyut"]}
            />
            {showOzelBoyutInputs && (
              <div className="grid gap-3 sm:grid-cols-2">
                <Input label="Genişlik (cm)" type="number" placeholder="Örn: 6" />
                <Input label="Yükseklik (cm)" type="number" placeholder="Örn: 9" />
              </div>
            )}
            <Input label="Kart Sayısı" type="number" placeholder="1" defaultValue="1" />
            <Input label="Set Sayısı" type="number" placeholder="1" defaultValue="1" />
            <Select
              label="Kağıt Cinsi"
              value={kagitCinsi}
              onChange={(event) => setKagitCinsi(event.target.value)}
              options={["Seç", "350 gr. Kuşe", "400 gr. Kuşe", "Koehler 41 (tuale)", "250 gr. Kuşe"]}
            />
            <Select label="Baskı Yönü" options={["Tek Yön", "Çift Yön"]} />
            <Select label="Kesim" options={["Düz Kesim", "Özel Kesim"]} />
            {showSelefon && (
              <Select
                label="Selefon"
                options={["Yok", "Mat Tek Yön", "Mat Çift Yön", "Parlak Tek Yön", "Parlak Çift Yön"]}
              />
            )}

            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
              <p className="text-sm font-semibold text-slate-700">Maks. Gönderim Günü</p>
              <p className="mt-1 text-sm text-slate-600">5-7 İş Gününde Kargoda</p>
            </div>

            <FileInput label="Tasarım Dosyası Yükle" onFileChange={setPreviewFile} />

            <div className="space-y-2 rounded-2xl border border-[#2958da]/20 bg-white p-4 text-sm">
              <div className="flex items-center justify-between gap-3">
                <span className="min-w-0 pr-2 text-slate-600">KDV KDV</span>
                <span className="shrink-0 text-right font-semibold text-slate-900">%18</span>
              </div>
              <div className="flex items-center justify-between gap-3">
                <span className="min-w-0 pr-2 text-slate-600">Ara Toplam</span>
                <span className="shrink-0 font-semibold text-right text-slate-900">260.01</span>
              </div>
              <div className="flex items-center justify-between gap-3">
                <span className="min-w-0 pr-2 text-slate-600">Vergi</span>
                <span className="shrink-0 font-semibold text-right text-slate-900">52.00</span>
              </div>
              <div className="flex items-center justify-between gap-3 border-t border-[#2958da]/20 pt-2">
                <span className="min-w-0 pr-2 font-semibold text-slate-900">Toplam (KDV Dahil)</span>
                <span className="shrink-0 text-right text-base font-bold text-[#2958da]">312.01</span>
              </div>
            </div>

            <button
              type="submit"
              className="w-full rounded-xl bg-[#2958da] px-5 py-3 font-semibold text-white transition hover:bg-[#1f45b4]"
            >
              Hesapla
            </button>
          </form>
        </section>
      </main>
    </div>
  );
}

function Input({ label, type, placeholder, defaultValue }) {
  return (
    <label className="block min-w-0">
      <span className="mb-2 block text-sm text-slate-700">{label}</span>
      <input
        type={type}
        placeholder={placeholder}
        defaultValue={defaultValue}
        className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm outline-none transition focus:border-[#2958da]"
      />
    </label>
  );
}

function Select({ label, options, value, onChange }) {
  return (
    <label className="block min-w-0">
      <span className="mb-2 block text-sm text-slate-700">{label}</span>
      <select
        value={value}
        onChange={onChange}
        className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm outline-none transition focus:border-[#2958da]"
      >
        {options.map((option) => (
          <option key={option}>{option}</option>
        ))}
      </select>
    </label>
  );
}

function FileInput({ label, onFileChange }) {
  const handleFileChange = (event) => {
    const file = event.target.files?.[0];

    if (!file) {
      onFileChange(null);
      return;
    }

    const fileUrl = URL.createObjectURL(file);

    if (file.type.startsWith("image/")) {
      onFileChange({ type: "image", url: fileUrl, name: file.name });
      return;
    }

    if (file.type === "application/pdf" || file.name.toLowerCase().endsWith(".pdf")) {
      onFileChange({ type: "pdf", url: fileUrl, name: file.name });
      return;
    }

    onFileChange({ type: "unsupported", url: fileUrl, name: file.name });
  };

  return (
    <label className="block min-w-0">
      <span className="mb-2 block text-sm text-slate-700">{label}</span>
      <input
        type="file"
        accept=".pdf,.ai,.psd,.png,.jpg,.jpeg"
        onChange={handleFileChange}
        className="w-full rounded-xl border border-dashed border-[#2958da]/50 bg-white px-3 py-3 text-xs text-slate-700 sm:px-4 sm:text-sm file:mr-3 file:rounded-lg file:border-0 file:bg-[#2958da] file:px-2.5 file:py-1.5 file:text-xs file:font-semibold file:text-white sm:file:mr-4 sm:file:px-3 sm:file:py-2 sm:file:text-sm hover:file:bg-[#1f45b4]"
      />
      <p className="mt-2 text-xs text-slate-500">Maksimum dosya boyutu: 50 MB</p>
    </label>
  );
}
