import { createFileRoute } from "@tanstack/react-router";
import heroCar from "@/assets/hero-car.jpg";
import carSuv from "@/assets/car-suv.jpg";
import carSedan from "@/assets/car-sedan.jpg";
import carCoupe from "@/assets/car-coupe.jpg";
import carMpv from "@/assets/car-mpv.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "naa2gd — Showroom Mobil Premium Pilihan Anda" },
      { name: "description", content: "naa2gd menghadirkan koleksi mobil baru & bekas berkualitas dengan harga transparan, garansi resmi, dan layanan after-sales terpercaya di seluruh Indonesia." },
      { property: "og:title", content: "naa2gd — Showroom Mobil Premium" },
      { property: "og:description", content: "Temukan mobil impian Anda. Sedan, SUV, MPV, dan Coupe pilihan dengan kredit ringan dan tukar tambah." },
      { property: "og:image", content: heroCar },
    ],
  }),
  component: Index,
});

const cars = [
  { img: carSuv, name: "Aurora SUV X7", type: "SUV", price: "Rp 685 Jt", year: 2024, km: "0 KM", power: "320 HP" },
  { img: carSedan, name: "Velox Sport RS", type: "Sedan", price: "Rp 520 Jt", year: 2024, km: "0 KM", power: "285 HP" },
  { img: carCoupe, name: "Lumen EV Coupe", type: "Electric", price: "Rp 895 Jt", year: 2024, km: "0 KM", power: "410 HP" },
  { img: carMpv, name: "Nawala Family MPV", type: "MPV", price: "Rp 395 Jt", year: 2024, km: "0 KM", power: "210 HP" },
];

const stats = [
  { v: "12+", l: "Tahun Pengalaman" },
  { v: "5.000+", l: "Mobil Terjual" },
  { v: "98%", l: "Pelanggan Puas" },
  { v: "24/7", l: "Layanan Konsultasi" },
];

const services = [
  { t: "Kredit Ringan", d: "DP mulai 10%, tenor sampai 7 tahun bersama leasing partner resmi.", i: "💳" },
  { t: "Tukar Tambah", d: "Hargai mobil lama Anda dengan penilaian fair market dalam 15 menit.", i: "🔄" },
  { t: "Garansi Resmi", d: "Garansi mesin & transmisi hingga 3 tahun untuk semua unit.", i: "🛡️" },
  { t: "Test Drive Gratis", d: "Coba sebelum beli, kami antar unit ke lokasi Anda.", i: "🚗" },
];

const testimonials = [
  { n: "Andi Pratama", r: "Pengusaha, Jakarta", q: "Proses cepat, transparan, dan stafnya benar-benar paham mobil. Sudah dua kali beli di naa2gd." },
  { n: "Sari Wulandari", r: "Dokter, Bandung", q: "Tukar tambah sangat fair, dapat unit baru tanpa drama. Servis after-sales-nya juga rapi." },
  { n: "Reza Hidayat", r: "Content Creator, Bali", q: "Saya beli online, mobil dikirim ke Bali dalam kondisi sempurna. Recommended banget!" },
];

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* NAV */}
      <header className="fixed top-0 inset-x-0 z-50 backdrop-blur-xl bg-background/70 border-b border-border">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <a href="#" className="flex items-center gap-2">
            <span className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-amber-300 grid place-items-center text-primary-foreground font-display font-bold">n</span>
            <span className="font-display font-bold text-lg tracking-tight">naa2gd</span>
          </a>
          <nav className="hidden md:flex items-center gap-8 text-sm text-muted-foreground">
            <a href="#koleksi" className="hover:text-foreground transition">Koleksi</a>
            <a href="#layanan" className="hover:text-foreground transition">Layanan</a>
            <a href="#testimoni" className="hover:text-foreground transition">Testimoni</a>
            <a href="#kontak" className="hover:text-foreground transition">Kontak</a>
          </nav>
          <a href="#kontak" className="text-sm font-medium px-4 py-2 rounded-full bg-primary text-primary-foreground hover:opacity-90 transition">Hubungi Kami</a>
        </div>
      </header>

      {/* HERO */}
      <section className="relative pt-16 bg-hero overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 pt-20 pb-12 md:pt-28 md:pb-20 grid md:grid-cols-2 gap-10 items-center">
          <div className="space-y-7">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-border text-xs uppercase tracking-widest text-muted-foreground">
              <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
              Showroom Resmi · Sejak 2013
            </span>
            <h1 className="font-display font-bold text-5xl md:text-7xl leading-[0.95]">
              Mobil Impian. <br />
              <span className="text-gradient-gold">Tanpa Kompromi.</span>
            </h1>
            <p className="text-lg text-muted-foreground max-w-md">
              naa2gd menghadirkan koleksi mobil baru & bekas berkualitas premium dengan harga transparan, kredit ringan, dan garansi resmi.
            </p>
            <div className="flex flex-wrap gap-3">
              <a href="#koleksi" className="px-6 py-3 rounded-full bg-primary text-primary-foreground font-medium shadow-gold hover:scale-[1.02] transition">
                Lihat Koleksi
              </a>
              <a href="#kontak" className="px-6 py-3 rounded-full border border-border hover:bg-secondary transition font-medium">
                Jadwal Test Drive
              </a>
            </div>
            <div className="flex gap-8 pt-4">
              {stats.slice(0, 3).map((s) => (
                <div key={s.l}>
                  <div className="font-display text-2xl font-bold text-primary">{s.v}</div>
                  <div className="text-xs text-muted-foreground mt-1">{s.l}</div>
                </div>
              ))}
            </div>
          </div>
          <div className="relative">
            <div className="absolute -inset-10 bg-primary/20 blur-3xl rounded-full" aria-hidden />
            <img src={heroCar} alt="Mobil sport premium di showroom naa2gd" width={1920} height={1280} className="relative rounded-2xl shadow-deep w-full" />
          </div>
        </div>
      </section>

      {/* KOLEKSI */}
      <section id="koleksi" className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div>
              <p className="text-primary text-sm uppercase tracking-widest mb-3">Koleksi Pilihan</p>
              <h2 className="font-display text-4xl md:text-5xl font-bold">Temukan kendaraan <br />yang sesuai gaya Anda.</h2>
            </div>
            <p className="text-muted-foreground max-w-sm">Dari SUV tangguh hingga coupe listrik. Setiap unit melewati 150+ titik inspeksi sebelum sampai ke tangan Anda.</p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {cars.map((c) => (
              <article key={c.name} className="group bg-card rounded-2xl overflow-hidden border border-border hover:border-primary/50 transition-all hover:-translate-y-1 duration-300">
                <div className="aspect-[4/3] overflow-hidden bg-secondary">
                  <img src={c.img} alt={c.name} loading="lazy" width={1024} height={768} className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
                </div>
                <div className="p-5 space-y-3">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-primary uppercase tracking-wider">{c.type}</span>
                    <span className="text-muted-foreground">{c.year}</span>
                  </div>
                  <h3 className="font-display text-xl font-semibold">{c.name}</h3>
                  <div className="flex gap-4 text-xs text-muted-foreground border-t border-border pt-3">
                    <span>{c.km}</span><span>·</span><span>{c.power}</span>
                  </div>
                  <div className="flex items-end justify-between pt-2">
                    <div>
                      <div className="text-[10px] uppercase text-muted-foreground tracking-wider">Mulai</div>
                      <div className="font-display font-bold text-lg text-primary">{c.price}</div>
                    </div>
                    <button className="text-xs px-3 py-2 rounded-full border border-border hover:bg-primary hover:text-primary-foreground hover:border-primary transition">Detail →</button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* LAYANAN */}
      <section id="layanan" className="py-24 px-6 bg-card/30 border-y border-border">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <p className="text-primary text-sm uppercase tracking-widest mb-3">Mengapa naa2gd</p>
            <h2 className="font-display text-4xl md:text-5xl font-bold">Pengalaman membeli mobil <span className="text-gradient-gold">yang berbeda.</span></h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((s) => (
              <div key={s.t} className="bg-background rounded-2xl p-7 border border-border hover:border-primary/40 transition">
                <div className="text-3xl mb-5">{s.i}</div>
                <h3 className="font-display text-lg font-semibold mb-2">{s.t}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{s.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* STATS BAND */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {stats.map((s) => (
            <div key={s.l}>
              <div className="font-display text-5xl md:text-6xl font-bold text-gradient-gold">{s.v}</div>
              <div className="text-sm text-muted-foreground mt-2">{s.l}</div>
            </div>
          ))}
        </div>
      </section>

      {/* TESTIMONI */}
      <section id="testimoni" className="py-24 px-6 bg-card/30 border-y border-border">
        <div className="max-w-7xl mx-auto">
          <div className="mb-14">
            <p className="text-primary text-sm uppercase tracking-widest mb-3">Cerita Pelanggan</p>
            <h2 className="font-display text-4xl md:text-5xl font-bold max-w-2xl">Dipercaya ribuan pemilik mobil di Indonesia.</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((t) => (
              <figure key={t.n} className="bg-background rounded-2xl p-7 border border-border">
                <div className="text-primary text-2xl mb-4">★★★★★</div>
                <blockquote className="text-foreground leading-relaxed mb-6">"{t.q}"</blockquote>
                <figcaption>
                  <div className="font-semibold">{t.n}</div>
                  <div className="text-sm text-muted-foreground">{t.r}</div>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* CTA / KONTAK */}
      <section id="kontak" className="py-24 px-6">
        <div className="max-w-5xl mx-auto bg-gradient-to-br from-card to-secondary rounded-3xl p-10 md:p-16 border border-border relative overflow-hidden">
          <div className="absolute -right-20 -top-20 w-80 h-80 bg-primary/20 blur-3xl rounded-full" aria-hidden />
          <div className="relative grid md:grid-cols-2 gap-10 items-center">
            <div>
              <h2 className="font-display text-4xl md:text-5xl font-bold mb-4">Siap berkendara <br /><span className="text-gradient-gold">minggu ini?</span></h2>
              <p className="text-muted-foreground mb-6">Konsultasi gratis dengan product advisor kami. Kami bantu pilihkan mobil sesuai kebutuhan, budget, dan gaya Anda.</p>
              <div className="space-y-2 text-sm">
                <div>📍 Jl. Sudirman Kav. 52, Jakarta Selatan</div>
                <div>📞 +62 811-2233-4455</div>
                <div>✉️ halo@naa2gd.id</div>
              </div>
            </div>
            <form className="space-y-3" onSubmit={(e) => e.preventDefault()}>
              <input className="w-full bg-background border border-border rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-primary" placeholder="Nama lengkap" />
              <input className="w-full bg-background border border-border rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-primary" placeholder="Nomor WhatsApp" />
              <select className="w-full bg-background border border-border rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-primary">
                <option>Tipe mobil yang diminati</option>
                <option>SUV</option><option>Sedan</option><option>MPV</option><option>Electric / Coupe</option>
              </select>
              <textarea rows={3} className="w-full bg-background border border-border rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-primary" placeholder="Pesan (opsional)" />
              <button className="w-full py-3 rounded-xl bg-primary text-primary-foreground font-medium shadow-gold hover:opacity-90 transition">Kirim & Dihubungi Advisor</button>
            </form>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-border py-10 px-6 text-sm text-muted-foreground">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between gap-4">
          <div>© 2026 naa2gd. Showroom Mobil Premium Indonesia.</div>
          <div className="flex gap-6">
            <a href="#" className="hover:text-foreground">Instagram</a>
            <a href="#" className="hover:text-foreground">TikTok</a>
            <a href="#" className="hover:text-foreground">YouTube</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
