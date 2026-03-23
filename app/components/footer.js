import Image from "next/image";
import Link from "next/link";

const footerLinks = [
  { href: "/", label: "Anasayfa" },
  { href: "/oyun-karti-tasarimi", label: "Oyun Kartı Tasarımı" },
  { href: "/kutu-tasarimi", label: "Ambalaj Kutu Tasarımı" },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="mt-auto border-t border-[#2958da]/20 bg-white">
      <div className="mx-auto grid w-full max-w-7xl gap-8 px-4 py-8 sm:px-6 sm:py-10 lg:grid-cols-3 lg:px-10">
        <div className="space-y-3">
          <Link href="/" className="inline-flex">
            <Image
              src="/rkologo.png"
              alt="RKO Tasarım logosu"
              width={160}
              height={50}
              className="h-10 w-auto"
            />
          </Link>
          <h2 className="text-base font-bold text-[#1f2f57]">RKO Tasarım</h2>
          <p className="max-w-sm text-sm text-slate-700">
            Oyun kartı ve ambalaj kutu tasarımında baskı süreçlerine uyumlu, üretim odaklı profesyonel çözümler.
          </p>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-[0.18em] text-[#2958da]">Hızlı Erişim</h3>
          <nav className="mt-3 flex flex-col gap-2">
            {footerLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-sm text-slate-700 transition hover:text-[#1f45b4]"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-[0.18em] text-[#2958da]">Iletisim</h3>
          <ul className="mt-3 space-y-2 text-sm text-slate-700">
            <li>E-posta: bilgi@rkotasarim.com</li>
            <li>Telefon: +90 (212) 000 00 00</li>
            <li>Konya, Turkiye</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-[#2958da]/15 bg-white px-4 py-4 sm:px-6 lg:px-10">
        <p className="mx-auto w-full max-w-7xl text-xs text-slate-500">
          © {currentYear} RKO Tasarım. Tum haklari saklidir.
        </p>
      </div>
    </footer>
  );
}
