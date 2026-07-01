"use client";

import Link from "next/link";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const values = [
  {
    icon: "🎯",
    title: "Vizyonumuz",
    desc: "Türkiye ve bölge genelinde sürdürülebilir, teknoloji odaklı ve tam entegre bir mobilite ağı kurarak geleceğin ulaşım ve lojistik standartlarını bugünden tanımlamak."
  },
  {
    icon: "🚀",
    title: "Misyonumuz",
    desc: "Müşterilerimize lojistik, toplu taşımacılık ve VIP seyahat alanlarında güvenli, dakik, yüksek kaliteli ve çevreye duyarlı çözümler sunarak değer yaratmak."
  },
  {
    icon: "💎",
    title: "Değerlerimiz",
    desc: "Koşulsuz müşteri memnuniyeti, tam yasal uyumluluk, sürdürülebilirlik, şeffaf operasyon yönetimi ve sürekli teknolojik gelişim ilkelerine bağlıyız."
  }
];

const milestones = [
  { year: "2011", title: "Kuruluş ve İlk Adımlar", desc: "Sayol Lojistik adıyla kurumsal yük taşımacılığı sektörüne adım atıldı." },
  { year: "2016", title: "Hizmet Yelpazesinin Genişlemesi", desc: "Şehirlerarası otobüs taşımacılığı ve personel servisi operasyonları başlatıldı." },
  { year: "2020", title: "VIP Vito Hizmetleri ve Dijitalleşme", desc: "Bireysel ve kurumsal VIP transfer operasyonları bünyemize dahil edildi." },
  { year: "2024", title: "Sayol Mobility Group Yapılanması", desc: "Tüm hizmetler tek bir çatı altında birleştirilerek tam kapsamlı mobilite grubu oluşturuldu." }
];

export default function HakkimizdaPage() {
  return (
    <div style={{ minHeight: "100vh", background: "var(--background)" }}>
      <Navbar />

      {/* ==================== HERO ==================== */}
      <section
        className="hero-grid"
        style={{
          padding: "140px 24px 80px",
          position: "relative",
          overflow: "hidden",
          textAlign: "center"
        }}
      >
        <div className="glow-orb glow-orb-orange" style={{ width: 400, height: 400, top: -100, left: "10%", opacity: 0.1 }} />
        <div className="glow-orb glow-orb-blue" style={{ width: 400, height: 400, bottom: -100, right: "10%", opacity: 0.1 }} />

        <div style={{ maxWidth: 900, margin: "0 auto" }} className="animate-fade-in-up">
          <div
            className="section-label"
            style={{
              background: "rgba(255,255,255,0.05)",
              border: "1px solid rgba(255,255,255,0.12)",
              color: "var(--text-primary)",
              marginBottom: 24
            }}
          >
            Kurumsal Bilgiler
          </div>

          <h1
            style={{
              fontSize: "clamp(2.5rem, 6vw, 4.5rem)",
              fontWeight: 900,
              lineHeight: 1.1,
              letterSpacing: "-2px",
              color: "#fff",
              marginBottom: 24
            }}
          >
            Sayol <span className="gradient-text-multi">Mobility Group</span>
          </h1>

          <p style={{ color: "var(--text-secondary)", fontSize: "1.15rem", lineHeight: 1.8, maxWidth: 700, margin: "0 auto" }}>
            Lojistik, şehirler arası taşımacılık ve VIP transfer sektörlerinde öncü çözümler üreten, 
            gücünü güven ve yenilikçi teknolojilerden alan entegre bir mobilite şirketiyiz.
          </p>
        </div>
      </section>

      {/* ==================== VISION & MISSION ==================== */}
      <section style={{ padding: "80px 24px" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 24 }}>
            {values.map((v, i) => (
              <div
                key={v.title}
                className="glass card-shine"
                style={{
                  padding: "36px",
                  borderRadius: 20,
                  animation: `fadeInUp 0.6s ease both`,
                  animationDelay: `${i * 0.15}s`
                }}
              >
                <div
                  style={{
                    width: 56,
                    height: 56,
                    borderRadius: 14,
                    background: i === 0 ? "rgba(255,107,0,0.1)" : i === 1 ? "rgba(0,87,255,0.1)" : "rgba(201,168,76,0.1)",
                    border: `1px solid ${i === 0 ? "rgba(255,107,0,0.2)" : i === 1 ? "rgba(0,87,255,0.2)" : "rgba(201,168,76,0.2)"}`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "1.8rem",
                    marginBottom: 24
                  }}
                >
                  {v.icon}
                </div>
                <h3 style={{ fontSize: "1.25rem", fontWeight: 800, color: "#fff", marginBottom: 12 }}>
                  {v.title}
                </h3>
                <p style={{ color: "var(--text-secondary)", fontSize: "0.92rem", lineHeight: 1.8 }}>
                  {v.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== HISTORICAL TIMELINE ==================== */}
      <section style={{ padding: "80px 24px", background: "var(--surface)", borderTop: "1px solid rgba(255,255,255,0.04)" }}>
        <div style={{ maxWidth: 800, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 60 }}>
            <div
              className="section-label"
              style={{
                background: "rgba(0,87,255,0.1)",
                border: "1px solid rgba(0,87,255,0.2)",
                color: "var(--blue)",
                marginBottom: 20
              }}
            >
              Yolculuğumuz
            </div>
            <h2 style={{ fontSize: "2rem", fontWeight: 900, color: "#fff", letterSpacing: "-1px" }}>
              Tarihçemiz ve Kilometre Taşları
            </h2>
          </div>

          <div style={{ position: "relative", paddingLeft: 32 }}>
            {/* Timeline Line */}
            <div className="timeline-line" />

            {milestones.map((m, idx) => (
              <div
                key={m.year}
                style={{
                  position: "relative",
                  marginBottom: 48,
                  animation: `fadeInUp 0.6s ease both`,
                  animationDelay: `${idx * 0.15}s`
                }}
              >
                {/* Timeline dot */}
                <div
                  style={{
                    position: "absolute",
                    left: -42,
                    top: 4,
                    width: 20,
                    height: 20,
                    borderRadius: "50%",
                    background: "var(--background)",
                    border: `4px solid ${idx % 3 === 0 ? "var(--orange)" : idx % 3 === 1 ? "var(--blue)" : "var(--gold)"}`,
                    boxShadow: "0 0 10px rgba(255,255,255,0.15)"
                  }}
                />

                <div
                  style={{
                    display: "inline-block",
                    padding: "4px 12px",
                    borderRadius: 8,
                    background: idx % 3 === 0 ? "rgba(255,107,0,0.12)" : idx % 3 === 1 ? "rgba(0,87,255,0.12)" : "rgba(201,168,76,0.12)",
                    border: `1px solid ${idx % 3 === 0 ? "rgba(255,107,0,0.2)" : idx % 3 === 1 ? "rgba(0,87,255,0.2)" : "rgba(201,168,76,0.2)"}`,
                    fontSize: "0.85rem",
                    fontWeight: 800,
                    color: idx % 3 === 0 ? "var(--orange)" : idx % 3 === 1 ? "var(--blue)" : "var(--gold)",
                    marginBottom: 10
                  }}
                >
                  {m.year}
                </div>
                <h3 style={{ fontSize: "1.15rem", fontWeight: 800, color: "#fff", marginBottom: 8 }}>
                  {m.title}
                </h3>
                <p style={{ color: "var(--text-secondary)", fontSize: "0.9rem", lineHeight: 1.7 }}>
                  {m.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== TEAM & STATS ==================== */}
      <section style={{ padding: "80px 24px" }}>
        <div style={{ maxWidth: 800, margin: "0 auto", textAlign: "center" }}>
          <h2 style={{ fontSize: "1.8rem", fontWeight: 800, color: "#fff", marginBottom: 16 }}>
            Geleceğe Güvenle İlerliyoruz
          </h2>
          <p style={{ color: "var(--text-secondary)", lineHeight: 1.8, marginBottom: 40 }}>
            Tüm izinleri, profesyonel kadrosu ve sektörel yetkinlik belgeleriyle Sayol Mobility Group, 
            hem bugünün lojistik ve ulaşım ihtiyaçlarını çözüyor hem de yarının standartlarını inşa ediyor.
          </p>
          <div style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}>
            <Link href="/belgelerimiz" className="btn-orange">
              Sektörel Belgelerimiz
            </Link>
            <Link href="/teklif-al" className="btn-outline">
              Bize Ulaşın
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
