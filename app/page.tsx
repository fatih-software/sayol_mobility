"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

// ---- Animated counter ----
function AnimatedCounter({ target, suffix = "" }: { target: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !started.current) {
          started.current = true;
          let start = 0;
          const duration = 1800;
          const step = (timestamp: number) => {
            if (!start) start = timestamp;
            const progress = Math.min((timestamp - start) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setCount(Math.round(eased * target));
            if (progress < 1) requestAnimationFrame(step);
          };
          requestAnimationFrame(step);
        }
      },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target]);

  return (
    <div ref={ref} className="stat-number gradient-text-orange">
      {count.toLocaleString("tr")}{suffix}
    </div>
  );
}

// ---- Main Hero Cards ----
const services = [
  {
    id: "lojistik",
    href: "/lojistik",
    label: "Lojistik Hizmetleri",
    icon: "📦",
    subtitle: "Kurumsal & Ticari Lojistik",
    desc: "Yurt içi kargo, parsiyel ve komple yük taşıma, depolama ve dağıtım çözümleri.",
    color: "orange",
    gradient: "linear-gradient(135deg, #FF6B00 0%, #CC3300 100%)",
    glow: "rgba(255,107,0,0.5)",
    border: "rgba(255,107,0,0.3)",
    bg: "rgba(255,107,0,0.07)",
    tags: ["Kargo", "Yük Taşıma", "Depolama", "Dağıtım"],
  },
  {
    id: "otobus",
    href: "/otobus",
    label: "Otobüs Kiralama & Taşımacılık",
    icon: "🚌",
    subtitle: "Şehirlerarası Yolcu Taşıma",
    desc: "Okul servisi, transfer, kurumsal yolcu taşıma ve şehirlerarası güzergahlar.",
    color: "blue",
    gradient: "linear-gradient(135deg, #0057FF 0%, #0030AA 100%)",
    glow: "rgba(0,87,255,0.5)",
    border: "rgba(0,87,255,0.3)",
    bg: "rgba(0,87,255,0.07)",
    tags: ["Şehirlerarası", "Kurumsal", "Okul Servisi", "Transfer"],
  },
  {
    id: "vip",
    href: "/vip-transfer",
    label: "VIP Vito Transfer",
    icon: "✦",
    subtitle: "Prestijli Özel Transfer",
    desc: "Havalimanı transferi, protokol araçları ve özel VIP hizmet paketleri.",
    color: "gold",
    gradient: "linear-gradient(135deg, #C9A84C 0%, #7A5520 100%)",
    glow: "rgba(201,168,76,0.5)",
    border: "rgba(201,168,76,0.3)",
    bg: "rgba(201,168,76,0.06)",
    tags: ["Havalimanı", "Protokol", "VIP", "Özel Güzergah"],
  },
];

const stats = [
  { label: "Müşteri", value: 1200, suffix: "+" },
  { label: "Taşınan Yük (ton)", value: 85000, suffix: "+" },
  { label: "Transfer Tamamlandı", value: 24000, suffix: "+" },
  { label: "Yıllık Deneyim", value: 15, suffix: "+" },
];

const whyUs = [
  { icon: "🏆", title: "Lisanslı & Belgeli", desc: "TURSAB, D2 ve L1/L2 lojistik belgeleriyle tam uyumlu hizmet." },
  { icon: "⚡", title: "7/24 Operasyon", desc: "Kesintisiz destek ve anlık operasyon takip sistemi." },
  { icon: "🛡️", title: "Sigortalı Taşıma", desc: "Tüm yük ve yolcu transferlerinde tam kapsamlı sigorta." },
  { icon: "📍", title: "Türkiye Geneli", desc: "81 ile kesintisiz erişim, geniş ağ ve güzergah çeşitliliği." },
  { icon: "📊", title: "Dijital Takip", desc: "Gerçek zamanlı araç ve yük takip sistemi." },
  { icon: "💼", title: "Kurumsal Çözümler", desc: "Büyük ölçekli işletmeler için özel sözleşme ve fiyatlandırma." },
];

export default function HomePage() {
  const [activeService, setActiveService] = useState<string | null>(null);

  return (
    <div style={{ minHeight: "100vh", background: "var(--background)" }}>
      <Navbar />

      {/* ==================== HERO ==================== */}
      <section
        className="hero-grid"
        style={{
          minHeight: "100vh",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: "120px 24px 80px",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Background Glow Orbs */}
        <div
          className="glow-orb glow-orb-orange animate-float"
          style={{ width: 500, height: 500, top: -100, left: -150, opacity: 0.12 }}
        />
        <div
          className="glow-orb glow-orb-blue animate-float delay-400"
          style={{ width: 400, height: 400, bottom: -80, right: -100, opacity: 0.1 }}
        />
        <div
          className="glow-orb glow-orb-gold animate-float delay-200"
          style={{ width: 300, height: 300, top: "30%", right: "20%", opacity: 0.08 }}
        />

        {/* Floating rings */}
        <div
          style={{
            position: "absolute",
            width: 600,
            height: 600,
            borderRadius: "50%",
            border: "1px solid rgba(255,107,0,0.06)",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            animation: "spin-slow 30s linear infinite",
          }}
        />
        <div
          style={{
            position: "absolute",
            width: 900,
            height: 900,
            borderRadius: "50%",
            border: "1px solid rgba(0,87,255,0.04)",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            animation: "spin-slow 50s linear infinite reverse",
          }}
        />

        <div
          style={{
            maxWidth: 1100,
            width: "100%",
            textAlign: "center",
            position: "relative",
            zIndex: 2,
          }}
        >
          {/* Badge */}
          <div
            className="animate-fade-in-up"
            style={{ display: "inline-flex", alignItems: "center", gap: 8, marginBottom: 28 }}
          >
            <span
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                padding: "8px 20px",
                borderRadius: 100,
                background: "rgba(255,255,255,0.05)",
                border: "1px solid rgba(255,255,255,0.12)",
                fontSize: "0.82rem",
                fontWeight: 600,
                color: "var(--text-secondary)",
                letterSpacing: "0.5px",
              }}
            >
              <span
                style={{
                  width: 8,
                  height: 8,
                  borderRadius: "50%",
                  background: "var(--orange)",
                  display: "inline-block",
                  animation: "ping-slow 1.8s ease-out infinite",
                }}
              />
              Türkiye&apos;nin Yeni Nesil Mobilite Grubu
            </span>
          </div>

          {/* Headline */}
          <h1
            className="animate-fade-in-up delay-100"
            style={{
              fontSize: "clamp(2.8rem, 7vw, 5.5rem)",
              fontWeight: 900,
              lineHeight: 1.05,
              letterSpacing: "-2px",
              marginBottom: 24,
              color: "#fff",
            }}
          >
            Mobility Group
            <br />
            <span className="gradient-text-multi">
              Geleceğin Ulaşım
            </span>
            <br />
            <span style={{ color: "rgba(255,255,255,0.85)" }}>& Lojistik Çözümleri</span>
          </h1>

          <p
            className="animate-fade-in-up delay-200"
            style={{
              fontSize: "clamp(1rem, 2vw, 1.2rem)",
              color: "var(--text-secondary)",
              maxWidth: 600,
              margin: "0 auto 56px",
              lineHeight: 1.8,
            }}
          >
            Lojistikten VIP transfere, otobüs kiralamamdan kurumsal taşımacılığa —
            tek çatı altında eksiksiz mobilite hizmetleri.
          </p>

          {/* ====== 3 BIG SERVICE BUTTONS ====== */}
          <div
            className="animate-fade-in-up delay-300"
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
              gap: 20,
              maxWidth: 1000,
              margin: "0 auto",
            }}
          >
            {services.map((s) => (
              <Link
                key={s.id}
                href={s.href}
                style={{ textDecoration: "none" }}
                onMouseEnter={() => setActiveService(s.id)}
                onMouseLeave={() => setActiveService(null)}
              >
                <div
                  style={{
                    padding: "32px 28px",
                    borderRadius: 20,
                    background: activeService === s.id ? s.bg : "rgba(255,255,255,0.03)",
                    border: `1px solid ${activeService === s.id ? s.border : "rgba(255,255,255,0.07)"}`,
                    transition: "all 0.35s cubic-bezier(0.4,0,0.2,1)",
                    transform: activeService === s.id ? "translateY(-6px) scale(1.01)" : "none",
                    boxShadow: activeService === s.id ? `0 20px 60px ${s.glow}` : "none",
                    cursor: "pointer",
                    textAlign: "left",
                    position: "relative",
                    overflow: "hidden",
                  }}
                  className="card-shine"
                >
                  {/* Top accent line */}
                  <div
                    style={{
                      position: "absolute",
                      top: 0, left: 0, right: 0,
                      height: 3,
                      background: s.gradient,
                      opacity: activeService === s.id ? 1 : 0.4,
                      transition: "opacity 0.3s ease",
                    }}
                  />

                  {/* Icon */}
                  <div
                    style={{
                      width: 56,
                      height: 56,
                      borderRadius: 16,
                      background: s.bg,
                      border: `1px solid ${s.border}`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: "1.6rem",
                      marginBottom: 20,
                      transition: "all 0.3s ease",
                      transform: activeService === s.id ? "scale(1.1)" : "none",
                    }}
                  >
                    {s.icon}
                  </div>

                  {/* Subtitle */}
                  <div
                    style={{
                      fontSize: "0.72rem",
                      fontWeight: 700,
                      letterSpacing: "2px",
                      textTransform: "uppercase",
                      color: s.color === "orange" ? "var(--orange)" : s.color === "blue" ? "var(--blue)" : "var(--gold)",
                      marginBottom: 10,
                    }}
                  >
                    {s.subtitle}
                  </div>

                  {/* Label */}
                  <h2
                    style={{
                      fontSize: "1.25rem",
                      fontWeight: 800,
                      color: "#fff",
                      marginBottom: 12,
                      letterSpacing: "-0.5px",
                    }}
                  >
                    {s.label}
                  </h2>

                  {/* Desc */}
                  <p
                    style={{
                      fontSize: "0.88rem",
                      color: "var(--text-secondary)",
                      lineHeight: 1.7,
                      marginBottom: 20,
                    }}
                  >
                    {s.desc}
                  </p>

                  {/* Tags */}
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 20 }}>
                    {s.tags.map((tag) => (
                      <span
                        key={tag}
                        style={{
                          padding: "3px 10px",
                          borderRadius: 100,
                          fontSize: "0.72rem",
                          fontWeight: 600,
                          color: s.color === "orange" ? "var(--orange)" : s.color === "blue" ? "var(--blue)" : "var(--gold)",
                          background: s.bg,
                          border: `1px solid ${s.border}`,
                        }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* CTA Arrow */}
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 6,
                      fontSize: "0.85rem",
                      fontWeight: 700,
                      color: s.color === "orange" ? "var(--orange)" : s.color === "blue" ? "var(--blue)" : "var(--gold)",
                      transition: "gap 0.2s ease",
                    }}
                  >
                    Keşfet
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      style={{
                        transform: activeService === s.id ? "translateX(4px)" : "none",
                        transition: "transform 0.2s ease",
                      }}
                    >
                      <path d="M5 12h14M12 5l7 7-7 7" />
                    </svg>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          {/* Scroll indicator */}
          <div
            className="animate-fade-in delay-800"
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 8,
              marginTop: 60,
              color: "var(--text-muted)",
              fontSize: "0.78rem",
              letterSpacing: "1px",
            }}
          >
            <div
              style={{
                width: 24,
                height: 40,
                borderRadius: 100,
                border: "1.5px solid rgba(255,255,255,0.15)",
                display: "flex",
                alignItems: "flex-start",
                justifyContent: "center",
                padding: "6px 0",
              }}
            >
              <div
                style={{
                  width: 4,
                  height: 8,
                  borderRadius: 2,
                  background: "var(--orange)",
                  animation: "float 1.5s ease-in-out infinite",
                }}
              />
            </div>
            AŞAĞI KAYDIRIN
          </div>
        </div>
      </section>

      {/* ==================== STATS ==================== */}
      <section
        style={{
          padding: "80px 24px",
          background: "var(--surface)",
          borderTop: "1px solid rgba(255,255,255,0.04)",
          borderBottom: "1px solid rgba(255,255,255,0.04)",
        }}
      >
        <div
          style={{
            maxWidth: 1100,
            margin: "0 auto",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
            gap: 32,
            textAlign: "center",
          }}
        >
          {stats.map((stat) => (
            <div key={stat.label}>
              <AnimatedCounter target={stat.value} suffix={stat.suffix} />
              <div
                style={{
                  color: "var(--text-secondary)",
                  fontSize: "0.9rem",
                  marginTop: 8,
                  fontWeight: 500,
                }}
              >
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ==================== WHY US ==================== */}
      <section style={{ padding: "100px 24px" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          {/* Section Header */}
          <div style={{ textAlign: "center", marginBottom: 64 }}>
            <div
              className="section-label"
              style={{
                background: "rgba(255,107,0,0.1)",
                border: "1px solid rgba(255,107,0,0.2)",
                color: "var(--orange)",
                marginBottom: 20,
              }}
            >
              <span>⭐</span>
              Neden Sayol?
            </div>
            <h2
              style={{
                fontSize: "clamp(2rem, 4vw, 3rem)",
                fontWeight: 900,
                letterSpacing: "-1px",
                color: "#fff",
                marginBottom: 16,
              }}
            >
              Güvenin Adresi
            </h2>
            <p style={{ color: "var(--text-secondary)", fontSize: "1.05rem", maxWidth: 500, margin: "0 auto" }}>
              Yılların deneyimi, güçlü altyapı ve müşteri odaklı hizmet anlayışıyla fark yaratıyoruz.
            </p>
          </div>

          {/* Why Cards Grid */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
              gap: 20,
            }}
          >
            {whyUs.map((item, i) => (
              <div
                key={item.title}
                className="glass card-shine"
                style={{
                  padding: "28px",
                  borderRadius: 16,
                  animation: `fadeInUp 0.6s ease both`,
                  animationDelay: `${i * 0.1}s`,
                  transition: "all 0.3s ease",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.transform = "translateY(-4px)";
                  (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,107,0,0.2)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.transform = "none";
                  (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,255,255,0.08)";
                }}
              >
                <div
                  style={{
                    width: 48,
                    height: 48,
                    borderRadius: 12,
                    background: "rgba(255,107,0,0.1)",
                    border: "1px solid rgba(255,107,0,0.2)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "1.4rem",
                    marginBottom: 16,
                  }}
                >
                  {item.icon}
                </div>
                <h3 style={{ fontWeight: 700, fontSize: "1rem", color: "#fff", marginBottom: 8 }}>
                  {item.title}
                </h3>
                <p style={{ color: "var(--text-secondary)", fontSize: "0.88rem", lineHeight: 1.7 }}>
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== CTA BANNER ==================== */}
      <section style={{ padding: "0 24px 100px" }}>
        <div
          style={{
            maxWidth: 1100,
            margin: "0 auto",
            borderRadius: 24,
            padding: "64px 48px",
            background: "linear-gradient(135deg, rgba(255,107,0,0.12) 0%, rgba(0,87,255,0.12) 100%)",
            border: "1px solid rgba(255,255,255,0.08)",
            textAlign: "center",
            position: "relative",
            overflow: "hidden",
          }}
        >
          <div
            className="glow-orb glow-orb-orange"
            style={{ width: 300, height: 300, top: -100, left: -80, opacity: 0.15 }}
          />
          <div
            className="glow-orb glow-orb-blue"
            style={{ width: 250, height: 250, bottom: -60, right: -60, opacity: 0.12 }}
          />
          <div style={{ position: "relative", zIndex: 2 }}>
            <h2
              style={{
                fontSize: "clamp(1.8rem, 4vw, 2.8rem)",
                fontWeight: 900,
                color: "#fff",
                letterSpacing: "-1px",
                marginBottom: 16,
              }}
            >
              Hemen Teklif Alın
            </h2>
            <p
              style={{
                color: "var(--text-secondary)",
                fontSize: "1.05rem",
                maxWidth: 480,
                margin: "0 auto 36px",
                lineHeight: 1.7,
              }}
            >
              Lojistik, otobüs veya VIP transfer ihtiyacınız için
              ücretsiz fiyat teklifi alın. 24 saat içinde size dönelim.
            </p>
            <div style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}>
              <Link href="/teklif-al" className="btn-orange" style={{ fontSize: "1rem", padding: "14px 36px" }}>
                Teklif Formu
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14M12 5l7 7-7 7"/>
                </svg>
              </Link>
              <Link href="/hakkimizda" className="btn-outline" style={{ fontSize: "1rem", padding: "14px 36px" }}>
                Hakkımızda
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
