import Link from "next/link";
import Image from "next/image";

const footerLinks = {
  Hizmetler: [
    { label: "Lojistik Hizmetleri", href: "/lojistik" },
    { label: "Otobüs Kiralama", href: "/otobus" },
    { label: "VIP Transfer", href: "/vip-transfer" },
    { label: "Teklif Al", href: "/teklif-al" },
  ],
  Kurumsal: [
    { label: "Hakkımızda", href: "/hakkimizda" },
    { label: "Belgelerimiz", href: "/belgelerimiz" },
    { label: "İletişim", href: "/teklif-al" },
  ],
};

export default function Footer() {
  return (
    <footer
      style={{
        background: "#05050D",
        borderTop: "1px solid rgba(255,255,255,0.06)",
        padding: "60px 24px 32px",
      }}
    >
      <div style={{ maxWidth: 1280, margin: "0 auto" }}>
        {/* Top Row */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "2fr 1fr 1fr",
            gap: 48,
            marginBottom: 48,
          }}
          className="footer-grid"
        >
          {/* Brand */}
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 20 }}>
              <div
                style={{
                  width: 44,
                  height: 44,
                  borderRadius: 12,
                  overflow: "hidden",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                  position: "relative",
                  boxShadow: "0 4px 16px rgba(255,107,0,0.25)",
                }}
              >
                <Image
                  src="/amblem.jpeg"
                  alt="Sayol Mobility Logo"
                  fill
                  style={{ objectFit: "cover" }}
                />
              </div>
              <div>
                <div style={{ fontSize: "1.1rem", fontWeight: 800, color: "#fff" }}>Sayol Mobility Group</div>
                <div style={{ fontSize: "0.7rem", color: "var(--text-muted)", letterSpacing: "1.5px", textTransform: "uppercase" }}>
                  Geleceğin Ulaşım Çözümleri
                </div>
              </div>
            </div>
            <p style={{ color: "var(--text-secondary)", lineHeight: 1.8, fontSize: "0.9rem", maxWidth: 340 }}>
              Kurumsal lojistik, şehirlerarası otobüs taşımacılığı ve prestijli VIP transfer hizmetleriyle
              Türkiye genelinde güvenilir çözümler sunuyoruz.
            </p>
            <div style={{ display: "flex", gap: 12, marginTop: 24 }}>
              {/* Color Pills */}
              {[
                { label: "Lojistik", color: "var(--orange)", href: "/lojistik" },
                { label: "Otobüs", color: "var(--blue)", href: "/otobus" },
                { label: "VIP", color: "var(--gold)", href: "/vip-transfer" },
              ].map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  style={{
                    padding: "6px 14px",
                    borderRadius: 100,
                    fontSize: "0.78rem",
                    fontWeight: 700,
                    color: item.color,
                    border: `1px solid ${item.color}40`,
                    background: `${item.color}12`,
                    textDecoration: "none",
                    transition: "all 0.2s ease",
                  }}
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>

          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <div
                style={{
                  fontSize: "0.78rem",
                  fontWeight: 700,
                  letterSpacing: "2px",
                  textTransform: "uppercase",
                  color: "var(--text-muted)",
                  marginBottom: 20,
                }}
              >
                {category}
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                {links.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    style={{
                      color: "var(--text-secondary)",
                      textDecoration: "none",
                      fontSize: "0.9rem",
                      transition: "color 0.2s ease",
                    }}
                    onMouseEnter={(e) =>
                      ((e.currentTarget as HTMLElement).style.color = "#fff")
                    }
                    onMouseLeave={(e) =>
                      ((e.currentTarget as HTMLElement).style.color = "var(--text-secondary)")
                    }
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Divider */}
        <div
          style={{
            height: 1,
            background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.08), transparent)",
            marginBottom: 28,
          }}
        />

        {/* Bottom Row */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: 12,
          }}
        >
          <p style={{ color: "var(--text-muted)", fontSize: "0.82rem" }}>
            © {new Date().getFullYear()} Sayol Mobility Group. Tüm hakları saklıdır.
          </p>
          <div style={{ display: "flex", gap: 8 }}>
            {[
              { label: "TURSAB", color: "var(--blue)" },
              { label: "D2", color: "var(--orange)" },
              { label: "L1/L2", color: "var(--gold)" },
            ].map((badge) => (
              <span
                key={badge.label}
                style={{
                  padding: "4px 10px",
                  borderRadius: 6,
                  fontSize: "0.72rem",
                  fontWeight: 800,
                  color: badge.color,
                  border: `1px solid ${badge.color}30`,
                  letterSpacing: "0.5px",
                }}
              >
                {badge.label}
              </span>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .footer-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </footer>
  );
}
