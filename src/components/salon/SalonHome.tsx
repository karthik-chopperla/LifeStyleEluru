import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

/* ─── CONSTANTS ─────────────────────────────────────────────────────────── */

const PHONE = "+91 93922 15354";
const WHATSAPP = "919392215354";
const EMAIL = "hello@lifestylesalon.in";
const ADDRESS = "42, Khan Market, New Delhi – 110003";
const HOURS_WEEKDAY = "10:00 AM – 8:00 PM";
const HOURS_WEEKEND = "9:00 AM – 9:00 PM";

const SERVICES = [
  { id: 1, num: "01", name: "Haircut & Styling", desc: "Precision cuts for men, women and kids. From classic to contemporary styles.", duration: "45–90 min", price: "₹300 onwards", category: "Hair" },
  { id: 2, num: "02", name: "Hair Color & Highlights", desc: "Global color, balayage, ombre, highlights and fashion shades.", duration: "90–180 min", price: "₹1,500 onwards", category: "Hair" },
  { id: 3, num: "03", name: "Hair Spa & Treatment", desc: "Deep conditioning, keratin, protein and scalp therapy sessions.", duration: "60–120 min", price: "₹800 onwards", category: "Hair" },
  { id: 4, num: "04", name: "Beard Grooming & Shave", desc: "Hot-towel shave, beard shaping, trim and precision grooming for men.", duration: "30–60 min", price: "₹250 onwards", category: "Men" },
  { id: 5, num: "05", name: "Facial & Cleanup", desc: "Deep cleansing, brightening, anti-ageing and ayurvedic facials.", duration: "45–90 min", price: "₹500 onwards", category: "Skin" },
  { id: 6, num: "06", name: "Bridal & Party Makeup", desc: "HD airbrush bridal, reception, sangeet and party makeup looks.", duration: "2–4 hrs", price: "₹3,000 onwards", category: "Makeup" },
  { id: 7, num: "07", name: "Manicure & Pedicure", desc: "Classic, French, gel, acrylic nail care with nail art options.", duration: "45–90 min", price: "₹400 onwards", category: "Nails" },
  { id: 8, num: "08", name: "Keratin & Smoothening", desc: "Frizz-free smooth hair with Brazilian keratin and smoothening.", duration: "3–5 hrs", price: "₹4,000 onwards", category: "Hair" },
  { id: 9, num: "09", name: "Skin Care & Face Pack", desc: "Customised skin treatments, tan removal and glow therapy.", duration: "45–75 min", price: "₹600 onwards", category: "Skin" },
  { id: 10, num: "10", name: "Threading & Waxing", desc: "Eyebrow shaping, upper lip threading and full-body waxing.", duration: "15–60 min", price: "₹50 onwards", category: "Grooming" },
  { id: 11, num: "11", name: "Head Massage", desc: "Coconut, almond and bhringraj oil scalp massage for deep relaxation.", duration: "30–45 min", price: "₹300 onwards", category: "Wellness" },
  { id: 12, num: "12", name: "Henna & Nail Art", desc: "Rajasthani, Arabic and bridal henna with custom nail art designs.", duration: "60–180 min", price: "₹500 onwards", category: "Art" },
];

const TESTIMONIALS = [
  { name: "Priya Sharma", role: "Bridal Client", stars: 5, text: "My bridal makeup was absolutely stunning. The team at Lifestyle understood exactly what I wanted and delivered beyond expectations. Every guest complimented my look!" },
  { name: "Rahul Mehra", role: "Regular Client", stars: 5, text: "Best men's haircut I've ever had. The stylists here truly understand hair texture and face shape. I've been coming here for 3 years and never disappointed." },
  { name: "Deepa Nair", role: "Hair Color Client", stars: 5, text: "The balayage they did was perfect — natural, beautiful and long-lasting. The products are premium and the technique is flawless. Highly recommend!" },
  { name: "Arjun Singh", role: "Grooming Client", stars: 5, text: "The hot-towel shave and beard grooming here is a ritual I now look forward to every month. Professional, hygienic and deeply relaxing." },
  { name: "Kavitha Reddy", role: "Facial Client", stars: 5, text: "My skin transformed after the ayurvedic facial here. The therapist was so knowledgeable and attentive. My go-to place for skin care in Delhi." },
];

const PRICING_PLANS = [
  {
    name: "Essential",
    label: "Basic Care",
    price: "₹999",
    period: "per visit",
    featured: false,
    features: ["Any 1 haircut", "Basic conditioning", "Head massage · 15 min", "Eyebrow threading", "Complimentary tea"],
    cta: "Book Now",
  },
  {
    name: "Premium",
    label: "Most Popular",
    price: "₹2,499",
    period: "per session",
    featured: true,
    features: ["Haircut & styling", "Hair spa treatment", "Facial or cleanup", "Eyebrow + upper lip", "Head massage · 30 min", "Nail polish", "Complimentary refreshment"],
    cta: "Book Premium",
  },
  {
    name: "Luxury",
    label: "Full Indulgence",
    price: "₹4,999",
    period: "per session",
    featured: false,
    features: ["All Premium features", "Hair color / highlights", "Full body wax or facial", "Manicure & pedicure", "Keratin treatment", "Priority booking", "Take-home hair kit"],
    cta: "Book Luxury",
  },
];

const FAQS = [
  { q: "Do I need to book an appointment in advance?", a: "Walk-ins are welcome but appointments are strongly recommended, especially on weekends and for bridal services. Book online, by phone, or on WhatsApp." },
  { q: "What brands of products do you use?", a: "We use premium professional brands including Schwarzkopf, Wella, L'Oréal, Olaplex, Kérastase and curated Ayurvedic products for skin and hair care." },
  { q: "Do you offer home services?", a: "Yes! We offer doorstep bridal makeup, threading, waxing and mehendi services within Delhi NCR. Call or WhatsApp us to book." },
  { q: "What is your cancellation policy?", a: "Please inform us at least 2 hours before your appointment. For bridal bookings, 24-hour notice is required. No-shows may incur a partial charge." },
  { q: "Do you have separate sections for men and women?", a: "Yes, we have dedicated sections for men and women with trained specialists for each. Our unisex lounge is also available." },
  { q: "Is EMI available for bridal packages?", a: "Yes, we offer flexible payment plans for bridal and premium packages. Ask our front desk about 0% interest EMI options." },
  { q: "Are your tools sterilised before each client?", a: "Absolutely. All tools are sanitised with medical-grade disinfectants between every use. We follow strict hygiene protocols." },
];

const BLOG_POSTS = [
  { title: "5 Hair Care Habits You Should Start This Summer", tag: "Hair Care", date: "June 2, 2026", read: "4 min read", desc: "Beat the heat and humidity with these expert-approved summer hair care tips from our master stylists." },
  { title: "The Complete Guide to Bridal Makeup Trials", tag: "Bridal", date: "May 20, 2026", read: "6 min read", desc: "Why a makeup trial is non-negotiable and how to make the most of your bridal consultation at Lifestyle." },
  { title: "Keratin vs Smoothening — Which One Is Right for You?", tag: "Treatments", date: "May 8, 2026", read: "5 min read", desc: "Confused about hair treatments? We break down the difference so you can choose the right one for your hair type." },
];

const STATS = [
  { value: "14+", label: "Years in Business" },
  { value: "12K+", label: "Happy Clients" },
  { value: "850+", label: "Brides Styled" },
  { value: "99%", label: "Satisfaction Rate" },
];

const TEAM = [
  { name: "Aanya Sharma", role: "Creative Director & Senior Stylist", exp: "14 years", initials: "AS" },
  { name: "Vikram Iyer", role: "Master Hair Colorist", exp: "11 years", initials: "VI" },
  { name: "Meera Kapoor", role: "Bridal Makeup Artist", exp: "9 years", initials: "MK" },
  { name: "Rohan Deshmukh", role: "Skin & Wellness Expert", exp: "12 years", initials: "RD" },
];

/* ─── SHARED COMPONENTS ─────────────────────────────────────────────────── */

function GoldDivider() {
  return (
    <div className="flex items-center gap-3 justify-center my-2">
      <div className="h-px w-12 bg-gradient-to-r from-transparent to-primary" />
      <div className="h-1.5 w-1.5 rotate-45 bg-primary" />
      <div className="h-px w-12 bg-gradient-to-l from-transparent to-primary" />
    </div>
  );
}

function SectionLabel({ text }: { text: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="flex items-center gap-3 justify-center mb-5"
    >
      <div className="h-px w-10 bg-primary/60" />
      <span className="text-[11px] tracking-[0.35em] text-primary font-medium uppercase">{text}</span>
      <div className="h-px w-10 bg-primary/60" />
    </motion.div>
  );
}

function SectionLabelLeft({ text }: { text: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="flex items-center gap-3 mb-5"
    >
      <div className="h-px w-10 bg-primary/60" />
      <span className="text-[11px] tracking-[0.35em] text-primary font-medium uppercase">{text}</span>
    </motion.div>
  );
}

function SectionHeading({ children, center = true }: { children: React.ReactNode; center?: boolean }) {
  return (
    <motion.h2
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7 }}
      className={`font-display text-4xl md:text-5xl lg:text-6xl leading-tight ${center ? "text-center" : ""}`}
    >
      {children}
    </motion.h2>
  );
}

function StarRating({ count = 5 }: { count?: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: count }).map((_, i) => (
        <span key={i} className="text-amber-400 text-sm">★</span>
      ))}
    </div>
  );
}

/* ─── NAVBAR ─────────────────────────────────────────────────────────────── */

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  const links = [
    { label: "Home", href: "#top" },
    { label: "Services", href: "#services" },
    { label: "About", href: "#about" },
    { label: "Gallery", href: "#gallery" },
    { label: "Pricing", href: "#pricing" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <header className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${scrolled ? "glass border-b border-border/30 shadow-elegant py-3" : "py-5 bg-transparent"}`}>
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <a href="#top" className="flex items-center gap-3 group">
          <div className="relative h-10 w-10 rounded-full border border-primary/50 flex items-center justify-center group-hover:border-primary transition-colors">
            <span className="font-display text-lg gold-text font-bold">L</span>
            <div className="absolute inset-0 rounded-full bg-primary/5 group-hover:bg-primary/10 transition-colors" />
          </div>
          <div>
            <div className="font-display text-xl tracking-widest leading-none">LIFESTYLE</div>
            <div className="text-[9px] tracking-[0.3em] text-muted-foreground leading-none mt-0.5">UNISEX SALON · NEW DELHI</div>
          </div>
        </a>

        <nav className="hidden lg:flex items-center gap-8 text-sm text-muted-foreground">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="hover:text-foreground transition-colors relative group py-1">
              {l.label}
              <span className="absolute bottom-0 left-0 h-px w-0 bg-primary transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-3">
          <a href={`tel:${PHONE}`} className="btn-outline py-2 px-5 text-xs tracking-wide">Call Now</a>
          <a href="#booking" className="btn-gold py-2 px-6 text-xs tracking-wide">Book Appointment</a>
        </div>

        <button onClick={() => setMenuOpen(!menuOpen)} className="lg:hidden w-10 h-10 glass rounded-full flex flex-col items-center justify-center gap-1.5" aria-label="Menu">
          <span className={`block h-px w-5 bg-foreground transition-all origin-center ${menuOpen ? "rotate-45 translate-y-1.5" : ""}`} />
          <span className={`block h-px w-5 bg-foreground transition-all ${menuOpen ? "opacity-0 scale-0" : ""}`} />
          <span className={`block h-px w-5 bg-foreground transition-all origin-center ${menuOpen ? "-rotate-45 -translate-y-1.5" : ""}`} />
        </button>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} className="lg:hidden glass border-t border-border/30 overflow-hidden">
            <div className="max-w-7xl mx-auto px-6 py-5 space-y-1">
              {links.map((l) => (
                <a key={l.href} href={l.href} onClick={() => setMenuOpen(false)} className="flex items-center justify-between py-3 text-sm text-muted-foreground hover:text-foreground border-b border-border/20 transition-colors">
                  {l.label} <span className="text-primary text-xs">→</span>
                </a>
              ))}
              <div className="flex gap-3 pt-4">
                <a href={`tel:${PHONE}`} className="btn-outline flex-1 justify-center py-3 text-xs">Call Now</a>
                <a href="#booking" onClick={() => setMenuOpen(false)} className="btn-gold flex-1 justify-center py-3 text-xs">Book Now</a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

/* ─── HERO ───────────────────────────────────────────────────────────────── */

function Hero() {
  return (
    <section id="top" className="relative min-h-screen flex items-center overflow-hidden">

      {/* ── Layered premium background ── */}
      {/* Deep dark base */}
      <div className="absolute inset-0" style={{ background: "linear-gradient(150deg, oklch(0.10 0.018 28) 0%, oklch(0.14 0.014 32) 50%, oklch(0.12 0.016 28) 100%)" }} />

      {/* Large warm glow — top right */}
      <div className="absolute -top-32 -right-32 h-[700px] w-[700px] rounded-full opacity-20" style={{ background: "radial-gradient(circle, oklch(0.82 0.13 50), transparent 70%)" }} />

      {/* Subtle warm glow — bottom left */}
      <div className="absolute -bottom-40 -left-20 h-[500px] w-[500px] rounded-full opacity-12" style={{ background: "radial-gradient(circle, oklch(0.78 0.16 55), transparent 70%)" }} />

      {/* Diagonal accent lines */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <svg className="absolute inset-0 w-full h-full opacity-[0.04]" preserveAspectRatio="none">
          <defs>
            <pattern id="diag" width="80" height="80" patternUnits="userSpaceOnUse" patternTransform="rotate(25)">
              <line x1="0" y1="0" x2="0" y2="80" stroke="oklch(0.88 0.12 85)" strokeWidth="0.5" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#diag)" />
        </svg>
      </div>

      {/* Horizontal gold rule — mid section */}
      <div className="absolute left-0 right-0 top-1/2 h-px bg-gradient-to-r from-transparent via-primary/8 to-transparent pointer-events-none" />

      {/* Noise */}
      <div className="absolute inset-0 noise opacity-[0.035]" />

      {/* Bottom fade */}
      <div className="absolute bottom-0 inset-x-0 h-48 bg-gradient-to-t from-background to-transparent" />

      <div className="relative max-w-7xl mx-auto px-6 w-full pt-28 pb-20 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

        {/* ── LEFT — Text content ── */}
        <div className="space-y-8">
          {/* Eyebrow tag */}
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3, duration: 0.7 }}
            className="inline-flex items-center gap-3 border border-primary/30 rounded-full px-4 py-2 bg-primary/5"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse" />
            <span className="text-[11px] tracking-[0.3em] text-primary">PREMIUM UNISEX SALON · NEW DELHI</span>
          </motion.div>

          {/* Main headline */}
          <div>
            <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5, duration: 0.8 }}
              className="font-display text-[clamp(3rem,8vw,5.5rem)] leading-[1.0] tracking-tight"
            >
              Transform<br />
              <span className="text-gradient italic">Your Style</span>
            </motion.h1>
            <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.75, duration: 0.7 }}
              className="font-display text-2xl md:text-3xl text-muted-foreground mt-3 font-light italic"
            >
              With Expert Care
            </motion.p>
          </div>

          {/* Description */}
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1, duration: 0.8 }}
            className="text-muted-foreground text-base md:text-lg leading-relaxed max-w-lg border-l-2 border-primary/40 pl-4"
          >
            Hair, beauty and grooming services for men and women — delivered by award-winning stylists using premium products in a luxurious, hygienic environment.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.2, duration: 0.7 }}
            className="flex flex-wrap gap-3"
          >
            <a href="#booking" className="btn-gold text-sm px-7 py-3.5 shadow-glow">
              Book Appointment →
            </a>
            <a href={`tel:${PHONE}`} className="btn-outline text-sm px-6 py-3.5">
              Call Now
            </a>
            <a href={`https://wa.me/${WHATSAPP}`} target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-green-600/50 text-green-400 text-sm font-medium hover:bg-green-600/10 transition-colors"
            >
              <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/><path d="M12 0C5.373 0 0 5.373 0 12c0 2.127.558 4.12 1.526 5.845L0 24l6.336-1.488A11.946 11.946 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.877 0-3.636-.49-5.163-1.348L3 21.5l.875-3.737A9.958 9.958 0 012 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z"/></svg>
              WhatsApp
            </a>
          </motion.div>

          {/* Trust badges — clean text row */}
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.5, duration: 0.7 }}
            className="flex flex-wrap gap-x-5 gap-y-2 text-xs text-muted-foreground pt-2"
          >
            {["14+ Years Experience", "4.9 / 5 Rating", "Premium Products", "Hygienic Environment", "Affordable Pricing", "12K+ Happy Clients"].map((badge, i) => (
              <span key={badge} className="flex items-center gap-2">
                <span className="h-1 w-1 rounded-full bg-primary/70" />
                {badge}
              </span>
            ))}
          </motion.div>
        </div>

        {/* ── RIGHT — Decorative visual ── */}
        <motion.div initial={{ opacity: 0, scale: 0.92 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.6, duration: 1.1 }}
          className="hidden lg:flex items-center justify-center relative h-[600px]"
        >
          {/* Concentric decorative rings */}
          <div className="absolute h-[520px] w-[520px] rounded-full border border-primary/8" />
          <div className="absolute h-[420px] w-[420px] rounded-full border border-primary/12" />
          <div className="absolute h-[320px] w-[320px] rounded-full border border-primary/20" />

          {/* Slow rotating dashed ring */}
          <div className="absolute h-[460px] w-[460px] rounded-full border border-dashed border-primary/10 animate-spin-slow" />

          {/* Center card */}
          <div className="relative glass rounded-3xl px-10 py-10 text-center z-10 w-72">
            <div className="font-display text-8xl gold-text leading-none mb-1">L</div>
            <div className="text-sm tracking-[0.4em] font-medium">LIFESTYLE</div>
            <div className="text-[10px] tracking-[0.3em] text-muted-foreground mb-6">UNISEX SALON</div>
            <StarRating />
            <div className="text-xs text-muted-foreground mt-1.5 mb-6">4.9 from 2,400+ reviews</div>
            <div className="grid grid-cols-2 gap-3 border-t border-border/40 pt-5">
              {[["14+", "Years"], ["12K+", "Clients"], ["850+", "Brides"], ["99%", "Satisfied"]].map(([v, l]) => (
                <div key={l} className="text-center">
                  <div className="font-display text-xl gold-text">{v}</div>
                  <div className="text-[10px] text-muted-foreground">{l}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Floating mini cards — no emojis */}
          <motion.div animate={{ y: [0, -10, 0] }} transition={{ duration: 4, repeat: Infinity }}
            className="absolute top-10 left-4 glass rounded-2xl px-5 py-3.5 text-sm"
          >
            <div className="text-[10px] tracking-wider text-primary mb-0.5">EXPERT HAIRCUT</div>
            <div className="font-medium">From ₹300</div>
          </motion.div>

          <motion.div animate={{ y: [0, -8, 0] }} transition={{ duration: 5, repeat: Infinity, delay: 1 }}
            className="absolute top-1/3 right-2 glass rounded-2xl px-5 py-3.5 text-sm"
          >
            <div className="text-[10px] tracking-wider text-primary mb-0.5">BRIDAL PACKAGE</div>
            <div className="font-medium">From ₹15,000</div>
          </motion.div>

          <motion.div animate={{ y: [0, -7, 0] }} transition={{ duration: 4.5, repeat: Infinity, delay: 2 }}
            className="absolute bottom-16 left-6 glass rounded-2xl px-5 py-3.5 text-sm"
          >
            <div className="text-[10px] tracking-wider text-primary mb-0.5">KERATIN SPA</div>
            <div className="font-medium">From ₹4,000</div>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2 }}
        className="absolute bottom-8 inset-x-0 flex justify-center pointer-events-none"
      >
        <div className="flex flex-col items-center gap-2">
          <span className="text-[9px] tracking-[0.4em] text-muted-foreground/60">SCROLL</span>
          <motion.div animate={{ y: [0, 6, 0] }} transition={{ duration: 1.6, repeat: Infinity }} className="h-8 w-px bg-gradient-to-b from-primary/50 to-transparent" />
        </div>
      </motion.div>
    </section>
  );
}

/* ─── STATS BAR ──────────────────────────────────────────────────────────── */

function StatsBar() {
  return (
    <section className="border-y border-border/30 bg-card/20 py-8">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
        {STATS.map((s, i) => (
          <motion.div key={s.label} initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
            <div className="font-display text-4xl md:text-5xl gold-text">{s.value}</div>
            <div className="text-xs text-muted-foreground tracking-[0.2em] mt-2">{s.label}</div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

/* ─── SERVICES ───────────────────────────────────────────────────────────── */

function Services() {
  const [activeCategory, setActiveCategory] = useState("All");
  const categories = ["All", "Hair", "Men", "Skin", "Makeup", "Nails", "Grooming", "Wellness", "Art"];
  const filtered = activeCategory === "All" ? SERVICES : SERVICES.filter((s) => s.category === activeCategory);

  return (
    <section id="services" className="py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-14">
          <SectionLabel text="What We Offer" />
          <SectionHeading>
            Premium Services <span className="italic text-gradient">For Everyone</span>
          </SectionHeading>
          <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.3 }}
            className="text-muted-foreground mt-5 max-w-xl mx-auto leading-relaxed"
          >
            From a quick trim to a full bridal transformation — crafted with precision and care.
          </motion.p>
        </div>

        {/* Category pills */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button key={cat} onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2 rounded-full text-xs tracking-wider transition-all border ${activeCategory === cat ? "bg-primary text-primary-foreground border-primary" : "border-border/40 text-muted-foreground hover:border-primary/40 hover:text-foreground"}`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          <AnimatePresence mode="popLayout">
            {filtered.map((svc, i) => (
              <motion.div key={svc.id} layout initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 10 }} transition={{ duration: 0.3, delay: i * 0.04 }}
                className="glass rounded-2xl p-7 card-hover group border border-transparent hover:border-primary/20 flex flex-col"
              >
                <div className="flex items-start justify-between mb-5">
                  <span className="font-display text-4xl gold-text opacity-40 leading-none">{svc.num}</span>
                  <span className="text-[10px] tracking-[0.2em] text-primary/70 border border-primary/25 rounded-full px-2.5 py-1">{svc.category}</span>
                </div>
                <h3 className="font-display text-xl mb-3 group-hover:text-gradient transition-colors">{svc.name}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed flex-1">{svc.desc}</p>
                <div className="flex items-center justify-between text-xs border-t border-border/30 pt-4 mt-5">
                  <span className="text-muted-foreground">{svc.duration}</span>
                  <span className="font-display text-base gold-text">{svc.price}</span>
                </div>
                <a href="#booking" className="mt-4 block text-center text-xs py-2.5 rounded-full border border-border/40 hover:border-primary/50 hover:text-primary transition-all tracking-wider">
                  Book This Service
                </a>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

/* ─── SPECIAL OFFERS ─────────────────────────────────────────────────────── */

function SpecialOffers() {
  const offers = [
    { tag: "LIMITED TIME", title: "First Visit Offer", desc: "Get 20% off on any service on your first visit. Show this offer at our front desk.", badge: "20% OFF" },
    { tag: "WEEKDAY SPECIAL", title: "Mon–Thu Combo", desc: "Haircut + Head Massage + Eyebrow Threading combo at a flat discounted price.", badge: "₹599 Only" },
    { tag: "BRIDAL SEASON", title: "Bridal Package", desc: "Complete bridal package with makeup, hair, henna and nail art. Save ₹5,000.", badge: "Save ₹5,000" },
  ];

  return (
    <section className="py-24 bg-card/20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-14">
          <SectionLabel text="Special Offers" />
          <SectionHeading>
            Current <span className="italic text-gradient">Promotions</span>
          </SectionHeading>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {offers.map((o, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.15 }}
              className="relative rounded-2xl glass overflow-hidden p-8 card-hover border border-border/30 hover:border-primary/25"
            >
              {/* Gold corner accent */}
              <div className="absolute top-0 right-0 w-20 h-20 overflow-hidden">
                <div className="absolute top-3 right-3 text-[10px] tracking-wider text-primary-foreground bg-primary rounded-lg px-2.5 py-1 font-medium rotate-0">
                  {o.badge}
                </div>
              </div>
              <div className="text-[10px] tracking-[0.3em] text-primary mb-4">{o.tag}</div>
              <h3 className="font-display text-2xl mb-3">{o.title}</h3>
              <p className="text-sm text-muted-foreground mb-7 leading-relaxed">{o.desc}</p>
              <a href="#booking" className="btn-gold text-xs py-2.5 px-6">Avail Offer →</a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── ABOUT ──────────────────────────────────────────────────────────────── */

function About() {
  const values = [
    { title: "Premium Quality", desc: "Professional-grade products from globally trusted brands." },
    { title: "Strict Hygiene", desc: "Medical-grade sanitisation protocols between every client." },
    { title: "Trained Experts", desc: "Internationally certified team that trains every year." },
    { title: "Client First", desc: "Every service is personalised. We listen before we act." },
  ];

  return (
    <section id="about" className="py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
        {/* Left */}
        <div>
          <SectionLabelLeft text="Our Story" />
          <SectionHeading center={false}>
            14 Years of <br /><span className="italic text-gradient">Transforming Lives</span>
          </SectionHeading>
          <p className="text-muted-foreground mt-6 leading-relaxed">Founded in 2010, Lifestyle Unisex Salon started as a small studio in Khan Market with a big dream — to make premium grooming accessible to everyone. Today, we are one of Delhi's most trusted names in hair, beauty and wellness.</p>
          <p className="text-muted-foreground mt-4 leading-relaxed">Our team of 20+ certified professionals brings passion, precision and care to every service. We believe a great salon experience is about how you feel when you leave.</p>

          <div className="mt-10 grid grid-cols-2 gap-4">
            {values.map((v, i) => (
              <motion.div key={v.title} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                className="glass rounded-xl p-5 border-l-2 border-primary/40"
              >
                <div className="text-sm font-semibold mb-2">{v.title}</div>
                <div className="text-xs text-muted-foreground leading-relaxed">{v.desc}</div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Right */}
        <div>
          <div className="grid grid-cols-2 gap-4">
            {TEAM.map((t, i) => (
              <motion.div key={t.name} initial={{ opacity: 0, scale: 0.93 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                className="glass rounded-2xl p-6 text-center card-hover"
              >
                <div className="h-14 w-14 rounded-full border-2 border-primary/30 flex items-center justify-center font-display text-xl gold-text mx-auto mb-4">
                  {t.initials}
                </div>
                <div className="font-semibold text-sm">{t.name}</div>
                <div className="text-xs text-muted-foreground mt-1 leading-snug">{t.role}</div>
                <div className="text-[11px] text-primary mt-3 tracking-wider">{t.exp}</div>
              </motion.div>
            ))}
          </div>
          <motion.div initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mt-4 glass rounded-2xl p-6 text-center">
            <div className="font-display text-5xl gold-text mb-2">20+</div>
            <div className="text-sm text-muted-foreground">Certified professionals in hair, skin, nails and wellness</div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/* ─── GALLERY ────────────────────────────────────────────────────────────── */

function Gallery() {
  const [lightbox, setLightbox] = useState<number | null>(null);
  const items = [
    { label: "Bridal Look", tag: "Makeup", hue: "#c98a78" },
    { label: "Balayage", tag: "Color", hue: "#d4a48a" },
    { label: "Men's Cut", tag: "Haircut", hue: "#a87a68" },
    { label: "Nail Art", tag: "Nails", hue: "#e6b8a8" },
    { label: "Keratin Spa", tag: "Treatment", hue: "#c47b5a" },
    { label: "Facial Glow", tag: "Skin", hue: "#f0d4c2" },
    { label: "Henna Art", tag: "Bridal", hue: "#cfa491" },
    { label: "Beard Groom", tag: "Men", hue: "#b8764e" },
  ];

  return (
    <section id="gallery" className="py-24 bg-card/20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-14">
          <SectionLabel text="Our Work" />
          <SectionHeading>
            Transformations <span className="italic text-gradient">Gallery</span>
          </SectionHeading>
          <p className="text-muted-foreground mt-4">Real results from real clients. Every look crafted with care.</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {items.map((it, i) => (
            <motion.div key={i} initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.07 }}
              onClick={() => setLightbox(i)}
              className={`relative rounded-2xl overflow-hidden cursor-pointer group ${i === 0 || i === 4 ? "row-span-2" : ""}`}
              style={{ height: i === 0 || i === 4 ? undefined : "10rem", minHeight: "10rem" }}
            >
              <div className="absolute inset-0 transition-transform duration-700 group-hover:scale-110"
                style={{ background: `radial-gradient(circle at 40% 30%, ${it.hue}cc, transparent 60%), linear-gradient(145deg, #1a1216, #0d0a0c)` }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-400" />
              <div className="absolute bottom-0 inset-x-0 p-4 translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                <div className="text-[9px] tracking-[0.25em] text-primary">{it.tag}</div>
                <div className="font-display text-lg">{it.label}</div>
              </div>
              <div className="absolute top-3 right-3 glass rounded-full px-3 py-1 text-[10px] tracking-wider opacity-0 group-hover:opacity-100 transition-opacity">
                View
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {lightbox !== null && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 bg-background/95 backdrop-blur-md flex items-center justify-center p-6" onClick={() => setLightbox(null)}>
            <motion.div initial={{ scale: 0.88, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.88, opacity: 0 }} className="relative max-w-lg w-full rounded-3xl overflow-hidden h-[480px]" onClick={(e) => e.stopPropagation()}>
              <div className="absolute inset-0" style={{ background: `radial-gradient(circle at 40% 30%, ${items[lightbox].hue}cc, transparent 55%), linear-gradient(145deg, #2a1a14, #0d0a0c)` }} />
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <div className="text-[10px] tracking-[0.3em] text-primary mb-2">{items[lightbox].tag}</div>
                <div className="font-display text-5xl">{items[lightbox].label}</div>
              </div>
              <button onClick={() => setLightbox(null)} className="absolute top-4 right-4 glass rounded-full h-9 w-9 flex items-center justify-center hover:bg-card/60 transition text-lg font-light">×</button>
              <div className="absolute bottom-5 inset-x-0 flex justify-center gap-3">
                <button onClick={() => setLightbox((lightbox - 1 + items.length) % items.length)} className="glass rounded-full px-5 py-2 text-sm hover:border-primary/40 transition-colors">← Prev</button>
                <button onClick={() => setLightbox((lightbox + 1) % items.length)} className="glass rounded-full px-5 py-2 text-sm hover:border-primary/40 transition-colors">Next →</button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

/* ─── TESTIMONIALS ───────────────────────────────────────────────────────── */

function Testimonials() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setActive((a) => (a + 1) % TESTIMONIALS.length), 5000);
    return () => clearInterval(t);
  }, []);

  return (
    <section className="py-24 md:py-32">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-14">
          <SectionLabel text="Client Love" />
          <SectionHeading>
            What Our <span className="italic text-gradient">Clients Say</span>
          </SectionHeading>
        </div>

        <div className="relative glass rounded-3xl p-10 md:p-14 overflow-hidden border border-border/30">
          <div className="absolute top-6 left-10 font-display text-9xl text-primary/6 leading-none select-none pointer-events-none">"</div>
          <AnimatePresence mode="wait">
            <motion.div key={active} initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -24 }} transition={{ duration: 0.4 }}>
              <StarRating />
              <p className="mt-5 text-lg leading-relaxed italic text-foreground/85 max-w-2xl">
                "{TESTIMONIALS[active].text}"
              </p>
              <div className="mt-8 flex items-center gap-4">
                <div className="h-12 w-12 rounded-full border border-primary/30 flex items-center justify-center font-display text-base gold-text">
                  {TESTIMONIALS[active].name.split(" ").map((n) => n[0]).join("")}
                </div>
                <div>
                  <div className="font-semibold text-sm">{TESTIMONIALS[active].name}</div>
                  <div className="text-xs text-muted-foreground mt-0.5">{TESTIMONIALS[active].role}</div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="flex gap-2 mt-8">
            {TESTIMONIALS.map((_, i) => (
              <button key={i} onClick={() => setActive(i)} className={`h-1.5 rounded-full transition-all ${i === active ? "w-8 bg-primary" : "w-1.5 bg-muted/60"}`} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── BEFORE/AFTER ───────────────────────────────────────────────────────── */

function BeforeAfter() {
  const [p, setP] = useState(50);
  return (
    <section className="py-24 bg-card/20">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-12">
          <SectionLabel text="Transformations" />
          <SectionHeading>
            See the <span className="italic text-gradient">Difference</span>
          </SectionHeading>
          <p className="text-muted-foreground mt-3 text-sm">Drag the slider to reveal the transformation.</p>
        </div>
        <div className="relative rounded-3xl overflow-hidden h-80 glass select-none border border-border/30">
          <div className="absolute inset-0" style={{ background: "radial-gradient(circle at 60% 40%, oklch(0.82 0.13 50 / 0.45), transparent 55%), linear-gradient(135deg, #3a2519, #1b110d)" }}>
            <div className="absolute inset-0 flex items-center justify-end pr-14">
              <div className="text-center">
                <div className="text-[10px] tracking-[0.3em] text-foreground/60 mb-1">AFTER</div>
                <div className="font-display text-6xl italic">Glow</div>
              </div>
            </div>
          </div>
          <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - p}% 0 0)`, background: "linear-gradient(135deg, #181818, #282828)" }}>
            <div className="absolute inset-0 flex items-center pl-14">
              <div className="text-center">
                <div className="text-[10px] tracking-[0.3em] text-muted-foreground mb-1">BEFORE</div>
                <div className="font-display text-6xl text-muted-foreground">Natural</div>
              </div>
            </div>
          </div>
          <div className="absolute top-0 bottom-0 w-0.5 bg-white/70 shadow-glow" style={{ left: `${p}%` }}>
            <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 h-11 w-11 rounded-full bg-white text-background flex items-center justify-center font-semibold text-sm shadow-lg">⇄</div>
          </div>
          <input type="range" min={0} max={100} value={p} onChange={(e) => setP(+e.target.value)} className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize" />
        </div>
      </div>
    </section>
  );
}

/* ─── PRICING ────────────────────────────────────────────────────────────── */

function Pricing() {
  return (
    <section id="pricing" className="py-24 md:py-32">
      <div className="max-w-5xl mx-auto px-6">
        <div className="text-center mb-14">
          <SectionLabel text="Transparent Pricing" />
          <SectionHeading>
            Choose Your <span className="italic text-gradient">Experience</span>
          </SectionHeading>
          <p className="text-muted-foreground mt-4">No hidden charges. All prices inclusive of taxes.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
          {PRICING_PLANS.map((plan, i) => (
            <motion.div key={plan.name} initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.15 }}
              className={`relative rounded-2xl overflow-hidden ${plan.featured ? "ring-1 ring-primary/60 shadow-glow scale-[1.04] z-10" : "glass"}`}
            >
              {plan.featured && (
                <>
                  <div className="absolute top-0 inset-x-0 h-0.5 bg-gradient-to-r from-transparent via-primary to-transparent" />
                  <div className="text-center text-[10px] tracking-[0.3em] text-primary bg-primary/8 py-2 border-b border-primary/20">MOST POPULAR</div>
                </>
              )}
              <div className={`p-8 ${plan.featured ? "bg-card" : ""}`}>
                <div className="text-xs tracking-[0.2em] text-muted-foreground mb-1">{plan.label}</div>
                <div className="font-display text-4xl mb-1">{plan.price}</div>
                <div className="text-xs text-muted-foreground mb-2">{plan.period}</div>
                <GoldDivider />
                <div className="font-display text-xl mt-4 mb-5">{plan.name}</div>
                <ul className="space-y-3 mb-8">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5 text-sm text-muted-foreground">
                      <span className="h-1.5 w-1.5 rounded-full bg-primary shrink-0 mt-1.5" />
                      {f}
                    </li>
                  ))}
                </ul>
                <a href="#booking" className={`block text-center py-3 rounded-full text-sm tracking-wider transition-all ${plan.featured ? "btn-gold w-full" : "btn-outline w-full"}`}>
                  {plan.cta} →
                </a>
              </div>
            </motion.div>
          ))}
        </div>
        <p className="text-center text-xs text-muted-foreground mt-10">Custom packages available for bridal groups and corporate bookings. <a href="#contact" className="text-primary hover:underline">Contact us →</a></p>
      </div>
    </section>
  );
}

/* ─── BOOKING FORM ───────────────────────────────────────────────────────── */

function Booking() {
  const [form, setForm] = useState({ name: "", phone: "", email: "", service: "", date: "", time: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const [step, setStep] = useState(0);

  const update = (k: string, v: string) => setForm((f) => ({ ...f, [k]: v }));
  const timeSlots = ["10:00 AM", "11:00 AM", "12:00 PM", "01:00 PM", "02:00 PM", "03:00 PM", "04:00 PM", "05:00 PM", "06:00 PM", "07:00 PM"];

  return (
    <section id="booking" className="py-24 bg-card/20">
      <div className="max-w-3xl mx-auto px-6">
        <div className="text-center mb-12">
          <SectionLabel text="Appointments" />
          <SectionHeading>
            Book Your <span className="italic text-gradient">Visit</span>
          </SectionHeading>
          <p className="text-muted-foreground mt-4">Fill in the details below. We'll confirm within 30 minutes.</p>
        </div>

        <div className="glass rounded-3xl overflow-hidden border border-border/30">
          {/* Step indicator */}
          <div className="flex border-b border-border/30">
            {["Personal Info", "Service & Time", "Review & Confirm"].map((s, i) => (
              <button key={s} onClick={() => !submitted && setStep(i)} className={`flex-1 py-5 text-[11px] tracking-[0.15em] transition-colors ${step === i ? "text-primary border-b-2 border-primary" : "text-muted-foreground"}`}>
                <span className={`inline-flex h-5 w-5 rounded-full items-center justify-center text-[10px] mr-2 ${step >= i ? "bg-primary text-primary-foreground" : "border border-border text-muted-foreground"}`}>{i + 1}</span>
                {s}
              </button>
            ))}
          </div>

          <div className="p-8 md:p-10">
            <AnimatePresence mode="wait">
              {submitted ? (
                <motion.div key="done" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="text-center py-12">
                  <div className="h-16 w-16 rounded-full border-2 border-primary/50 flex items-center justify-center mx-auto mb-5 gold-text font-display text-2xl">✓</div>
                  <div className="font-display text-3xl mb-3">Booking Confirmed</div>
                  <p className="text-muted-foreground text-sm leading-relaxed max-w-sm mx-auto">Thank you, {form.name}. We'll call you at {form.phone} to confirm your <strong>{form.service}</strong> appointment on {form.date} at {form.time}.</p>
                  <button onClick={() => { setSubmitted(false); setStep(0); setForm({ name: "", phone: "", email: "", service: "", date: "", time: "", message: "" }); }} className="btn-outline mt-7 text-sm px-6 py-3">Book Another →</button>
                </motion.div>
              ) : (
                <motion.form key={step} initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -16 }} transition={{ duration: 0.3 }}
                  onSubmit={step === 2 ? (e) => { e.preventDefault(); setSubmitted(true); } : (e) => { e.preventDefault(); setStep(step + 1); }}
                >
                  {step === 0 && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                      <div className="md:col-span-2">
                        <label className="block text-xs text-muted-foreground mb-2 tracking-wider">FULL NAME *</label>
                        <input required value={form.name} onChange={(e) => update("name", e.target.value)} placeholder="Your full name" className="input-field" />
                      </div>
                      <div>
                        <label className="block text-xs text-muted-foreground mb-2 tracking-wider">PHONE NUMBER *</label>
                        <input required type="tel" value={form.phone} onChange={(e) => update("phone", e.target.value)} placeholder="+91 98765 43210" className="input-field" />
                      </div>
                      <div>
                        <label className="block text-xs text-muted-foreground mb-2 tracking-wider">EMAIL ADDRESS</label>
                        <input type="email" value={form.email} onChange={(e) => update("email", e.target.value)} placeholder="you@email.com" className="input-field" />
                      </div>
                    </div>
                  )}
                  {step === 1 && (
                    <div className="space-y-5">
                      <div>
                        <label className="block text-xs text-muted-foreground mb-2 tracking-wider">PREFERRED SERVICE *</label>
                        <select required value={form.service} onChange={(e) => update("service", e.target.value)} className="input-field">
                          <option value="">Select a service</option>
                          {SERVICES.map((s) => <option key={s.id} value={s.name}>{s.name}</option>)}
                        </select>
                      </div>
                      <div className="grid grid-cols-2 gap-5">
                        <div>
                          <label className="block text-xs text-muted-foreground mb-2 tracking-wider">DATE *</label>
                          <input required type="date" value={form.date} onChange={(e) => update("date", e.target.value)} min={new Date().toISOString().split("T")[0]} className="input-field" />
                        </div>
                        <div>
                          <label className="block text-xs text-muted-foreground mb-2 tracking-wider">TIME *</label>
                          <select required value={form.time} onChange={(e) => update("time", e.target.value)} className="input-field">
                            <option value="">Select time</option>
                            {timeSlots.map((t) => <option key={t} value={t}>{t}</option>)}
                          </select>
                        </div>
                      </div>
                      <div>
                        <label className="block text-xs text-muted-foreground mb-2 tracking-wider">SPECIAL REQUESTS</label>
                        <textarea value={form.message} onChange={(e) => update("message", e.target.value)} placeholder="Any special notes..." rows={3} className="input-field resize-none" />
                      </div>
                    </div>
                  )}
                  {step === 2 && (
                    <div>
                      <div className="glass rounded-2xl p-6 space-y-3 mb-7 border border-border/30">
                        <div className="text-[10px] tracking-[0.3em] text-primary mb-4">BOOKING SUMMARY</div>
                        {[["Name", form.name], ["Phone", form.phone], ["Email", form.email || "—"], ["Service", form.service], ["Date", form.date], ["Time", form.time]].map(([k, v]) => (
                          <div key={k} className="flex justify-between text-sm border-b border-border/20 pb-2.5">
                            <span className="text-muted-foreground text-xs tracking-wider">{k.toUpperCase()}</span>
                            <span className="font-medium">{v || "—"}</span>
                          </div>
                        ))}
                        {form.message && <p className="text-xs text-muted-foreground pt-1">{form.message}</p>}
                      </div>
                      <p className="text-xs text-muted-foreground text-center mb-6">By submitting, you agree to our booking terms. We'll confirm via phone or WhatsApp.</p>
                    </div>
                  )}
                  <div className="flex justify-between mt-7">
                    {step > 0 ? (
                      <button type="button" onClick={() => setStep(step - 1)} className="btn-outline py-2.5 px-6 text-xs tracking-wider">Back</button>
                    ) : <div />}
                    <button type="submit" className="btn-gold py-3 px-8 text-xs tracking-wider">
                      {step === 2 ? "Confirm Booking" : "Continue →"}
                    </button>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── FAQ ────────────────────────────────────────────────────────────────── */

function FAQ() {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <section id="faq" className="py-24 md:py-32">
      <div className="max-w-3xl mx-auto px-6">
        <div className="text-center mb-14">
          <SectionLabel text="FAQ" />
          <SectionHeading>
            Common <span className="italic text-gradient">Questions</span>
          </SectionHeading>
        </div>
        <div className="space-y-3">
          {FAQS.map((faq, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.07 }}
              className="glass rounded-2xl overflow-hidden border border-border/30 hover:border-primary/20 transition-colors"
            >
              <button onClick={() => setOpen(open === i ? null : i)} className="w-full text-left px-7 py-5 flex items-center justify-between gap-4">
                <span className="font-medium text-sm leading-snug">{faq.q}</span>
                <span className={`text-primary shrink-0 text-xl transition-transform duration-300 leading-none ${open === i ? "rotate-45" : ""}`}>+</span>
              </button>
              <AnimatePresence>
                {open === i && (
                  <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.25 }} className="overflow-hidden">
                    <p className="px-7 pb-6 text-sm text-muted-foreground leading-relaxed border-t border-border/20 pt-4">{faq.a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── BLOG ───────────────────────────────────────────────────────────────── */

function Blog() {
  return (
    <section className="py-24 bg-card/20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-14">
          <SectionLabel text="Beauty Tips" />
          <SectionHeading>
            From Our <span className="italic text-gradient">Experts</span>
          </SectionHeading>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
          {BLOG_POSTS.map((post, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.12 }}
              className="glass rounded-2xl overflow-hidden card-hover group border border-border/30 hover:border-primary/20"
            >
              <div className="h-48 relative overflow-hidden" style={{ background: `radial-gradient(circle at 35% 35%, oklch(0.82 0.13 50 / ${0.18 + i * 0.07}), transparent 60%), linear-gradient(145deg, #1a1216, #0d0a0c)` }}>
                <div className="absolute bottom-4 left-5">
                  <span className="text-[10px] tracking-[0.2em] text-primary border border-primary/30 rounded-full px-3 py-1">{post.tag}</span>
                </div>
              </div>
              <div className="p-6">
                <div className="flex gap-3 text-[11px] text-muted-foreground mb-4">
                  <span>{post.date}</span><span>·</span><span>{post.read}</span>
                </div>
                <h3 className="font-semibold text-sm leading-snug mb-3 group-hover:text-primary transition-colors">{post.title}</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">{post.desc}</p>
                <div className="mt-5 text-xs text-primary tracking-wider cursor-pointer hover:gap-2 flex items-center gap-1.5 transition-all">
                  Read More <span className="group-hover:translate-x-1 transition-transform">→</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── NEWSLETTER ─────────────────────────────────────────────────────────── */

function Newsletter() {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);
  return (
    <section className="py-24">
      <div className="max-w-2xl mx-auto px-6">
        <div className="glass rounded-3xl p-10 md:p-14 text-center relative overflow-hidden border border-border/30">
          <div className="absolute inset-0 bg-aurora opacity-30" />
          <div className="relative">
            <SectionLabel text="Newsletter" />
            <SectionHeading>
              Stay <span className="italic text-gradient">Beautiful</span>
            </SectionHeading>
            <p className="text-muted-foreground mt-4 mb-8">Get exclusive offers, beauty tips and seasonal discounts straight to your inbox.</p>
            {done ? (
              <div className="text-primary font-medium tracking-wider">Subscribed. Thank you!</div>
            ) : (
              <form onSubmit={(e) => { e.preventDefault(); setDone(true); }} className="flex gap-3 max-w-sm mx-auto">
                <input required type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="your@email.com" className="input-field flex-1" />
                <button type="submit" className="btn-gold shrink-0 py-2.5 px-6 text-sm">Subscribe</button>
              </form>
            )}
            <p className="text-[11px] text-muted-foreground mt-4">No spam. Unsubscribe anytime.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── MEMBERSHIP ─────────────────────────────────────────────────────────── */

function Membership() {
  const plans = [
    { name: "Silver", price: "₹999/mo", perks: ["10% off all services", "Priority booking", "Monthly head massage"] },
    { name: "Gold", price: "₹1,999/mo", perks: ["20% off all services", "Priority booking", "Monthly facial + head massage", "Free hair spa quarterly"] },
    { name: "Platinum", price: "₹3,499/mo", perks: ["30% off all services", "VIP priority booking", "Unlimited head massages", "Monthly facial + cleanup", "Quarterly hair color", "Birthday special package"] },
  ];
  return (
    <section className="py-24 bg-card/20">
      <div className="max-w-5xl mx-auto px-6">
        <div className="text-center mb-14">
          <SectionLabel text="Membership Plans" />
          <SectionHeading>
            Join the <span className="italic text-gradient">Inner Circle</span>
          </SectionHeading>
          <p className="text-muted-foreground mt-4">Monthly memberships starting at ₹999. Save more, live better.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {plans.map((p, i) => (
            <motion.div key={p.name} initial={{ opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.12 }}
              className="glass rounded-2xl p-7 card-hover border border-border/30 hover:border-primary/25"
            >
              <div className="font-display text-2xl mb-2">{p.name}</div>
              <div className="font-display text-3xl gold-text mb-6">{p.price}</div>
              <ul className="space-y-3">
                {p.perks.map((perk) => (
                  <li key={perk} className="flex items-start gap-2.5 text-sm text-muted-foreground">
                    <span className="h-1.5 w-1.5 rounded-full bg-primary shrink-0 mt-1.5" />
                    {perk}
                  </li>
                ))}
              </ul>
              <a href="#contact" className="btn-outline mt-7 text-xs py-2.5 px-5 w-full justify-center block text-center tracking-wider">Enquire Now →</a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── CONTACT ────────────────────────────────────────────────────────────── */

function Contact() {
  const [form, setForm] = useState({ name: "", phone: "", message: "" });
  const [sent, setSent] = useState(false);
  const upd = (k: string, v: string) => setForm((f) => ({ ...f, [k]: v }));

  const details = [
    { label: "Address", value: ADDRESS, sub: "Near Khan Market Metro, Gate 2" },
    { label: "Phone", value: PHONE, sub: "Call or WhatsApp anytime" },
    { label: "Email", value: EMAIL, sub: "Replies within 2 hours" },
    { label: "Hours", value: `Tue–Fri: ${HOURS_WEEKDAY}`, sub: `Sat–Sun: ${HOURS_WEEKEND} · Monday closed` },
  ];

  return (
    <section id="contact" className="py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-14">
          <SectionLabel text="Get in Touch" />
          <SectionHeading>
            Visit or <span className="italic text-gradient">Contact Us</span>
          </SectionHeading>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Info */}
          <div className="space-y-4">
            {details.map((item) => (
              <div key={item.label} className="glass rounded-2xl p-6 flex gap-5 items-start border border-border/30">
                <div className="h-8 w-8 rounded-full border border-primary/30 flex items-center justify-center shrink-0 mt-0.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                </div>
                <div>
                  <div className="text-[10px] tracking-[0.25em] text-primary mb-1">{item.label.toUpperCase()}</div>
                  <div className="font-medium text-sm">{item.value}</div>
                  <div className="text-xs text-muted-foreground mt-0.5">{item.sub}</div>
                </div>
              </div>
            ))}

            <div className="flex gap-3 pt-2">
              <a href={`tel:${PHONE}`} className="btn-gold flex-1 justify-center text-xs py-3.5 tracking-wider">Call Now →</a>
              <a href={`https://wa.me/${WHATSAPP}`} target="_blank" rel="noopener noreferrer"
                className="flex-1 flex items-center justify-center rounded-full border border-green-600/40 text-green-400 text-xs font-medium py-3.5 hover:bg-green-600/8 transition-colors tracking-wider"
              >
                WhatsApp →
              </a>
            </div>

            <div className="glass rounded-2xl h-44 overflow-hidden relative border border-border/30">
              <div className="absolute inset-0 flex items-center justify-center" style={{ background: "radial-gradient(circle at 50% 50%, oklch(0.82 0.13 50 / 0.12), transparent 60%), linear-gradient(135deg, #1a1208, #0d0a0c)" }}>
                <div className="text-center">
                  <div className="text-xs tracking-[0.3em] text-primary mb-2">LOCATION</div>
                  <div className="font-display text-xl">Khan Market, New Delhi</div>
                  <a href="https://maps.google.com" target="_blank" rel="noopener noreferrer" className="text-xs text-muted-foreground hover:text-primary transition-colors mt-2 block">Open in Google Maps →</a>
                </div>
              </div>
            </div>
          </div>

          {/* Quick contact form */}
          <div className="glass rounded-3xl p-8 md:p-10 border border-border/30">
            <div className="font-display text-2xl mb-2">Send a Message</div>
            <p className="text-xs text-muted-foreground mb-8">We'll get back to you within 2 hours.</p>
            {sent ? (
              <div className="text-center py-14">
                <div className="h-14 w-14 rounded-full border-2 border-primary/40 gold-text font-display text-2xl flex items-center justify-center mx-auto mb-4">✓</div>
                <div className="font-semibold mb-2">Message Sent</div>
                <p className="text-sm text-muted-foreground">We'll get back to you within 2 hours.</p>
                <button onClick={() => { setSent(false); setForm({ name: "", phone: "", message: "" }); }} className="btn-outline mt-5 text-xs py-2.5 px-5">Send Another →</button>
              </div>
            ) : (
              <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} className="space-y-5">
                <div>
                  <label className="block text-[10px] tracking-[0.25em] text-muted-foreground mb-2">NAME *</label>
                  <input required value={form.name} onChange={(e) => upd("name", e.target.value)} placeholder="Your name" className="input-field" />
                </div>
                <div>
                  <label className="block text-[10px] tracking-[0.25em] text-muted-foreground mb-2">PHONE *</label>
                  <input required type="tel" value={form.phone} onChange={(e) => upd("phone", e.target.value)} placeholder="+91 98765 43210" className="input-field" />
                </div>
                <div>
                  <label className="block text-[10px] tracking-[0.25em] text-muted-foreground mb-2">MESSAGE *</label>
                  <textarea required value={form.message} onChange={(e) => upd("message", e.target.value)} placeholder="How can we help you?" rows={5} className="input-field resize-none" />
                </div>
                <button type="submit" className="btn-gold w-full justify-center py-3.5 text-sm tracking-wider">Send Message →</button>
                <a href={`https://wa.me/${WHATSAPP}?text=Hello Lifestyle Salon, I'd like to enquire.`} target="_blank" rel="noopener noreferrer"
                  className="block text-center text-xs text-muted-foreground hover:text-green-400 transition-colors border border-border/30 rounded-xl py-3 hover:border-green-600/30"
                >
                  Or chat directly on WhatsApp →
                </a>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── FOOTER ─────────────────────────────────────────────────────────────── */

function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-border/30 bg-card/20 pt-16 pb-7">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
        <div>
          <div className="flex items-center gap-3 mb-5">
            <div className="h-9 w-9 rounded-full border border-primary/40 flex items-center justify-center font-display gold-text text-lg">L</div>
            <div>
              <div className="font-display text-xl tracking-widest">LIFESTYLE</div>
              <div className="text-[9px] tracking-[0.25em] text-muted-foreground">UNISEX SALON</div>
            </div>
          </div>
          <p className="text-sm text-muted-foreground leading-relaxed mb-6">Premium hair, beauty and grooming for men and women. Khan Market, New Delhi since 2010.</p>
          <div className="flex gap-2.5">
            {["In", "Fb", "Yt", "Pi"].map((s) => (
              <a key={s} href="#" className="glass h-9 w-9 rounded-full flex items-center justify-center text-xs text-muted-foreground hover:text-primary hover:border-primary/40 transition-colors border border-border/30">{s}</a>
            ))}
          </div>
        </div>

        <div>
          <div className="text-[10px] tracking-[0.25em] text-primary mb-5">SERVICES</div>
          <ul className="space-y-2.5 text-sm text-muted-foreground">
            {["Haircut & Styling", "Hair Color", "Bridal Makeup", "Facial & Cleanup", "Keratin Treatment", "Head Massage", "Threading & Waxing"].map((s) => (
              <li key={s}><a href="#services" className="hover:text-foreground transition-colors">{s}</a></li>
            ))}
          </ul>
        </div>

        <div>
          <div className="text-[10px] tracking-[0.25em] text-primary mb-5">QUICK LINKS</div>
          <ul className="space-y-2.5 text-sm text-muted-foreground">
            {[["Home", "#top"], ["About Us", "#about"], ["Gallery", "#gallery"], ["Pricing", "#pricing"], ["Book Appointment", "#booking"], ["Contact", "#contact"], ["FAQ", "#faq"]].map(([label, href]) => (
              <li key={label}><a href={href} className="hover:text-foreground transition-colors">{label}</a></li>
            ))}
          </ul>
        </div>

        <div>
          <div className="text-[10px] tracking-[0.25em] text-primary mb-5">CONTACT</div>
          <div className="space-y-3 text-sm text-muted-foreground">
            <div>{ADDRESS}</div>
            <a href={`tel:${PHONE}`} className="block hover:text-foreground transition-colors">{PHONE}</a>
            <a href={`mailto:${EMAIL}`} className="block hover:text-foreground transition-colors">{EMAIL}</a>
            <div className="text-xs space-y-1 pt-1">
              <div>Tue–Fri: {HOURS_WEEKDAY}</div>
              <div>Sat–Sun: {HOURS_WEEKEND}</div>
              <div className="text-muted-foreground/50">Monday – Closed</div>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-border/30 pt-6 max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-muted-foreground">
        <div>© {year} Lifestyle Unisex Salon. All rights reserved.</div>
        <div className="flex gap-6">
          <a href="#" className="hover:text-foreground transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-foreground transition-colors">Terms & Conditions</a>
          <a href="#" className="hover:text-foreground transition-colors">Sitemap</a>
        </div>
      </div>
    </footer>
  );
}

/* ─── FLOATING BUTTONS ───────────────────────────────────────────────────── */

function FloatingButtons() {
  const [showTop, setShowTop] = useState(false);
  useEffect(() => {
    const fn = () => setShowTop(window.scrollY > 400);
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  return (
    <>
      {/* WhatsApp — clean "WA" label, no emoji */}
      <a
        href={`https://wa.me/${WHATSAPP}?text=Hello Lifestyle Salon! I'd like to book an appointment.`}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-7 right-7 z-40 h-14 w-14 rounded-full bg-green-600 hover:bg-green-500 text-white flex items-center justify-center text-sm font-bold shadow-lg transition-transform hover:scale-110 tracking-wider"
        aria-label="Chat on WhatsApp"
        style={{ boxShadow: "0 4px 24px rgba(22,163,74,0.4)" }}
      >
        WA
      </a>

      {/* Back to top */}
      <AnimatePresence>
        {showTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.7 }}
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="fixed bottom-24 right-7 z-40 h-11 w-11 rounded-full glass border border-border/50 flex items-center justify-center text-sm hover:border-primary/50 hover:text-primary transition-colors"
            aria-label="Back to top"
          >
            ↑
          </motion.button>
        )}
      </AnimatePresence>
    </>
  );
}

/* ─── PAGE ───────────────────────────────────────────────────────────────── */

export default function SalonHome() {
  return (
    <main className="relative bg-background text-foreground overflow-x-hidden">
      <Navbar />
      <Hero />
      <StatsBar />
      <Services />
      <SpecialOffers />
      <About />
      <Gallery />
      <Testimonials />
      <BeforeAfter />
      <Pricing />
      <Booking />
      <FAQ />
      <Blog />
      <Newsletter />
      <Membership />
      <Contact />
      <Footer />
      <FloatingButtons />
    </main>
  );
}
