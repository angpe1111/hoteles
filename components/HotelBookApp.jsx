"use client";

import { useState, useEffect, useRef } from "react";

// ─── MOCK DATA ────────────────────────────────────────────────────────────────
const HOTELS_DATA = [
  {
    id: "H001", name: "Hotel Palau Mar", stars: 5, city: "Barcelona", country: "España",
    address: "Passeig de Gràcia, 43, 08007 Barcelona",
    phone: "+34 93 412 55 66", email: "info@palaumar.com",
    description: "Hotel de lujo en el corazón de Barcelona, con vistas privilegiadas al Mediterráneo y a la arquitectura modernista.",
    cover: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80",
    rating: 4.8, total_reviews: 284, is_active: true,
    check_in_time: "14:00", check_out_time: "12:00",
    amenities: ["Piscina", "Spa", "Restaurante", "Bar", "Gimnasio", "Concierge"],
    vat_rate: 0.10, tourist_tax: 2.25,
  },
  {
    id: "H002", name: "Mas d'en Puig", stars: 4, city: "Girona", country: "España",
    address: "Carrer del Puig, 12, 17004 Girona",
    phone: "+34 972 21 44 55", email: "reservas@masdenpuig.com",
    description: "Masía del siglo XVIII reconvertida en boutique hotel rural. Ambiente íntimo rodeado de naturaleza.",
    cover: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=800&q=80",
    rating: 4.6, total_reviews: 97, is_active: true,
    check_in_time: "15:00", check_out_time: "11:00",
    amenities: ["Jardín", "Piscina exterior", "Restaurante km0", "Parking"],
    vat_rate: 0.10, tourist_tax: 1.50,
  },
  {
    id: "H003", name: "Torre del Vent", stars: 3, city: "Tarragona", country: "España",
    address: "Rambla Nova, 72, 43001 Tarragona",
    phone: "+34 977 23 88 90", email: "hola@torredelvent.com",
    description: "Hotel urbano contemporáneo con personalidad propia. Diseño mediterráneo y servicio cercano.",
    cover: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800&q=80",
    rating: 4.2, total_reviews: 52, is_active: false,
    check_in_time: "14:00", check_out_time: "12:00",
    amenities: ["WiFi", "Bar", "Terraza"],
    vat_rate: 0.10, tourist_tax: 1.00,
  },
];

const ROOMS_DATA = [
  { id: "RT001", hotel_id: "H001", name: "Junior Suite Mar", max_guests: 2, size_m2: 38, base_price: 280, weekend_price: 320, images: ["https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=600&q=80","https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=600&q=80"], amenities: ["Vista mar","King bed","Bañera","Minibar","Smart TV","WiFi"], cancellation_policy: "flexible", available_count: 3, is_active: true },
  { id: "RT002", hotel_id: "H001", name: "Habitación Superior", max_guests: 2, size_m2: 28, base_price: 180, weekend_price: 210, images: ["https://images.unsplash.com/photo-1590490360182-c33d57733427?w=600&q=80","https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?w=600&q=80"], amenities: ["Doble cama","Ducha lluvia","AC","WiFi","TV"], cancellation_policy: "moderate", available_count: 5, is_active: true },
  { id: "RT003", hotel_id: "H001", name: "Suite Presidencial", max_guests: 4, size_m2: 72, base_price: 580, weekend_price: 680, images: ["https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=600&q=80"], amenities: ["2 dormitorios","Terraza privada","Jacuzzi","Sala de estar","Butler"], cancellation_policy: "strict", available_count: 1, is_active: true },
  { id: "RT004", hotel_id: "H002", name: "Habitació Rural", max_guests: 2, size_m2: 32, base_price: 145, weekend_price: 165, images: ["https://images.unsplash.com/photo-1566665797739-1674de7a421a?w=600&q=80"], amenities: ["Vistes jardí","Llit de matrimoni","Dutxa","AC","WiFi"], cancellation_policy: "flexible", available_count: 4, is_active: true },
  { id: "RT005", hotel_id: "H002", name: "Loft Bodega", max_guests: 2, size_m2: 45, base_price: 210, weekend_price: 245, images: ["https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=600&q=80"], amenities: ["Doble altura","Bañera de obra","Terraza","Minibar","WiFi"], cancellation_policy: "moderate", available_count: 2, is_active: true },
];

const REVIEWS_DATA = [
  { id: "RV001", hotel_id: "H001", booking_ref: "HB-2024-A3X9", guest_name: "Sophie Müller", guest_email: "sophie@gmail.com", rating: 5, title: "Una experiencia inolvidable", content: "El hotel supera todas las expectativas. El personal es increíblemente atento, las vistas al mar desde la habitación son espectaculares. Repetiré sin duda.", is_published: true, created_at: "2024-11-15", response: "Muchas gracias Sophie, fue un placer teneros con nosotros." },
  { id: "RV002", hotel_id: "H001", booking_ref: "HB-2024-B7K2", guest_name: "Marc Fontaine", guest_email: "marc.f@outlook.com", rating: 4, title: "Muy buena estancia", content: "Habitación impecable y ubicación perfecta. El desayuno podría mejorar un poco en variedad pero en general todo excelente.", is_published: true, created_at: "2024-11-20", response: null },
  { id: "RV003", hotel_id: "H001", booking_ref: "HB-2024-C1M5", guest_name: "Laura Sánchez", guest_email: "laurasan@hotmail.com", rating: 2, title: "Por debajo de las expectativas", content: "El personal fue poco atento en el check-in y tuvimos que esperar casi una hora. La habitación estaba bien pero el ruido de la calle era notable.", is_published: false, created_at: "2024-11-28", response: null },
  { id: "RV004", hotel_id: "H002", booking_ref: "HB-2024-D9P3", guest_name: "Anna Roca", guest_email: "anna.roca@gmail.com", rating: 5, title: "El hotel rural perfecto", content: "Una joya escondida en Girona. La masía tiene un encanto especial y la cena con productos locales fue memorable. Muy recomendable para desconectar.", is_published: true, created_at: "2024-12-01", response: "Gràcies Anna! Esperem tornar-vos a veure aviat." },
  { id: "RV005", hotel_id: "H002", booking_ref: "HB-2024-E2Q8", guest_name: "Pierre Dubois", guest_email: "p.dubois@gmail.com", rating: 4, title: "Charme catalan authentique", content: "Très belle propriété avec un caractère unique. Le petit-déjeuner fait maison est délicieux. Seul bémol: le wifi un peu lent.", is_published: false, created_at: "2024-12-05", response: null },
  { id: "RV006", hotel_id: "H001", booking_ref: "HB-2024-F5R7", guest_name: "Tomás Herrera", guest_email: "tomas.h@empresa.es", rating: 3, title: "Correcto pero mejorable", content: "Las instalaciones son buenas pero el precio es elevado para lo que ofrecen. El spa es pequeño para la demanda.", is_published: true, created_at: "2024-12-08", response: null },
];

const BOOKINGS_DATA = [
  { booking_ref: "HB-2024-A3X9", hotel_id: "H001", room_id: "RT001", guest_name: "Sophie Müller", guest_email: "sophie@gmail.com", check_in: "2024-11-12", check_out: "2024-11-15", nights: 3, num_guests: 2, total_eur: 924, booking_status: "completed", payment_status: "paid", created_at: "2024-10-20" },
  { booking_ref: "HB-2024-B7K2", hotel_id: "H001", room_id: "RT002", guest_name: "Marc Fontaine", guest_email: "marc.f@outlook.com", check_in: "2024-11-18", check_out: "2024-11-21", nights: 3, num_guests: 2, total_eur: 594, booking_status: "completed", payment_status: "paid", created_at: "2024-11-01" },
  { booking_ref: "HB-2024-G3S1", hotel_id: "H001", room_id: "RT001", guest_name: "Clara Vidal", guest_email: "clara.v@gmail.com", check_in: "2024-12-20", check_out: "2024-12-23", nights: 3, num_guests: 2, total_eur: 996, booking_status: "confirmed", payment_status: "paid", created_at: "2024-12-01" },
  { booking_ref: "HB-2024-H8T4", hotel_id: "H002", room_id: "RT004", guest_name: "Jordi Mas", guest_email: "jordi@mascat.com", check_in: "2024-12-26", check_out: "2024-12-30", nights: 4, num_guests: 2, total_eur: 680, booking_status: "confirmed", payment_status: "paid", created_at: "2024-12-05" },
  { booking_ref: "HB-2024-I2U9", hotel_id: "H001", room_id: "RT003", guest_name: "Robert Kline", guest_email: "rkline@corp.com", check_in: "2025-01-10", check_out: "2025-01-14", nights: 4, num_guests: 3, total_eur: 2720, booking_status: "pending", payment_status: "pending", created_at: "2024-12-10" },
];

// ─── UTILS ────────────────────────────────────────────────────────────────────
const fmt = (n) => new Intl.NumberFormat("es-ES", { style: "currency", currency: "EUR" }).format(n);
const fmtDate = (d) => new Date(d).toLocaleDateString("es-ES", { day: "2-digit", month: "short", year: "numeric" });
const stars = (n) => "★".repeat(n) + "☆".repeat(5 - n);

function StatusBadge({ status, type = "booking" }) {
  const map = {
    booking: {
      pending: { bg: "#FEF3C7", color: "#92400E", label: "Pendiente" },
      confirmed: { bg: "#D1FAE5", color: "#065F46", label: "Confirmada" },
      cancelled: { bg: "#FEE2E2", color: "#991B1B", label: "Cancelada" },
      completed: { bg: "#E0E7FF", color: "#3730A3", label: "Completada" },
      refunded: { bg: "#F3F4F6", color: "#374151", label: "Reembolsada" },
    },
    payment: {
      pending: { bg: "#FEF3C7", color: "#92400E", label: "Pendiente" },
      paid: { bg: "#D1FAE5", color: "#065F46", label: "Pagado" },
      failed: { bg: "#FEE2E2", color: "#991B1B", label: "Fallido" },
      refunded: { bg: "#F3F4F6", color: "#374151", label: "Reembolsado" },
    },
  };
  const s = map[type]?.[status] || { bg: "#F3F4F6", color: "#374151", label: status };
  return (
    <span style={{ background: s.bg, color: s.color, padding: "2px 10px", borderRadius: 20, fontSize: 12, fontWeight: 600, whiteSpace: "nowrap" }}>
      {s.label}
    </span>
  );
}

function StarRating({ rating, size = 16 }) {
  return (
    <span style={{ color: "#B8963E", fontSize: size, letterSpacing: -1 }}>
      {[1,2,3,4,5].map(i => (
        <span key={i} style={{ opacity: i <= rating ? 1 : 0.25 }}>★</span>
      ))}
    </span>
  );
}

// ─── ADMIN LOGIN ──────────────────────────────────────────────────────────────
const ADMIN_USER = "mindproject";
const ADMIN_PASS = "mindproject";

function AdminLogin({ onSuccess, onCancel }) {
  const [user, setUser] = useState("");
  const [pass, setPass] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState("");
  const [shaking, setShaking] = useState(false);
  const [loading, setLoading] = useState(false);

  const attempt = () => {
    if (!user || !pass) { setError("Introduce usuario y contraseña."); return; }
    setLoading(true);
    setError("");
    setTimeout(() => {
      if (user === ADMIN_USER && pass === ADMIN_PASS) {
        onSuccess();
      } else {
        setLoading(false);
        setError("Usuario o contraseña incorrectos.");
        setShaking(true);
        setTimeout(() => setShaking(false), 500);
        setPass("");
      }
    }, 700);
  };

  const handleKey = (e) => { if (e.key === "Enter") attempt(); };

  return (
    <div style={{ position: "fixed", inset: 0, zIndex: 999, background: "rgba(10,10,20,0.88)", backdropFilter: "blur(8px)", display: "flex", alignItems: "center", justifyContent: "center", padding: 24 }}>
      <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600&family=Playfair+Display:wght@400;600&family=DM+Mono&display=swap" rel="stylesheet" />
      <div style={{
        background: "#161625",
        border: "1px solid rgba(255,255,255,0.08)",
        borderRadius: 20,
        padding: "40px 36px",
        width: "100%",
        maxWidth: 400,
        fontFamily: "'DM Sans', sans-serif",
        animation: shaking ? "shake .4s ease" : "fadein .25s ease",
        position: "relative",
        overflow: "hidden",
      }}>
        <style>{`
          @keyframes fadein { from { opacity:0; transform:translateY(12px); } to { opacity:1; transform:translateY(0); } }
          @keyframes shake { 0%,100%{transform:translateX(0)} 20%{transform:translateX(-8px)} 40%{transform:translateX(8px)} 60%{transform:translateX(-6px)} 80%{transform:translateX(6px)} }
          @keyframes spin { to { transform:rotate(360deg); } }
        `}</style>

        {/* Gold top bar */}
        <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 3, background: "linear-gradient(90deg, #B8963E, #D4AE6A, #B8963E)" }} />

        {/* Logo */}
        <div style={{ textAlign: "center", marginBottom: 32 }}>
          <div style={{ width: 52, height: 52, borderRadius: 14, background: "rgba(184,150,62,0.12)", border: "1px solid rgba(184,150,62,0.25)", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 16px", fontSize: 24 }}>🔐</div>
          <p style={{ fontFamily: "'Playfair Display', serif", fontSize: 22, fontWeight: 600, color: "#F8F5F0", margin: "0 0 4px" }}>Panel Admin</p>
          <p style={{ fontSize: 13, color: "rgba(248,245,240,0.35)", margin: 0 }}>HotelBook · Acceso restringido</p>
        </div>

        {/* Fields */}
        <div style={{ marginBottom: 14 }}>
          <label style={{ fontSize: 11, fontWeight: 600, color: "rgba(248,245,240,0.4)", textTransform: "uppercase", letterSpacing: ".08em", display: "block", marginBottom: 7 }}>Usuario</label>
          <input
            autoFocus
            type="text"
            value={user}
            onChange={e => { setUser(e.target.value); setError(""); }}
            onKeyDown={handleKey}
            placeholder="Nombre de usuario"
            style={{ width: "100%", background: "rgba(255,255,255,0.05)", border: `1px solid ${error ? "rgba(239,68,68,0.4)" : "rgba(255,255,255,0.1)"}`, borderRadius: 10, padding: "11px 14px", fontSize: 14, color: "#F8F5F0", boxSizing: "border-box", outline: "none", transition: "border-color .15s" }}
          />
        </div>

        <div style={{ marginBottom: 20 }}>
          <label style={{ fontSize: 11, fontWeight: 600, color: "rgba(248,245,240,0.4)", textTransform: "uppercase", letterSpacing: ".08em", display: "block", marginBottom: 7 }}>Contraseña</label>
          <div style={{ position: "relative" }}>
            <input
              type={showPass ? "text" : "password"}
              value={pass}
              onChange={e => { setPass(e.target.value); setError(""); }}
              onKeyDown={handleKey}
              placeholder="••••••••••"
              style={{ width: "100%", background: "rgba(255,255,255,0.05)", border: `1px solid ${error ? "rgba(239,68,68,0.4)" : "rgba(255,255,255,0.1)"}`, borderRadius: 10, padding: "11px 42px 11px 14px", fontSize: 14, color: "#F8F5F0", boxSizing: "border-box", outline: "none", transition: "border-color .15s" }}
            />
            <button
              onClick={() => setShowPass(v => !v)}
              style={{ position: "absolute", right: 12, top: "50%", transform: "translateY(-50%)", background: "none", border: "none", cursor: "pointer", color: "rgba(248,245,240,0.35)", fontSize: 16, padding: 0, lineHeight: 1 }}>
              {showPass ? "🙈" : "👁"}
            </button>
          </div>
        </div>

        {/* Error */}
        {error && (
          <div style={{ background: "rgba(239,68,68,0.1)", border: "1px solid rgba(239,68,68,0.25)", borderRadius: 8, padding: "9px 14px", marginBottom: 16, fontSize: 13, color: "#FCA5A5", display: "flex", alignItems: "center", gap: 8 }}>
            <span>⚠</span> {error}
          </div>
        )}

        {/* CTA */}
        <button
          onClick={attempt}
          disabled={loading}
          style={{ width: "100%", background: loading ? "rgba(184,150,62,0.5)" : "#B8963E", color: "#1A1A2E", border: "none", borderRadius: 11, padding: "13px", fontSize: 15, fontWeight: 700, cursor: loading ? "not-allowed" : "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: 8, transition: "background .2s", marginBottom: 12 }}>
          {loading
            ? <><span style={{ display: "inline-block", width: 16, height: 16, border: "2px solid rgba(26,26,46,0.3)", borderTopColor: "#1A1A2E", borderRadius: "50%", animation: "spin .7s linear infinite" }} /> Verificando...</>
            : "Acceder al panel →"}
        </button>

        <button
          onClick={onCancel}
          style={{ width: "100%", background: "transparent", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 10, padding: "11px", fontSize: 14, color: "rgba(248,245,240,0.4)", cursor: "pointer" }}>
          Cancelar
        </button>

        <p style={{ textAlign: "center", fontSize: 11, color: "rgba(248,245,240,0.2)", marginTop: 20, marginBottom: 0 }}>Acceso solo para personal autorizado</p>
      </div>
    </div>
  );
}

// ─── MAIN APP ─────────────────────────────────────────────────────────────────
export default function App() {
  const [page, setPage] = useState("home");
  const [searchParams, setSearchParams] = useState({ checkIn: "", checkOut: "", guests: 2, hotelId: "H001" });
  const [selectedRoom, setSelectedRoom] = useState(null);
  const [booking, setBooking] = useState(null);
  const [confirmRef, setConfirmRef] = useState(null);
  const [hotels, setHotels] = useState(HOTELS_DATA);
  const [reviews, setReviews] = useState(REVIEWS_DATA);
  const [bookings, setBookings] = useState(BOOKINGS_DATA);
  const [adminSection, setAdminSection] = useState("dashboard");
  const [locale, setLocale] = useState("es");
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [adminAuthenticated, setAdminAuthenticated] = useState(false);

  const nav = (p, extras = {}) => { setPage(p); Object.entries(extras).forEach(([k,v]) => { if(k==="room") setSelectedRoom(v); if(k==="booking") setBooking(v); if(k==="ref") setConfirmRef(v); }); window.scrollTo?.(0,0); };

  const currentHotel = hotels.find(h => h.id === searchParams.hotelId) || hotels[0];

  const handleAdminClick = () => {
    if (adminAuthenticated) {
      setPage("admin");
    } else {
      setShowLoginModal(true);
    }
  };

  const handleLoginSuccess = () => {
    setAdminAuthenticated(true);
    setShowLoginModal(false);
    setPage("admin");
  };

  const handleAdminExit = () => {
    setAdminAuthenticated(false);
    setPage("home");
  };

  if (page === "admin" && adminAuthenticated) {
    return <AdminPanel hotels={hotels} setHotels={setHotels} reviews={reviews} setReviews={setReviews} bookings={bookings} section={adminSection} setSection={setAdminSection} onExit={handleAdminExit} />;
  }

  return (
    <div style={{ fontFamily: "'DM Sans', sans-serif", minHeight: "100vh", background: "#F8F5F0", color: "#1A1A2E" }}>
      <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600&family=Playfair+Display:ital,wght@0,400;0,600;1,400&family=DM+Mono&display=swap" rel="stylesheet" />
      {showLoginModal && <AdminLogin onSuccess={handleLoginSuccess} onCancel={() => setShowLoginModal(false)} />}
      <Header page={page} nav={nav} locale={locale} setLocale={setLocale} onAdminClick={handleAdminClick} />
      {page === "home" && <HomePage nav={nav} searchParams={searchParams} setSearchParams={setSearchParams} hotels={hotels} reviews={reviews} currentHotel={currentHotel} />}
      {page === "rooms" && <RoomsPage nav={nav} searchParams={searchParams} setSearchParams={setSearchParams} hotels={hotels} currentHotel={currentHotel} />}
      {page === "room-detail" && <RoomDetailPage nav={nav} room={selectedRoom} searchParams={searchParams} currentHotel={currentHotel} />}
      {page === "book" && <BookingPage nav={nav} room={selectedRoom} searchParams={searchParams} onConfirm={(ref) => nav("confirmation", { ref })} currentHotel={currentHotel} />}
      {page === "confirmation" && <ConfirmationPage nav={nav} bookingRef={confirmRef} />}
      {page === "my-booking" && <MyBookingPage nav={nav} bookings={bookings} />}
      <Footer nav={nav} locale={locale} />
    </div>
  );
}

// ─── HEADER ───────────────────────────────────────────────────────────────────
function Header({ page, nav, locale, setLocale, onAdminClick }) {
  const [menuOpen, setMenuOpen] = useState(false); // eslint-disable-line
  const langs = ["es","ca","en","fr","de"];
  return (
    <header style={{ position: "sticky", top: 0, zIndex: 100, background: "rgba(248,245,240,0.95)", backdropFilter: "blur(12px)", borderBottom: "1px solid rgba(26,26,46,0.08)", padding: "0 24px" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", display: "flex", alignItems: "center", height: 64, gap: 32 }}>
        <button onClick={() => nav("home")} style={{ background: "none", border: "none", cursor: "pointer", display: "flex", alignItems: "center", gap: 8 }}>
          <span style={{ fontFamily: "'Playfair Display', serif", fontSize: 22, fontWeight: 600, color: "#1A1A2E", letterSpacing: -0.5 }}>HotelBook</span>
          <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#B8963E", display: "inline-block" }}></span>
        </button>
        <nav style={{ display: "flex", gap: 4, flex: 1 }}>
          {[["home","Inicio"],["rooms","Habitaciones"],["my-booking","Mi reserva"]].map(([p,l]) => (
            <button key={p} onClick={() => nav(p)} style={{ background: "none", border: "none", cursor: "pointer", padding: "6px 14px", borderRadius: 8, fontSize: 14, fontWeight: page===p?600:400, color: page===p?"#1A1A2E":"#6B6B7E", transition: "all .15s" }}>{l}</button>
          ))}
        </nav>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <select value={locale} onChange={e => setLocale(e.target.value)} style={{ background: "none", border: "1px solid rgba(26,26,46,0.12)", borderRadius: 8, padding: "5px 10px", fontSize: 13, cursor: "pointer", color: "#1A1A2E" }}>
            {langs.map(l => <option key={l} value={l}>{l.toUpperCase()}</option>)}
          </select>
          <button onClick={onAdminClick} style={{ background: "#1A1A2E", color: "#F8F5F0", border: "none", borderRadius: 8, padding: "8px 18px", fontSize: 13, fontWeight: 500, cursor: "pointer" }}>Admin</button>
        </div>
      </div>
    </header>
  );
}

// ─── HOME PAGE ────────────────────────────────────────────────────────────────
function HomePage({ nav, searchParams, setSearchParams, hotels, reviews, currentHotel }) {
  const activeHotels = hotels.filter(h => h.is_active);
  const publishedReviews = reviews.filter(r => r.is_published).slice(0, 3);
  const [sp, setSp] = useState(searchParams);

  const handleSearch = () => {
    setSearchParams(sp);
    nav("rooms");
  };

  return (
    <main>
      {/* HERO */}
      <section style={{ position: "relative", height: "88vh", minHeight: 560, overflow: "hidden", display: "flex", alignItems: "center" }}>
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(135deg, #1A1A2E 0%, #2D2D4A 50%, #1A1A2E 100%)" }} />
        <div style={{ position: "absolute", inset: 0, backgroundImage: "url(https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=1600&q=80)", backgroundSize: "cover", backgroundPosition: "center", opacity: 0.35 }} />
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to bottom, rgba(26,26,46,0.4) 0%, rgba(26,26,46,0.85) 100%)" }} />
        <div style={{ position: "relative", maxWidth: 1200, margin: "0 auto", padding: "0 24px", width: "100%" }}>
          <div style={{ display: "inline-block", background: "rgba(184,150,62,0.2)", border: "1px solid rgba(184,150,62,0.5)", borderRadius: 20, padding: "4px 16px", marginBottom: 20 }}>
            <span style={{ color: "#D4AE6A", fontSize: 13, fontWeight: 500, letterSpacing: ".06em" }}>RESERVA DIRECTA · MEJOR PRECIO GARANTIZADO</span>
          </div>
          <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(2.4rem,5vw,4rem)", fontWeight: 600, color: "#F8F5F0", margin: "0 0 16px", lineHeight: 1.15, maxWidth: 620 }}>
            Tu estancia perfecta<br /><em>te espera</em>
          </h1>
          <p style={{ color: "rgba(248,245,240,0.7)", fontSize: 18, maxWidth: 480, marginBottom: 40, lineHeight: 1.6 }}>Hoteles únicos seleccionados. Experiencias que se recuerdan.</p>

          {/* SEARCH WIDGET */}
          <div style={{ background: "rgba(248,245,240,0.97)", borderRadius: 16, padding: 20, display: "grid", gridTemplateColumns: "1fr 1fr 1fr 120px auto", gap: 12, maxWidth: 860, alignItems: "end", boxShadow: "0 24px 64px rgba(0,0,0,0.35)" }}>
            <div>
              <label style={{ fontSize: 11, fontWeight: 600, color: "#6B6B7E", textTransform: "uppercase", letterSpacing: ".06em", display: "block", marginBottom: 6 }}>Hotel</label>
              <select value={sp.hotelId} onChange={e => setSp({...sp, hotelId: e.target.value})} style={{ width: "100%", border: "1px solid #E5E2DC", borderRadius: 8, padding: "10px 12px", fontSize: 14, background: "#fff", color: "#1A1A2E" }}>
                {activeHotels.map(h => <option key={h.id} value={h.id}>{h.name}</option>)}
              </select>
            </div>
            <div>
              <label style={{ fontSize: 11, fontWeight: 600, color: "#6B6B7E", textTransform: "uppercase", letterSpacing: ".06em", display: "block", marginBottom: 6 }}>Llegada</label>
              <input type="date" value={sp.checkIn} onChange={e => setSp({...sp, checkIn: e.target.value})} style={{ width: "100%", border: "1px solid #E5E2DC", borderRadius: 8, padding: "10px 12px", fontSize: 14 }} />
            </div>
            <div>
              <label style={{ fontSize: 11, fontWeight: 600, color: "#6B6B7E", textTransform: "uppercase", letterSpacing: ".06em", display: "block", marginBottom: 6 }}>Salida</label>
              <input type="date" value={sp.checkOut} onChange={e => setSp({...sp, checkOut: e.target.value})} style={{ width: "100%", border: "1px solid #E5E2DC", borderRadius: 8, padding: "10px 12px", fontSize: 14 }} />
            </div>
            <div>
              <label style={{ fontSize: 11, fontWeight: 600, color: "#6B6B7E", textTransform: "uppercase", letterSpacing: ".06em", display: "block", marginBottom: 6 }}>Huéspedes</label>
              <input type="number" min={1} max={8} value={sp.guests} onChange={e => setSp({...sp, guests: +e.target.value})} style={{ width: "100%", border: "1px solid #E5E2DC", borderRadius: 8, padding: "10px 12px", fontSize: 14 }} />
            </div>
            <button onClick={handleSearch} style={{ background: "#1A1A2E", color: "#F8F5F0", border: "none", borderRadius: 10, padding: "12px 20px", fontSize: 14, fontWeight: 600, cursor: "pointer", whiteSpace: "nowrap" }}>
              Buscar →
            </button>
          </div>
        </div>
      </section>

      {/* HOTELS */}
      <section style={{ maxWidth: 1200, margin: "80px auto", padding: "0 24px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 40 }}>
          <div>
            <p style={{ color: "#B8963E", fontSize: 12, fontWeight: 600, letterSpacing: ".1em", textTransform: "uppercase", marginBottom: 8 }}>Nuestros hoteles</p>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 36, fontWeight: 600, margin: 0, color: "#1A1A2E" }}>Propiedades seleccionadas</h2>
          </div>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(340px, 1fr))", gap: 24 }}>
          {activeHotels.map(hotel => (
            <div key={hotel.id} onClick={() => { setSearchParams(prev => ({...prev, hotelId: hotel.id})); nav("rooms"); }} style={{ background: "#fff", borderRadius: 16, overflow: "hidden", cursor: "pointer", border: "1px solid rgba(26,26,46,0.06)", transition: "transform .2s, box-shadow .2s" }}
              onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-4px)"; e.currentTarget.style.boxShadow = "0 16px 48px rgba(26,26,46,0.12)"; }}
              onMouseLeave={e => { e.currentTarget.style.transform = ""; e.currentTarget.style.boxShadow = ""; }}>
              <div style={{ height: 220, backgroundImage: `url(${hotel.cover})`, backgroundSize: "cover", backgroundPosition: "center", position: "relative" }}>
                <div style={{ position: "absolute", top: 14, left: 14, background: "#1A1A2E", color: "#D4AE6A", borderRadius: 8, padding: "4px 12px", fontSize: 13, fontWeight: 600 }}>{"★".repeat(hotel.stars)}</div>
              </div>
              <div style={{ padding: "20px 24px 24px" }}>
                <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: 20, fontWeight: 600, margin: "0 0 4px" }}>{hotel.name}</h3>
                <p style={{ color: "#6B6B7E", fontSize: 13, margin: "0 0 12px" }}>📍 {hotel.city}, {hotel.country}</p>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <StarRating rating={Math.round(hotel.rating)} size={14} />
                    <span style={{ fontSize: 13, color: "#6B6B7E" }}>{hotel.rating} ({hotel.total_reviews} reseñas)</span>
                  </div>
                  <span style={{ color: "#B8963E", fontSize: 13, fontWeight: 600 }}>Ver →</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SERVICES */}
      <section style={{ background: "#1A1A2E", padding: "80px 24px" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <p style={{ color: "#B8963E", fontSize: 12, fontWeight: 600, letterSpacing: ".1em", textTransform: "uppercase", marginBottom: 12, textAlign: "center" }}>Por qué elegirnos</p>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 36, color: "#F8F5F0", textAlign: "center", marginBottom: 48 }}>Una experiencia única</h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))", gap: 24 }}>
            {[["🏆","Calidad garantizada","Todos nuestros hoteles superan estándares de calidad rigurosos."],["💳","Reserva segura","Pago cifrado con Stripe. Tus datos siempre protegidos."],["🔄","Cancelación flexible","Políticas claras y reembolsos rápidos si lo necesitas."],["🗣","Atención 24/7","Nuestro equipo siempre disponible para ayudarte."]].map(([icon,title,desc]) => (
              <div key={title} style={{ background: "rgba(248,245,240,0.05)", border: "1px solid rgba(248,245,240,0.08)", borderRadius: 14, padding: 28 }}>
                <div style={{ fontSize: 32, marginBottom: 16 }}>{icon}</div>
                <h3 style={{ color: "#F8F5F0", fontSize: 16, fontWeight: 600, marginBottom: 8 }}>{title}</h3>
                <p style={{ color: "rgba(248,245,240,0.55)", fontSize: 14, lineHeight: 1.6, margin: 0 }}>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* REVIEWS */}
      {publishedReviews.length > 0 && (
        <section style={{ maxWidth: 1200, margin: "80px auto", padding: "0 24px" }}>
          <p style={{ color: "#B8963E", fontSize: 12, fontWeight: 600, letterSpacing: ".1em", textTransform: "uppercase", marginBottom: 12 }}>Opiniones reales</p>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 36, marginBottom: 40 }}>Lo que dicen nuestros huéspedes</h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: 20 }}>
            {publishedReviews.map(r => {
              const hotel = HOTELS_DATA.find(h => h.id === r.hotel_id);
              return (
                <div key={r.id} style={{ background: "#fff", borderRadius: 14, padding: 24, border: "1px solid rgba(26,26,46,0.06)" }}>
                  <StarRating rating={r.rating} />
                  <p style={{ fontFamily: "'Playfair Display', serif", fontSize: 17, fontWeight: 600, margin: "12px 0 8px", color: "#1A1A2E" }}>"{r.title}"</p>
                  <p style={{ fontSize: 14, color: "#4A4A5C", lineHeight: 1.6, margin: "0 0 16px" }}>{r.content}</p>
                  <div style={{ borderTop: "1px solid #F0EDE8", paddingTop: 14, display: "flex", justifyContent: "space-between" }}>
                    <div>
                      <p style={{ fontWeight: 600, fontSize: 13, margin: 0 }}>{r.guest_name}</p>
                      <p style={{ fontSize: 12, color: "#6B6B7E", margin: 0 }}>{hotel?.name}</p>
                    </div>
                    <p style={{ fontSize: 12, color: "#9CA3AF", margin: 0, alignSelf: "flex-end" }}>{fmtDate(r.created_at)}</p>
                  </div>
                  {r.response && <div style={{ background: "#F8F5F0", borderRadius: 8, padding: "10px 14px", marginTop: 12, fontSize: 13, color: "#4A4A5C", borderLeft: "3px solid #B8963E" }}><strong>Respuesta del hotel:</strong> {r.response}</div>}
                </div>
              );
            })}
          </div>
        </section>
      )}
    </main>
  );
}

// ─── ROOMS PAGE ───────────────────────────────────────────────────────────────
function RoomsPage({ nav, searchParams, setSearchParams, hotels, currentHotel }) {
  const [maxPrice, setMaxPrice] = useState(1000);
  const [minGuests, setMinGuests] = useState(1);
  const rooms = ROOMS_DATA.filter(r => r.hotel_id === searchParams.hotelId && r.is_active && r.base_price <= maxPrice && r.max_guests >= minGuests);
  const nights = searchParams.checkIn && searchParams.checkOut
    ? Math.max(1, Math.ceil((new Date(searchParams.checkOut) - new Date(searchParams.checkIn)) / 86400000))
    : 1;

  return (
    <main style={{ maxWidth: 1200, margin: "0 auto", padding: "40px 24px" }}>
      <div style={{ display: "flex", gap: 8, alignItems: "center", marginBottom: 8, color: "#6B6B7E", fontSize: 13 }}>
        <button onClick={() => nav("home")} style={{ background: "none", border: "none", cursor: "pointer", color: "#B8963E", fontSize: 13 }}>Inicio</button>
        <span>/</span>
        <span>Habitaciones</span>
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 32, flexWrap: "wrap", gap: 16 }}>
        <div>
          <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: 32, margin: "0 0 4px" }}>{currentHotel?.name}</h1>
          <p style={{ color: "#6B6B7E", margin: 0 }}>📍 {currentHotel?.city} · {nights} {nights===1?"noche":"noches"} · {searchParams.guests} huéspedes</p>
        </div>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          <select value={searchParams.hotelId} onChange={e => setSearchParams({...searchParams, hotelId: e.target.value})} style={{ border: "1px solid #E5E2DC", borderRadius: 8, padding: "8px 12px", fontSize: 13 }}>
            {hotels.filter(h=>h.is_active).map(h => <option key={h.id} value={h.id}>{h.name}</option>)}
          </select>
          <input type="date" value={searchParams.checkIn} onChange={e => setSearchParams({...searchParams, checkIn: e.target.value})} style={{ border: "1px solid #E5E2DC", borderRadius: 8, padding: "8px 12px", fontSize: 13 }} />
          <input type="date" value={searchParams.checkOut} onChange={e => setSearchParams({...searchParams, checkOut: e.target.value})} style={{ border: "1px solid #E5E2DC", borderRadius: 8, padding: "8px 12px", fontSize: 13 }} />
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "240px 1fr", gap: 32 }}>
        {/* FILTERS */}
        <aside style={{ background: "#fff", borderRadius: 14, padding: 20, border: "1px solid rgba(26,26,46,0.06)", height: "fit-content", position: "sticky", top: 80 }}>
          <h3 style={{ fontSize: 14, fontWeight: 600, margin: "0 0 20px", color: "#1A1A2E" }}>Filtros</h3>
          <div style={{ marginBottom: 20 }}>
            <label style={{ fontSize: 12, color: "#6B6B7E", textTransform: "uppercase", letterSpacing: ".06em", fontWeight: 600, display: "block", marginBottom: 10 }}>Precio máx/noche</label>
            <input type="range" min={80} max={1000} step={20} value={maxPrice} onChange={e => setMaxPrice(+e.target.value)} style={{ width: "100%" }} />
            <p style={{ fontSize: 13, color: "#B8963E", fontWeight: 600, marginTop: 4 }}>Hasta {fmt(maxPrice)}/noche</p>
          </div>
          <div>
            <label style={{ fontSize: 12, color: "#6B6B7E", textTransform: "uppercase", letterSpacing: ".06em", fontWeight: 600, display: "block", marginBottom: 10 }}>Capacidad mínima</label>
            <div style={{ display: "flex", gap: 8 }}>
              {[1,2,3,4].map(n => (
                <button key={n} onClick={() => setMinGuests(n)} style={{ flex: 1, background: minGuests===n?"#1A1A2E":"#F8F5F0", color: minGuests===n?"#F8F5F0":"#1A1A2E", border: "1px solid #E5E2DC", borderRadius: 8, padding: "8px 0", fontSize: 13, cursor: "pointer" }}>{n}+</button>
              ))}
            </div>
          </div>
        </aside>

        {/* ROOMS LIST */}
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          {rooms.length === 0 && <div style={{ background: "#fff", borderRadius: 14, padding: 40, textAlign: "center" }}><p style={{ color: "#6B6B7E" }}>No hay habitaciones disponibles con los filtros seleccionados.</p></div>}
          {rooms.map(room => (
            <div key={room.id} style={{ background: "#fff", borderRadius: 14, overflow: "hidden", border: "1px solid rgba(26,26,46,0.06)", display: "grid", gridTemplateColumns: "320px 1fr" }}>
              <div style={{ backgroundImage: `url(${room.images[0]})`, backgroundSize: "cover", backgroundPosition: "center", minHeight: 240 }} />
              <div style={{ padding: 28, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
                <div>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 10 }}>
                    <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 22, fontWeight: 600, margin: 0 }}>{room.name}</h2>
                    <span style={{ background: "#F8F5F0", border: "1px solid #E5E2DC", borderRadius: 8, padding: "4px 10px", fontSize: 12, color: "#6B6B7E" }}>{room.size_m2}m²</span>
                  </div>
                  <p style={{ color: "#6B6B7E", fontSize: 13, margin: "0 0 14px" }}>👤 Hasta {room.max_guests} huéspedes</p>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 16 }}>
                    {room.amenities.slice(0,4).map(a => <span key={a} style={{ background: "#F8F5F0", borderRadius: 6, padding: "4px 10px", fontSize: 12, color: "#4A4A5C" }}>{a}</span>)}
                    {room.amenities.length > 4 && <span style={{ fontSize: 12, color: "#B8963E" }}>+{room.amenities.length-4} más</span>}
                  </div>
                  <div style={{ background: "#F8F5F0", borderRadius: 8, padding: "8px 14px", fontSize: 13, color: "#2C7A5C", display: "inline-block" }}>
                    {room.cancellation_policy === "flexible" ? "✓ Cancelación gratuita hasta 48h" : room.cancellation_policy === "moderate" ? "✓ Cancelación gratuita hasta 5 días" : "✓ Cancelación gratuita hasta 14 días"}
                  </div>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginTop: 20, borderTop: "1px solid #F0EDE8", paddingTop: 20 }}>
                  <div>
                    <p style={{ fontSize: 28, fontWeight: 600, color: "#1A1A2E", margin: 0 }}>{fmt(room.base_price)}<span style={{ fontSize: 14, color: "#6B6B7E", fontWeight: 400 }}>/noche</span></p>
                    {nights > 1 && <p style={{ fontSize: 13, color: "#6B6B7E", margin: "2px 0 0" }}>Total {nights} noches: {fmt(room.base_price * nights)}</p>}
                  </div>
                  <div style={{ display: "flex", gap: 10 }}>
                    <button onClick={() => nav("room-detail", { room })} style={{ background: "#F8F5F0", border: "1px solid #E5E2DC", borderRadius: 10, padding: "10px 20px", fontSize: 14, cursor: "pointer" }}>Ver detalle</button>
                    <button onClick={() => nav("book", { room })} style={{ background: "#1A1A2E", color: "#F8F5F0", border: "none", borderRadius: 10, padding: "10px 24px", fontSize: 14, fontWeight: 600, cursor: "pointer" }}>Reservar →</button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}

// ─── ROOM DETAIL ──────────────────────────────────────────────────────────────
function RoomDetailPage({ nav, room, searchParams, currentHotel }) {
  const [imgIdx, setImgIdx] = useState(0);
  if (!room) return <div style={{ padding: 40, textAlign: "center" }}><p>Habitación no encontrada</p></div>;
  const nights = searchParams.checkIn && searchParams.checkOut
    ? Math.max(1, Math.ceil((new Date(searchParams.checkOut) - new Date(searchParams.checkIn)) / 86400000)) : 1;

  return (
    <main style={{ maxWidth: 1200, margin: "0 auto", padding: "40px 24px" }}>
      <div style={{ display: "flex", gap: 8, marginBottom: 24, color: "#6B6B7E", fontSize: 13, alignItems: "center" }}>
        <button onClick={() => nav("home")} style={{ background: "none", border: "none", cursor: "pointer", color: "#B8963E", fontSize: 13 }}>Inicio</button>
        <span>/</span>
        <button onClick={() => nav("rooms")} style={{ background: "none", border: "none", cursor: "pointer", color: "#B8963E", fontSize: 13 }}>Habitaciones</button>
        <span>/</span>
        <span>{room.name}</span>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 380px", gap: 40 }}>
        <div>
          {/* Gallery */}
          <div style={{ borderRadius: 16, overflow: "hidden", marginBottom: 16, height: 400, backgroundImage: `url(${room.images[imgIdx]})`, backgroundSize: "cover", backgroundPosition: "center" }} />
          {room.images.length > 1 && (
            <div style={{ display: "flex", gap: 8 }}>
              {room.images.map((img, i) => (
                <div key={i} onClick={() => setImgIdx(i)} style={{ width: 80, height: 56, borderRadius: 8, backgroundImage: `url(${img})`, backgroundSize: "cover", cursor: "pointer", border: imgIdx===i?"2px solid #B8963E":"2px solid transparent", opacity: imgIdx===i?1:0.7, transition: "all .15s" }} />
              ))}
            </div>
          )}
          <div style={{ marginTop: 32 }}>
            <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: 30, marginBottom: 8 }}>{room.name}</h1>
            <p style={{ color: "#6B6B7E", fontSize: 15, marginBottom: 24 }}>{currentHotel?.name} · 📍 {currentHotel?.city} · {room.size_m2}m² · Hasta {room.max_guests} huéspedes</p>
            <h3 style={{ fontSize: 16, fontWeight: 600, marginBottom: 14 }}>Servicios incluidos</h3>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
              {room.amenities.map(a => <div key={a} style={{ fontSize: 14, color: "#4A4A5C", display: "flex", gap: 8 }}><span style={{ color: "#2C7A5C" }}>✓</span> {a}</div>)}
            </div>
          </div>
        </div>

        {/* Booking Card */}
        <div style={{ position: "sticky", top: 80, height: "fit-content" }}>
          <div style={{ background: "#fff", borderRadius: 16, padding: 28, border: "1px solid rgba(26,26,46,0.08)", boxShadow: "0 8px 32px rgba(26,26,46,0.08)" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 20 }}>
              <span style={{ fontSize: 32, fontWeight: 600 }}>{fmt(room.base_price)}</span>
              <span style={{ color: "#6B6B7E", fontSize: 14 }}>/noche</span>
            </div>
            <div style={{ background: "#F8F5F0", borderRadius: 10, padding: 16, marginBottom: 16 }}>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 12 }}>
                <div><p style={{ fontSize: 11, fontWeight: 600, color: "#6B6B7E", textTransform: "uppercase", letterSpacing: ".06em", marginBottom: 4 }}>Entrada</p><p style={{ fontSize: 14, fontWeight: 500 }}>{searchParams.checkIn || "—"}</p></div>
                <div><p style={{ fontSize: 11, fontWeight: 600, color: "#6B6B7E", textTransform: "uppercase", letterSpacing: ".06em", marginBottom: 4 }}>Salida</p><p style={{ fontSize: 14, fontWeight: 500 }}>{searchParams.checkOut || "—"}</p></div>
              </div>
              <div><p style={{ fontSize: 11, fontWeight: 600, color: "#6B6B7E", textTransform: "uppercase", letterSpacing: ".06em", marginBottom: 4 }}>Huéspedes</p><p style={{ fontSize: 14, fontWeight: 500 }}>{searchParams.guests}</p></div>
            </div>
            <div style={{ borderTop: "1px solid #F0EDE8", paddingTop: 14, marginBottom: 16 }}>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 14, color: "#4A4A5C", marginBottom: 8 }}>
                <span>{fmt(room.base_price)} × {nights} {nights===1?"noche":"noches"}</span>
                <span>{fmt(room.base_price * nights)}</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 14, color: "#4A4A5C", marginBottom: 8 }}>
                <span>IVA (10%)</span>
                <span>{fmt(room.base_price * nights * 0.10)}</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 14, color: "#4A4A5C", marginBottom: 14 }}>
                <span>Tasa turística</span>
                <span>{fmt((currentHotel?.tourist_tax || 2.25) * nights)}</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 18, fontWeight: 700, color: "#1A1A2E" }}>
                <span>Total</span>
                <span>{fmt(room.base_price * nights * 1.10 + (currentHotel?.tourist_tax || 2.25) * nights)}</span>
              </div>
            </div>
            <button onClick={() => nav("book", { room })} style={{ width: "100%", background: "#1A1A2E", color: "#F8F5F0", border: "none", borderRadius: 12, padding: "16px", fontSize: 16, fontWeight: 600, cursor: "pointer", marginBottom: 12 }}>
              Reservar ahora →
            </button>
            <p style={{ textAlign: "center", fontSize: 12, color: "#6B6B7E", margin: 0 }}>🔒 Pago seguro · Sin cargos hasta confirmar</p>
          </div>
        </div>
      </div>
    </main>
  );
}

// ─── BOOKING PAGE ─────────────────────────────────────────────────────────────
function BookingPage({ nav, room, searchParams, onConfirm, currentHotel }) {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({ name: "", email: "", phone: "", idType: "passport", idNumber: "", requests: "" });
  const [extras, setExtras] = useState([]);
  const [coupon, setCoupon] = useState("");
  const [couponApplied, setCouponApplied] = useState(false);
  const [paying, setPaying] = useState(false);

  if (!room) return <div style={{ padding: 40, textAlign: "center" }}><p>No hay habitación seleccionada. <button onClick={() => nav("rooms")} style={{ color: "#B8963E", background: "none", border: "none", cursor: "pointer" }}>Volver a habitaciones</button></p></div>;

  const nights = searchParams.checkIn && searchParams.checkOut
    ? Math.max(1, Math.ceil((new Date(searchParams.checkOut) - new Date(searchParams.checkIn)) / 86400000)) : 1;
  const roomTotal = room.base_price * nights;
  const discount = couponApplied ? roomTotal * 0.10 : 0;
  const vat = (roomTotal - discount) * 0.10;
  const touristTax = (currentHotel?.tourist_tax || 2.25) * nights;
  const total = roomTotal - discount + vat + touristTax;

  const handlePay = () => {
    setPaying(true);
    setTimeout(() => {
      const ref = "HB-" + new Date().getFullYear() + "-" + Math.random().toString(36).toUpperCase().slice(2,8);
      onConfirm(ref);
    }, 2200);
  };

  return (
    <main style={{ maxWidth: 960, margin: "0 auto", padding: "40px 24px" }}>
      <button onClick={() => nav("rooms")} style={{ background: "none", border: "none", cursor: "pointer", color: "#B8963E", fontSize: 14, marginBottom: 24 }}>← Volver a habitaciones</button>
      <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: 30, marginBottom: 32 }}>Completa tu reserva</h1>

      {/* Steps */}
      <div style={{ display: "flex", gap: 0, marginBottom: 40 }}>
        {[["1","Tus datos"],["2","Extras"],["3","Pago"]].map(([n,l],i) => (
          <div key={n} style={{ display: "flex", alignItems: "center", flex: 1 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <div style={{ width: 28, height: 28, borderRadius: "50%", background: step > i+1 ? "#2C7A5C" : step === i+1 ? "#1A1A2E" : "#E5E2DC", color: step >= i+1 ? "#fff" : "#6B6B7E", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13, fontWeight: 600, flexShrink: 0 }}>
                {step > i+1 ? "✓" : n}
              </div>
              <span style={{ fontSize: 14, fontWeight: step===i+1?600:400, color: step===i+1?"#1A1A2E":"#6B6B7E" }}>{l}</span>
            </div>
            {i < 2 && <div style={{ flex: 1, height: 1, background: "#E5E2DC", margin: "0 12px" }} />}
          </div>
        ))}
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 340px", gap: 32 }}>
        <div>
          {step === 1 && (
            <div style={{ background: "#fff", borderRadius: 14, padding: 28, border: "1px solid rgba(26,26,46,0.06)" }}>
              <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 24 }}>Datos del huésped</h2>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                {[["name","Nombre completo","text","grid-column:1/-1"],["email","Email","email",""],["phone","Teléfono","tel",""]].map(([k,l,t,s]) => (
                  <div key={k} style={{ ...(s ? { gridColumn: "1/-1" } : {}) }}>
                    <label style={{ fontSize: 12, fontWeight: 600, color: "#6B6B7E", textTransform: "uppercase", letterSpacing: ".06em", display: "block", marginBottom: 6 }}>{l}</label>
                    <input type={t} value={form[k]} onChange={e => setForm({...form, [k]: e.target.value})} style={{ width: "100%", border: "1px solid #E5E2DC", borderRadius: 8, padding: "10px 12px", fontSize: 14, boxSizing: "border-box" }} />
                  </div>
                ))}
                <div>
                  <label style={{ fontSize: 12, fontWeight: 600, color: "#6B6B7E", textTransform: "uppercase", letterSpacing: ".06em", display: "block", marginBottom: 6 }}>Tipo documento</label>
                  <select value={form.idType} onChange={e => setForm({...form, idType: e.target.value})} style={{ width: "100%", border: "1px solid #E5E2DC", borderRadius: 8, padding: "10px 12px", fontSize: 14 }}>
                    <option value="passport">Pasaporte</option>
                    <option value="dni">DNI</option>
                    <option value="nie">NIE</option>
                  </select>
                </div>
                <div>
                  <label style={{ fontSize: 12, fontWeight: 600, color: "#6B6B7E", textTransform: "uppercase", letterSpacing: ".06em", display: "block", marginBottom: 6 }}>Número documento</label>
                  <input type="text" value={form.idNumber} onChange={e => setForm({...form, idNumber: e.target.value})} style={{ width: "100%", border: "1px solid #E5E2DC", borderRadius: 8, padding: "10px 12px", fontSize: 14 }} />
                </div>
                <div style={{ gridColumn: "1/-1" }}>
                  <label style={{ fontSize: 12, fontWeight: 600, color: "#6B6B7E", textTransform: "uppercase", letterSpacing: ".06em", display: "block", marginBottom: 6 }}>Peticiones especiales (opcional)</label>
                  <textarea value={form.requests} onChange={e => setForm({...form, requests: e.target.value})} rows={3} style={{ width: "100%", border: "1px solid #E5E2DC", borderRadius: 8, padding: "10px 12px", fontSize: 14, resize: "vertical", boxSizing: "border-box" }} />
                </div>
              </div>
              <button onClick={() => setStep(2)} disabled={!form.name || !form.email} style={{ marginTop: 24, background: "#1A1A2E", color: "#F8F5F0", border: "none", borderRadius: 10, padding: "13px 32px", fontSize: 15, fontWeight: 600, cursor: "pointer", opacity: (!form.name||!form.email)?0.5:1 }}>
                Continuar →
              </button>
            </div>
          )}

          {step === 2 && (
            <div style={{ background: "#fff", borderRadius: 14, padding: 28, border: "1px solid rgba(26,26,46,0.06)" }}>
              <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 24 }}>Extras y servicios</h2>
              {[{id:"EX001",name:"Desayuno buffet",desc:"Desayuno completo para 2 personas",price:28,unit:"por persona/día"},{id:"EX002",name:"Parking",desc:"Plaza de parking cubierta",price:18,unit:"por noche"},{id:"EX003",name:"Late check-out",desc:"Salida hasta las 14:00",price:45,unit:"por estancia"},{id:"EX004",name:"Amenities premium",desc:"Kit de bienvenida con productos de lujo",price:35,unit:"por estancia"}].map(ex => (
                <div key={ex.id} onClick={() => setExtras(prev => prev.includes(ex.id) ? prev.filter(e=>e!==ex.id) : [...prev, ex.id])} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "16px", borderRadius: 10, border: `1px solid ${extras.includes(ex.id)?"#1A1A2E":"#E5E2DC"}`, marginBottom: 10, cursor: "pointer", background: extras.includes(ex.id)?"#F8F5F0":"#fff", transition: "all .15s" }}>
                  <div style={{ display: "flex", gap: 14, alignItems: "center" }}>
                    <div style={{ width: 22, height: 22, border: `2px solid ${extras.includes(ex.id)?"#1A1A2E":"#ccc"}`, borderRadius: 6, background: extras.includes(ex.id)?"#1A1A2E":"#fff", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                      {extras.includes(ex.id) && <span style={{ color: "#fff", fontSize: 14 }}>✓</span>}
                    </div>
                    <div><p style={{ fontWeight: 500, margin: 0, fontSize: 14 }}>{ex.name}</p><p style={{ color: "#6B6B7E", margin: 0, fontSize: 12 }}>{ex.desc}</p></div>
                  </div>
                  <div style={{ textAlign: "right" }}>
                    <p style={{ fontWeight: 600, margin: 0, color: "#1A1A2E" }}>{fmt(ex.price)}</p>
                    <p style={{ fontSize: 12, color: "#6B6B7E", margin: 0 }}>{ex.unit}</p>
                  </div>
                </div>
              ))}
              <div style={{ display: "flex", gap: 10, marginTop: 20 }}>
                <button onClick={() => setStep(1)} style={{ background: "#F8F5F0", border: "1px solid #E5E2DC", borderRadius: 10, padding: "12px 24px", fontSize: 14, cursor: "pointer" }}>← Atrás</button>
                <button onClick={() => setStep(3)} style={{ background: "#1A1A2E", color: "#F8F5F0", border: "none", borderRadius: 10, padding: "12px 32px", fontSize: 14, fontWeight: 600, cursor: "pointer" }}>Ir al pago →</button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div style={{ background: "#fff", borderRadius: 14, padding: 28, border: "1px solid rgba(26,26,46,0.06)" }}>
              <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 8 }}>Pago seguro</h2>
              <p style={{ fontSize: 13, color: "#6B6B7E", marginBottom: 24 }}>🔒 Cifrado SSL · Procesado por Stripe</p>
              <div style={{ background: "#F8F5F0", borderRadius: 10, padding: 20, marginBottom: 20 }}>
                <p style={{ fontSize: 13, color: "#6B6B7E", marginBottom: 10, fontWeight: 600 }}>DATOS DE TARJETA (demo)</p>
                <div style={{ display: "grid", gridTemplateColumns: "1fr auto auto", gap: 10 }}>
                  <input placeholder="1234 5678 9012 3456" style={{ border: "1px solid #E5E2DC", borderRadius: 8, padding: "10px 14px", fontSize: 14 }} />
                  <input placeholder="MM/AA" style={{ border: "1px solid #E5E2DC", borderRadius: 8, padding: "10px 14px", fontSize: 14, width: 80 }} />
                  <input placeholder="CVC" style={{ border: "1px solid #E5E2DC", borderRadius: 8, padding: "10px 14px", fontSize: 14, width: 60 }} />
                </div>
              </div>
              <div style={{ display: "flex", gap: 10, marginBottom: 20 }}>
                <input value={coupon} onChange={e => setCoupon(e.target.value.toUpperCase())} placeholder="Código descuento" style={{ flex: 1, border: "1px solid #E5E2DC", borderRadius: 8, padding: "10px 14px", fontSize: 14 }} />
                <button onClick={() => { if(coupon === "SUMMER10") setCouponApplied(true); }} style={{ background: couponApplied?"#2C7A5C":"#1A1A2E", color: "#fff", border: "none", borderRadius: 8, padding: "10px 20px", fontSize: 14, cursor: "pointer" }}>
                  {couponApplied ? "✓ Aplicado" : "Aplicar"}
                </button>
              </div>
              {couponApplied && <div style={{ background: "#D1FAE5", borderRadius: 8, padding: "10px 14px", color: "#065F46", fontSize: 13, marginBottom: 16 }}>✓ Código SUMMER10 aplicado — 10% de descuento</div>}
              <div style={{ display: "flex", gap: 10 }}>
                <button onClick={() => setStep(2)} style={{ background: "#F8F5F0", border: "1px solid #E5E2DC", borderRadius: 10, padding: "12px 24px", fontSize: 14, cursor: "pointer" }}>← Atrás</button>
                <button onClick={handlePay} disabled={paying} style={{ flex: 1, background: paying?"#6B6B7E":"#1A1A2E", color: "#F8F5F0", border: "none", borderRadius: 10, padding: "14px 32px", fontSize: 15, fontWeight: 600, cursor: paying?"not-allowed":"pointer" }}>
                  {paying ? "⏳ Procesando pago..." : `Pagar ${fmt(total)} →`}
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Summary */}
        <div style={{ background: "#fff", borderRadius: 14, padding: 24, border: "1px solid rgba(26,26,46,0.06)", height: "fit-content" }}>
          <div style={{ height: 120, borderRadius: 10, backgroundImage: `url(${room.images[0]})`, backgroundSize: "cover", backgroundPosition: "center", marginBottom: 16 }} />
          <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: 18, fontWeight: 600, marginBottom: 4 }}>{room.name}</h3>
          <p style={{ color: "#6B6B7E", fontSize: 13, marginBottom: 16 }}>{currentHotel?.name}</p>
          <div style={{ borderTop: "1px solid #F0EDE8", paddingTop: 14 }}>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, color: "#4A4A5C", marginBottom: 6 }}><span>Entrada</span><span style={{ fontWeight: 500 }}>{searchParams.checkIn || "—"}</span></div>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, color: "#4A4A5C", marginBottom: 6 }}><span>Salida</span><span style={{ fontWeight: 500 }}>{searchParams.checkOut || "—"}</span></div>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, color: "#4A4A5C", marginBottom: 14 }}><span>Huéspedes</span><span style={{ fontWeight: 500 }}>{searchParams.guests}</span></div>
            <div style={{ borderTop: "1px solid #F0EDE8", paddingTop: 12 }}>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, color: "#4A4A5C", marginBottom: 6 }}><span>{fmt(room.base_price)} × {nights} noches</span><span>{fmt(roomTotal)}</span></div>
              {couponApplied && <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, color: "#2C7A5C", marginBottom: 6 }}><span>Descuento SUMMER10</span><span>-{fmt(discount)}</span></div>}
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, color: "#4A4A5C", marginBottom: 6 }}><span>IVA (10%)</span><span>{fmt(vat)}</span></div>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, color: "#4A4A5C", marginBottom: 14 }}><span>Tasa turística</span><span>{fmt(touristTax)}</span></div>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 17, fontWeight: 700, color: "#1A1A2E" }}><span>Total</span><span>{fmt(total)}</span></div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

// ─── CONFIRMATION ─────────────────────────────────────────────────────────────
function ConfirmationPage({ nav, bookingRef }) {
  return (
    <main style={{ maxWidth: 600, margin: "80px auto", padding: "0 24px", textAlign: "center" }}>
      <div style={{ background: "#fff", borderRadius: 20, padding: 48, border: "1px solid rgba(26,26,46,0.06)", boxShadow: "0 16px 48px rgba(26,26,46,0.08)" }}>
        <div style={{ width: 72, height: 72, borderRadius: "50%", background: "#D1FAE5", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 24px", fontSize: 32 }}>✓</div>
        <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: 32, color: "#1A1A2E", marginBottom: 12 }}>¡Reserva confirmada!</h1>
        <p style={{ color: "#6B6B7E", fontSize: 16, marginBottom: 32, lineHeight: 1.6 }}>Hemos enviado la confirmación a tu email. Guarda tu localizador para cualquier consulta.</p>
        <div style={{ background: "#F8F5F0", borderRadius: 12, padding: 20, marginBottom: 32 }}>
          <p style={{ fontSize: 12, fontWeight: 600, color: "#6B6B7E", textTransform: "uppercase", letterSpacing: ".08em", marginBottom: 8 }}>Tu localizador de reserva</p>
          <p style={{ fontFamily: "'DM Mono', monospace", fontSize: 26, fontWeight: 600, color: "#1A1A2E", margin: 0, letterSpacing: 2 }}>{bookingRef}</p>
        </div>
        <div style={{ display: "flex", gap: 12, justifyContent: "center" }}>
          <button onClick={() => nav("my-booking")} style={{ background: "#F8F5F0", border: "1px solid #E5E2DC", borderRadius: 10, padding: "12px 24px", fontSize: 14, cursor: "pointer" }}>Ver mi reserva</button>
          <button onClick={() => nav("home")} style={{ background: "#1A1A2E", color: "#F8F5F0", border: "none", borderRadius: 10, padding: "12px 28px", fontSize: 14, fontWeight: 600, cursor: "pointer" }}>Volver al inicio</button>
        </div>
      </div>
    </main>
  );
}

// ─── MY BOOKING ───────────────────────────────────────────────────────────────
function MyBookingPage({ nav, bookings }) {
  const [ref, setRef] = useState("");
  const [email, setEmail] = useState("");
  const [result, setResult] = useState(null);
  const [err, setErr] = useState("");

  const search = () => {
    const found = bookings.find(b => b.booking_ref === ref.trim().toUpperCase() && b.guest_email === email.trim().toLowerCase());
    if (found) { setResult(found); setErr(""); }
    else setErr("No hemos encontrado ninguna reserva con esos datos.");
  };

  return (
    <main style={{ maxWidth: 640, margin: "60px auto", padding: "0 24px" }}>
      <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: 32, marginBottom: 8 }}>Consultar reserva</h1>
      <p style={{ color: "#6B6B7E", marginBottom: 32 }}>Introduce tu localizador y email para ver los detalles de tu reserva.</p>
      <div style={{ background: "#fff", borderRadius: 14, padding: 28, border: "1px solid rgba(26,26,46,0.06)", marginBottom: 24 }}>
        <div style={{ marginBottom: 14 }}>
          <label style={{ fontSize: 12, fontWeight: 600, color: "#6B6B7E", textTransform: "uppercase", letterSpacing: ".06em", display: "block", marginBottom: 6 }}>Localizador</label>
          <input value={ref} onChange={e => setRef(e.target.value)} placeholder="HB-2024-XXXXXX" style={{ width: "100%", border: "1px solid #E5E2DC", borderRadius: 8, padding: "11px 14px", fontSize: 15, fontFamily: "'DM Mono', monospace", boxSizing: "border-box", letterSpacing: 1 }} />
        </div>
        <div style={{ marginBottom: 20 }}>
          <label style={{ fontSize: 12, fontWeight: 600, color: "#6B6B7E", textTransform: "uppercase", letterSpacing: ".06em", display: "block", marginBottom: 6 }}>Email de reserva</label>
          <input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="tu@email.com" style={{ width: "100%", border: "1px solid #E5E2DC", borderRadius: 8, padding: "11px 14px", fontSize: 15, boxSizing: "border-box" }} />
        </div>
        {err && <p style={{ color: "#991B1B", fontSize: 13, marginBottom: 14 }}>{err}</p>}
        <button onClick={search} style={{ background: "#1A1A2E", color: "#F8F5F0", border: "none", borderRadius: 10, padding: "13px 32px", fontSize: 15, fontWeight: 600, cursor: "pointer" }}>Buscar reserva →</button>
        <div style={{ marginTop: 16, padding: "10px 14px", background: "#FEF3C7", borderRadius: 8, fontSize: 12, color: "#92400E" }}>
          <strong>Demo:</strong> Prueba con localizador <code>HB-2024-A3X9</code> y email <code>sophie@gmail.com</code>
        </div>
      </div>

      {result && (
        <div style={{ background: "#fff", borderRadius: 14, padding: 28, border: "1px solid rgba(26,26,46,0.06)" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 20 }}>
            <div>
              <p style={{ fontFamily: "'DM Mono', monospace", fontSize: 20, fontWeight: 600, margin: "0 0 4px", letterSpacing: 1 }}>{result.booking_ref}</p>
              <p style={{ color: "#6B6B7E", fontSize: 14, margin: 0 }}>{result.guest_name}</p>
            </div>
            <div style={{ textAlign: "right" }}>
              <StatusBadge status={result.booking_status} type="booking" />
            </div>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 20 }}>
            {[["Entrada", fmtDate(result.check_in)], ["Salida", fmtDate(result.check_out)], ["Noches", result.nights], ["Huéspedes", result.num_guests]].map(([k,v]) => (
              <div key={k} style={{ background: "#F8F5F0", borderRadius: 8, padding: "12px 16px" }}>
                <p style={{ fontSize: 11, color: "#6B6B7E", fontWeight: 600, textTransform: "uppercase", letterSpacing: ".06em", margin: "0 0 4px" }}>{k}</p>
                <p style={{ fontSize: 16, fontWeight: 600, margin: 0 }}>{v}</p>
              </div>
            ))}
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderTop: "1px solid #F0EDE8", paddingTop: 16 }}>
            <span style={{ fontSize: 20, fontWeight: 700 }}>{fmt(result.total_eur)}</span>
            <StatusBadge status={result.payment_status} type="payment" />
          </div>
        </div>
      )}
    </main>
  );
}

// ─── ADMIN PANEL ──────────────────────────────────────────────────────────────
function AdminPanel({ hotels, setHotels, reviews, setReviews, bookings, section, setSection, onExit }) {
  const stats = {
    totalBookings: bookings.length,
    revenue: bookings.filter(b=>b.payment_status==="paid").reduce((s,b)=>s+b.total_eur,0),
    confirmed: bookings.filter(b=>b.booking_status==="confirmed").length,
    pendingReviews: reviews.filter(r=>!r.is_published).length,
  };

  const navItems = [
    { id: "dashboard", icon: "◈", label: "Dashboard" },
    { id: "bookings", icon: "📋", label: "Reservas" },
    { id: "hotels", icon: "🏨", label: "Hoteles" },
    { id: "rooms", icon: "🛏", label: "Habitaciones" },
    { id: "reviews", icon: "⭐", label: "Reseñas" },
    { id: "settings", icon: "⚙", label: "Configuración" },
  ];

  return (
    <div style={{ display: "flex", height: "100vh", background: "#0F0F1A", fontFamily: "'DM Sans', sans-serif", overflow: "hidden" }}>
      <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600&family=Playfair+Display:wght@400;600&family=DM+Mono&display=swap" rel="stylesheet" />

      {/* SIDEBAR */}
      <aside style={{ width: 240, background: "#161625", borderRight: "1px solid rgba(255,255,255,0.06)", display: "flex", flexDirection: "column", flexShrink: 0 }}>
        <div style={{ padding: "24px 20px", borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
          <p style={{ fontFamily: "'Playfair Display', serif", fontSize: 20, color: "#F8F5F0", margin: 0, fontWeight: 600 }}>HotelBook</p>
          <p style={{ fontSize: 11, color: "#B8963E", margin: "4px 0 0", fontWeight: 600, letterSpacing: ".06em" }}>PANEL ADMIN</p>
        </div>
        <nav style={{ flex: 1, padding: "12px 10px" }}>
          {navItems.map(item => (
            <button key={item.id} onClick={() => setSection(item.id)} style={{ display: "flex", alignItems: "center", gap: 10, width: "100%", padding: "10px 12px", borderRadius: 10, border: "none", cursor: "pointer", marginBottom: 2, background: section===item.id?"rgba(184,150,62,0.12)":"transparent", color: section===item.id?"#D4AE6A":"rgba(248,245,240,0.55)", fontSize: 14, fontWeight: section===item.id?500:400, textAlign: "left", transition: "all .15s" }}>
              <span style={{ fontSize: 16 }}>{item.icon}</span>
              {item.label}
              {item.id==="reviews" && stats.pendingReviews>0 && <span style={{ marginLeft: "auto", background: "#B8963E", color: "#1A1A2E", borderRadius: 10, padding: "1px 7px", fontSize: 11, fontWeight: 700 }}>{stats.pendingReviews}</span>}
            </button>
          ))}
        </nav>
        <div style={{ padding: "12px 10px", borderTop: "1px solid rgba(255,255,255,0.06)" }}>
          <button onClick={onExit} style={{ display: "flex", alignItems: "center", gap: 10, width: "100%", padding: "10px 12px", borderRadius: 10, border: "none", cursor: "pointer", background: "transparent", color: "rgba(248,245,240,0.4)", fontSize: 14, textAlign: "left" }}>
            ← Salir del admin
          </button>
        </div>
      </aside>

      {/* MAIN */}
      <main style={{ flex: 1, overflow: "auto", background: "#0F0F1A" }}>
        {section === "dashboard" && <AdminDashboard stats={stats} bookings={bookings} />}
        {section === "bookings" && <AdminBookings bookings={bookings} />}
        {section === "hotels" && <AdminHotels hotels={hotels} setHotels={setHotels} />}
        {section === "rooms" && <AdminRooms hotels={hotels} />}
        {section === "reviews" && <AdminReviews reviews={reviews} setReviews={setReviews} hotels={hotels} />}
        {section === "settings" && <AdminSettings hotels={hotels} setHotels={setHotels} />}
      </main>
    </div>
  );
}

// ─── ADMIN: DASHBOARD ─────────────────────────────────────────────────────────
function AdminDashboard({ stats, bookings }) {
  const recent = [...bookings].sort((a,b) => new Date(b.created_at)-new Date(a.created_at)).slice(0,5);
  return (
    <div style={{ padding: 32 }}>
      <h1 style={{ color: "#F8F5F0", fontFamily: "'Playfair Display', serif", fontSize: 28, margin: "0 0 8px" }}>Dashboard</h1>
      <p style={{ color: "rgba(248,245,240,0.4)", fontSize: 14, marginBottom: 32 }}>Resumen de actividad · {new Date().toLocaleDateString("es-ES", { weekday: "long", year: "numeric", month: "long", day: "numeric" })}</p>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 16, marginBottom: 32 }}>
        {[
          { label: "Reservas totales", value: stats.totalBookings, icon: "📋", color: "#3B82F6" },
          { label: "Ingresos totales", value: fmt(stats.revenue), icon: "💶", color: "#B8963E" },
          { label: "Confirmadas activas", value: stats.confirmed, icon: "✅", color: "#10B981" },
          { label: "Reseñas pendientes", value: stats.pendingReviews, icon: "⭐", color: "#F59E0B" },
        ].map(s => (
          <div key={s.label} style={{ background: "#161625", borderRadius: 14, padding: 20, border: "1px solid rgba(255,255,255,0.06)" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 12 }}>
              <p style={{ fontSize: 12, color: "rgba(248,245,240,0.45)", fontWeight: 600, textTransform: "uppercase", letterSpacing: ".06em", margin: 0 }}>{s.label}</p>
              <span style={{ fontSize: 20 }}>{s.icon}</span>
            </div>
            <p style={{ fontSize: 28, fontWeight: 600, color: "#F8F5F0", margin: 0 }}>{s.value}</p>
          </div>
        ))}
      </div>

      <div style={{ background: "#161625", borderRadius: 14, border: "1px solid rgba(255,255,255,0.06)", overflow: "hidden" }}>
        <div style={{ padding: "18px 24px", borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
          <h2 style={{ color: "#F8F5F0", fontSize: 16, fontWeight: 600, margin: 0 }}>Últimas reservas</h2>
        </div>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead><tr style={{ borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
            {["Localizador","Huésped","Hotel","Fechas","Total","Estado"].map(h => (
              <th key={h} style={{ padding: "10px 20px", textAlign: "left", fontSize: 11, color: "rgba(248,245,240,0.35)", fontWeight: 600, textTransform: "uppercase", letterSpacing: ".06em" }}>{h}</th>
            ))}
          </tr></thead>
          <tbody>
            {recent.map(b => {
              const hotel = HOTELS_DATA.find(h => h.id === b.hotel_id);
              return (
                <tr key={b.booking_ref} style={{ borderBottom: "1px solid rgba(255,255,255,0.04)" }}>
                  <td style={{ padding: "14px 20px", fontFamily: "'DM Mono', monospace", fontSize: 13, color: "#D4AE6A" }}>{b.booking_ref}</td>
                  <td style={{ padding: "14px 20px", fontSize: 14, color: "#F8F5F0" }}>{b.guest_name}</td>
                  <td style={{ padding: "14px 20px", fontSize: 13, color: "rgba(248,245,240,0.55)" }}>{hotel?.name}</td>
                  <td style={{ padding: "14px 20px", fontSize: 13, color: "rgba(248,245,240,0.55)" }}>{fmtDate(b.check_in)} → {fmtDate(b.check_out)}</td>
                  <td style={{ padding: "14px 20px", fontSize: 14, fontWeight: 600, color: "#F8F5F0" }}>{fmt(b.total_eur)}</td>
                  <td style={{ padding: "14px 20px" }}><StatusBadge status={b.booking_status} type="booking" /></td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ─── ADMIN: BOOKINGS ──────────────────────────────────────────────────────────
function AdminBookings({ bookings }) {
  const [filter, setFilter] = useState("all");
  const filtered = filter === "all" ? bookings : bookings.filter(b => b.booking_status === filter);
  return (
    <div style={{ padding: 32 }}>
      <h1 style={{ color: "#F8F5F0", fontFamily: "'Playfair Display', serif", fontSize: 28, margin: "0 0 24px" }}>Reservas</h1>
      <div style={{ display: "flex", gap: 8, marginBottom: 20 }}>
        {[["all","Todas"],["pending","Pendientes"],["confirmed","Confirmadas"],["completed","Completadas"],["cancelled","Canceladas"]].map(([v,l]) => (
          <button key={v} onClick={() => setFilter(v)} style={{ background: filter===v?"#B8963E":"rgba(255,255,255,0.05)", color: filter===v?"#1A1A2E":"rgba(248,245,240,0.55)", border: "none", borderRadius: 8, padding: "7px 16px", fontSize: 13, cursor: "pointer", fontWeight: filter===v?600:400 }}>{l}</button>
        ))}
      </div>
      <div style={{ background: "#161625", borderRadius: 14, border: "1px solid rgba(255,255,255,0.06)", overflow: "hidden" }}>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead><tr style={{ borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
            {["Localizador","Huésped","Email","Check-in","Check-out","Total","Reserva","Pago"].map(h => (
              <th key={h} style={{ padding: "10px 16px", textAlign: "left", fontSize: 11, color: "rgba(248,245,240,0.35)", fontWeight: 600, textTransform: "uppercase", letterSpacing: ".06em" }}>{h}</th>
            ))}
          </tr></thead>
          <tbody>
            {filtered.map(b => (
              <tr key={b.booking_ref} style={{ borderBottom: "1px solid rgba(255,255,255,0.04)" }}>
                <td style={{ padding: "13px 16px", fontFamily: "'DM Mono', monospace", fontSize: 12, color: "#D4AE6A" }}>{b.booking_ref}</td>
                <td style={{ padding: "13px 16px", fontSize: 14, color: "#F8F5F0", fontWeight: 500 }}>{b.guest_name}</td>
                <td style={{ padding: "13px 16px", fontSize: 12, color: "rgba(248,245,240,0.45)" }}>{b.guest_email}</td>
                <td style={{ padding: "13px 16px", fontSize: 13, color: "rgba(248,245,240,0.7)" }}>{fmtDate(b.check_in)}</td>
                <td style={{ padding: "13px 16px", fontSize: 13, color: "rgba(248,245,240,0.7)" }}>{fmtDate(b.check_out)}</td>
                <td style={{ padding: "13px 16px", fontSize: 14, fontWeight: 600, color: "#F8F5F0" }}>{fmt(b.total_eur)}</td>
                <td style={{ padding: "13px 16px" }}><StatusBadge status={b.booking_status} type="booking" /></td>
                <td style={{ padding: "13px 16px" }}><StatusBadge status={b.payment_status} type="payment" /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ─── ADMIN: HOTELS ────────────────────────────────────────────────────────────
function AdminHotels({ hotels, setHotels }) {
  const [showForm, setShowForm] = useState(false);
  const [editId, setEditId] = useState(null);
  const empty = { id:"", name:"", stars:4, city:"", country:"España", address:"", phone:"", email:"", description:"", cover:"", amenities:"", check_in_time:"14:00", check_out_time:"12:00", vat_rate:0.10, tourist_tax:2.25, is_active:true };
  const [form, setForm] = useState(empty);
  const [delConfirm, setDelConfirm] = useState(null);

  const openNew = () => { setForm({ ...empty, id: "H00" + (hotels.length+1) }); setEditId(null); setShowForm(true); };
  const openEdit = (h) => { setForm({ ...h, amenities: Array.isArray(h.amenities) ? h.amenities.join(", ") : h.amenities }); setEditId(h.id); setShowForm(true); };
  const save = () => {
    const hotel = { ...form, amenities: typeof form.amenities === "string" ? form.amenities.split(",").map(s=>s.trim()).filter(Boolean) : form.amenities, rating: form.rating || 4.5, total_reviews: form.total_reviews || 0 };
    if (editId) setHotels(prev => prev.map(h => h.id===editId ? hotel : h));
    else setHotels(prev => [...prev, hotel]);
    setShowForm(false);
  };
  const toggleActive = (id) => setHotels(prev => prev.map(h => h.id===id ? {...h, is_active:!h.is_active} : h));
  const deleteHotel = (id) => { setHotels(prev => prev.filter(h => h.id!==id)); setDelConfirm(null); };

  return (
    <div style={{ padding: 32 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 28 }}>
        <h1 style={{ color: "#F8F5F0", fontFamily: "'Playfair Display', serif", fontSize: 28, margin: 0 }}>Hoteles</h1>
        <button onClick={openNew} style={{ background: "#B8963E", color: "#1A1A2E", border: "none", borderRadius: 10, padding: "10px 22px", fontSize: 14, fontWeight: 600, cursor: "pointer" }}>+ Añadir hotel</button>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))", gap: 20 }}>
        {hotels.map(hotel => (
          <div key={hotel.id} style={{ background: "#161625", borderRadius: 14, overflow: "hidden", border: "1px solid rgba(255,255,255,0.06)", opacity: hotel.is_active ? 1 : 0.55 }}>
            <div style={{ height: 160, backgroundImage: `url(${hotel.cover || "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=400"})`, backgroundSize: "cover", backgroundPosition: "center", position: "relative" }}>
              <div style={{ position: "absolute", top: 10, right: 10, display: "flex", gap: 6 }}>
                <span style={{ background: hotel.is_active?"#D1FAE5":"#FEE2E2", color: hotel.is_active?"#065F46":"#991B1B", borderRadius: 8, padding: "3px 10px", fontSize: 11, fontWeight: 600 }}>{hotel.is_active?"Activo":"Inactivo"}</span>
              </div>
            </div>
            <div style={{ padding: "18px 20px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 6 }}>
                <div>
                  <p style={{ color: "#F8F5F0", fontWeight: 600, fontSize: 16, margin: 0 }}>{hotel.name}</p>
                  <p style={{ color: "rgba(248,245,240,0.45)", fontSize: 13, margin: "4px 0 0" }}>📍 {hotel.city} · {"★".repeat(hotel.stars)}</p>
                </div>
                <span style={{ fontFamily: "'DM Mono'", fontSize: 11, color: "#B8963E", background: "rgba(184,150,62,0.1)", borderRadius: 6, padding: "3px 8px" }}>{hotel.id}</span>
              </div>
              <p style={{ color: "rgba(248,245,240,0.4)", fontSize: 12, margin: "10px 0 0", lineHeight: 1.5 }}>{(hotel.description||"").slice(0,90)}{hotel.description?.length>90?"...":""}</p>
              <div style={{ display: "flex", gap: 8, marginTop: 14 }}>
                <button onClick={() => openEdit(hotel)} style={{ flex: 1, background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 8, padding: "8px 0", color: "#F8F5F0", fontSize: 13, cursor: "pointer" }}>✏️ Editar</button>
                <button onClick={() => toggleActive(hotel.id)} style={{ flex: 1, background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 8, padding: "8px 0", color: "#F8F5F0", fontSize: 13, cursor: "pointer" }}>{hotel.is_active?"⏸ Desactivar":"▶ Activar"}</button>
                <button onClick={() => setDelConfirm(hotel.id)} style={{ background: "rgba(239,68,68,0.1)", border: "1px solid rgba(239,68,68,0.2)", borderRadius: 8, padding: "8px 12px", color: "#FCA5A5", fontSize: 13, cursor: "pointer" }}>🗑</button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* MODAL FORM */}
      {showForm && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.7)", zIndex: 200, display: "flex", alignItems: "center", justifyContent: "center", padding: 24 }}>
          <div style={{ background: "#161625", borderRadius: 16, padding: 32, width: "100%", maxWidth: 640, maxHeight: "90vh", overflow: "auto", border: "1px solid rgba(255,255,255,0.1)" }}>
            <h2 style={{ color: "#F8F5F0", fontFamily: "'Playfair Display', serif", fontSize: 24, margin: "0 0 24px" }}>{editId ? "Editar hotel" : "Añadir nuevo hotel"}</h2>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
              {[
                ["name","Nombre del hotel","text","1/-1"],["id","ID (ej: H004)","text",""],["stars","Estrellas (1-5)","number",""],
                ["city","Ciudad","text",""],["country","País","text",""],
                ["address","Dirección completa","text","1/-1"],
                ["phone","Teléfono","tel",""],["email","Email","email",""],
                ["cover","URL imagen portada","url","1/-1"],
                ["check_in_time","Check-in (hora)","time",""],["check_out_time","Check-out (hora)","time",""],
                ["tourist_tax","Tasa turística (€/noche)","number",""],["vat_rate","IVA (ej: 0.10)","number",""],
              ].map(([k,l,t,s]) => (
                <div key={k} style={s==="1/-1"?{gridColumn:"1/-1"}:{}}>
                  <label style={{ fontSize: 11, fontWeight: 600, color: "rgba(248,245,240,0.45)", textTransform: "uppercase", letterSpacing: ".06em", display: "block", marginBottom: 6 }}>{l}</label>
                  <input type={t} value={form[k]||""} onChange={e => setForm({...form,[k]:t==="number"?+e.target.value:e.target.value})} style={{ width: "100%", background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 8, padding: "9px 12px", fontSize: 14, color: "#F8F5F0", boxSizing: "border-box" }} />
                </div>
              ))}
              <div style={{ gridColumn: "1/-1" }}>
                <label style={{ fontSize: 11, fontWeight: 600, color: "rgba(248,245,240,0.45)", textTransform: "uppercase", letterSpacing: ".06em", display: "block", marginBottom: 6 }}>Amenidades (separadas por coma)</label>
                <input type="text" value={form.amenities||""} onChange={e => setForm({...form, amenities: e.target.value})} placeholder="Piscina, Spa, Restaurante, Parking" style={{ width: "100%", background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 8, padding: "9px 12px", fontSize: 14, color: "#F8F5F0", boxSizing: "border-box" }} />
              </div>
              <div style={{ gridColumn: "1/-1" }}>
                <label style={{ fontSize: 11, fontWeight: 600, color: "rgba(248,245,240,0.45)", textTransform: "uppercase", letterSpacing: ".06em", display: "block", marginBottom: 6 }}>Descripción</label>
                <textarea value={form.description||""} onChange={e => setForm({...form, description: e.target.value})} rows={3} style={{ width: "100%", background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 8, padding: "9px 12px", fontSize: 14, color: "#F8F5F0", boxSizing: "border-box", resize: "vertical" }} />
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <input type="checkbox" id="is_active_h" checked={form.is_active} onChange={e => setForm({...form, is_active: e.target.checked})} />
                <label htmlFor="is_active_h" style={{ fontSize: 14, color: "rgba(248,245,240,0.7)", cursor: "pointer" }}>Hotel activo y visible en web</label>
              </div>
            </div>
            <div style={{ display: "flex", gap: 10, marginTop: 24, justifyContent: "flex-end" }}>
              <button onClick={() => setShowForm(false)} style={{ background: "transparent", border: "1px solid rgba(255,255,255,0.12)", borderRadius: 10, padding: "11px 24px", color: "rgba(248,245,240,0.6)", fontSize: 14, cursor: "pointer" }}>Cancelar</button>
              <button onClick={save} style={{ background: "#B8963E", color: "#1A1A2E", border: "none", borderRadius: 10, padding: "11px 28px", fontSize: 14, fontWeight: 700, cursor: "pointer" }}>{editId?"Guardar cambios":"Crear hotel"}</button>
            </div>
          </div>
        </div>
      )}

      {/* DELETE CONFIRM */}
      {delConfirm && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.7)", zIndex: 200, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <div style={{ background: "#161625", borderRadius: 16, padding: 32, maxWidth: 380, border: "1px solid rgba(239,68,68,0.2)", textAlign: "center" }}>
            <p style={{ fontSize: 32, marginBottom: 16 }}>⚠️</p>
            <h3 style={{ color: "#F8F5F0", fontSize: 18, marginBottom: 8 }}>¿Eliminar hotel?</h3>
            <p style={{ color: "rgba(248,245,240,0.5)", fontSize: 14, marginBottom: 24 }}>Esta acción no se puede deshacer. Se eliminarán todos los datos del hotel.</p>
            <div style={{ display: "flex", gap: 10, justifyContent: "center" }}>
              <button onClick={() => setDelConfirm(null)} style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 8, padding: "10px 20px", color: "#F8F5F0", fontSize: 14, cursor: "pointer" }}>Cancelar</button>
              <button onClick={() => deleteHotel(delConfirm)} style={{ background: "#EF4444", border: "none", borderRadius: 8, padding: "10px 24px", color: "#fff", fontSize: 14, fontWeight: 600, cursor: "pointer" }}>Sí, eliminar</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ─── ADMIN: ROOMS ─────────────────────────────────────────────────────────────
function AdminRooms({ hotels }) {
  const [hotelFilter, setHotelFilter] = useState("all");
  const rooms = hotelFilter === "all" ? ROOMS_DATA : ROOMS_DATA.filter(r => r.hotel_id === hotelFilter);
  return (
    <div style={{ padding: 32 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
        <h1 style={{ color: "#F8F5F0", fontFamily: "'Playfair Display', serif", fontSize: 28, margin: 0 }}>Habitaciones</h1>
        <select value={hotelFilter} onChange={e => setHotelFilter(e.target.value)} style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 8, padding: "8px 14px", fontSize: 13, color: "#F8F5F0" }}>
          <option value="all">Todos los hoteles</option>
          {hotels.map(h => <option key={h.id} value={h.id}>{h.name}</option>)}
        </select>
      </div>
      <div style={{ background: "#161625", borderRadius: 14, border: "1px solid rgba(255,255,255,0.06)", overflow: "hidden" }}>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead><tr style={{ borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
            {["ID","Habitación","Hotel","Capacidad","Precio base","Fin de semana","Disponibles","Estado"].map(h => (
              <th key={h} style={{ padding: "10px 18px", textAlign: "left", fontSize: 11, color: "rgba(248,245,240,0.35)", fontWeight: 600, textTransform: "uppercase", letterSpacing: ".06em" }}>{h}</th>
            ))}
          </tr></thead>
          <tbody>
            {rooms.map(r => {
              const hotel = hotels.find(h => h.id === r.hotel_id);
              return (
                <tr key={r.id} style={{ borderBottom: "1px solid rgba(255,255,255,0.04)" }}>
                  <td style={{ padding: "13px 18px", fontFamily: "'DM Mono'", fontSize: 12, color: "#B8963E" }}>{r.id}</td>
                  <td style={{ padding: "13px 18px" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                      <div style={{ width: 40, height: 30, borderRadius: 6, backgroundImage: `url(${r.images[0]})`, backgroundSize: "cover", flexShrink: 0 }} />
                      <span style={{ color: "#F8F5F0", fontSize: 14, fontWeight: 500 }}>{r.name}</span>
                    </div>
                  </td>
                  <td style={{ padding: "13px 18px", fontSize: 13, color: "rgba(248,245,240,0.5)" }}>{hotel?.name}</td>
                  <td style={{ padding: "13px 18px", fontSize: 14, color: "#F8F5F0" }}>👤 {r.max_guests}</td>
                  <td style={{ padding: "13px 18px", fontSize: 14, fontWeight: 600, color: "#F8F5F0" }}>{fmt(r.base_price)}</td>
                  <td style={{ padding: "13px 18px", fontSize: 14, color: "rgba(248,245,240,0.7)" }}>{fmt(r.weekend_price)}</td>
                  <td style={{ padding: "13px 18px", fontSize: 14, color: r.available_count>0?"#10B981":"#EF4444", fontWeight: 600 }}>{r.available_count}</td>
                  <td style={{ padding: "13px 18px" }}><span style={{ background: r.is_active?"rgba(16,185,129,0.15)":"rgba(239,68,68,0.15)", color: r.is_active?"#10B981":"#EF4444", borderRadius: 6, padding: "3px 10px", fontSize: 12, fontWeight: 600 }}>{r.is_active?"Activa":"Inactiva"}</span></td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ─── ADMIN: REVIEWS ───────────────────────────────────────────────────────────
function AdminReviews({ reviews, setReviews, hotels }) {
  const [filter, setFilter] = useState("all");
  const [hotelFilter, setHotelFilter] = useState("all");
  const [selected, setSelected] = useState(null);
  const [response, setResponse] = useState("");

  const filtered = reviews.filter(r => {
    const matchStatus = filter === "all" || (filter==="published"&&r.is_published) || (filter==="pending"&&!r.is_published);
    const matchHotel = hotelFilter === "all" || r.hotel_id === hotelFilter;
    return matchStatus && matchHotel;
  });

  const approve = (id) => setReviews(prev => prev.map(r => r.id===id ? {...r, is_published:true} : r));
  const reject = (id) => setReviews(prev => prev.map(r => r.id===id ? {...r, is_published:false} : r));
  const del = (id) => { setReviews(prev => prev.filter(r => r.id!==id)); setSelected(null); };
  const saveResponse = (id) => {
    setReviews(prev => prev.map(r => r.id===id ? {...r, response} : r));
    setSelected(null); setResponse("");
  };

  const ratingColors = { 5:"#10B981", 4:"#3B82F6", 3:"#F59E0B", 2:"#F97316", 1:"#EF4444" };

  return (
    <div style={{ padding: 32 }}>
      <h1 style={{ color: "#F8F5F0", fontFamily: "'Playfair Display', serif", fontSize: 28, margin: "0 0 24px" }}>Gestión de reseñas</h1>

      <div style={{ display: "flex", gap: 12, marginBottom: 24, flexWrap: "wrap" }}>
        <div style={{ display: "flex", gap: 6 }}>
          {[["all","Todas"],["pending","Pendientes"],["published","Publicadas"]].map(([v,l]) => (
            <button key={v} onClick={() => setFilter(v)} style={{ background: filter===v?"#B8963E":"rgba(255,255,255,0.06)", color: filter===v?"#1A1A2E":"rgba(248,245,240,0.55)", border: "none", borderRadius: 8, padding: "7px 16px", fontSize: 13, cursor: "pointer", fontWeight: filter===v?600:400 }}>{l}</button>
          ))}
        </div>
        <select value={hotelFilter} onChange={e => setHotelFilter(e.target.value)} style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 8, padding: "7px 14px", fontSize: 13, color: "#F8F5F0" }}>
          <option value="all">Todos los hoteles</option>
          {hotels.map(h => <option key={h.id} value={h.id}>{h.name}</option>)}
        </select>
        <span style={{ marginLeft: "auto", fontSize: 13, color: "rgba(248,245,240,0.4)", display: "flex", alignItems: "center" }}>{filtered.length} reseña{filtered.length!==1?"s":""}</span>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        {filtered.map(r => {
          const hotel = hotels.find(h => h.id === r.hotel_id);
          return (
            <div key={r.id} style={{ background: "#161625", borderRadius: 12, padding: 20, border: `1px solid ${r.is_published?"rgba(255,255,255,0.06)":"rgba(245,158,11,0.2)"}` }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 10 }}>
                <div style={{ display: "flex", gap: 14, alignItems: "flex-start" }}>
                  <div style={{ width: 40, height: 40, borderRadius: "50%", background: "rgba(184,150,62,0.15)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, fontSize: 16, fontWeight: 700, color: "#D4AE6A" }}>
                    {r.guest_name.charAt(0)}
                  </div>
                  <div>
                    <div style={{ display: "flex", gap: 8, alignItems: "center", marginBottom: 4 }}>
                      <span style={{ color: "#F8F5F0", fontWeight: 600, fontSize: 14 }}>{r.guest_name}</span>
                      <span style={{ color: "rgba(248,245,240,0.35)", fontSize: 12 }}>{r.guest_email}</span>
                    </div>
                    <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                      <span style={{ color: ratingColors[r.rating], fontSize: 14, letterSpacing: -1 }}>{"★".repeat(r.rating)}{"☆".repeat(5-r.rating)}</span>
                      <span style={{ fontSize: 11, color: "rgba(248,245,240,0.35)" }}>· {hotel?.name} · {fmtDate(r.created_at)}</span>
                      <span style={{ fontFamily: "'DM Mono'", fontSize: 11, color: "#B8963E" }}>{r.booking_ref}</span>
                    </div>
                  </div>
                </div>
                <div style={{ display: "flex", gap: 8, flexShrink: 0 }}>
                  <span style={{ background: r.is_published?"rgba(16,185,129,0.15)":"rgba(245,158,11,0.15)", color: r.is_published?"#10B981":"#F59E0B", borderRadius: 6, padding: "4px 10px", fontSize: 11, fontWeight: 600 }}>
                    {r.is_published ? "Publicada" : "Pendiente"}
                  </span>
                </div>
              </div>

              <div style={{ marginTop: 14, paddingLeft: 54 }}>
                <p style={{ color: "#F8F5F0", fontWeight: 600, fontSize: 15, margin: "0 0 6px" }}>"{r.title}"</p>
                <p style={{ color: "rgba(248,245,240,0.6)", fontSize: 14, lineHeight: 1.6, margin: 0 }}>{r.content}</p>
                {r.response && (
                  <div style={{ background: "rgba(184,150,62,0.08)", borderLeft: "2px solid #B8963E", borderRadius: "0 8px 8px 0", padding: "10px 14px", marginTop: 12 }}>
                    <p style={{ fontSize: 11, fontWeight: 600, color: "#B8963E", marginBottom: 4 }}>RESPUESTA DEL HOTEL</p>
                    <p style={{ fontSize: 13, color: "rgba(248,245,240,0.7)", margin: 0 }}>{r.response}</p>
                  </div>
                )}
              </div>

              <div style={{ display: "flex", gap: 8, marginTop: 16, paddingLeft: 54, flexWrap: "wrap" }}>
                {!r.is_published && <button onClick={() => approve(r.id)} style={{ background: "rgba(16,185,129,0.15)", border: "1px solid rgba(16,185,129,0.3)", borderRadius: 8, padding: "7px 16px", color: "#10B981", fontSize: 13, cursor: "pointer", fontWeight: 500 }}>✓ Aprobar</button>}
                {r.is_published && <button onClick={() => reject(r.id)} style={{ background: "rgba(239,68,68,0.1)", border: "1px solid rgba(239,68,68,0.2)", borderRadius: 8, padding: "7px 16px", color: "#FCA5A5", fontSize: 13, cursor: "pointer" }}>Ocultar</button>}
                <button onClick={() => { setSelected(r.id); setResponse(r.response||""); }} style={{ background: "rgba(59,130,246,0.1)", border: "1px solid rgba(59,130,246,0.2)", borderRadius: 8, padding: "7px 16px", color: "#93C5FD", fontSize: 13, cursor: "pointer" }}>{r.response?"✏ Editar respuesta":"💬 Responder"}</button>
                <button onClick={() => del(r.id)} style={{ background: "rgba(239,68,68,0.08)", border: "1px solid rgba(239,68,68,0.15)", borderRadius: 8, padding: "7px 12px", color: "#FCA5A5", fontSize: 13, cursor: "pointer" }}>🗑</button>
              </div>

              {selected === r.id && (
                <div style={{ marginTop: 12, paddingLeft: 54 }}>
                  <textarea value={response} onChange={e => setResponse(e.target.value)} rows={3} placeholder="Escribe la respuesta del hotel..." style={{ width: "100%", background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.12)", borderRadius: 8, padding: "10px 14px", fontSize: 14, color: "#F8F5F0", resize: "vertical", boxSizing: "border-box" }} />
                  <div style={{ display: "flex", gap: 8, marginTop: 8 }}>
                    <button onClick={() => { setSelected(null); setResponse(""); }} style={{ background: "transparent", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 8, padding: "8px 18px", color: "rgba(248,245,240,0.5)", fontSize: 13, cursor: "pointer" }}>Cancelar</button>
                    <button onClick={() => saveResponse(r.id)} style={{ background: "#B8963E", border: "none", borderRadius: 8, padding: "8px 22px", color: "#1A1A2E", fontSize: 13, fontWeight: 700, cursor: "pointer" }}>Guardar respuesta</button>
                  </div>
                </div>
              )}
            </div>
          );
        })}
        {filtered.length === 0 && (
          <div style={{ background: "#161625", borderRadius: 12, padding: 40, textAlign: "center", border: "1px solid rgba(255,255,255,0.06)" }}>
            <p style={{ color: "rgba(248,245,240,0.4)", fontSize: 15 }}>No hay reseñas con los filtros seleccionados.</p>
          </div>
        )}
      </div>
    </div>
  );
}

// ─── ADMIN: SETTINGS ──────────────────────────────────────────────────────────
function AdminSettings({ hotels, setHotels }) {
  const [selectedHotel, setSelectedHotel] = useState(hotels[0]?.id || "");
  const hotel = hotels.find(h => h.id === selectedHotel);
  const [form, setForm] = useState(hotel || {});
  useEffect(() => { const h = hotels.find(h => h.id === selectedHotel); if(h) setForm({...h, amenities: Array.isArray(h.amenities)?h.amenities.join(", "):h.amenities}); }, [selectedHotel]);
  const save = () => {
    const updated = { ...form, amenities: typeof form.amenities==="string"?form.amenities.split(",").map(s=>s.trim()).filter(Boolean):form.amenities };
    setHotels(prev => prev.map(h => h.id===selectedHotel ? updated : h));
    alert("✓ Configuración guardada correctamente");
  };

  return (
    <div style={{ padding: 32 }}>
      <h1 style={{ color: "#F8F5F0", fontFamily: "'Playfair Display', serif", fontSize: 28, margin: "0 0 24px" }}>Configuración del hotel</h1>
      <div style={{ marginBottom: 20 }}>
        <label style={{ fontSize: 11, fontWeight: 600, color: "rgba(248,245,240,0.45)", textTransform: "uppercase", letterSpacing: ".06em", display: "block", marginBottom: 8 }}>Seleccionar hotel</label>
        <select value={selectedHotel} onChange={e => setSelectedHotel(e.target.value)} style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 8, padding: "10px 16px", fontSize: 14, color: "#F8F5F0", minWidth: 280 }}>
          {hotels.map(h => <option key={h.id} value={h.id}>{h.name}</option>)}
        </select>
      </div>
      {form.id && (
        <div style={{ background: "#161625", borderRadius: 14, padding: 28, border: "1px solid rgba(255,255,255,0.06)" }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 16 }}>
            {[["name","Nombre del hotel","text","1/-1"],["phone","Teléfono","tel",""],["email","Email","email",""],["address","Dirección","text","1/-1"],["check_in_time","Check-in","time",""],["check_out_time","Check-out","time",""],["tourist_tax","Tasa turística (€)","number",""],["vat_rate","IVA","number",""]].map(([k,l,t,s]) => (
              <div key={k} style={s==="1/-1"?{gridColumn:"1/-1"}:{}}>
                <label style={{ fontSize: 11, fontWeight: 600, color: "rgba(248,245,240,0.45)", textTransform: "uppercase", letterSpacing: ".06em", display: "block", marginBottom: 6 }}>{l}</label>
                <input type={t} value={form[k]||""} onChange={e => setForm({...form,[k]:t==="number"?+e.target.value:e.target.value})} style={{ width: "100%", background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 8, padding: "9px 12px", fontSize: 14, color: "#F8F5F0", boxSizing: "border-box" }} />
              </div>
            ))}
            <div style={{ gridColumn: "1/-1" }}>
              <label style={{ fontSize: 11, fontWeight: 600, color: "rgba(248,245,240,0.45)", textTransform: "uppercase", letterSpacing: ".06em", display: "block", marginBottom: 6 }}>Amenidades (separadas por coma)</label>
              <input type="text" value={form.amenities||""} onChange={e => setForm({...form, amenities: e.target.value})} style={{ width: "100%", background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 8, padding: "9px 12px", fontSize: 14, color: "#F8F5F0", boxSizing: "border-box" }} />
            </div>
            <div style={{ gridColumn: "1/-1" }}>
              <label style={{ fontSize: 11, fontWeight: 600, color: "rgba(248,245,240,0.45)", textTransform: "uppercase", letterSpacing: ".06em", display: "block", marginBottom: 6 }}>Descripción</label>
              <textarea value={form.description||""} onChange={e => setForm({...form, description: e.target.value})} rows={3} style={{ width: "100%", background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 8, padding: "9px 12px", fontSize: 14, color: "#F8F5F0", boxSizing: "border-box", resize: "vertical" }} />
            </div>
          </div>
          <button onClick={save} style={{ background: "#B8963E", color: "#1A1A2E", border: "none", borderRadius: 10, padding: "12px 32px", fontSize: 15, fontWeight: 700, cursor: "pointer" }}>Guardar configuración ✓</button>
        </div>
      )}
    </div>
  );
}

// ─── FOOTER ───────────────────────────────────────────────────────────────────
function Footer({ nav, locale }) {
  return (
    <footer style={{ background: "#1A1A2E", color: "rgba(248,245,240,0.5)", padding: "48px 24px 28px" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr", gap: 40, marginBottom: 40 }}>
          <div>
            <p style={{ fontFamily: "'Playfair Display', serif", fontSize: 22, color: "#F8F5F0", marginBottom: 12, fontWeight: 600 }}>HotelBook</p>
            <p style={{ fontSize: 14, lineHeight: 1.7, maxWidth: 280 }}>Plataforma de reservas hoteleras premium. Descubre experiencias únicas con precios directos.</p>
          </div>
          <div>
            <p style={{ color: "#F8F5F0", fontWeight: 600, marginBottom: 14, fontSize: 14 }}>Navegación</p>
            {[["home","Inicio"],["rooms","Habitaciones"],["my-booking","Mi reserva"]].map(([p,l]) => <p key={p}><button onClick={() => nav(p)} style={{ background: "none", border: "none", cursor: "pointer", color: "rgba(248,245,240,0.5)", fontSize: 14 }}>{l}</button></p>)}
          </div>
          <div>
            <p style={{ color: "#F8F5F0", fontWeight: 600, marginBottom: 14, fontSize: 14 }}>Legal</p>
            {["Privacidad","Términos","Cookies","RGPD"].map(l => <p key={l} style={{ fontSize: 14, cursor: "pointer", marginBottom: 6 }}>{l}</p>)}
          </div>
          <div>
            <p style={{ color: "#F8F5F0", fontWeight: 600, marginBottom: 14, fontSize: 14 }}>Contacto</p>
            <p style={{ fontSize: 14 }}>info@hotelbook.com</p>
            <p style={{ fontSize: 14 }}>+34 93 000 00 00</p>
          </div>
        </div>
        <div style={{ borderTop: "1px solid rgba(255,255,255,0.08)", paddingTop: 20, display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 10 }}>
          <p style={{ fontSize: 12 }}>© 2024 HotelBook · Todos los derechos reservados</p>
          <p style={{ fontSize: 12 }}>🔒 Pagos seguros con Stripe · SSL</p>
        </div>
      </div>
    </footer>
  );
}
