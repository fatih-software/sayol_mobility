"use client";

import Link from "next/link";
import { useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const services = [
  {
    icon: "🚌",
    title: "Kurumsal Personel Taşıma",
    desc: "Fabrika, ofis ve şirket personeli için düzenli ve konforlu taşıma hizmetleri.",
    details: ["Sabit güzergah planlaması", "Klimalı modern araçlar", "Personel yoklama sistemi", "Sözleşmeli hizmet"],
  },
  {
    icon: "🎓",
    title: "Okul & Kampüs Servisi",
    desc: "Öğrenci güvenliği ön planda. Okullar ve üniversiteler için özel servis hattları.",
    details: ["Araç kamerası", "Güzergah bildirimi", "Ehliyet kontrollü sürücüler", "Ebeveyn bilgilendirme"],
  },
  {
    icon: "🏖️",
    title: "Turizm & Tur Otobüsü",
    desc: "Kültür turları, piknikler ve grup geziler için lüks otobüs kiralama.",
    details: ["Rehber desteği", "Klima & WiFi", "Mini bar seçeneği", "Konforlu koltuklar"],
  },
  {
    icon: "✈️",
    title: "Havalimanı Transferi (Grup)",
    desc: "Toplu havalimanı transferlerinde dakik ve koordineli otobüs hizmetleri.",
    details: ["Uçuş takip sistemi", "Bagaj desteği", "Karşılama servisi", "Anlık iletişim"],
  },
  {
    icon: "💍",
    title: "Özel Gün & Organizasyon",
    desc: "Düğün, mezuniyet ve özel etkinlikler için süslenmiş otobüs seçenekleri.",
    details: ["Özel süsleme", "Güzergah koordinasyonu", "Şoför kıyafeti düzeni", "Fotoğraf desteği"],
  },
  {
    icon: "🏟️",
    title: "Spor & Etkinlik Transferi",
    desc: "Maç, konser ve büyük etkinlikler için grup transferi organizasyonu.",
    details: ["Çoklu güzergah", "Anlık koordinasyon", "Büyük grup kapasitesi", "Koltuk rezervasyonu"],
  },
];

const fleet = [
  { name: "Standart Otobüs", capacity: "45-50 Koltuk", features: ["Klima", "USB Şarj", "Müzik Sistemi"], color: "rgba(0,87,255,0.1)" },
  { name: "Lüks Otobüs", capacity: "40-45 Koltuk", features: ["WiFi", "Mini Bar", "Ekran Sistemi", "Kahve Servisi"], color: "rgba(0,87,255,0.15)" },
  { name: "Midibüs", capacity: "24-28 Koltuk", features: ["Klima", "Esnek Güzergah", "Hızlı Transfer"], color: "rgba(0,87,255,0.1)" },
  { name: "Büyük Otobüs", capacity: "55-60 Koltuk", features: ["Tuvalet", "Uyku Koltuğu", "Klima", "WiFi"], color: "rgba(0,87,255,0.08)" },
];

const stats = [
  { value: "24.000+", label: "Sefer Tamamlandı" },
  { value: "500+", label: "Kurumsal Müşteri" },
  { value: "35+", label: "Araç Filosu" },
  { value: "D2", label: "Taşımacılık Belgesi" },
];

export default function OtobusPage() {
  const [activeService, setActiveService] = useState<number | null>(null);
  const [activeFleet, setActiveFleet] = useState<number | null>(null);

  return (
    <div style={{ minHeight: "100vh", background: "var(--background)" }}>
      <Navbar />

      {/* ==================== HERO ==================== */}
      <section
        className="hero-grid"
        style={{ padding: "140px 24px 100px", position: "relative", overflow: "hidden" }}
      >
        <div className="glow-orb glow-orb-blue" style={{ width: 600, height: 600, top: -200, right: -150, opacity: 0.18 }} />
        <div className="glow-orb glow-orb-blue" style={{ width: 300, height: 300, bottom: -80, left: "15%", opacity: 0.1 }} />

        <div style={{ maxWidth: 1100, margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 60, alignItems: "center" }} className="hero-cols">
          {/* Left */}
          <div className="animate-slide-left">
            <div
              className="section-label"
              style={{ background: "rgba(0,87,255,0.12)", border: "1px solid rgba(0,87,255,0.25)", color: "var(--blue)", marginBottom: 24 }}
            >
              <span style={{ width: 8, height: 8, borderRadius: "50%", background: "var(--blue)", display: "inline-block" }} />
              Şehirlerarası Taşımacılık
            </div>

            <h1
              style={{
                fontSize: "clamp(2.5rem, 5vw, 4rem)",
                fontWeight: 900,
                lineHeight: 1.08,
                letterSpacing: "-2px",
                color: "#fff",
                marginBottom: 20,
              }}
            >
              <span className="gradient-text-blue">Otobüs Kiralama</span>
              <br />& Taşımacılık
            </h1>

            <p style={{ color: "var(--text-secondary)", fontSize: "1.05rem", lineHeight: 1.8, marginBottom: 36, maxWidth: 480 }}>
              Kurumsal personel taşıma, okul servisi, turizm ve özel organizasyonlar için
              modern araç filosuyla konforlu yolculuk deneyimi.
            </p>

            <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
              <Link href="/teklif-al?tip=otobus" className="btn-blue" style={{ fontSize: "1rem" }}>
                Teklif Al
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14M12 5l7 7-7 7"/>
                </svg>
              </Link>
              <a href="#filomuz" className="btn-outline">Filomuz</a>
            </div>
          </div>

          {/* Right — Stats */}
          <div className="animate-slide-right" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
            {stats.map((s, i) => (
              <div
                key={s.label}
                className="glass-blue card-shine"
                style={{
                  padding: "28px 24px",
                  borderRadius: 16,
                  textAlign: "center",
                  animation: `scaleIn 0.5s ease both`,
                  animationDelay: `${i * 0.12}s`,
                }}
              >
                <div
                  style={{
                    fontSize: "clamp(1.4rem, 3vw, 2rem)",
                    fontWeight: 900,
                    color: "var(--blue-light)",
                    letterSpacing: "-1px",
                    marginBottom: 6,
                  }}
                >
                  {s.value}
                </div>
                <div style={{ color: "var(--text-secondary)", fontSize: "0.82rem", fontWeight: 500 }}>
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== SERVICES ==================== */}
      <section id="hizmetler" style={{ padding: "100px 24px" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 60 }}>
            <div
              className="section-label"
              style={{ background: "rgba(0,87,255,0.1)", border: "1px solid rgba(0,87,255,0.2)", color: "var(--blue)", marginBottom: 20 }}
            >
              Hizmet Türlerimiz
            </div>
            <h2 style={{ fontSize: "clamp(1.8rem, 3.5vw, 2.8rem)", fontWeight: 900, color: "#fff", letterSpacing: "-1px" }}>
              Her Güzergah, Her Grup İçin
            </h2>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 20 }}>
            {services.map((s, i) => (
              <div
                key={s.title}
                className="card-shine"
                onMouseEnter={() => setActiveService(i)}
                onMouseLeave={() => setActiveService(null)}
                style={{
                  padding: "32px 28px",
                  borderRadius: 18,
                  background: activeService === i ? "rgba(0,87,255,0.08)" : "rgba(255,255,255,0.03)",
                  border: `1px solid ${activeService === i ? "rgba(0,87,255,0.3)" : "rgba(255,255,255,0.07)"}`,
                  transition: "all 0.3s ease",
                  transform: activeService === i ? "translateY(-6px)" : "none",
                  boxShadow: activeService === i ? "0 20px 50px rgba(0,87,255,0.15)" : "none",
                  cursor: "pointer",
                }}
              >
                <div
                  style={{
                    fontSize: "2rem",
                    marginBottom: 16,
                    display: "inline-flex",
                    width: 56,
                    height: 56,
                    alignItems: "center",
                    justifyContent: "center",
                    borderRadius: 14,
                    background: "rgba(0,87,255,0.1)",
                    border: "1px solid rgba(0,87,255,0.2)",
                    transition: "transform 0.3s ease",
                    transform: activeService === i ? "scale(1.1) rotate(5deg)" : "none",
                  }}
                >
                  {s.icon}
                </div>

                <h3 style={{ fontWeight: 800, fontSize: "1.1rem", color: "#fff", marginBottom: 10 }}>{s.title}</h3>
                <p style={{ color: "var(--text-secondary)", fontSize: "0.88rem", lineHeight: 1.7, marginBottom: 18 }}>{s.desc}</p>

                <ul style={{ listStyle: "none", padding: 0, display: "flex", flexDirection: "column", gap: 6 }}>
                  {s.details.map((d) => (
                    <li key={d} style={{ display: "flex", alignItems: "center", gap: 8, fontSize: "0.82rem", color: "var(--text-secondary)" }}>
                      <span style={{ color: "var(--blue)", fontSize: "0.7rem" }}>▶</span>
                      {d}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== FLEET ==================== */}
      <section
        id="filomuz"
        style={{ padding: "100px 24px", background: "var(--surface)", borderTop: "1px solid rgba(255,255,255,0.04)" }}
      >
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 60 }}>
            <div
              className="section-label"
              style={{ background: "rgba(0,87,255,0.1)", border: "1px solid rgba(0,87,255,0.2)", color: "var(--blue)", marginBottom: 20 }}
            >
              Araç Filomuz
            </div>
            <h2 style={{ fontSize: "clamp(1.8rem, 3.5vw, 2.8rem)", fontWeight: 900, color: "#fff", letterSpacing: "-1px" }}>
              Modern & Bakımlı Araçlar
            </h2>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 20 }}>
            {fleet.map((f, i) => (
              <div
                key={f.name}
                className="card-shine"
                onMouseEnter={() => setActiveFleet(i)}
                onMouseLeave={() => setActiveFleet(null)}
                style={{
                  padding: "32px 24px",
                  borderRadius: 18,
                  background: activeFleet === i ? "rgba(0,87,255,0.1)" : f.color,
                  border: `1px solid ${activeFleet === i ? "rgba(0,87,255,0.35)" : "rgba(0,87,255,0.15)"}`,
                  transition: "all 0.3s ease",
                  transform: activeFleet === i ? "translateY(-5px)" : "none",
                  cursor: "pointer",
                }}
              >
                <div
                  style={{
                    fontSize: "2rem",
                    marginBottom: 16,
                    filter: activeFleet === i ? "brightness(1.3)" : "none",
                    transition: "filter 0.3s ease",
                  }}
                >
                  🚌
                </div>
                <h3 style={{ fontWeight: 800, fontSize: "1rem", color: "#fff", marginBottom: 6 }}>{f.name}</h3>
                <div
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 6,
                    padding: "4px 12px",
                    borderRadius: 100,
                    background: "rgba(0,87,255,0.15)",
                    border: "1px solid rgba(0,87,255,0.25)",
                    fontSize: "0.78rem",
                    fontWeight: 700,
                    color: "var(--blue-light)",
                    marginBottom: 16,
                  }}
                >
                  👥 {f.capacity}
                </div>
                <ul style={{ listStyle: "none", padding: 0, display: "flex", flexDirection: "column", gap: 6 }}>
                  {f.features.map((feat) => (
                    <li key={feat} style={{ display: "flex", alignItems: "center", gap: 8, fontSize: "0.82rem", color: "var(--text-secondary)" }}>
                      <span style={{ color: "var(--blue)", fontSize: "0.7rem" }}>✓</span>
                      {feat}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== CTA ==================== */}
      <section style={{ padding: "80px 24px" }}>
        <div
          style={{
            maxWidth: 800,
            margin: "0 auto",
            textAlign: "center",
            padding: "64px 40px",
            borderRadius: 24,
            background: "linear-gradient(135deg, rgba(0,87,255,0.15), rgba(0,48,170,0.08))",
            border: "1px solid rgba(0,87,255,0.2)",
            position: "relative",
            overflow: "hidden",
          }}
        >
          <div className="glow-orb glow-orb-blue" style={{ width: 400, height: 400, top: -150, right: -100, opacity: 0.2 }} />
          <div style={{ position: "relative", zIndex: 2 }}>
            <h2 style={{ fontSize: "2rem", fontWeight: 900, color: "#fff", marginBottom: 16, letterSpacing: "-1px" }}>
              Otobüs Kiralama Teklifi
            </h2>
            <p style={{ color: "var(--text-secondary)", marginBottom: 32, lineHeight: 1.7 }}>
              Güzergah ve yolcu bilgilerinizi bizimle paylaşın, size özel fiyat teklifini hızla hazırlayalım.
            </p>
            <Link href="/teklif-al?tip=otobus" className="btn-blue" style={{ fontSize: "1rem", padding: "16px 40px" }}>
              Ücretsiz Teklif Al
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </Link>
          </div>
        </div>
      </section>

      <Footer />

      <style>{`
        @media (max-width: 768px) {
          .hero-cols { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
}
