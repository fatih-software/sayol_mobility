"use client";

import Link from "next/link";
import { useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const services = [
  {
    icon: "🚛",
    title: "Komple Yük Taşıma",
    desc: "Büyük hacimli yükleriniz için tam araç tahsisi. Türkiye genelinde güvenli ve hızlı teslimat.",
    details: ["TIR ve kamyon filosu", "GPS takip sistemi", "Sigortalı taşıma", "24/7 operasyon desteği"],
  },
  {
    icon: "📦",
    title: "Parsiyel Yük Taşıma",
    desc: "Küçük ve orta hacimli yükler için maliyet etkin paylaşımlı taşıma çözümleri.",
    details: ["Esnek tarifeli sevkiyat", "Anlık kargo takibi", "Güvenli ambalajlama", "Haftalık konsolidasyon"],
  },
  {
    icon: "🏭",
    title: "Depolama & Dağıtım",
    desc: "Stratejik konumlardaki depolarımızda güvenli stok yönetimi ve dağıtım hizmetleri.",
    details: ["Sıcaklık kontrollü depo", "Barkod & stok sistemi", "Son km teslimat", "Sipariş yönetimi"],
  },
  {
    icon: "🌍",
    title: "Uluslararası Lojistik",
    desc: "Avrupa ve Orta Asya güzergahlarında güvenilir sınır ötesi lojistik hizmetleri.",
    details: ["Gümrük danışmanlığı", "Transit taşımacılık", "Belge hazırlama", "İhracat desteği"],
  },
  {
    icon: "❄️",
    title: "Soğuk Zincir Lojistik",
    desc: "Gıda, ilaç ve kimyasal ürünler için isı kontrollü taşıma ve depolama.",
    details: ["-20°C / +15°C aralığı", "ATP sertifikalı araçlar", "Sürekli sıcaklık takibi", "Hijyen sertifikaları"],
  },
  {
    icon: "🔧",
    title: "Proje Lojistiği",
    desc: "Ağır sanayi ekipmanları ve endüstriyel projeler için özel lojistik planlaması.",
    details: ["Ağır yük taşıma", "Güzergah etüdü", "Özel istihdam", "Kaldırma ekipmanları"],
  },
];

const stats = [
  { value: "85.000+", label: "Ton Yük Taşındı" },
  { value: "350+", label: "Aktif Müşteri" },
  { value: "48 Saat", label: "Türkiye Geneli Teslimat" },
  { value: "L1/L2", label: "Lojistik Lisansı" },
];

const process = [
  { step: "01", title: "Teklif Talebi", desc: "Yük bilgilerinizi gönderin, 2 saat içinde fiyat teklifinizi alın." },
  { step: "02", title: "Planlama", desc: "Optimal güzergah, araç tipi ve takvim planlaması yapılır." },
  { step: "03", title: "Yükleme", desc: "Sigortalı ve güvenli paketleme ile araç yükleme tamamlanır." },
  { step: "04", title: "Teslimat & Takip", desc: "GPS tabanlı canlı takip ve zamanında teslimat garantisi." },
];

export default function LojistikPage() {
  const [activeService, setActiveService] = useState<number | null>(null);

  return (
    <div style={{ minHeight: "100vh", background: "var(--background)" }}>
      <Navbar />

      {/* ==================== HERO ==================== */}
      <section
        className="hero-grid"
        style={{
          padding: "140px 24px 100px",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Orange glow orbs */}
        <div className="glow-orb glow-orb-orange" style={{ width: 600, height: 600, top: -200, left: -200, opacity: 0.18 }} />
        <div className="glow-orb glow-orb-orange" style={{ width: 300, height: 300, bottom: -100, right: "20%", opacity: 0.1 }} />

        <div style={{ maxWidth: 1100, margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 60, alignItems: "center" }} className="hero-cols">
          {/* Left */}
          <div className="animate-slide-left">
            <div
              className="section-label"
              style={{
                background: "rgba(255,107,0,0.12)",
                border: "1px solid rgba(255,107,0,0.25)",
                color: "var(--orange)",
                marginBottom: 24,
              }}
            >
              <span style={{ width: 8, height: 8, borderRadius: "50%", background: "var(--orange)", display: "inline-block" }} />
              Kurumsal Lojistik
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
              <span className="gradient-text-orange">Lojistik</span>
              <br />
              Hizmetleri
            </h1>

            <p style={{ color: "var(--text-secondary)", fontSize: "1.05rem", lineHeight: 1.8, marginBottom: 36, maxWidth: 480 }}>
              Komple ve parsiyel yük taşımacılığından soğuk zincire, depolama ve dağıtımdan
              uluslararası lojistiğe kadar kapsamlı çözümler.
            </p>

            <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
              <Link href="/teklif-al?tip=lojistik" className="btn-orange" style={{ fontSize: "1rem" }}>
                Teklif Al
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14M12 5l7 7-7 7"/>
                </svg>
              </Link>
              <a href="#hizmetler" className="btn-outline" style={{ fontSize: "1rem" }}>
                Hizmetlerimiz
              </a>
            </div>
          </div>

          {/* Right — Stats Grid */}
          <div className="animate-slide-right" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
            {stats.map((s, i) => (
              <div
                key={s.label}
                className="glass-orange card-shine"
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
                    color: "var(--orange)",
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
              style={{ background: "rgba(255,107,0,0.1)", border: "1px solid rgba(255,107,0,0.2)", color: "var(--orange)", marginBottom: 20 }}
            >
              Hizmet Portföyümüz
            </div>
            <h2 style={{ fontSize: "clamp(1.8rem, 3.5vw, 2.8rem)", fontWeight: 900, color: "#fff", letterSpacing: "-1px" }}>
              Her İhtiyaca Uygun Çözüm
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
                  background: activeService === i ? "rgba(255,107,0,0.08)" : "rgba(255,255,255,0.03)",
                  border: `1px solid ${activeService === i ? "rgba(255,107,0,0.3)" : "rgba(255,255,255,0.07)"}`,
                  transition: "all 0.3s ease",
                  transform: activeService === i ? "translateY(-6px)" : "none",
                  boxShadow: activeService === i ? "0 20px 50px rgba(255,107,0,0.15)" : "none",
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
                    background: "rgba(255,107,0,0.1)",
                    border: "1px solid rgba(255,107,0,0.2)",
                    transition: "transform 0.3s ease",
                    transform: activeService === i ? "scale(1.1) rotate(5deg)" : "none",
                  }}
                >
                  {s.icon}
                </div>

                <h3 style={{ fontWeight: 800, fontSize: "1.1rem", color: "#fff", marginBottom: 10 }}>
                  {s.title}
                </h3>

                <p style={{ color: "var(--text-secondary)", fontSize: "0.88rem", lineHeight: 1.7, marginBottom: 18 }}>
                  {s.desc}
                </p>

                <ul style={{ listStyle: "none", padding: 0, display: "flex", flexDirection: "column", gap: 6 }}>
                  {s.details.map((d) => (
                    <li
                      key={d}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 8,
                        fontSize: "0.82rem",
                        color: "var(--text-secondary)",
                      }}
                    >
                      <span style={{ color: "var(--orange)", fontSize: "0.7rem" }}>▶</span>
                      {d}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== PROCESS ==================== */}
      <section
        style={{
          padding: "100px 24px",
          background: "var(--surface)",
          borderTop: "1px solid rgba(255,255,255,0.04)",
        }}
      >
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 60 }}>
            <div
              className="section-label"
              style={{ background: "rgba(255,107,0,0.1)", border: "1px solid rgba(255,107,0,0.2)", color: "var(--orange)", marginBottom: 20 }}
            >
              Nasıl Çalışır?
            </div>
            <h2 style={{ fontSize: "clamp(1.8rem, 3.5vw, 2.8rem)", fontWeight: 900, color: "#fff", letterSpacing: "-1px" }}>
              4 Adımda Lojistik
            </h2>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 24 }}>
            {process.map((p, i) => (
              <div
                key={p.step}
                className="glass card-shine"
                style={{
                  padding: "32px 24px",
                  borderRadius: 18,
                  textAlign: "center",
                  position: "relative",
                  animation: `fadeInUp 0.6s ease both`,
                  animationDelay: `${i * 0.12}s`,
                }}
              >
                <div
                  style={{
                    width: 56,
                    height: 56,
                    borderRadius: "50%",
                    background: "linear-gradient(135deg, var(--orange), var(--orange-dark))",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "1.2rem",
                    fontWeight: 900,
                    color: "#fff",
                    margin: "0 auto 20px",
                    boxShadow: "0 8px 24px rgba(255,107,0,0.35)",
                  }}
                >
                  {p.step}
                </div>
                <h3 style={{ fontWeight: 800, fontSize: "1rem", color: "#fff", marginBottom: 10 }}>{p.title}</h3>
                <p style={{ color: "var(--text-secondary)", fontSize: "0.85rem", lineHeight: 1.7 }}>{p.desc}</p>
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
            background: "linear-gradient(135deg, rgba(255,107,0,0.15), rgba(204,85,0,0.08))",
            border: "1px solid rgba(255,107,0,0.2)",
            position: "relative",
            overflow: "hidden",
          }}
        >
          <div className="glow-orb glow-orb-orange" style={{ width: 400, height: 400, top: -150, left: -150, opacity: 0.2 }} />
          <div style={{ position: "relative", zIndex: 2 }}>
            <h2 style={{ fontSize: "2rem", fontWeight: 900, color: "#fff", marginBottom: 16, letterSpacing: "-1px" }}>
              Lojistik Teklifi Alın
            </h2>
            <p style={{ color: "var(--text-secondary)", marginBottom: 32, lineHeight: 1.7 }}>
              Yük detaylarınızı bizimle paylaşın, size özel en uygun çözümü hazırlayalım.
            </p>
            <Link href="/teklif-al?tip=lojistik" className="btn-orange" style={{ fontSize: "1rem", padding: "16px 40px" }}>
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
