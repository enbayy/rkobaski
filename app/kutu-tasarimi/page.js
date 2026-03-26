"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import Navbar from "../components/navbar";

export default function KutuTasarimiPage() {
  const [selectedModel, setSelectedModel] = useState("drawer");
  const [previewFile, setPreviewFile] = useState(null);
  const [customWineSize, setCustomWineSize] = useState({ en: "8", derinlik: "8", yukseklik: "32" });

  useEffect(() => {
    return () => {
      if (previewFile?.url?.startsWith("blob:")) {
        URL.revokeObjectURL(previewFile.url);
      }
    };
  }, [previewFile]);

  useEffect(() => {
    if (selectedModel === "wine") {
      setCustomWineSize({ en: "8", derinlik: "8", yukseklik: "32" });
    }
  }, [selectedModel]);

  const model = kutuModelleri.find((item) => item.id === selectedModel) ?? kutuModelleri[0];

  return (
    <div className="min-h-screen bg-white text-slate-900">
      <Navbar currentPath="/kutu-tasarimi" />
      <main className="mx-auto w-full max-w-6xl space-y-8 px-4 py-8 sm:px-6 sm:py-10 lg:px-10">
        <header className="space-y-3">
          <Link href="/" className="text-sm font-semibold text-[#2958da] hover:text-[#1f45b4]">
            {"<- Ana sayfaya dön"}
          </Link>
          <h1 className="text-2xl font-bold sm:text-3xl md:text-4xl">Ambalaj Kutu Tasarimi</h1>
          <p className="text-sm text-slate-600">
            3 farkli kutu modelini olcu, adet, selefon ve baski kapsama secenekleriyle inceleyebilir; tasarim veya
            gorsel dosyanizi yukleyerek teklif talebi olusturabilirsiniz.
          </p>
        </header>

        <section className="rounded-3xl border border-[#2958da]/20 bg-white p-4 shadow-sm sm:p-6">
          <h2 className="text-lg font-bold text-slate-900 sm:text-xl">Kutu Modelini Secin</h2>
          <div className="mt-4 grid gap-3 md:grid-cols-3">
            {kutuModelleri.map((item) => (
              <button
                type="button"
                key={item.id}
                onClick={() => {
                  setSelectedModel(item.id);
                  setPreviewFile(null);
                }}
                className={`rounded-2xl border p-4 text-left transition ${
                  selectedModel === item.id
                    ? "border-[#2958da] bg-[#2958da]/5 shadow-sm"
                    : "border-slate-200 hover:border-[#2958da]/50"
                }`}
              >
                <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#2958da]">{item.kisaEtiket}</p>
                <h3 className="mt-1 text-base font-semibold text-slate-900">{item.ad}</h3>
                <p className="mt-1 text-sm text-slate-600">{item.ozet}</p>
              </button>
            ))}
          </div>
        </section>

        <section className="grid gap-6 lg:grid-cols-[1.1fr_1fr]">
          <article className="min-w-0 self-start space-y-4 overflow-hidden rounded-3xl border border-[#2958da]/20 bg-white p-4 shadow-sm sm:p-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#2958da]">{model.kisaEtiket}</p>
              <h2 className="mt-1 text-xl font-bold text-slate-900 sm:text-2xl">{model.ad}</h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{model.aciklama}</p>
            </div>

            {selectedModel === "wine" ? (
              <DynamicWineBoxPreview size={customWineSize} />
            ) : (
              <div className="relative h-[220px] overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 sm:h-[280px]">
                <Image
                  src={model.gorsel}
                  alt={`${model.ad} gorseli`}
                  fill
                  className="object-contain p-4"
                  priority
                />
              </div>
            )}

            <div className="grid gap-3 sm:grid-cols-2">
              {model.oneCikanlar.map((madde) => (
                <div key={madde} className="rounded-xl border border-slate-200 bg-slate-50 p-3 text-sm text-slate-700">
                  {madde}
                </div>
              ))}
            </div>

            <InfoTable title="Adete Gore Fiyatlar" headers={["Adet", "Birim Fiyat", "Toplam"]} rows={model.adetFiyatlari} />
            <InfoTable
              title="Olcu Seçenekleri"
              headers={model.olcuBasliklari}
              rows={model.olculer}
            />

            <div className="rounded-2xl border border-slate-200 p-4">
              <h3 className="text-sm font-semibold text-slate-900">Secenekler</h3>
              <div className="mt-3 grid gap-3 sm:grid-cols-2">
                {model.secenekler.map((secenek) => (
                  <div key={secenek.baslik} className="rounded-xl border border-slate-200 bg-slate-50 p-3">
                    <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#2958da]">{secenek.baslik}</p>
                    <p className="mt-1 text-sm text-slate-700">{secenek.degerler}</p>
                  </div>
                ))}
              </div>
            </div>
          </article>

          <form className="min-w-0 space-y-4 rounded-3xl border border-[#2958da]/20 bg-white p-4 shadow-sm sm:p-6 lg:p-7">
            <h2 className="text-xl font-bold text-slate-900 sm:text-2xl">Teklif ve Tasarim Gonder</h2>
            <p className="text-sm text-slate-600">
              Secilen model: <span className="font-semibold text-slate-900">{model.ad}</span>
            </p>

            <Select
              label="Kutu Modeli"
              value={selectedModel}
              onChange={setSelectedModel}
              options={kutuModelleri.map((item) => ({ label: item.ad, value: item.id }))}
            />
            <Select label="Olcu" options={model.olculer.map((item) => item[0])} />
            <Select label="Adet" options={model.adetFiyatlari.map((item) => item[0])} />
            {selectedModel === "wine" && (
              <div className="space-y-3 rounded-2xl border border-[#2958da]/20 bg-slate-50 p-4">
                <p className="text-sm font-semibold text-slate-900">Ozel Boyut Girisi (cm)</p>
                <div className="grid gap-3 sm:grid-cols-3">
                  <Input
                    label="En"
                    type="number"
                    value={customWineSize.en}
                    onChange={(value) => setCustomWineSize((prev) => ({ ...prev, en: value }))}
                    min="1"
                    step="0.1"
                  />
                  <Input
                    label="Derinlik"
                    type="number"
                    value={customWineSize.derinlik}
                    onChange={(value) => setCustomWineSize((prev) => ({ ...prev, derinlik: value }))}
                    min="1"
                    step="0.1"
                  />
                  <Input
                    label="Yukseklik"
                    type="number"
                    value={customWineSize.yukseklik}
                    onChange={(value) => setCustomWineSize((prev) => ({ ...prev, yukseklik: value }))}
                    min="1"
                    step="0.1"
                  />
                </div>
                <p className="text-xs text-slate-600">
                  Girdiginiz olcuye gore soldaki kutu onizlemesi anlik olarak oranlanir.
                </p>
              </div>
            )}
            {model.secenekler.map((secenek) =>
              secenek.degerler.includes("/") ? (
                <Select
                  key={secenek.baslik}
                  label={secenek.baslik}
                  options={secenek.degerler.split("/").map((item) => item.trim())}
                />
              ) : (
                <Input key={secenek.baslik} label={secenek.baslik} placeholder={secenek.degerler} />
              )
            )}
            <Input label="Iletisim E-postasi" type="email" placeholder="ornek@firma.com" />

            <FileInput
              label={model.yuklemeTipi === "gorsel" ? "Resim Ekle" : "Tasarim Ekle"}
              helperText={
                model.yuklemeTipi === "gorsel"
                  ? "PNG, JPG veya PDF formatinda urun gorseli yukleyebilirsiniz."
                  : "AI, PSD, PDF, PNG veya JPG formatinda tasarim dosyasi yukleyebilirsiniz."
              }
              onFileChange={setPreviewFile}
            />

            <div className="space-y-3 border-t border-slate-200 pt-4">
              <p className="text-sm font-semibold text-slate-700">Yuklenen Icerik Onizlemesi</p>
              <div className="relative h-[220px] overflow-hidden rounded-xl border border-slate-200 bg-slate-50 sm:h-[280px]">
                {!previewFile && (
                  <div className="flex h-full items-center justify-center px-4 text-center text-xs text-slate-500">
                    Dosya yuklediginde burada onizleme gorunur.
                  </div>
                )}
                {previewFile?.type === "image" && (
                  <img src={previewFile.url} alt="Yuklenen tasarim gorsel onizleme" className="h-full w-full object-contain" />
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

            <div className="space-y-2 rounded-2xl border border-[#2958da]/20 bg-white p-4 text-sm">
              <div className="flex items-center justify-between gap-3">
                <span className="min-w-0 pr-2 text-slate-600">KDV</span>
                <span className="shrink-0 text-right font-semibold text-slate-900">%20</span>
              </div>
              <div className="flex items-center justify-between gap-3">
                <span className="min-w-0 pr-2 text-slate-600">Secilen birim fiyat:</span>
                <span className="shrink-0 font-semibold text-right text-slate-900">{model.adetFiyatlari[0][1]}</span>
              </div>
              <div className="flex items-center justify-between gap-3">
                <span className="min-w-0 pr-2 text-slate-600">Baslangic toplam:</span>
                <span className="shrink-0 font-semibold text-right text-slate-900">{model.adetFiyatlari[0][2]}</span>
              </div>
              <div className="flex items-center justify-between gap-3 border-t border-[#2958da]/20 pt-2">
                <span className="min-w-0 pr-2 font-semibold text-slate-900">Not:</span>
                <span className="shrink-0 text-right text-xs font-semibold text-[#2958da]">Net teklif siparise gore hesaplanir</span>
              </div>
            </div>

            <button
              type="submit"
              className="w-full rounded-xl bg-[#2958da] px-5 py-3 font-semibold text-white transition hover:bg-[#1f45b4]"
            >
              Teklif Talebi Gonder
            </button>
          </form>
        </section>
      </main>
    </div>
  );
}

function Input({ label, type, placeholder, defaultValue, value, onChange, min, step }) {
  return (
    <label className="block min-w-0">
      <span className="mb-2 block text-sm text-slate-700">{label}</span>
      <input
        type={type}
        placeholder={placeholder}
        defaultValue={defaultValue}
        value={value}
        min={min}
        step={step}
        onChange={(event) => onChange?.(event.target.value)}
        className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm outline-none transition focus:border-[#2958da]"
      />
    </label>
  );
}

function Select({ label, options, disabled = false, value, onChange }) {
  return (
    <label className="block min-w-0">
      <span className="mb-2 block text-sm text-slate-700">{label}</span>
      <select
        disabled={disabled}
        value={value}
        onChange={(event) => onChange?.(event.target.value)}
        className={`w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm outline-none transition focus:border-[#2958da] ${
          disabled ? "cursor-not-allowed bg-slate-100 text-slate-500" : "bg-white"
        }`}
      >
        {options.map((option) => {
          if (typeof option === "object") {
            return (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            );
          }

          return <option key={option}>{option}</option>;
        })}
      </select>
    </label>
  );
}

function FileInput({ label, onFileChange, helperText }) {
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
      <p className="mt-2 text-xs text-slate-500">{helperText}</p>
      <p className="mt-1 text-xs text-slate-500">Maksimum dosya boyutu: 50 MB</p>
    </label>
  );
}

function InfoTable({ title, headers, rows }) {
  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200">
      <div className="border-b border-slate-200 bg-slate-50 px-4 py-3">
        <h3 className="text-sm font-semibold text-slate-900">{title}</h3>
      </div>
      <div className="overflow-x-auto">
        <table className="min-w-full text-sm">
          <thead>
            <tr className="border-b border-slate-200">
              {headers.map((header) => (
                <th key={header} className="px-4 py-2 text-left font-semibold text-slate-700">
                  {header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, rowIndex) => (
              <tr key={`${title}-${rowIndex}`} className="border-b border-slate-100 last:border-0">
                {row.map((cell, cellIndex) => (
                  <td key={`${title}-${rowIndex}-${cellIndex}`} className="px-4 py-2 text-slate-700">
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function DynamicWineBoxPreview({ size }) {
  const en = parseDimension(size.en);
  const derinlik = parseDimension(size.derinlik);
  const yukseklik = parseDimension(size.yukseklik);

  const onYuzGenislik = clamp(40 + en * 7, 60, 180);
  const kutuYuksekligi = clamp(70 + yukseklik * 3, 110, 240);
  const yanYuzDerinligi = clamp(16 + derinlik * 3, 20, 90);

  return (
    <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
      <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#2958da]">Canli Boyut Onizlemesi</p>
      <div className="mt-3 flex h-[220px] items-end justify-center sm:h-[280px]">
        <svg viewBox="0 0 320 280" className="h-full w-full max-w-[320px]">
          <polygon
            points={`${100 + onYuzGenislik},40 ${100 + onYuzGenislik + yanYuzDerinligi},25 ${100 + onYuzGenislik + yanYuzDerinligi},${
              25 + kutuYuksekligi
            } ${100 + onYuzGenislik},${40 + kutuYuksekligi}`}
            fill="#4f7bff"
            fillOpacity="0.85"
          />
          <rect x="100" y="40" width={onYuzGenislik} height={kutuYuksekligi} rx="6" fill="#2958da" />
          <polygon
            points={`100,40 ${100 + yanYuzDerinligi},25 ${100 + onYuzGenislik + yanYuzDerinligi},25 ${100 + onYuzGenislik},40`}
            fill="#8fb0ff"
          />
          <text x="100" y="16" fill="#1e3a8a" fontSize="12" fontWeight="700">
            En: {en} cm
          </text>
          <text x="206" y="16" fill="#1e3a8a" fontSize="12" fontWeight="700">
            Derinlik: {derinlik} cm
          </text>
          <text x="20" y="155" fill="#1e3a8a" fontSize="12" fontWeight="700">
            Yukseklik: {yukseklik} cm
          </text>
        </svg>
      </div>
    </div>
  );
}

function parseDimension(value) {
  const number = Number.parseFloat(value);
  if (Number.isNaN(number) || number <= 0) {
    return 1;
  }

  return number;
}

function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

const kutuModelleri = [
  {
    id: "drawer",
    kisaEtiket: "Model 1",
    ad: "Ozel Cekmeceli Kutu",
    ozet: "Kaydirma cekmeceli premium acilis deneyimi.",
    aciklama:
      "Unboxing deneyimini ozel kilan, cekmeceli yapida zarif karton kutu modelidir. Dogal kraft veya klasik beyaz malzeme secilebilir; 3D editor sablonu veya size ozel tasarim uygulanabilir.",
    oneCikanlar: ["Kaydirma cekmece mekanizmasi", "Kraft veya klasik beyaz secenegi", "Premium urun sunumu icin ideal"],
    gorsel: "/customDrawerbow.avif",
    adetFiyatlari: [
      ["30", "177,45 TL / adet", "5323,50 TL"],
      ["60", "95,55 TL / adet", "5733,00 TL"],
      ["90", "68,25 TL / adet", "6142,50 TL"],
      ["120", "54,21 TL / adet", "6505,20 TL"],
    ],
    olcuBasliklari: ["Olcu", "Birim Fiyat"],
    olculer: [
      ["3 cm x 9 cm x 3 cm", "177,45 TL / adet"],
      ["7 cm x 12 cm x 5 cm", "190,32 TL / adet"],
      ["8 cm x 8 cm x 3 cm", "181,35 TL / adet"],
      ["12 cm x 12 cm x 5 cm", "190,32 TL / adet"],
    ],
    secenekler: [{ baslik: "Selefon (Yuzey Kaplama)", degerler: "Parlak / Selefonsuz / Mat" }],
    yuklemeTipi: "tasarim",
  },
  {
    id: "hanger",
    kisaEtiket: "Model 2",
    ad: "Ozel Askili Gecmeli Kilitli Urun Kutusu",
    ozet: "Euro slot askili, ustten acilan cok amacli kutu.",
    aciklama:
      "Kucuk elektronik, tekstil aksesuari, sac aksesuari ve kirtasiye urunleri icin tasarlanan; ustten acilan ve aski slotu bulunan cok yonlu urun kutusudur.",
    oneCikanlar: ["Perakende rafinda askiya uygun yapi", "Farkli sektorlerde kullanim", "Dis veya dis+ic baski kapsama secenegi"],
    gorsel: "/customHangerSnapProductBox.avif",
    adetFiyatlari: [
      ["30", "388,05 TL / adet", "11641,50 TL"],
      ["60", "199,29 TL / adet", "11957,40 TL"],
      ["90", "136,89 TL / adet", "12320,10 TL"],
      ["120", "105,30 TL / adet", "12636,00 TL"],
      ["150", "86,19 TL / adet", "12928,50 TL"],
    ],
    olcuBasliklari: ["Olcu Kodu", "Birim Fiyat"],
    olculer: [
      ["RH18i (6 cm x 6 cm x 6 cm)", "88,14 TL / adet"],
      ["RH18ii (7 cm x 3 cm x 8 cm)", "86,19 TL / adet"],
      ["RH21i (7 cm x 7 cm x 7 cm)", "88,14 TL / adet"],
      ["RH24 (7 cm x 5 cm x 12 cm)", "92,04 TL / adet"],
      ["RH24iii (8 cm x 8 cm x 8 cm)", "92,82 TL / adet"],
      ["RH25 (7 cm x 7 cm x 11 cm)", "92,82 TL / adet"],
      ["RH26 (8 cm x 8 cm x 10 cm)", "92,82 TL / adet"],
      ["RH28i (6 cm x 6 cm x 16 cm)", "92,82 TL / adet"],
      ["RH29 (9 cm x 6 cm x 14 cm)", "92,82 TL / adet"],
      ["RH30 (10 cm x 10 cm x 10 cm)", "93,21 TL / adet"],
      ["RH34 (18 cm x 8 cm x 8 cm)", "104,13 TL / adet"],
      ["RH35 (10 cm x 10 cm x 15 cm)", "104,13 TL / adet"],
      ["RH36 (12 cm x 12 cm x 12 cm)", "104,52 TL / adet"],
      ["RH39 (13 cm x 13 cm x 13 cm)", "104,52 TL / adet"],
      ["RH40i (10 cm x 10 cm x 20 cm)", "104,52 TL / adet"],
      ["RH43 (18 cm x 3 cm x 22 cm)", "103,74 TL / adet"],
      ["RH45 (15 cm x 15 cm x 15 cm)", "104,91 TL / adet"],
    ],
    secenekler: [
      { baslik: "Malzeme Rengi", degerler: "Kraft / Premium Beyaz / Ekonomik Beyaz" },
      { baslik: "Selefon (Yuzey Kaplama)", degerler: "Parlak / Mat" },
      { baslik: "Baski Kapsama", degerler: "Dis Yuzey / Dis + Ic Yuzey" },
    ],
    yuklemeTipi: "tasarim",
  },
  {
    id: "wine",
    kisaEtiket: "Model 3",
    ad: "Ozel Otomatik Tabanli Sarap Kutusu",
    ozet: "Sise urunleri vitrinlemek icin ustten acilan kutu.",
    aciklama:
      "Magaza rafinda sarap siselerini etkili sunmak icin tasarlanmis, ustten acilan otomatik tabanli kutu modelidir. Baski canliligini koruyan ince ve hafif parlak koruyucu film uygulanir.",
    oneCikanlar: ["Sise sunumu icin optimize yapi", "Koruyucu hafif parlak film", "Perakende vitrin odakli tasarim"],
    gorsel: "/customAutoBottomWİneBox.avif",
    adetFiyatlari: [
      ["30", "308,88 TL / adet", "9266,40 TL"],
      ["60", "171,60 TL / adet", "10296,00 TL"],
      ["90", "114,66 TL / adet", "10319,40 TL"],
      ["120", "91,26 TL / adet", "10951,20 TL"],
    ],
    olcuBasliklari: ["Dis Olcu Kodu", "Olcu"],
    olculer: [["P48", "8 cm x 8 cm x 32 cm"]],
    secenekler: [{ baslik: "Not", degerler: "Sarap disinda sise formundaki premium urunler icin de uygundur." }],
    yuklemeTipi: "gorsel",
  },
];
