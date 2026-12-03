import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import type { Product } from "@/lib/types/product";
import ProductCard from "@/components/shop/ProductCard";
import Reveal from "@/components/shop/Reveal";
import Counter from "@/components/shop/Counter";
import CakeIllustration from "@/components/shop/CakeIllustration";
import Confetti from "@/components/shop/Confetti";
import Faq from "@/components/shop/Faq";

const occasions = [
  "Ulang tahun",
  "Pernikahan",
  "Wisuda",
  "Baby shower",
  "Anniversary",
  "Farewell party",
  "Gathering kantor",
];

const categories = [
  { title: "Ulang tahun anak", desc: "Warna cerah, karakter favorit", tint: "#FBEAF0" },
  { title: "Ulang tahun dewasa", desc: "Elegan dan minimalis", tint: "#FBF0DC" },
  { title: "Custom desain", desc: "Sesuai request & tema acara", tint: "#EEF1E9" },
  { title: "Tanpa gula tambahan", desc: "Pilihan yang lebih sehat", tint: "#FBEAF0" },
];

const steps = [
  { number: "01", title: "Pilih kue", desc: "Jelajahi katalog dan pilih kue favoritmu." },
  { number: "02", title: "Sesuaikan pesanan", desc: "Tentukan ukuran, rasa, dan catatan khusus." },
  { number: "03", title: "Bayar aman", desc: "Selesaikan pembayaran lewat payment gateway terpercaya." },
  { number: "04", title: "Ambil kue", desc: "Kami kabari begitu kuemu siap diambil." },
];

const features = [
  { title: "Custom sepenuhnya", desc: "Pilih rasa, ukuran, dan tulisan sesuai keinginanmu.", color: "#D1477A", bg: "#FBEAF0" },
  { title: "Jadwal fleksibel", desc: "Tentukan sendiri tanggal pengambilan kuemu.", color: "#B9781E", bg: "#FBF0DC" },
  { title: "Pembayaran aman", desc: "Transaksi terlindungi lewat payment gateway terpercaya.", color: "#5F6E52", bg: "#EEF1E9" },
  { title: "Kemasan rapi", desc: "Dikemas aman supaya kue sampai dalam kondisi sempurna.", color: "#D1477A", bg: "#FBEAF0" },
  { title: "Rasa terjamin", desc: "Bahan berkualitas, resep teruji, konsisten setiap pesanan.", color: "#B9781E", bg: "#FBF0DC" },
  { title: "Respon cepat", desc: "Tim kami sigap membantu dari pesan sampai kue jadi.", color: "#5F6E52", bg: "#EEF1E9" },
];

const testimonials = [
  { name: "Dinda R.", text: "Kuenya cantik banget dan rasanya pas, nggak terlalu manis. Anak saya suka sekali!" },
  { name: "Farhan A.", text: "Proses pesan gampang, kuenya selesai tepat waktu buat acara kantor." },
  { name: "Melati S.", text: "Custom tulisan di atas kue rapi, sesuai request. Pasti order lagi." },
];

const faqs = [
  { question: "Berapa lama proses pemesanan?", answer: "Minimal H-2 sebelum tanggal pengambilan, tergantung tingkat kerumitan desain kue." },
  { question: "Apakah saya bisa request desain sendiri?", answer: "Bisa banget. Tulis catatan desain saat checkout, tim kami akan konsultasikan sebelum mulai produksi." },
  { question: "Metode pembayaran apa yang tersedia?", answer: "Pembayaran online yang aman lewat berbagai metode: transfer bank, e-wallet, dan kartu." },
  { question: "Apakah kue bisa diantar?", answer: "Saat ini kami melayani ambil di tempat. Info pengiriman akan diperbarui di halaman ini." },
];

const stats: { value: number; suffix?: string; label: string; isPlain?: boolean }[] = [
  { value: 500, suffix: "+", label: "Kue terkirim" },
  { value: 50, suffix: "+", label: "Varian rasa" },
  { value: 4.9, label: "Rating rata-rata", isPlain: true },
];

const dotPatternStyle = {
  backgroundImage: "radial-gradient(rgba(59,36,23,0.06) 1px, transparent 1px)",
  backgroundSize: "26px 26px",
};

const galleryTints = ["#D1477A", "#E8A33D", "#8B9A7A", "#B9781E"];

function StarRow() {
  return (
    <div className="flex gap-0.5 mb-2" aria-hidden="true">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} width="14" height="14" viewBox="0 0 20 20" fill="#E8A33D">
          <path d="M10 1.5l2.6 5.6 6.1.6-4.6 4.1 1.3 6-5.4-3.1-5.4 3.1 1.3-6L1.3 7.7l6.1-.6L10 1.5z" />
        </svg>
      ))}
    </div>
  );
}

export default async function HomePage() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  const { data: products } = await supabase
    .from("products")
    .select("*")
    .eq("is_available", true)
    .order("created_at", { ascending: false })
    .limit(8);

  const allProducts = (products ?? []) as Product[];
  const favoriteProducts = allProducts.slice(0, 4);
  const galleryProducts = allProducts.slice(4, 8);
  const galleryLayout = ["col-span-2 row-span-2", "col-span-1", "col-span-1", "col-span-2"];

  return (
    <div className="bg-[#FBF1E7] overflow-x-hidden" style={dotPatternStyle}>
      {/* ================= HERO ================= */}
      <section className="max-w-6xl mx-auto px-4 md:px-6 pt-8 md:pt-12">
        <div className="relative overflow-hidden rounded-[2rem] md:rounded-[2.5rem] shadow-2xl shadow-[#D1477A]/25 min-h-[560px] md:min-h-[660px] flex items-end">
          {/* layer foto terpisah, biar animasi zoom gak ikut narik teks/tombol */}
          <div
            className="absolute inset-0 bg-cover bg-center animate-kenburns"
            style={{ backgroundImage: "url('https://images.pexels.com/photos/5610353/pexels-photo-5610353.jpeg?auto=compress&cs=tinysrgb&w=1920')" }}
          />
          {/* gradient dari bawah aja, atas foto tetap bersih penuh */}
          <div
            className="pointer-events-none absolute inset-0"
            style={{ background: "linear-gradient(to top, rgba(30,10,18,0.94) 0%, rgba(59,20,36,0.7) 30%, rgba(59,20,36,0.15) 58%, transparent 78%)" }}
          />
          <div
            className="pointer-events-none absolute inset-0 opacity-[0.08]"
            style={{ backgroundImage: "radial-gradient(#FFFFFF 1.5px, transparent 1.5px)", backgroundSize: "24px 24px" }}
          />

          <Confetti count={6} colors={["#FFFFFF", "#FFD98A"]} />

          {/* scroll cue */}
          <div className="pointer-events-none absolute top-6 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center gap-1.5 text-white/70">
            <span className="text-[10px] tracking-[0.2em] uppercase">Scroll</span>
            <svg width="14" height="14" viewBox="0 0 20 20" fill="none" className="animate-bounce">
              <path d="M4 7l6 6 6-6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>

          <div className="relative w-full px-6 md:px-16 pt-24 pb-12 md:pb-16">
            <div className="max-w-xl">
              <Reveal>
                <span className="inline-block rounded-full bg-white/15 backdrop-blur px-4 py-1.5 text-xs font-medium text-white mb-6">
                  Kue ulang tahun custom
                </span>
              </Reveal>

              <h1 className="font-[var(--font-fraunces)] leading-[1.05]">
                <span
                  className="block italic text-2xl md:text-4xl text-white tracking-wide animate-text-wipe"
                  style={{ animationDelay: "0.1s" }}
                >
                  Setiap pesanan
                </span>
                <span
                  className="block text-5xl md:text-6xl lg:text-7xl font-medium text-white mt-1 tracking-tight animate-text-wipe"
                  style={{ animationDelay: "0.4s" }}
                >
                  adalah{" "}
                  <span className="animate-gold-glow" style={{ color: "#FFD98A" }}>
                    perayaan
                  </span>
                </span>
              </h1>

              <Reveal delay={200}>
                <p className="mt-6 text-white/80 max-w-md">
                  Kue dipanggang dan dihias dengan tangan, dibuat khusus untuk momen spesialmu.
                </p>
              </Reveal>

              <Reveal delay={300}>
                <div className="mt-9 flex items-center gap-3 flex-wrap">
                  <Link
                    href="/produk"
                    className="rounded-lg bg-white px-6 py-3 text-sm font-medium text-[#D1477A] transition-all duration-200 hover:bg-[#FBF1E7] hover:shadow-xl active:scale-[0.98]"
                  >
                    Lihat produk
                  </Link>
                  {user ? (
                    <Link
                      href="/profil"
                      className="rounded-lg border border-white/40 px-6 py-3 text-sm font-medium text-white transition-all duration-200 hover:bg-white/10 active:scale-[0.98]"
                    >
                      Profil saya
                    </Link>
                  ) : (
                    <Link
                      href="/register"
                      className="rounded-lg border border-white/40 px-6 py-3 text-sm font-medium text-white transition-all duration-200 hover:bg-white/10 active:scale-[0.98]"
                    >
                      Buat akun
                    </Link>
                  )}
                </div>
              </Reveal>

              <Reveal delay={380}>
                <div className="mt-7 flex items-center gap-2 text-sm text-white/70">
                  <span className="flex items-center gap-1">
                    <svg width="13" height="13" viewBox="0 0 20 20" fill="#FFD98A"><path d="M10 1.5l2.6 5.6 6.1.6-4.6 4.1 1.3 6-5.4-3.1-5.4 3.1 1.3-6L1.3 7.7l6.1-.6L10 1.5z"/></svg>
                    4.9 rating pelanggan
                  </span>
                  <span className="h-1 w-1 rounded-full bg-white/40" />
                  <span>500+ kue terkirim</span>
                </div>
              </Reveal>
            </div>
          </div>
        </div>

        <div className="relative z-10 -mt-8 md:-mt-12 grid grid-cols-3 gap-3 md:gap-5 px-2 md:px-10">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={500 + i * 100}>
              <div className="rounded-2xl bg-white shadow-xl shadow-[#3B2417]/10 border border-[#3B2417]/5 py-5 px-2 text-center">
                <p className="font-[var(--font-fraunces)] text-2xl md:text-3xl text-[#D1477A]">
                  {s.isPlain ? s.value : <Counter target={s.value} suffix={s.suffix} />}
                </p>
                <p className="mt-1 text-[11px] md:text-xs text-[#3B2417]/55">{s.label}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ================= MARQUEE ================= */}
      <div className="mt-16 overflow-hidden border-y border-[#3B2417]/10 bg-white py-4">
        <div className="flex gap-10 whitespace-nowrap animate-marquee">
          {[...occasions, ...occasions].map((item, i) => (
            <span key={i} className="flex items-center gap-2 text-sm font-medium text-[#3B2417]/50">
              <span className="h-1.5 w-1.5 rounded-full bg-[#D1477A]" />
              {item}
            </span>
          ))}
        </div>
      </div>

      {/* ================= KATEGORI ================= */}
      <section className="max-w-5xl mx-auto px-6 py-20">
        <Reveal>
          <p className="text-center text-sm font-medium text-[#D1477A] mb-3">Jelajahi</p>
        </Reveal>
        <Reveal delay={80}>
          <h2 className="font-[var(--font-fraunces)] text-2xl md:text-3xl text-[#3B2417] text-center mb-12">
            Pesan sesuai kebutuhanmu
          </h2>
        </Reveal>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {categories.map((c, i) => (
            <Reveal key={c.title} delay={i * 100}>
              <Link
                href="/produk"
                className="group block rounded-2xl p-5 h-full transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
                style={{ backgroundColor: c.tint }}
              >
                <div className="h-9 w-9 rounded-full bg-white/70 flex items-center justify-center mb-4 transition-transform duration-300 group-hover:scale-110">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#D1477A]" />
                </div>
                <h3 className="font-medium text-[#3B2417] text-sm mb-1">{c.title}</h3>
                <p className="text-xs text-[#3B2417]/60">{c.desc}</p>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ================= CARA PESAN ================= */}
      <section className="relative max-w-5xl mx-auto px-6 py-20">
        <div className="pointer-events-none absolute top-0 right-0 h-64 w-64 rounded-full bg-[#8B9A7A]/8 animate-float-slow" />

        <Reveal>
          <p className="text-center text-sm font-medium text-[#D1477A] mb-3">Simpel & cepat</p>
        </Reveal>
        <Reveal delay={80}>
          <h2 className="font-[var(--font-fraunces)] text-2xl md:text-3xl text-[#3B2417] text-center mb-14">
            Cara pesan
          </h2>
        </Reveal>

        <div className="relative grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="hidden md:block absolute top-6 left-[12%] right-[12%] h-px bg-[#3B2417]/10" />
          {steps.map((step, i) => (
            <Reveal key={step.number} delay={i * 120} className="relative text-center">
              <div className="relative z-10 mx-auto h-12 w-12 rounded-full bg-[#D1477A] text-white flex items-center justify-center font-[var(--font-fraunces)] text-lg shadow-lg shadow-[#D1477A]/25">
                {step.number}
              </div>
              <h3 className="mt-4 font-medium text-[#3B2417]">{step.title}</h3>
              <p className="mt-1 text-sm text-[#3B2417]/60">{step.desc}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ================= FITUR ================= */}
      <section className="max-w-5xl mx-auto px-6 py-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {features.map((f, i) => (
            <Reveal key={f.title} delay={i * 100}>
              <div
                className="rounded-2xl bg-white border-t-4 p-6 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl h-full"
                style={{ borderColor: f.color, boxShadow: "0 1px 2px rgba(59,36,23,0.06)" }}
              >
                <div className="h-10 w-10 rounded-full flex items-center justify-center mb-4" style={{ backgroundColor: f.bg }}>
                  <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: f.color }} />
                </div>
                <h3 className="font-medium text-[#3B2417] mb-1">{f.title}</h3>
                <p className="text-sm text-[#3B2417]/60">{f.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ================= PRODUK FAVORIT ================= */}
      <section className="max-w-5xl mx-auto px-6 py-20">
        <Reveal>
          <div className="flex items-center justify-between mb-6">
            <div>
              <p className="text-sm font-medium text-[#D1477A] mb-1">Terlaris minggu ini</p>
              <h2 className="font-[var(--font-fraunces)] text-2xl text-[#3B2417]">Produk favorit</h2>
            </div>
            <Link href="/produk" className="text-sm font-medium text-[#D1477A] hover:text-[#A6355F] transition-colors">
              Lihat semua →
            </Link>
          </div>
        </Reveal>

        {favoriteProducts.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {favoriteProducts.map((product, i) => (
              <Reveal key={product.id} delay={i * 90} className="relative">
                {i === 0 && (
                  <span className="absolute top-3 left-3 z-10 rounded-full bg-[#E8A33D] px-2.5 py-1 text-[10px] font-medium text-[#412402] shadow">
                    Baru
                  </span>
                )}
                <ProductCard product={product} />
              </Reveal>
            ))}
          </div>
        ) : (
          <Reveal>
            <div className="rounded-2xl border border-dashed border-[#3B2417]/20 p-10 text-center text-sm text-[#3B2417]/50">
              Belum ada produk yang tersedia saat ini.
            </div>
          </Reveal>
        )}
      </section>

      {/* ================= GALERI ================= */}
      <section className="max-w-5xl mx-auto px-6 py-20">
        <Reveal>
          <p className="text-center text-sm font-medium text-[#D1477A] mb-3">Portofolio</p>
        </Reveal>
        <Reveal delay={80}>
          <h2 className="font-[var(--font-fraunces)] text-2xl md:text-3xl text-[#3B2417] text-center mb-12">
            Galeri kreasi kami
          </h2>
        </Reveal>

        <div className="grid grid-cols-2 md:grid-cols-4 grid-rows-2 gap-4 h-[420px]">
          {galleryLayout.map((span, i) => {
            const product = galleryProducts[i];
            return (
              <Reveal key={i} delay={i * 100} className={`${span} h-full`}>
                {product?.image_url ? (
                  <div className="group relative h-full w-full overflow-hidden rounded-2xl">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={product.image_url}
                      alt={product.name}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#3B2417]/60 via-transparent to-transparent" />
                    <p className="absolute bottom-3 left-3 text-sm font-medium text-white">{product.name}</p>
                  </div>
                ) : (
                  <div
                    className="h-full w-full rounded-2xl flex items-center justify-center"
                    style={{ backgroundColor: `${galleryTints[i % galleryTints.length]}15` }}
                  >
                    <CakeIllustration size={span.includes("col-span-2") ? 120 : 80} />
                  </div>
                )}
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* ================= TESTIMONI ================= */}
      <section className="relative max-w-5xl mx-auto px-6 py-20">
        <div className="pointer-events-none absolute bottom-0 left-0 h-56 w-56 rounded-full bg-[#E8A33D]/8 animate-float-slow" />

        <Reveal>
          <p className="text-center text-sm font-medium text-[#D1477A] mb-3">Testimoni</p>
        </Reveal>
        <Reveal delay={80}>
          <h2 className="font-[var(--font-fraunces)] text-2xl md:text-3xl text-[#3B2417] text-center mb-14">
            Apa kata pelanggan
          </h2>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <Reveal key={t.name} delay={i * 120}>
              <div className="rounded-2xl bg-white border border-[#3B2417]/10 p-6 h-full transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
                <StarRow />
                <p className="text-sm text-[#3B2417]/70">{t.text}</p>
                <div className="mt-5 flex items-center gap-3">
                  <div className="h-9 w-9 rounded-full bg-[#FBEAF0] flex items-center justify-center font-[var(--font-fraunces)] text-sm text-[#D1477A]">
                    {t.name.charAt(0)}
                  </div>
                  <p className="text-sm font-medium text-[#3B2417]">{t.name}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ================= FAQ ================= */}
      <section className="max-w-3xl mx-auto px-6 py-20">
        <Reveal>
          <p className="text-center text-sm font-medium text-[#D1477A] mb-3">FAQ</p>
        </Reveal>
        <Reveal delay={80}>
          <h2 className="font-[var(--font-fraunces)] text-2xl md:text-3xl text-[#3B2417] text-center mb-12">
            Pertanyaan yang sering ditanyakan
          </h2>
        </Reveal>

        <Reveal delay={150}>
          <Faq items={faqs} />
        </Reveal>
      </section>

      {/* ================= CTA ================= */}
      <section className="max-w-5xl mx-auto px-4 md:px-6 pb-20">
        <div
          className="relative overflow-hidden rounded-[2rem] px-6 py-16 text-center shadow-2xl shadow-[#D1477A]/20"
          style={{ background: "linear-gradient(135deg, #E0578A 0%, #D1477A 60%, #A6355F 100%)" }}
        >
          <div className="pointer-events-none absolute -top-10 -left-10 h-40 w-40 rounded-full bg-white/10 animate-float-slow" />
          <div
            className="pointer-events-none absolute bottom-0 right-0 h-56 w-56 rounded-full bg-white/10 animate-float-slow"
            style={{ animationDelay: "1s" }}
          />
          <Confetti count={6} colors={["#FFFFFF", "#FFD98A"]} />

          <Reveal className="relative">
            <h2 className="font-[var(--font-fraunces)] text-3xl text-white mb-3">Siap pesan kue impianmu?</h2>
            <p className="text-white/80 mb-6">Mulai pesan sekarang, kami siapkan dengan sepenuh hati.</p>
            <Link
              href="/produk"
              className="inline-block rounded-lg bg-white px-6 py-3 text-sm font-medium text-[#D1477A] transition-all duration-200 hover:bg-[#FBF1E7] hover:shadow-xl active:scale-[0.98]"
            >
              Mulai pesan
            </Link>
          </Reveal>
        </div>
      </section>

      {/* ================= FOOTER ================= */}
      <footer className="border-t border-[#3B2417]/10">
        <div className="max-w-5xl mx-auto px-6 py-14 grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="col-span-2">
            <p className="font-[var(--font-fraunces)] text-xl text-[#3B2417] mb-2">CakeHub</p>
            <p className="text-sm text-[#3B2417]/60 max-w-xs">
              Kue custom untuk setiap momen berharga, dipanggang dan dihias dengan tangan.
            </p>
          </div>
          <div>
            <p className="text-sm font-medium text-[#3B2417] mb-3">Produk</p>
            <div className="flex flex-col gap-2 text-sm text-[#3B2417]/60">
              <Link href="/produk" className="hover:text-[#D1477A] transition-colors">Semua produk</Link>
              <Link href="/keranjang" className="hover:text-[#D1477A] transition-colors">Keranjang</Link>
            </div>
          </div>
          <div>
            <p className="text-sm font-medium text-[#3B2417] mb-3">Akun</p>
            <div className="flex flex-col gap-2 text-sm text-[#3B2417]/60">
              <Link href="/login" className="hover:text-[#D1477A] transition-colors">Masuk</Link>
              <Link href="/register" className="hover:text-[#D1477A] transition-colors">Daftar</Link>
            </div>
          </div>
        </div>
        <div className="border-t border-[#3B2417]/10 py-6 text-center text-xs text-[#3B2417]/45">
          &copy; {new Date().getFullYear()} CakeHub. Semua hak dilindungi.
        </div>
      </footer>
    </div>
  );
}