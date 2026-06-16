import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform, useMotionValue, useSpring, AnimatePresence, useInView } from "framer-motion";
import Lenis from "lenis";
import ClientOnly from "./ClientOnly";
import SalonScene from "./SalonScene";
import ProductScene from "./ProductScene";

/* ---------- Smooth scroll ---------- */
function useLenis() {
  useEffect(() => {
    const lenis = new Lenis({ duration: 1.2, smoothWheel: true });
    let raf: number;
    const loop = (t: number) => {
      lenis.raf(t);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      lenis.destroy();
    };
  }, []);
}

/* ---------- Nav ---------- */
function Nav() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, delay: 0.4 }}
      className={`fixed top-0 inset-x-0 z-50 transition-all ${scrolled ? "py-3" : "py-6"}`}
    >
      <div className={`mx-auto max-w-7xl px-6 flex items-center justify-between ${scrolled ? "glass rounded-full px-6" : ""}`}>
        <a href="#top" className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-primary shadow-glow" />
          <span className="font-display text-2xl tracking-wide">RŪPAM</span>
        </a>
        <nav className="hidden md:flex items-center gap-8 text-sm text-muted-foreground">
          {[
            { label: "Services", id: "services" },
            { label: "Products", id: "products" },
            { label: "Gallery", id: "gallery" },
            { label: "Team", id: "team" },
            { label: "Booking", id: "book" },
          ].map((l) => (
            <a key={l.id} href={`#${l.id}`} className="hover:text-foreground transition-colors">
              {l.label}
            </a>
          ))}
        </nav>
        <a
          href="#book"
          className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2 text-sm font-medium text-primary-foreground hover:opacity-90 transition shadow-glow"
        >
          Book Now
          <span aria-hidden>→</span>
        </a>
      </div>
    </motion.header>
  );
}

/* ---------- Hero ---------- */
function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.08]);

  return (
    <section id="top" ref={ref} className="relative h-[100svh] w-full overflow-hidden">
      <ClientOnly
        fallback={
          <div className="absolute inset-0 bg-aurora flex items-center justify-center">
            <div className="text-sm tracking-[0.3em] text-muted-foreground animate-pulse">PREPARING SCENE…</div>
          </div>
        }
      >
        <motion.div style={{ scale }} className="absolute inset-0">
          <SalonScene />
        </motion.div>
      </ClientOnly>

      {/* vignettes */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-background/30 via-transparent to-background" />
      <div className="pointer-events-none absolute inset-0 noise opacity-[0.04]" />

      <motion.div style={{ y, opacity }} className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.4 }}
          className="text-xs tracking-[0.4em] text-primary mb-6"
        >
          ◯ AN IMMERSIVE DIGITAL BEAUTY SALON
        </motion.div>
        <h1 className="font-display text-6xl md:text-8xl lg:text-9xl leading-[0.95] max-w-5xl">
          {"Beauty in".split("").map((c, i) => (
            <motion.span
              key={i}
              initial={{ opacity: 0, y: 60, filter: "blur(10px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 0.9, delay: 1.6 + i * 0.04, ease: [0.22, 1, 0.36, 1] }}
              className="inline-block"
            >
              {c === " " ? " " : c}
            </motion.span>
          ))}
          <br />
          <motion.span
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 2.1 }}
            className="text-gradient italic"
          >
            A New Light
          </motion.span>
        </h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 2.5 }}
          className="mt-8 max-w-xl text-muted-foreground"
        >
          An immersive 3D salon experience — where light, music and craft come together to create a cinematic journey. From bridal to balayage, all under one roof.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 2.7 }}
          className="mt-10 flex gap-4"
        >
          <a href="#services" className="rounded-full bg-primary text-primary-foreground px-6 py-3 text-sm font-medium shadow-glow hover:scale-[1.02] transition">
            Begin Experience
          </a>
          <a href="#gallery" className="rounded-full glass px-6 py-3 text-sm font-medium hover:bg-card/80 transition">
            View Gallery
          </a>
        </motion.div>

      </motion.div>

      {/* scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 3 }}
        className="absolute bottom-8 inset-x-0 flex justify-center"
      >
        <div className="flex flex-col items-center gap-2 text-[10px] tracking-[0.4em] text-muted-foreground">
          SCROLL
          <div className="h-10 w-px bg-gradient-to-b from-primary to-transparent animate-breathe" />
        </div>
      </motion.div>
    </section>
  );
}

/* ---------- Marquee ---------- */
function Marquee() {
  const items = ["Bridal", "Henna Art", "Glow Ritual", "Head Massage", "Party Ready", "Reception Look", "Skin Glow", "Bridal Styling"];
  return (
    <section className="border-y border-border/60 py-8 overflow-hidden bg-card/30">
      <div className="flex marquee whitespace-nowrap gap-16 text-5xl md:text-7xl font-display italic text-muted-foreground/40">
        {[...items, ...items, ...items].map((w, i) => (
          <span key={i} className="flex items-center gap-16">
            {w}
            <span className="text-primary">✦</span>
          </span>
        ))}
      </div>
    </section>
  );
}

/* ---------- Services ---------- */
const SERVICES = [
  { title: "Hair Styling", tag: "Haircut & Styling", desc: "Sharp cuts, soft waves and balayage — a unique story for every face.", color: "#d4a48a", duration: "60 min" },
  { title: "Bridal Makeup", tag: "Bridal Look", desc: "HD and airbrush makeup — from haldi and mehendi to the farewell ceremony.", color: "#c98a78", duration: "180 min" },
  { title: "Henna & Nails", tag: "Art of the Hands", desc: "Rajasthani, Arabic and bridal henna blended with nail art.", color: "#e6b8a8", duration: "90 min" },
  { title: "Ayurvedic Facial", tag: "Skin Glow", desc: "A radiant experience crafted from kumkumadi, ubtan and saffron.", color: "#f0d4c2", duration: "75 min" },
  { title: "Head Massage & Spa", tag: "Oil Massage", desc: "Deep relaxation for the scalp with coconut, almond and bhringraj oil.", color: "#a87a68", duration: "45 min" },
  { title: "Threading & Waxing", tag: "Clean Grooming", desc: "Eyebrow shaping, upper lip threading and full-body waxing.", color: "#cfa491", duration: "40 min" },
];


function ServiceCard({ s, i }: { s: (typeof SERVICES)[number]; i: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [10, -10]), { stiffness: 120, damping: 14 });
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-12, 12]), { stiffness: 120, damping: 14 });
  const inView = useInView(ref, { once: true, margin: "-100px" });

  const onMove = (e: React.MouseEvent) => {
    const r = (e.currentTarget as HTMLElement).getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };
  const onLeave = () => {
    mx.set(0);
    my.set(0);
  };

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 60 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={{ rotateX: rx, rotateY: ry, transformPerspective: 1200 }}
      className="group relative h-[420px] rounded-3xl glass overflow-hidden p-8 flex flex-col justify-between cursor-pointer"
    >
      <div
        className="absolute -inset-px rounded-3xl opacity-0 group-hover:opacity-100 transition duration-500 pointer-events-none"
        style={{ background: `radial-gradient(400px circle at var(--x,50%) var(--y,50%), ${s.color}33, transparent 60%)` }}
      />
      <div
        className="absolute right-0 top-0 h-48 w-48 rounded-full blur-3xl opacity-40 group-hover:opacity-80 transition-opacity"
        style={{ background: s.color }}
      />
      <div className="relative z-10 flex items-center justify-between">
        <span className="text-xs tracking-[0.3em] text-primary">0{i + 1}</span>
        <span className="text-xs tracking-widest text-muted-foreground">{s.duration}</span>
      </div>
      <div className="relative z-10">
        <div className="text-xs tracking-[0.3em] text-muted-foreground mb-3">{s.tag}</div>
        <h3 className="font-display text-4xl mb-3">{s.title}</h3>
        <p className="text-sm text-muted-foreground max-w-xs">{s.desc}</p>
        <div className="mt-6 flex items-center gap-2 text-sm text-primary group-hover:gap-4 transition-all">
          Learn More <span>→</span>
        </div>
      </div>
    </motion.div>
  );
}

function Services() {
  return (
    <section id="services" className="relative py-32 px-6">
      <div className="absolute inset-0 bg-aurora opacity-60 pointer-events-none" />
      <div className="relative max-w-7xl mx-auto">
        <SectionHeader
          eyebrow="Our Services"
          title={<>Six rituals.<br /><span className="italic text-gradient">One complete glow.</span></>}
          desc="Each service is a choreographed experience — light, music and craft in perfect harmony with you."
        />

        <div className="mt-20 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map((s, i) => (
            <ServiceCard key={s.title} s={s} i={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Products ---------- */
const PRODUCTS = [
  { name: "Saffron Glow Serum", desc: "A radiant skin serum made with saffron and kumkumadi.", color: "#d4a48a", price: "₹2,499" },
  { name: "Bhringraj Hair Oil", desc: "Deep hair nourishment with amla, bhringraj and coconut.", color: "#c98a78", price: "₹1,299" },
  { name: "Ubtan Face Mask", desc: "A traditional glow ritual with turmeric, sandalwood and chickpea flour.", color: "#e6b8a8", price: "₹899" },
];


function Products() {
  const [active, setActive] = useState(0);
  return (
    <section id="products" className="relative py-32 px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div>
          <SectionHeader
            align="left"
            eyebrow="Our Products"
            title={<>Things that glow <span className="italic text-gradient">in your hands</span>.</>}
            desc="An in-house capsule line — Ayurvedic wisdom meets modern science, in rose gold finish."
          />

          <div className="mt-10 space-y-2">
            {PRODUCTS.map((p, i) => (
              <button
                key={p.name}
                onClick={() => setActive(i)}
                className={`w-full text-left rounded-2xl px-6 py-5 transition-all border ${
                  active === i ? "glass border-primary/40 shadow-glow" : "border-transparent hover:bg-card/40"
                }`}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-display text-2xl">{p.name}</div>
                    <div className="text-sm text-muted-foreground mt-1">{p.desc}</div>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="text-primary">{p.price}</span>
                    <span
                      className="h-3 w-3 rounded-full"
                      style={{ background: p.color, boxShadow: `0 0 20px ${p.color}` }}
                    />
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
        <div className="relative h-[600px] rounded-3xl glass overflow-hidden">
          <div className="absolute inset-0 bg-aurora opacity-50" />
          <ClientOnly fallback={<div className="absolute inset-0 grid place-items-center text-muted-foreground text-sm">Loading product…</div>}>
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={{ opacity: 0, scale: 0.9, rotateY: -20 }}
                animate={{ opacity: 1, scale: 1, rotateY: 0 }}
                exit={{ opacity: 0, scale: 0.9, rotateY: 20 }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-0"
              >
                <ProductScene color={PRODUCTS[active].color} />
              </motion.div>
            </AnimatePresence>
          </ClientOnly>
          <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between glass rounded-2xl px-5 py-3">
            <span className="text-xs tracking-[0.3em] text-muted-foreground">PRODUCT 0{active + 1} / 0{PRODUCTS.length}</span>
            <span className="font-display text-xl">{PRODUCTS[active].name}</span>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- Transformation slider ---------- */
function Transformation() {
  const [p, setP] = useState(50);
  return (
    <section className="relative py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          eyebrow="Before · After"
          title={<>One look, <span className="italic text-gradient">two stories</span>.</>}
          desc="Drag the slider to see the transformation."
        />

        <div className="mt-16 relative rounded-3xl overflow-hidden h-[560px] glass select-none">
          {/* AFTER (top) */}
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(circle at 30% 40%, oklch(0.85 0.12 50), oklch(0.35 0.08 25) 70%), linear-gradient(135deg,#3a2519,#1b110d)",
            }}
          >
            <div className="absolute inset-0 grid place-items-center">
              <div className="text-center">
                <div className="text-xs tracking-[0.3em] text-foreground/80">AFTER</div>
                <div className="font-display text-7xl mt-3 italic">Glow</div>

              </div>
            </div>
          </div>
          {/* BEFORE (clipped) */}
          <div
            className="absolute inset-0"
            style={{
              clipPath: `inset(0 ${100 - p}% 0 0)`,
              background:
                "linear-gradient(135deg,#1a1a1a,#2a2a2a), radial-gradient(circle at 70% 50%, #444, #111 70%)",
            }}
          >
            <div className="absolute inset-0 grid place-items-center">
              <div className="text-center">
                <div className="text-xs tracking-[0.3em] text-muted-foreground">BEFORE</div>
                <div className="font-display text-7xl mt-3 text-muted-foreground">Start</div>

              </div>
            </div>
          </div>
          {/* handle */}
          <div
            className="absolute top-0 bottom-0 w-px bg-primary shadow-glow"
            style={{ left: `${p}%` }}
          >
            <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 h-14 w-14 rounded-full bg-primary text-primary-foreground grid place-items-center font-bold">
              ⇄
            </div>
          </div>
          <input
            type="range"
            min={0}
            max={100}
            value={p}
            onChange={(e) => setP(Number(e.target.value))}
            className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize"
          />
        </div>
      </div>
    </section>
  );
}

/* ---------- Gallery ---------- */
function Gallery() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const x = useTransform(scrollYProgress, [0, 1], ["5%", "-55%"]);

  const items = [
    { label: "Bridal 01", hue: "#d4a48a" },
    { label: "Sangeet 02", hue: "#c98a78" },
    { label: "Haldi 03", hue: "#e6b8a8" },
    { label: "Henna 04", hue: "#a87a68" },
    { label: "Reception 05", hue: "#f0d4c2" },
    { label: "Editorial 06", hue: "#cfa491" },
  ];


  return (
    <section id="gallery" ref={ref} className="relative h-[260vh]">
      <div className="sticky top-0 h-screen flex flex-col justify-center overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 mb-12">
          <SectionHeader
            eyebrow="Our Gallery"
            title={<>Step inside, <span className="italic text-gradient">the exhibition</span> awaits.</>}
            desc="A moving exhibition — scroll along, the room turns with you."
          />

        </div>
        <motion.div style={{ x }} className="flex gap-6 px-6">
          {items.map((it, i) => (
            <div key={i} className="relative h-[60vh] w-[44vw] shrink-0 rounded-3xl overflow-hidden glass group">
              <div
                className="absolute inset-0 transition-transform duration-700 group-hover:scale-110"
                style={{
                  background: `radial-gradient(circle at 30% 30%, ${it.hue}, transparent 60%), linear-gradient(135deg,#1a1216,#0d0a0c)`,
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between">
                <div>
                  <div className="text-xs tracking-[0.3em] text-primary">0{i + 1}</div>
                  <div className="font-display text-4xl mt-2">{it.label}</div>
                </div>
                <span className="glass rounded-full px-4 py-2 text-xs">View →</span>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

/* ---------- Team ---------- */
const TEAM = [
  { name: "Aanya Sharma", role: "Creative Director", years: 14, color: "#d4a48a" },
  { name: "Vikram Iyer", role: "Master Stylist", years: 11, color: "#c98a78" },
  { name: "Meera Kapoor", role: "Bridal Makeup Artist", years: 9, color: "#e6b8a8" },
  { name: "Rohan Deshmukh", role: "Ayurvedic Therapist", years: 12, color: "#a87a68" },
];


function Team() {
  return (
    <section id="team" className="py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          eyebrow="Our Team"
          title={<>Hands that give <span className="italic text-gradient">shape</span> to light.</>}
          desc="A studio of skilled artists — each with their own unique vision."
        />

        <div className="mt-20 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {TEAM.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.7, delay: i * 0.1 }}
              whileHover={{ y: -8 }}
              className="group relative rounded-3xl glass overflow-hidden h-[440px]"
            >
              <div
                className="absolute inset-0 transition-transform duration-700 group-hover:scale-105"
                style={{
                  background: `radial-gradient(circle at 50% 30%, ${t.color}, transparent 60%), linear-gradient(180deg,#1a1216,#0d0a0c)`,
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/30 to-transparent" />
              <div className="absolute bottom-0 inset-x-0 p-6">
                <div className="text-xs tracking-[0.3em] text-primary">{String(i + 1).padStart(2, "0")}</div>
                <div className="font-display text-2xl mt-2">{t.name}</div>
                <div className="text-sm text-muted-foreground">{t.role}</div>
                <div className="mt-4 flex items-center justify-between text-xs text-muted-foreground">
                  <span>{t.years} years of experience</span>
                  <span className="opacity-0 group-hover:opacity-100 transition text-primary">View →</span>

                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Stats ---------- */
function Counter({ to, suffix = "" }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const start = performance.now();
    const dur = 1800;
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / dur);
      const e = 1 - Math.pow(1 - p, 3);
      setV(Math.round(to * e));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, to]);
  return (
    <span ref={ref}>
      {v}
      {suffix}
    </span>
  );
}

function Stats() {
  const items = [
    { v: 14, s: "+", label: "Years of Experience" },
    { v: 12, s: "K+", label: "Happy Clients" },
    { v: 850, s: "+", label: "Brides Styled" },
    { v: 99, s: "%", label: "Client Return Rate" },
  ];

  return (
    <section className="relative py-24 px-6 border-y border-border/60">
      <div className="max-w-7xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-10">
        {items.map((i, idx) => (
          <motion.div
            key={i.label}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.1 }}
            className="text-center"
          >
            <div className="font-display text-6xl md:text-7xl text-gradient">
              <Counter to={i.v} suffix={i.s} />
            </div>
            <div className="mt-3 text-xs tracking-[0.3em] text-muted-foreground">{i.label}</div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

/* ---------- Booking ---------- */
function Booking() {
  const [step, setStep] = useState(0);
  const [pick, setPick] = useState<{ service?: string; stylist?: string; time?: string }>({});
  const steps = ["Service", "Artist", "Time", "Confirm"];
  return (
    <section id="book" className="relative py-32 px-6">
      <div className="absolute inset-0 bg-aurora opacity-50 pointer-events-none" />
      <div className="relative max-w-5xl mx-auto">
        <SectionHeader
          eyebrow="Booking"
          title={<>Make your <span className="italic text-gradient">appointment</span>.</>}
          desc="Four simple steps. Choose your own pace."
        />

        <div className="mt-16 rounded-3xl glass overflow-hidden">
          <div className="flex items-center justify-between px-8 py-5 border-b border-border/60">
            {steps.map((s, i) => (
              <button
                key={s}
                onClick={() => setStep(i)}
                className="flex items-center gap-3 text-sm"
              >
                <span className={`h-7 w-7 rounded-full grid place-items-center text-xs transition ${
                  step >= i ? "bg-primary text-primary-foreground" : "border border-border text-muted-foreground"
                }`}>
                  {i + 1}
                </span>
                <span className={step === i ? "text-foreground" : "text-muted-foreground"}>{s}</span>
              </button>
            ))}
          </div>
          <div className="p-8 min-h-[340px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={step}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4 }}
              >
                {step === 0 && (
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                    {SERVICES.map((s) => (
                      <button
                        key={s.title}
                        onClick={() => {
                          setPick((p) => ({ ...p, service: s.title }));
                          setStep(1);
                        }}
                        className={`rounded-2xl p-5 text-left border transition ${
                          pick.service === s.title ? "border-primary bg-primary/10" : "border-border/60 hover:border-primary/40"
                        }`}
                      >
                        <div className="font-display text-xl">{s.title}</div>
                        <div className="text-xs text-muted-foreground mt-1">{s.duration}</div>
                      </button>
                    ))}
                  </div>
                )}
                {step === 1 && (
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                    {TEAM.map((t) => (
                      <button
                        key={t.name}
                        onClick={() => {
                          setPick((p) => ({ ...p, stylist: t.name }));
                          setStep(2);
                        }}
                        className={`rounded-2xl p-5 text-left border transition ${
                          pick.stylist === t.name ? "border-primary bg-primary/10" : "border-border/60 hover:border-primary/40"
                        }`}
                      >
                        <div
                          className="h-12 w-12 rounded-full mb-3"
                          style={{ background: `radial-gradient(circle at 30% 30%, ${t.color}, #1a1216)` }}
                        />
                        <div className="font-display text-lg">{t.name}</div>
                        <div className="text-xs text-muted-foreground">{t.role}</div>
                      </button>
                    ))}
                  </div>
                )}
                {step === 2 && (
                  <div className="grid grid-cols-3 md:grid-cols-6 gap-3">
                    {["09:30", "10:45", "12:00", "13:30", "15:00", "16:30", "17:45", "19:00"].map((t) => (
                      <button
                        key={t}
                        onClick={() => {
                          setPick((p) => ({ ...p, time: t }));
                          setStep(3);
                        }}
                        className={`rounded-2xl p-4 border transition ${
                          pick.time === t ? "border-primary bg-primary/10" : "border-border/60 hover:border-primary/40"
                        }`}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                )}
                {step === 3 && (
                  <div className="text-center py-8">
                    <div className="text-xs tracking-[0.3em] text-primary">YOUR BOOKING</div>
                    <div className="font-display text-4xl md:text-5xl mt-4">
                      {pick.service ?? "—"} <span className="text-muted-foreground">with</span>{" "}
                      <span className="italic text-gradient">{pick.stylist ?? "—"}</span>
                    </div>
                    <div className="text-muted-foreground mt-3">{pick.time ?? "—"} · This Friday</div>
                    <button className="mt-10 rounded-full bg-primary text-primary-foreground px-8 py-3 shadow-glow hover:scale-[1.02] transition">
                      Confirm Booking
                    </button>
                  </div>
                )}

              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- Section header ---------- */
function SectionHeader({
  eyebrow,
  title,
  desc,
  align = "center",
}: {
  eyebrow: string;
  title: React.ReactNode;
  desc?: string;
  align?: "center" | "left";
}) {
  return (
    <div className={align === "center" ? "text-center max-w-3xl mx-auto" : "max-w-2xl"}>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-xs tracking-[0.4em] text-primary"
      >
        ◯ {eyebrow.toUpperCase()}
      </motion.div>
      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="font-display text-5xl md:text-7xl leading-[1] mt-6"
      >
        {title}
      </motion.h2>
      {desc && (
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="mt-6 text-muted-foreground"
        >
          {desc}
        </motion.p>
      )}
    </div>
  );
}

/* ---------- Footer ---------- */
function Footer() {
  return (
    <footer className="border-t border-border/60 py-16 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-10">
        <div>
          <div className="font-display text-3xl">RŪPAM</div>
          <div className="text-xs tracking-[0.3em] text-muted-foreground mt-2">DIGITAL BEAUTY STUDIO · 2026</div>
        </div>
        <div>
          <div className="text-xs tracking-[0.3em] text-primary mb-3">VISIT</div>
          <div className="text-sm text-muted-foreground">42, Khan Market<br />New Delhi 110003</div>
        </div>
        <div>
          <div className="text-xs tracking-[0.3em] text-primary mb-3">HOURS</div>
          <div className="text-sm text-muted-foreground">Tue – Sun<br />10:00 – 20:00</div>
        </div>
        <div>
          <div className="text-xs tracking-[0.3em] text-primary mb-3">CONNECT</div>
          <div className="text-sm space-y-1">
            {["Instagram", "WhatsApp", "Pinterest"].map((s) => (
              <a key={s} className="block hover:text-primary transition" href="#">{s}</a>
            ))}
          </div>
        </div>
      </div>
      <div className="mt-12 text-center text-xs text-muted-foreground tracking-[0.3em]">
        A CREATIVE 3D SHOWCASE · BUILT WITH WEBGL, MOTION AND LIGHT
      </div>

    </footer>
  );
}

/* ---------- Page ---------- */
export default function SalonExperience() {
  useLenis();
  return (
    <main className="relative bg-background text-foreground">
      <Nav />
      <Hero />
      <Marquee />
      <Services />
      <Products />
      <Transformation />
      <Gallery />
      <Team />
      <Stats />
      <Booking />
      <Footer />
    </main>
  );
}
