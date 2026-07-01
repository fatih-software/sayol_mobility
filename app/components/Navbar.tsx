"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from "next/image";

const navLinks = [
  { href: "/", label: "Ana Sayfa" },
  { href: "/lojistik", label: "Lojistik", color: "orange" },
  { href: "/otobus", label: "Otobüs Kiralama", color: "blue" },
  { href: "/vip-transfer", label: "VIP Transfer", color: "gold" },
  { href: "/hakkimizda", label: "Hakkımızda" },
  { href: "/belgelerimiz", label: "Belgelerimiz" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const getAccentColor = (color?: string) => {
    if (color === "orange") return "var(--orange)";
    if (color === "blue") return "var(--blue)";
    if (color === "gold") return "var(--gold)";
    return "rgba(255,255,255,0.6)";
  };

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <>
      <nav
        className={`navbar${scrolled ? " scrolled" : ""}`}
        style={{ transition: "all 0.35s cubic-bezier(0.4,0,0.2,1)" }}
      >
        <div
          style={{
            maxWidth: 1280,
            margin: "0 auto",
            width: "100%",
            padding: "0 24px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          {/* Logo */}
          <Link
            href="/"
            style={{ textDecoration: "none", display: "flex", alignItems: "center", gap: 12 }}
          >
            <div
              style={{
                width: 40,
                height: 40,
                borderRadius: 10,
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
              <div
                style={{
                  fontSize: "1.05rem",
                  fontWeight: 800,
                  color: "#fff",
                  letterSpacing: "-0.5px",
                  lineHeight: 1.1,
                }}
              >
                Sayol
              </div>
              <div
                style={{
                  fontSize: "0.65rem",
                  fontWeight: 600,
                  color: "var(--text-muted)",
                  letterSpacing: "2px",
                  textTransform: "uppercase",
                }}
              >
                Mobility Group
              </div>
            </div>
          </Link>

          {/* Desktop Links */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 4,
            }}
            className="hidden-mobile"
          >
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                style={{
                  textDecoration: "none",
                  padding: "8px 14px",
                  borderRadius: 8,
                  fontSize: "0.88rem",
                  fontWeight: isActive(link.href) ? 700 : 500,
                  color: isActive(link.href)
                    ? getAccentColor(link.color)
                    : "var(--text-secondary)",
                  background: isActive(link.href)
                    ? `rgba(${link.color === "orange" ? "255,107,0" : link.color === "blue" ? "0,87,255" : link.color === "gold" ? "201,168,76" : "255,255,255"}, 0.1)`
                    : "transparent",
                  transition: "all 0.18s ease",
                  whiteSpace: "nowrap",
                }}
                onMouseEnter={(e) => {
                  if (!isActive(link.href)) {
                    (e.currentTarget as HTMLElement).style.color = "#fff";
                    (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.06)";
                  }
                }}
                onMouseLeave={(e) => {
                  if (!isActive(link.href)) {
                    (e.currentTarget as HTMLElement).style.color = "var(--text-secondary)";
                    (e.currentTarget as HTMLElement).style.background = "transparent";
                  }
                }}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* CTA */}
          <Link
            href="/teklif-al"
            className="btn-orange hidden-mobile"
            style={{ padding: "10px 22px", fontSize: "0.88rem", borderRadius: 10 }}
          >
            <span>Teklif Al</span>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14M12 5l7 7-7 7"/>
            </svg>
          </Link>

          {/* Mobile Hamburger */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            style={{
              display: "none",
              background: "none",
              border: "none",
              cursor: "pointer",
              padding: 8,
              color: "#fff",
            }}
            className="show-mobile"
            aria-label="Menü"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              {mobileOpen ? (
                <>
                  <line x1="18" y1="6" x2="6" y2="18"/>
                  <line x1="6" y1="6" x2="18" y2="18"/>
                </>
              ) : (
                <>
                  <line x1="3" y1="8" x2="21" y2="8"/>
                  <line x1="3" y1="16" x2="21" y2="16"/>
                </>
              )}
            </svg>
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div
          style={{
            position: "fixed",
            top: 60,
            left: 0,
            right: 0,
            bottom: 0,
            background: "rgba(8,8,16,0.97)",
            zIndex: 999,
            padding: "24px",
            display: "flex",
            flexDirection: "column",
            gap: 8,
            backdropFilter: "blur(20px)",
          }}
        >
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              style={{
                textDecoration: "none",
                padding: "16px 20px",
                borderRadius: 12,
                fontSize: "1.1rem",
                fontWeight: 600,
                color: getAccentColor(link.color),
                background: "rgba(255,255,255,0.04)",
                border: "1px solid rgba(255,255,255,0.06)",
                display: "block",
              }}
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/teklif-al"
            onClick={() => setMobileOpen(false)}
            className="btn-orange"
            style={{ marginTop: 16, justifyContent: "center" }}
          >
            Teklif Al
          </Link>
        </div>
      )}

      <style>{`
        @media (max-width: 900px) {
          .hidden-mobile { display: none !important; }
          .show-mobile { display: flex !important; }
        }
        @media (min-width: 901px) {
          .show-mobile { display: none !important; }
        }
      `}</style>
    </>
  );
}
