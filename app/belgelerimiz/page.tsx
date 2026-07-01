"use client";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const documents = [
  {
    code: "TURSAB",
    title: "A Grubu Seyahat Acentesi Belgesi",
    authority: "T.C. Kültür ve Turizm Bakanlığı",
    desc: "Turizm taşımacılığı, VIP transfer ve seyahat organizasyonları gerçekleştirebilmemiz için yasal yetki sağlayan A Grubu Seyahat Acentesi işletme belgesi.",
    color: "var(--blue)",
    bg: "rgba(0,87,255,0.06)",
    border: "rgba(0,87,255,0.2)"
  },
  {
    code: "D2",
    title: "D2 Yetki Belgesi",
    authority: "T.C. Ulaştırma ve Altyapı Bakanlığı",
    desc: "Belirli bir zaman tarifesine uymaksızın, grup yolcu durumuna göre şehirlerarası veya uluslararası yolcu taşımacılığı yapabilmemiz için zorunlu olan taşımacılık ruhsatı.",
    color: "var(--orange)",
    bg: "rgba(255,107,0,0.06)",
    border: "rgba(255,107,0,0.2)"
  },
  {
    code: "L1 / L2",
    title: "Lojistik Yetki Belgeleri",
    authority: "T.C. Ulaştırma ve Altyapı Bakanlığı",
    desc: "Yurt içi ve uluslararası ticari lojistik işletmeciliği, kargo dağıtımı ve depolama hizmetlerini yasal olarak yürütebilmemiz için gerekli olan en kapsamlı lojistik yetki belgeleri.",
    color: "var(--gold)",
    bg: "rgba(201,168,76,0.05)",
    border: "rgba(201,168,76,0.2)"
  },
  {
    code: "ISO 9001",
    title: "Kalite Yönetim Sistemi Sertifikası",
    authority: "Uluslararası Standartlar Organizasyonu",
    desc: "Ulaşım, transfer ve lojistik hizmetlerimizin uluslararası standartlarda kalite yönetim kriterlerine ve sürekli iyileştirme prensiplerine uygun olduğunu tescilleyen sertifika.",
    color: "#00FFCC",
    bg: "rgba(0,255,204,0.04)",
    border: "rgba(0,255,204,0.2)"
  },
  {
    code: "ISO 39001",
    title: "Yol Trafik Güvenliği Yönetim Sistemi",
    authority: "Uluslararası Standartlar Organizasyonu",
    desc: "Tüm taşıma filomuzda ve operasyonlarımızda yol güvenliğini en üst düzeyde tuttuğumuzu ve kaza risklerini asgariye indirdiğimizi gösteren sektörel güvenlik sertifikası.",
    color: "#FF3366",
    bg: "rgba(255,51,102,0.04)",
    border: "rgba(255,51,102,0.2)"
  },
  {
    code: "ISO 14001",
    title: "Çevre Yönetim Sistemi Sertifikası",
    authority: "Uluslararası Standartlar Organizasyonu",
    desc: "Lojistik ve taşımacılık faaliyetlerimizin çevreye olan etkilerini kontrol altında tuttuğumuzu ve sürdürülebilirlik ilkelerine tam uyum gösterdiğimizi belgeleyen sertifika.",
    color: "#33FF57",
    bg: "rgba(51,255,87,0.04)",
    border: "rgba(51,255,87,0.2)"
  }
];

export default function BelgelerimizPage() {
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
        <div className="glow-orb glow-orb-gold" style={{ width: 400, height: 400, top: -100, left: "15%", opacity: 0.1 }} />
        <div className="glow-orb glow-orb-blue" style={{ width: 400, height: 400, bottom: -100, right: "15%", opacity: 0.1 }} />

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
            Yasal Uyum ve Lisanslar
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
            Yetki <span className="gradient-text-multi">Belgelerimiz</span>
          </h1>

          <p style={{ color: "var(--text-secondary)", fontSize: "1.15rem", lineHeight: 1.8, maxWidth: 700, margin: "0 auto" }}>
            Hizmet verdiğimiz tüm ulaşım, lojistik ve VIP seyahat alanlarında ilgili bakanlıklar ve uluslararası denetim 
            kuruluşları tarafından tescil edilmiş resmi yetki belgelerimiz ve kalite standartlarımız.
          </p>
        </div>
      </section>

      {/* ==================== CERTIFICATES LIST ==================== */}
      <section style={{ padding: "40px 24px 100px" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: 24 }}>
            {documents.map((doc, idx) => (
              <div
                key={doc.code}
                className="card-shine"
                style={{
                  padding: "40px 32px",
                  borderRadius: 20,
                  background: doc.bg,
                  border: `1px solid ${doc.border}`,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  transition: "all 0.3s ease"
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.transform = "translateY(-5px)";
                  (e.currentTarget as HTMLElement).style.boxShadow = `0 15px 40px ${doc.color}15`;
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.transform = "none";
                  (e.currentTarget as HTMLElement).style.boxShadow = "none";
                }}
              >
                <div>
                  {/* Badge Code */}
                  <div
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      padding: "6px 16px",
                      borderRadius: 100,
                      fontSize: "0.85rem",
                      fontWeight: 900,
                      color: doc.color,
                      background: "rgba(255,255,255,0.03)",
                      border: `1px solid ${doc.color}30`,
                      marginBottom: 24,
                      letterSpacing: "1px"
                    }}
                  >
                    {doc.code}
                  </div>

                  <h3 style={{ fontSize: "1.3rem", fontWeight: 800, color: "#fff", marginBottom: 8, letterSpacing: "-0.5px" }}>
                    {doc.title}
                  </h3>
                  <div style={{ fontSize: "0.8rem", fontWeight: 600, color: "var(--text-muted)", marginBottom: 16, textTransform: "uppercase", letterSpacing: "0.5px" }}>
                    Yetkili Mercii: {doc.authority}
                  </div>

                  <p style={{ color: "var(--text-secondary)", fontSize: "0.9rem", lineHeight: 1.7, marginBottom: 24 }}>
                    {doc.desc}
                  </p>
                </div>

                <div style={{ display: "flex", alignItems: "center", gap: 8, color: doc.color, fontSize: "0.85rem", fontWeight: 700 }}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  Yasal Yetkili ve Aktif
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
