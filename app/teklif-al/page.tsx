"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function TeklifAlContent() {
  const searchParams = useSearchParams();
  const initialType = searchParams.get("tip") || "lojistik";

  const [serviceType, setServiceType] = useState<string>(initialType);
  const [formData, setFormData] = useState({
    name: "",
    company: "",
    email: "",
    phone: "",
    date: "",
    details: "",
    // Lojistik Alanları
    fromAddress: "",
    toAddress: "",
    weight: "",
    cargoType: "Komple Yük",
    // Otobüs Alanları
    passengerCount: "",
    durationDays: "",
    routeType: "Gidiş-Dönüş",
    // VIP Vito Alanları
    vipRouteType: "Havalimanı Transfer",
    pickupTime: "",
    extraRequirements: ""
  });

  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  // Sync with search parameter if it changes
  useEffect(() => {
    const tip = searchParams.get("tip");
    if (tip && ["lojistik", "otobus", "vip"].includes(tip)) {
      setServiceType(tip);
    }
  }, [searchParams]);

  // dynamic styling variables based on service type
  const getThemeConfig = () => {
    switch (serviceType) {
      case "vip":
        return {
          accentColor: "var(--gold)",
          glowColor: "var(--gold-glow)",
          inputFocusClass: "form-input-gold",
          btnClass: "btn-gold",
          badgeBg: "rgba(201, 168, 76, 0.1)",
          borderColor: "rgba(201, 168, 76, 0.2)",
          title: "VIP Vito Transfer Teklif Formu",
          sub: "Prestijli ve konforlu özel seyahatinizi hemen planlayın."
        };
      case "otobus":
        return {
          accentColor: "var(--blue)",
          glowColor: "var(--blue-glow)",
          inputFocusClass: "form-input-blue",
          btnClass: "btn-blue",
          badgeBg: "rgba(0, 87, 255, 0.1)",
          borderColor: "rgba(0, 87, 255, 0.2)",
          title: "Otobüs Kiralama Teklif Formu",
          sub: "Grup taşımacılığı, personel servisi veya okul turu için fiyat teklifi alın."
        };
      case "lojistik":
      default:
        return {
          accentColor: "var(--orange)",
          glowColor: "var(--orange-glow)",
          inputFocusClass: "form-input",
          btnClass: "btn-orange",
          badgeBg: "rgba(255, 107, 0, 0.1)",
          borderColor: "rgba(255, 107, 0, 0.2)",
          title: "Lojistik Hizmetleri Teklif Formu",
          sub: "Yurt içi / uluslararası taşımacılık ve depolama ihtiyaçlarınız için en uygun teklifi hazırlayalım."
        };
    }
  };

  const theme = getThemeConfig();

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    // Simulate API request
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1200);
  };

  return (
    <div style={{ minHeight: "100vh", background: "var(--background)", display: "flex", flexDirection: "column" }}>
      <Navbar />

      <main style={{ flex: 1, padding: "120px 24px 80px", position: "relative", overflow: "hidden" }}>
        {/* Glow orbs matching active service color */}
        <div
          className="glow-orb"
          style={{
            width: 500,
            height: 500,
            top: -100,
            left: -150,
            background: theme.accentColor,
            opacity: 0.15,
            transition: "background 0.5s ease"
          }}
        />
        <div
          className="glow-orb"
          style={{
            width: 400,
            height: 400,
            bottom: -100,
            right: -100,
            background: theme.accentColor,
            opacity: 0.1,
            transition: "background 0.5s ease"
          }}
        />

        <div style={{ maxWidth: 720, margin: "0 auto", position: "relative", zIndex: 5 }}>
          {/* Service Selector Tabs */}
          <div
            className="glass"
            style={{
              padding: 8,
              borderRadius: 100,
              display: "flex",
              gap: 8,
              marginBottom: 40,
              overflowX: "auto",
              scrollbarWidth: "none"
            }}
          >
            {[
              { id: "lojistik", label: "📦 Lojistik Hizmetleri", color: "var(--orange)" },
              { id: "otobus", label: "🚌 Otobüs Kiralama", color: "var(--blue)" },
              { id: "vip", label: "✦ VIP Vito Transfer", color: "var(--gold)" }
            ].map((tab) => {
              const isSelected = serviceType === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setServiceType(tab.id)}
                  style={{
                    flex: 1,
                    padding: "14px 20px",
                    borderRadius: 100,
                    border: "none",
                    background: isSelected ? tab.color : "transparent",
                    color: isSelected ? "#fff" : "var(--text-secondary)",
                    fontWeight: 700,
                    fontSize: "0.9rem",
                    cursor: "pointer",
                    transition: "all 0.35s cubic-bezier(0.4, 0, 0.2, 1)",
                    whiteSpace: "nowrap",
                    boxShadow: isSelected ? `0 6px 20px ${tab.color}40` : "none"
                  }}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Form Card */}
          <div
            className="glass animate-scale-in"
            style={{
              padding: "48px 40px",
              borderRadius: 24,
              border: `1px solid ${theme.borderColor}`,
              boxShadow: `0 30px 60px ${theme.glowColor}`,
              transition: "border 0.5s ease, box-shadow 0.5s ease"
            }}
            key={serviceType}
          >
            {!submitted ? (
              <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 24 }}>
                {/* Form Header */}
                <div style={{ marginBottom: 12 }}>
                  <div
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 6,
                      padding: "6px 14px",
                      borderRadius: 100,
                      background: theme.badgeBg,
                      border: `1px solid ${theme.borderColor}`,
                      fontSize: "0.8rem",
                      fontWeight: 800,
                      color: theme.accentColor,
                      textTransform: "uppercase",
                      letterSpacing: "1px",
                      marginBottom: 16,
                      transition: "color 0.5s, border 0.5s, background 0.5s"
                    }}
                  >
                    Fiyat Teklifi Al
                  </div>
                  <h2 style={{ fontSize: "1.8rem", fontWeight: 800, color: "#fff", letterSpacing: "-0.5px" }}>
                    {theme.title}
                  </h2>
                  <p style={{ color: "var(--text-secondary)", fontSize: "0.92rem", marginTop: 8, lineHeight: 1.6 }}>
                    {theme.sub}
                  </p>
                </div>

                {/* Grid for General Fields */}
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }} className="form-grid-inner">
                  <div>
                    <label className="form-label">Adınız Soyadınız *</label>
                    <input
                      type="text"
                      name="name"
                      required
                      placeholder="Ahmet Yılmaz"
                      value={formData.name}
                      onChange={handleInputChange}
                      className={`form-input ${theme.inputFocusClass}`}
                    />
                  </div>
                  <div>
                    <label className="form-label">Firma Adı (Varsa)</label>
                    <input
                      type="text"
                      name="company"
                      placeholder="Sayol A.Ş."
                      value={formData.company}
                      onChange={handleInputChange}
                      className={`form-input ${theme.inputFocusClass}`}
                    />
                  </div>
                </div>

                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }} className="form-grid-inner">
                  <div>
                    <label className="form-label">E-Posta Adresiniz *</label>
                    <input
                      type="email"
                      name="email"
                      required
                      placeholder="info@sirketiniz.com"
                      value={formData.email}
                      onChange={handleInputChange}
                      className={`form-input ${theme.inputFocusClass}`}
                    />
                  </div>
                  <div>
                    <label className="form-label">Telefon Numaranız *</label>
                    <input
                      type="tel"
                      name="phone"
                      required
                      placeholder="0555 123 45 67"
                      value={formData.phone}
                      onChange={handleInputChange}
                      className={`form-input ${theme.inputFocusClass}`}
                    />
                  </div>
                </div>

                {/* ==================== DYNAMIC SECTION FIELDS ==================== */}

                {/* 1. LOJİSTİK ALANLARI */}
                {serviceType === "lojistik" && (
                  <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }} className="form-grid-inner">
                      <div>
                        <label className="form-label">Nereden (İl / İlçe) *</label>
                        <input
                          type="text"
                          name="fromAddress"
                          required
                          placeholder="İstanbul, Tuzla"
                          value={formData.fromAddress}
                          onChange={handleInputChange}
                          className={`form-input ${theme.inputFocusClass}`}
                        />
                      </div>
                      <div>
                        <label className="form-label">Nereye (İl / İlçe) *</label>
                        <input
                          type="text"
                          name="toAddress"
                          required
                          placeholder="Ankara, Yenimahalle"
                          value={formData.toAddress}
                          onChange={handleInputChange}
                          className={`form-input ${theme.inputFocusClass}`}
                        />
                      </div>
                    </div>

                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }} className="form-grid-inner">
                      <div>
                        <label className="form-label">Yükleme Tarihi *</label>
                        <input
                          type="date"
                          name="date"
                          required
                          value={formData.date}
                          onChange={handleInputChange}
                          className={`form-input ${theme.inputFocusClass}`}
                        />
                      </div>
                      <div>
                        <label className="form-label">Taşıma Tipi</label>
                        <select
                          name="cargoType"
                          value={formData.cargoType}
                          onChange={handleInputChange}
                          style={{
                            width: "100%",
                            padding: "14px 18px",
                            background: "rgba(255,255,255,0.04)",
                            border: "1px solid rgba(255,255,255,0.1)",
                            borderRadius: 10,
                            color: "var(--text-primary)",
                            fontFamily: "inherit",
                            outline: "none"
                          }}
                          className={theme.inputFocusClass}
                        >
                          <option value="Komple Yük" style={{ background: "#111" }}>Komple Yük (TIR/Kamyon)</option>
                          <option value="Parsiyel Yük" style={{ background: "#111" }}>Parsiyel Yük (Grupaj)</option>
                          <option value="Soğuk Zincir" style={{ background: "#111" }}>Soğuk Zincir (-20°C / +15°C)</option>
                          <option value="Proje Taşımacılığı" style={{ background: "#111" }}>Ağır ve Proje Yükü</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="form-label">Yaklaşık Ağırlık / Hacim (kg / m³)</label>
                      <input
                        type="text"
                        name="weight"
                        placeholder="Örn: 5000 kg veya 12 palet"
                        value={formData.weight}
                        onChange={handleInputChange}
                        className={`form-input ${theme.inputFocusClass}`}
                      />
                    </div>
                  </div>
                )}

                {/* 2. OTOBÜS ALANLARI */}
                {serviceType === "otobus" && (
                  <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }} className="form-grid-inner">
                      <div>
                        <label className="form-label">Yolculuk Başlangıç Tarihi *</label>
                        <input
                          type="date"
                          name="date"
                          required
                          value={formData.date}
                          onChange={handleInputChange}
                          className={`form-input ${theme.inputFocusClass}`}
                        />
                      </div>
                      <div>
                        <label className="form-label">Yaklaşık Kişi Sayısı *</label>
                        <input
                          type="number"
                          name="passengerCount"
                          required
                          placeholder="Örn: 45"
                          value={formData.passengerCount}
                          onChange={handleInputChange}
                          className={`form-input ${theme.inputFocusClass}`}
                        />
                      </div>
                    </div>

                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }} className="form-grid-inner">
                      <div>
                        <label className="form-label">Hizmet Süresi (Gün) *</label>
                        <input
                          type="number"
                          name="durationDays"
                          required
                          placeholder="Örn: 2"
                          value={formData.durationDays}
                          onChange={handleInputChange}
                          className={`form-input ${theme.inputFocusClass}`}
                        />
                      </div>
                      <div>
                        <label className="form-label">Güzergah Türü</label>
                        <select
                          name="routeType"
                          value={formData.routeType}
                          onChange={handleInputChange}
                          style={{
                            width: "100%",
                            padding: "14px 18px",
                            background: "rgba(255,255,255,0.04)",
                            border: "1px solid rgba(255,255,255,0.1)",
                            borderRadius: 10,
                            color: "var(--text-primary)",
                            fontFamily: "inherit",
                            outline: "none"
                          }}
                          className={theme.inputFocusClass}
                        >
                          <option value="Gidiş-Dönüş" style={{ background: "#111" }}>Gidiş - Dönüş</option>
                          <option value="Tek Yön" style={{ background: "#111" }}>Tek Yön</option>
                          <option value="Gün Boyu Tahsis" style={{ background: "#111" }}>Gün Boyu Araç Tahsisi</option>
                        </select>
                      </div>
                    </div>
                  </div>
                )}

                {/* 3. VIP VITO ALANLARI */}
                {serviceType === "vip" && (
                  <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }} className="form-grid-inner">
                      <div>
                        <label className="form-label">Transfer Tarihi *</label>
                        <input
                          type="date"
                          name="date"
                          required
                          value={formData.date}
                          onChange={handleInputChange}
                          className={`form-input ${theme.inputFocusClass}`}
                        />
                      </div>
                      <div>
                        <label className="form-label">Alış Saati *</label>
                        <input
                          type="time"
                          name="pickupTime"
                          required
                          value={formData.pickupTime}
                          onChange={handleInputChange}
                          className={`form-input ${theme.inputFocusClass}`}
                        />
                      </div>
                    </div>

                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }} className="form-grid-inner">
                      <div>
                        <label className="form-label">Hizmet Türü</label>
                        <select
                          name="vipRouteType"
                          value={formData.vipRouteType}
                          onChange={handleInputChange}
                          style={{
                            width: "100%",
                            padding: "14px 18px",
                            background: "rgba(255,255,255,0.04)",
                            border: "1px solid rgba(255,255,255,0.1)",
                            borderRadius: 10,
                            color: "var(--text-primary)",
                            fontFamily: "inherit",
                            outline: "none"
                          }}
                          className={theme.inputFocusClass}
                        >
                          <option value="Havalimanı Transfer" style={{ background: "#111" }}>Havalimanı Transferi</option>
                          <option value="Şehirlerarası Özel" style={{ background: "#111" }}>Şehirlerarası Özel Seyahat</option>
                          <option value="Saatlik / Günlük Tahsis" style={{ background: "#111" }}>Şoförlü Saatlik/Günlük Tahsis</option>
                        </select>
                      </div>
                      <div>
                        <label className="form-label">Ekstra Donanım Talepleri</label>
                        <input
                          type="text"
                          name="extraRequirements"
                          placeholder="Bebek koltuğu, Playstation vb."
                          value={formData.extraRequirements}
                          onChange={handleInputChange}
                          className={`form-input ${theme.inputFocusClass}`}
                        />
                      </div>
                    </div>
                  </div>
                )}

                {/* Common Details Field */}
                <div>
                  <label className="form-label">Açıklama & Özel Talepleriniz</label>
                  <textarea
                    name="details"
                    rows={4}
                    placeholder="Talebinizle ilgili belirtmek istediğiniz diğer detaylar..."
                    value={formData.details}
                    onChange={handleInputChange}
                    className={`form-input ${theme.inputFocusClass}`}
                    style={{ resize: "vertical" }}
                  />
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  disabled={loading}
                  className={theme.btnClass}
                  style={{
                    padding: "16px",
                    fontSize: "1rem",
                    justifyContent: "center",
                    cursor: loading ? "not-allowed" : "pointer",
                    opacity: loading ? 0.7 : 1,
                    transition: "all 0.3s ease"
                  }}
                >
                  {loading ? (
                    <span style={{ display: "flex", alignItems: "center", gap: 10 }}>
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" className="animate-spin-slow">
                        <circle cx="12" cy="12" r="10" strokeDasharray="30" strokeDashoffset="0" />
                      </svg>
                      Hesaplanıyor...
                    </span>
                  ) : (
                    <span style={{ display: "flex", alignItems: "center", gap: 8 }}>
                      Fiyat Teklifi Al
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <line x1="22" y1="2" x2="11" y2="13" />
                        <polygon points="22 2 15 22 11 13 2 9 22 2" />
                      </svg>
                    </span>
                  )}
                </button>
              </form>
            ) : (
              /* Success Screen */
              <div style={{ textAlign: "center", padding: "20px 0" }} className="animate-scale-in">
                <div
                  style={{
                    width: 72,
                    height: 72,
                    borderRadius: "50%",
                    background: theme.badgeBg,
                    border: `2px solid ${theme.borderColor}`,
                    color: theme.accentColor,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "2.5rem",
                    margin: "0 auto 24px"
                  }}
                >
                  ✓
                </div>
                <h2 style={{ fontSize: "1.8rem", fontWeight: 800, color: "#fff", marginBottom: 16 }}>
                  Talebiniz Alındı!
                </h2>
                <p style={{ color: "var(--text-secondary)", fontSize: "1.05rem", lineHeight: 1.7, marginBottom: 36, maxWidth: 500, margin: "0 auto 36px" }}>
                  Sayol Mobility Group temsilcilerimiz en geç 2 saat içerisinde talebinizi değerlendirip e-posta veya telefon yoluyla 
                  tarafınıza fiyat teklifinizi ulaştıracaktır.
                </p>
                <div style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="btn-outline"
                    style={{ padding: "12px 28px", fontSize: "0.95rem" }}
                  >
                    Yeni Teklif Oluştur
                  </button>
                  <a href="/" className={theme.btnClass} style={{ padding: "12px 28px", fontSize: "0.95rem" }}>
                    Ana Sayfaya Dön
                  </a>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>

      <Footer />

      <style>{`
        @media (max-width: 600px) {
          .form-grid-inner { grid-template-columns: 1fr !important; gap: 16px !important; }
        }
      `}</style>
    </div>
  );
}

export default function TeklifAlPage() {
  return (
    <Suspense fallback={
      <div style={{ minHeight: "100vh", background: "var(--background)", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" className="animate-spin-slow" style={{ color: "var(--orange)" }}>
          <circle cx="12" cy="12" r="10" strokeDasharray="30" strokeDashoffset="0" />
        </svg>
      </div>
    }>
      <TeklifAlContent />
    </Suspense>
  );
}
