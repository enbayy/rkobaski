export default function Home() {
  const fiyatlar = [
    {
      urun: "Baskili Kargo Kutusu",
      olcu: "20 x 15 x 10 cm",
      adet: "500+",
      birim: "14,90 TL",
      teslim: "7 is gunu",
    },
    {
      urun: "E-Ticaret Urun Kutusu",
      olcu: "30 x 20 x 12 cm",
      adet: "1000+",
      birim: "18,40 TL",
      teslim: "8 is gunu",
    },
    {
      urun: "Yapiskan Etiket",
      olcu: "5 x 8 cm",
      adet: "5000+",
      birim: "1,25 TL",
      teslim: "4 is gunu",
    },
    {
      urun: "Doypack Ambalaj",
      olcu: "14 x 22 cm",
      adet: "2000+",
      birim: "6,80 TL",
      teslim: "6 is gunu",
    },
  ];

  return (
    <div className="bg-slate-50 text-slate-900">
      <main className="mx-auto w-full max-w-6xl px-6 py-14 md:px-10 md:py-20">
        <section className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm md:p-12">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-500">
            Rek Tasarim
          </p>
          <h1 className="mt-4 max-w-3xl text-3xl font-semibold leading-tight md:text-5xl">
            Olcuye Ozel Paketleme ve Baski Cozumleri
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-7 text-slate-600 md:text-lg">
            Markaniza uygun kutu, etiket ve ambalaj urunlerini; net fiyat,
            planli teslimat ve profesyonel uretim sureci ile hazirliyoruz.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href="#fiyatlar"
              className="inline-flex items-center justify-center rounded-xl bg-slate-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-700"
            >
              Fiyat Listesini Incele
            </a>
            <a
              href="#teklif"
              className="inline-flex items-center justify-center rounded-xl border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-100"
            >
              Hizli Teklif Al
            </a>
          </div>
        </section>

        <section className="mt-10 grid gap-4 md:grid-cols-3">
          <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-lg font-semibold">Kutu Baski</h2>
            <p className="mt-3 text-sm leading-6 text-slate-600">
              Kargo kutusu, raf kutusu ve promosyon kutularinda marka baski,
              laminasyon ve ozel kesim secenekleri.
            </p>
          </article>
          <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-lg font-semibold">Etiket Cozumleri</h2>
            <p className="mt-3 text-sm leading-6 text-slate-600">
              Mat, parlak ve selefon kapli etiketler. Gida, kozmetik ve
              e-ticaret paketleri icin dayanikli malzeme secenekleri.
            </p>
          </article>
          <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-lg font-semibold">Esnek Ambalaj</h2>
            <p className="mt-3 text-sm leading-6 text-slate-600">
              Doypack, zipli ve valfli paketlerde renk tutarliligi yuksek baski
              ve raf omrune uygun bariyer katmanlar.
            </p>
          </article>
        </section>

        <section id="fiyatlar" className="mt-12 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm md:p-8">
          <div className="flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
            <div>
              <h2 className="text-2xl font-semibold">Olcuye Gore Ornek Fiyatlar</h2>
              <p className="mt-2 text-sm text-slate-600">
                Fiyatlar KDV haric ortalama birim fiyattir. Net fiyat icin olcu
                ve adet bilgisiyle teklif alin.
              </p>
            </div>
            <p className="text-xs text-slate-500">Guncelleme: Mart 2026</p>
          </div>
          <div className="mt-6 overflow-x-auto">
            <table className="min-w-full border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 text-slate-500">
                  <th className="px-3 py-3 font-medium">Urun</th>
                  <th className="px-3 py-3 font-medium">Olcu</th>
                  <th className="px-3 py-3 font-medium">Min. Adet</th>
                  <th className="px-3 py-3 font-medium">Birim Fiyat</th>
                  <th className="px-3 py-3 font-medium">Tahmini Teslim</th>
                </tr>
              </thead>
              <tbody>
                {fiyatlar.map((kalem) => (
                  <tr key={`${kalem.urun}-${kalem.olcu}`} className="border-b border-slate-100 last:border-0">
                    <td className="px-3 py-3 font-medium">{kalem.urun}</td>
                    <td className="px-3 py-3 text-slate-600">{kalem.olcu}</td>
                    <td className="px-3 py-3 text-slate-600">{kalem.adet}</td>
                    <td className="px-3 py-3 text-slate-900">{kalem.birim}</td>
                    <td className="px-3 py-3 text-slate-600">{kalem.teslim}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="mt-12 grid gap-4 md:grid-cols-3">
          <article className="rounded-2xl border border-slate-200 bg-white p-6">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">
              01
            </p>
            <h3 className="mt-3 text-lg font-semibold">Olcu ve Ihtiyac Analizi</h3>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              Urun boyutu, kullanim alani ve hedef butcenizi baz alarak en uygun
              malzeme ve baski teknigini belirliyoruz.
            </p>
          </article>
          <article className="rounded-2xl border border-slate-200 bg-white p-6">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">
              02
            </p>
            <h3 className="mt-3 text-lg font-semibold">Numune ve Onay Sureci</h3>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              Dijital prova ve gerekirse fiziki numune ile renk, olcu ve kesim
              detaylarini onaya sunuyoruz.
            </p>
          </article>
          <article className="rounded-2xl border border-slate-200 bg-white p-6">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">
              03
            </p>
            <h3 className="mt-3 text-lg font-semibold">Uretim ve Sevkiyat</h3>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              Onay sonrasi planli uretime geciyor, kalite kontrol adimlariyla
              siparisinizi zamaninda sevk ediyoruz.
            </p>
          </article>
        </section>

        <section id="teklif" className="mt-12 rounded-3xl bg-slate-900 p-8 text-white md:p-10">
          <h2 className="text-2xl font-semibold md:text-3xl">
            Projene Ozel Teklif icerigi Hazirlayalim
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-300 md:text-base">
            Olcu, adet ve baski detaylarini ilet; ayni gun icerisinde net
            fiyatlandirma ve tahmini teslim planini paylasalim.
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <a
              href="mailto:teklif@rektasarim.com"
              className="inline-flex items-center justify-center rounded-xl bg-white px-6 py-3 text-sm font-semibold text-slate-900 transition hover:bg-slate-100"
            >
              teklif@rektasarim.com
          </a>
          <a
              href="tel:+905550000000"
              className="inline-flex items-center justify-center rounded-xl border border-white/40 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              +90 555 000 00 00
          </a>
        </div>
        </section>
      </main>
    </div>
  );
}
