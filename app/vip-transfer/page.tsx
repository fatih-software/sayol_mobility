"use client";

import Link from "next/link";
import { useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const services = [
  {
    icon: "✦",
    title: "Havalimanı VIP Karşılama",
    desc: "İstanbul ve Sabiha Gökçen Havalimanı başta olmak üzere, adınıza özel karşılama ve bagaj asistanlığı eşliğinde transfer hizmeti.",
    details: [
      "İsimli / Tabelalı karşılama hizmeti",
      "Uçuş rötar takibi ile tam zamanında hazır olma",
      "Bagaj taşıma ve bagaj asistanlığı",
      "Havalimanı otopark ve geçiş ücretleri dahil paketler"
    ]
  },
  {
    icon: "💼",
    title: "Protokol & İş Seyahatleri",
    desc: "İş dünyasının liderleri, diplomatlar ve özel konuklar için üst düzey güvenlik ve gizlilik standartlarında protokol transfer hizmeti.",
    details: [
      "Takım elbiseli, yabancı dil bilen profesyonel şoförler",
      "Araç içi gizlilik bölmesi ve karartılmış camlar",
      "Günlük / Haftalık şoförlü araç tahsis seçeneği",
      "Gizlilik sözleşmeli ve güvenli seyahat standartları"
    ]
  },
  {
    icon: "🍷",
    title: "Özel Günler & Davetler",
    desc: "Düğün, nişan, özel lansmanlar ve özel akşam yemekleriniz için prestijli ve konforlu ulaşım alternatifi.",
    details: [
      "Etkinlik saatine göre esnek bekleme süreleri",
      "İsteğe bağlı araç içi ikram ve süsleme seçenekleri",
      "Çoklu lokasyon ve esnek rota belirleme özgürlüğü",
      "Grup organizasyonları için koordinasyon desteği"
    ]
  },
  {
    icon: "🌍",
    title: "Şehirlerarası Özel Transfer",
    desc: "Toplu taşıma veya uçuş saatlerine bağlı kalmadan, dilediğiniz adresten diğer şehre kapıdan kapıya VIP ulaşım konforu.",
    details: [
      "Kapıdan kapıya doğrudan ve kesintisiz transfer",
      "Planlanabilir mola saatleri ve özel güzergah seçimi",
      "Uzun yol tecrübesine sahip profesyonel kaptanlar",
      "Hızlı, güvenli ve yorulmadan seyahat avantajı"
    ]
  }
];

const vehicleFeatures = [
  { title: "Multimedya & Eğlence", desc: "Apple TV, Netflix ve yüksek kaliteli ses sistemleri ile donatılmış dijital ekranlar." },
  { title: "Çalışma & Konfor", desc: "Katlanabilir çalışma masaları, 220V priz, kablosuz şarj ve kesintisiz yüksek hızlı Wi-Fi erişimi." },
  { title: "Premium İkramlar", desc: "Yolculuk boyunca taze soğuk/sıcak içecekler ve seçkin atıştırmalık kutuları." },
  { title: "İklimlendirme", desc: "Arka bölüm için bağımsız kontrol edilebilen dijital çift bölge klima ve hava temizleme sistemleri." }
];

const stats = [
  { value: "12.000+", label: "VIP Karşılama" },
  { value: "7/24", label: "Canlı Rezervasyon Takip" },
  { value: "Premium", label: "Hizmet Standartları" },
  { value: "TURSAB", label: "A Grubu Seyahat Acentesi" }
];

export default function VipTransferPage() {
  const [activeService, setActiveService] = useState<number | null>(null);
  const [selectedDetailTab, setSelectedDetailTab] = useState<number>(0);

  return (
    <div style={{ minHeight: "100vh", background: "#020204" }}>
      <Navbar />

      {/* ==================== HERO ==================== */}
      <section
        className="hero-grid"
        style={{
          padding: "140px 24px 100px",
          position: "relative",
          overflow: "hidden"
        }}
      >
        {/* Gold & Silver Glow Orbs */}
        <div className="glow-orb glow-orb-gold" style={{ width: 600, height: 600, top: -200, left: -150, opacity: 0.15 }} />
        <div className="glow-orb glow-orb-gold" style={{ width: 400, height: 400, bottom: -100, right: -100, opacity: 0.1 }} />

        <div style={{ maxWidth: 1100, margin: "0 auto", display: "grid", gridTemplateColumns: "1.2fr 0.8fr", gap: 60, alignItems: "center" }} className="hero-cols">
          {/* Left */}
          <div className="animate-slide-left">
            <div
              className="section-label"
              style={{
                background: "rgba(201,168,76,0.08)",
                border: "1px solid rgba(201,168,76,0.25)",
                color: "var(--gold)",
                marginBottom: 24
              }}
            >
              <span style={{ width: 8, height: 8, borderRadius: "50%", background: "var(--gold)", display: "inline-block" }} />
              Premium Seyahat Çözümleri
            </div>

            <h1
              style={{
                fontSize: "clamp(2.5rem, 5vw, 4rem)",
                fontWeight: 900,
                lineHeight: 1.08,
                letterSpacing: "-2px",
                color: "#fff",
                marginBottom: 20
              }}
            >
              <span className="gradient-text-gold">VIP Vito</span>
              <br />
              Transfer Hizmetleri
            </h1>

            <p style={{ color: "var(--text-secondary)", fontSize: "1.05rem", lineHeight: 1.8, marginBottom: 36, maxWidth: 500 }}>
              Sade tasarımlı, yüksek konfor odaklı, kişiselleştirilmiş seyahat deneyimi. Havalimanı transferleri, 
              şehir içi iş seyahatleri ve özel turlarınız için prestijli çözümler.
            </p>

            <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
              <Link href="/teklif-al?tip=vip" className="btn-gold" style={{ fontSize: "1rem" }}>
                Hemen Fiyat Al
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14M12 5l7 7-7 7"/>
                </svg>
              </Link>
              <a href="#detaylar" className="btn-outline">
                Donanım Detayları
              </a>
            </div>
          </div>

          {/* Right — Stats Grid */}
          <div className="animate-slide-right" style={{ display: "grid", gridTemplateColumns: "1fr", gap: 16 }}>
            {stats.map((s, i) => (
              <div
                key={s.label}
                className="glass-gold card-shine"
                style={{
                  padding: "24px 28px",
                  borderRadius: 16,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: 20,
                  animation: `scaleIn 0.5s ease both`,
                  animationDelay: `${i * 0.1}s`
                }}
              >
                <div>
                  <div style={{ color: "var(--text-muted)", fontSize: "0.75rem", fontWeight: 700, letterSpacing: "1px", textTransform: "uppercase" }}>
                    {s.label}
                  </div>
                  <div style={{ fontSize: "1.5rem", fontWeight: 800, color: "#fff", marginTop: 4 }}>
                    {s.value}
                  </div>
                </div>
                <div style={{ fontSize: "1.8rem", color: "var(--gold)", opacity: 0.8 }}>
                  ✦
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== DETAIL TABS SECTION (CLICKABLE DETAILS) ==================== */}
      <section id="detaylar" style={{ padding: "100px 24px", background: "#060608", borderTop: "1px solid rgba(255,255,255,0.03)" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 60 }}>
            <div
              className="section-label"
              style={{ background: "rgba(201,168,76,0.08)", border: "1px solid rgba(201,168,76,0.2)", color: "var(--gold)", marginBottom: 20 }}
            >
              Hizmet Detayları
            </div>
            <h2 style={{ fontSize: "clamp(1.8rem, 3.5vw, 2.8rem)", fontWeight: 900, color: "#fff", letterSpacing: "-1px" }}>
              Hizmet Kategorilerimiz ve Detaylar
            </h2>
            <p style={{ color: "var(--text-secondary)", marginTop: 12, fontSize: "0.95rem" }}>
              Detayları incelemek istediğiniz hizmet türünün üzerine tıklayın.
            </p>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1.5fr", gap: 32 }} className="hero-cols">
            {/* Left Tabs */}
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              {services.map((s, idx) => (
                <button
                  key={s.title}
                  onClick={() => setSelectedDetailTab(idx)}
                  style={{
                    background: selectedDetailTab === idx ? "rgba(201,168,76,0.12)" : "rgba(255,255,255,0.02)",
                    border: `1px solid ${selectedDetailTab === idx ? "var(--gold)" : "rgba(255,255,255,0.06)"}`,
                    borderRadius: 16,
                    padding: "24px",
                    textAlign: "left",
                    cursor: "pointer",
                    transition: "all 0.3s ease",
                    outline: "none"
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
                    <div
                      style={{
                        width: 44,
                        height: 44,
                        borderRadius: 10,
                        background: selectedDetailTab === idx ? "var(--gold)" : "rgba(255,255,255,0.05)",
                        color: selectedDetailTab === idx ? "#000" : "var(--gold)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontSize: "1.2rem",
                        fontWeight: "bold",
                        transition: "all 0.3s ease"
                      }}
                    >
                      {s.icon}
                    </div>
                    <div>
                      <h3 style={{ fontSize: "1.05rem", fontWeight: 700, color: selectedDetailTab === idx ? "#fff" : "var(--text-secondary)" }}>
                        {s.title}
                      </h3>
                    </div>
                  </div>
                </button>
              ))}
            </div>

            {/* Right Content View */}
            <div
              className="glass-gold animate-scale-in"
              key={selectedDetailTab}
              style={{
                padding: "48px 40px",
                borderRadius: 24,
                display: "flex",
                flexDirection: "column",
                justifyContent: "center"
              }}
            >
              <div style={{ fontSize: "3rem", marginBottom: 20, color: "var(--gold)" }}>
                {services[selectedDetailTab].icon}
              </div>
              <h3 style={{ fontSize: "1.8rem", fontWeight: 800, color: "#fff", marginBottom: 16 }}>
                {services[selectedDetailTab].title}
              </h3>
              <p style={{ color: "var(--text-secondary)", fontSize: "1.05rem", lineHeight: 1.8, marginBottom: 32 }}>
                {services[selectedDetailTab].desc}
              </p>

              <h4 style={{ fontSize: "0.85rem", fontWeight: 800, textTransform: "uppercase", letterSpacing: "1.5px", color: "var(--gold)", marginBottom: 16 }}>
                Neler Dahil?
              </h4>
              <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: 12 }}>
                {services[selectedDetailTab].details.map((detail, index) => (
                  <div key={index} style={{ display: "flex", alignItems: "flex-start", gap: 12 }}>
                    <span style={{ color: "var(--gold)", fontWeight: "bold", marginTop: 2 }}>✦</span>
                    <p style={{ color: "var(--text-primary)", fontSize: "0.92rem", lineHeight: 1.5 }}>
                      {detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== VEHICLE COMFORT & PREMIUM FEATURES ==================== */}
      <section style={{ padding: "100px 24px" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 60 }}>
            <div
              className="section-label"
              style={{ background: "rgba(201,168,76,0.08)", border: "1px solid rgba(201,168,76,0.2)", color: "var(--gold)", marginBottom: 20 }}
            >
              Ultra Premium Donanım
            </div>
            <h2 style={{ fontSize: "clamp(1.8rem, 3.5vw, 2.8rem)", fontWeight: 900, color: "#fff", letterSpacing: "-1px" }}>
              Kişiye Özel Konfor Ayrıntıları
            </h2>
            <p style={{ color: "var(--text-secondary)", maxWidth: 550, margin: "20px auto 0", lineHeight: 1.7 }}>
              Her seyahatinizde evinizin konforunu ve iş yerinizin üretkenliğini yolda da sürdürebilmeniz için 
              tüm ayrıntıları titizlikle tasarladık.
            </p>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: 24 }}>
            {vehicleFeatures.map((f, i) => (
              <div
                key={f.title}
                className="glass-gold card-shine"
                style={{
                  padding: "32px",
                  borderRadius: 20,
                  transition: "all 0.3s ease"
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.borderColor = "var(--gold)";
                  (e.currentTarget as HTMLElement).style.transform = "translateY(-4px)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.borderColor = "rgba(201,168,76,0.2)";
                  (e.currentTarget as HTMLElement).style.transform = "none";
                }}
              >
                <div style={{ fontSize: "1.5rem", color: "var(--gold)", marginBottom: 16 }}>✦</div>
                <h3 style={{ fontWeight: 800, fontSize: "1.1rem", color: "#fff", marginBottom: 12 }}>{f.title}</h3>
                <p style={{ color: "var(--text-secondary)", fontSize: "0.88rem", lineHeight: 1.7 }}>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== CTA ==================== */}
      <section style={{ padding: "0 24px 100px" }}>
        <div
          style={{
            maxWidth: 800,
            margin: "0 auto",
            textAlign: "center",
            padding: "64px 40px",
            borderRadius: 24,
            background: "linear-gradient(135deg, rgba(201,168,76,0.15), rgba(138,96,32,0.06))",
            border: "1px solid rgba(201,168,76,0.2)",
            position: "relative",
            overflow: "hidden"
          }}
        >
          <div className="glow-orb glow-orb-gold" style={{ width: 400, height: 400, top: -150, left: -100, opacity: 0.2 }} />
          <div style={{ position: "relative", zIndex: 2 }}>
            <h2 style={{ fontSize: "2rem", fontWeight: 900, color: "#fff", marginBottom: 16, letterSpacing: "-1px" }}>
              Seyahatinizi Planlayın
            </h2>
            <p style={{ color: "var(--text-secondary)", marginBottom: 32, lineHeight: 1.7 }}>
              Size özel şoförlü VIP Vito transfer hizmetimiz için hızlıca teklif oluşturun.
            </p>
            <Link href="/teklif-al?tip=vip" className="btn-gold" style={{ fontSize: "1rem", padding: "16px 40px" }}>
              Hemen VIP Teklif Al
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
