import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import {
  Menu,
  X,
  Moon,
  Sun,
  MessageCircle,
  MapPin,
  Phone,
  Mail,
  Clock,
  Instagram,
  Facebook,
  Linkedin,
  Youtube,
  Star,
  Scissors,
  Sparkles,
  GraduationCap,
  Users,
  Building2,
  Briefcase,
  ArrowRight,
} from "lucide-react";

import logoAsset from "@/assets/logo.png.asset.json";
import studioAsset from "@/assets/studio.png.asset.json";
import graduatesAsset from "@/assets/graduates.png.asset.json";

import { useTheme } from "@/hooks/use-theme";

const logo = logoAsset.url;
const studioImg = studioAsset.url;
const graduatesImg = graduatesAsset.url;

// ── Configuration ────────────────────────────────────────────────────────────
const ADMIN_EMAIL = "pistavrosbegashaw@gmail.com";
const WHATSAPP_NUMBER = "251976769913";
const PHONE_DISPLAY = "+251 9 7676 9913";
const ADDRESS = "Megenagna, Genet Commercial Center, 6th Floor, Office 606/607, Addis Ababa";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Fashtex Fashion Design School — Addis Ababa, Ethiopia" },
      {
        name: "description",
        content:
          "Nationally accredited Level 2 training in Fashion Design and Fashion Styling. Learn from working designers in Addis Ababa.",
      },
      { property: "og:title", content: "Fashtex Fashion Design School" },
      {
        property: "og:description",
        content:
          "Nationally accredited Level 2 training in Fashion Design and Fashion Styling, Addis Ababa.",
      },
      { property: "og:image", content: graduatesAsset.url },
      { property: "og:url", content: "/" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: HomePage,
});

const NAV = [
  { label: "Home", id: "home" },
  { label: "About", id: "about" },
  { label: "Programs", id: "programs" },
  { label: "Testimonials", id: "testimonials" },
  { label: "Contact", id: "contact" },
];

function scrollTo(id: string) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
}

function Navbar() {
  const { theme, toggle } = useTheme();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const onNav = (id: string) => {
    setOpen(false);
    setTimeout(() => scrollTo(id), 50);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-background/90 backdrop-blur-md border-b border-border"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 md:py-5">
        <button onClick={() => onNav("home")} className="flex items-center gap-3">
          <img src={logo} alt="Fashtex Fashion Design School logo" className="h-10 w-auto md:h-12 object-contain bg-white rounded px-2 py-1" />
          <span className="hidden sm:block text-base md:text-lg font-display tracking-[0.2em] uppercase">
            Fashtex
          </span>
        </button>

        <nav className="hidden lg:flex items-center gap-8">
          {NAV.map((item) => (
            <button
              key={item.id}
              onClick={() => onNav(item.id)}
              className="text-xs uppercase tracking-[0.2em] text-foreground/80 hover:text-gold transition-colors"
            >
              {item.label}
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <button
            onClick={toggle}
            aria-label="Toggle theme"
            className="rounded-full border border-border p-2 hover:border-gold transition-colors"
          >
            {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
          <button
            onClick={() => onNav("contact")}
            className="hidden md:inline-block border border-gold bg-gold px-5 py-2.5 text-[11px] uppercase tracking-[0.25em] text-gold-foreground hover:bg-transparent hover:text-gold transition-colors"
          >
            Apply Now
          </button>
          <button
            onClick={() => setOpen(!open)}
            className="lg:hidden rounded-full border border-border p-2"
            aria-label="Menu"
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      <div
        className={`lg:hidden overflow-hidden bg-background/95 backdrop-blur-md border-b border-border transition-[max-height] duration-500 ${
          open ? "max-h-96" : "max-h-0"
        }`}
      >
        <nav className="flex flex-col px-6 py-6 gap-5">
          {NAV.map((item) => (
            <button
              key={item.id}
              onClick={() => onNav(item.id)}
              className="text-left text-sm uppercase tracking-[0.2em] hover:text-gold transition-colors"
            >
              {item.label}
            </button>
          ))}
          <button
            onClick={() => onNav("contact")}
            className="mt-2 border border-gold bg-gold px-5 py-3 text-xs uppercase tracking-[0.25em] text-gold-foreground"
          >
            Apply Now
          </button>
        </nav>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden">
      <img
        src={graduatesImg}
        alt="Fashtex graduates at their graduation ceremony"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-black/65" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-black/60" />

      <div className="relative mx-auto max-w-5xl px-6 text-center text-white py-32 md:py-40">
        <p className="fade-up text-[11px] uppercase tracking-[0.4em] text-gold">
          <span className="gold-rule mr-4 align-middle" />
          Addis Ababa · Fashtex
          <span className="gold-rule ml-4 align-middle" />
        </p>
        <h1 className="fade-up mt-8 font-display text-4xl sm:text-6xl md:text-7xl leading-[1.05]" style={{ animationDelay: "0.15s" }}>
          Shape Your Style.<br />
          <span className="italic text-gold">Build Your Career.</span>
        </h1>
        <p className="fade-up mt-8 text-base md:text-lg text-white/80 max-w-2xl mx-auto font-light" style={{ animationDelay: "0.3s" }}>
          Ethiopia's premier Fashion Design and Styling school — nationally accredited at Level 2, taught by working designers.
        </p>
        <div className="fade-up mt-10 flex flex-col sm:flex-row items-center justify-center gap-4" style={{ animationDelay: "0.45s" }}>
          <button
            onClick={() => scrollTo("programs")}
            className="w-full sm:w-auto border border-white/40 px-8 py-4 text-xs uppercase tracking-[0.3em] hover:bg-white hover:text-black transition-colors"
          >
            Explore Programs
          </button>
          <button
            onClick={() => scrollTo("contact")}
            className="w-full sm:w-auto border border-gold bg-gold px-8 py-4 text-xs uppercase tracking-[0.3em] text-gold-foreground hover:bg-transparent hover:text-gold transition-colors"
          >
            Apply Now
          </button>
        </div>
      </div>
    </section>
  );
}

function SectionTitle({ kicker, title }: { kicker: string; title: React.ReactNode }) {
  return (
    <div className="text-center mb-16">
      <p className="text-[11px] uppercase tracking-[0.4em] text-gold">
        <span className="gold-rule mr-4 align-middle" />
        {kicker}
        <span className="gold-rule ml-4 align-middle" />
      </p>
      <h2 className="mt-6 font-display text-3xl md:text-5xl">{title}</h2>
    </div>
  );
}

function About() {
  const highlights = [
    { icon: GraduationCap, title: "Expert Instructors", text: "Working designers and stylists who teach what the industry actually does." },
    { icon: Building2, title: "Real Studio", text: "A fully equipped workshop with industrial sewing machines and a styling space." },
    { icon: Users, title: "Industry Network", text: "Connections to Ethiopian designers, brands, and photoshoot crews." },
  ];

  return (
    <section id="about" className="py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 grid md:grid-cols-2 gap-12 lg:gap-20 items-center">
        <div>
          <p className="text-[11px] uppercase tracking-[0.4em] text-gold">
            <span className="gold-rule mr-4 align-middle" />
            About Fashtex
          </p>
          <h2 className="mt-6 font-display text-3xl md:text-5xl leading-tight">
            A school built for Ethiopian talent, <span className="italic text-gold">on a global stage.</span>
          </h2>
          <p className="mt-6 text-muted-foreground leading-relaxed">
            Fashtex Fashion Design School was founded in Addis Ababa to give the next generation of Ethiopian designers and stylists serious, hands-on training. Our programs are accredited at <span className="text-foreground">National Level 2</span>, so the certificate you earn is recognised across the country.
          </p>
          <p className="mt-4 text-muted-foreground leading-relaxed">
            We keep classes small, the studio open late, and the curriculum tied to real work — from the first sketch to the final fitting.
          </p>

          <div className="mt-10 grid sm:grid-cols-3 gap-6">
            {highlights.map((h) => (
              <div key={h.title} className="border-t border-gold/40 pt-5">
                <h.icon className="h-5 w-5 text-gold" />
                <h3 className="mt-3 font-display text-lg">{h.title}</h3>
                <p className="mt-2 text-xs text-muted-foreground leading-relaxed">{h.text}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="relative">
          <img
            src={studioImg}
            alt="Fashtex training studio with industrial sewing machines"
            loading="lazy"
            className="w-full h-[520px] md:h-[640px] object-cover"
          />
          <div className="absolute -bottom-6 -left-6 hidden md:block border border-gold bg-background px-6 py-4">
            <p className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground">National</p>
            <p className="font-display text-2xl text-gold">Level 2 Accredited</p>
          </div>
        </div>
      </div>
    </section>
  );
}

function Programs() {
  const items = [
    {
      icon: Scissors,
      title: "Level 1",
      duration: "1 Month",
      schedule: "Full day",
      text: "Intensive foundation in garment sewing — machine handling, basic stitches, and your first finished pieces.",
    },
    {
      icon: Scissors,
      title: "Level 2",
      duration: "2 Months",
      schedule: "Half day",
      text: "Pattern reading, measurement, cutting and construction of everyday garments at a steady pace.",
    },
    {
      icon: Scissors,
      title: "Level 3",
      duration: "3 Months",
      schedule: "3 days / week · Half day",
      text: "Advanced techniques, finishing, and production-ready work — ideal alongside school or another job.",
    },
    {
      icon: Sparkles,
      title: "Extended Program",
      duration: "6 Months",
      schedule: "Flexible schedule",
      text: "A deeper track combining design, pattern making and full garment construction across multiple styles.",
    },
    {
      icon: GraduationCap,
      title: "Advanced Program",
      duration: "1 Year",
      schedule: "Flexible schedule",
      text: "Our most complete training — design, styling, tailoring and a graduation collection ready for the industry.",
    },
  ];

  return (
    <section id="programs" className="py-24 md:py-32 bg-secondary/40">
      <div className="mx-auto max-w-7xl px-6">
        <SectionTitle kicker="Garment Sewing Training" title={<>Get a profession that <span className="italic text-gold">gets you hired.</span></>} />

        <p className="text-center text-muted-foreground max-w-2xl mx-auto -mt-8 mb-14">
          Choose the schedule that fits your life. All programs are taught at our Megenagna studio and lead to a Fashtex certificate.
        </p>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {items.map((p) => (
            <div
              key={p.title}
              className="group relative bg-card border border-border hover:border-gold transition-all duration-500 p-8"
            >
              <p.icon className="h-7 w-7 text-gold" />
              <p className="mt-5 text-[10px] uppercase tracking-[0.3em] text-muted-foreground">{p.duration}</p>
              <h3 className="mt-2 font-display text-2xl">{p.title}</h3>
              <p className="mt-1 text-xs uppercase tracking-[0.2em] text-gold/80">{p.schedule}</p>
              <p className="mt-4 text-sm text-muted-foreground leading-relaxed">{p.text}</p>
              <button
                onClick={() => scrollTo("contact")}
                className="mt-6 inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-gold border-b border-gold/40 pb-1 hover:gap-3 transition-all"
              >
                Register <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function WhyChoose() {
  const items = [
    { icon: GraduationCap, title: "World-Class Instructors", text: "Designers who work in the industry, not just teach it." },
    { icon: Scissors, title: "Hands-On Studio Training", text: "More time at the table and machine than in lectures." },
    { icon: Users, title: "Industry Connections", text: "Internships and collaborations with local brands." },
    { icon: Briefcase, title: "Job Placement Support", text: "Portfolio reviews and introductions when you graduate." },
  ];

  return (
    <section className="py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <SectionTitle kicker="Why Fashtex" title={<>Reasons students <span className="italic text-gold">choose us.</span></>} />
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-px bg-border max-w-6xl mx-auto">
          {items.map((it) => (
            <div key={it.title} className="bg-background p-8 hover:bg-secondary/40 transition-colors">
              <it.icon className="h-7 w-7 text-gold" />
              <h3 className="mt-5 font-display text-xl">{it.title}</h3>
              <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{it.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Testimonials() {
  const reviews = [
    {
      name: "Hanna Tesfaye",
      role: "Fashion Design, Class of 2025",
      text: "Fashtex didn't just teach me how to sew. They taught me how to build a collection from idea to runway. I left with a portfolio and three job offers.",
    },
    {
      name: "Yonas Alemu",
      role: "Fashion Styling Graduate",
      text: "The styling program gave me real shoots, real clients, real feedback. My instructors are still people I call before every big project.",
    },
    {
      name: "Selam Bekele",
      role: "Fashion Design Graduate",
      text: "Small classes, late nights in the studio, and teachers who actually work in the industry. The certificate is recognised everywhere I've applied.",
    },
  ];

  return (
    <section id="testimonials" className="py-24 md:py-32 bg-secondary/40">
      <div className="mx-auto max-w-7xl px-6">
        <SectionTitle kicker="Testimonials" title={<>Words from <span className="italic text-gold">our graduates.</span></>} />
        <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {reviews.map((r) => (
            <figure key={r.name} className="bg-card border border-border p-8 flex flex-col">
              <div className="flex gap-1 text-gold mb-5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-current" />
                ))}
              </div>
              <blockquote className="font-display text-lg leading-relaxed flex-1">
                "{r.text}"
              </blockquote>
              <figcaption className="mt-6 pt-6 border-t border-border">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-full bg-gold/20 border border-gold flex items-center justify-center text-gold text-sm font-display">
                    {r.name.split(" ").map((n) => n[0]).join("")}
                  </div>
                  <div>
                    <p className="text-sm font-medium">{r.name}</p>
                    <p className="text-xs text-muted-foreground">{r.role}</p>
                  </div>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

function Admission() {
  const points = [
    "Open to all ages and backgrounds",
    "No prior experience required",
    "Ethiopian and international students welcome",
    "Rolling admissions — apply any time",
  ];

  return (
    <section className="py-24 md:py-32">
      <div className="mx-auto max-w-4xl px-6 text-center">
        <p className="text-[11px] uppercase tracking-[0.4em] text-gold">
          <span className="gold-rule mr-4 align-middle" />
          Admissions
          <span className="gold-rule ml-4 align-middle" />
        </p>
        <h2 className="mt-6 font-display text-3xl md:text-5xl">
          Start your fashion journey <span className="italic text-gold">today.</span>
        </h2>
        <p className="mt-6 text-muted-foreground max-w-xl mx-auto">
          We accept new students all year. If you have the drive, we have a seat for you.
        </p>
        <ul className="mt-10 grid sm:grid-cols-2 gap-3 max-w-xl mx-auto text-left">
          {points.map((p) => (
            <li key={p} className="flex items-start gap-3 text-sm">
              <span className="mt-1.5 inline-block h-1.5 w-1.5 rounded-full bg-gold flex-shrink-0" />
              <span className="text-muted-foreground">{p}</span>
            </li>
          ))}
        </ul>
        <button
          onClick={() => scrollTo("contact")}
          className="mt-10 border border-gold bg-gold px-8 py-4 text-xs uppercase tracking-[0.3em] text-gold-foreground hover:bg-transparent hover:text-gold transition-colors"
        >
          Apply Now
        </button>
      </div>
    </section>
  );
}

function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    program: "Level 1 — 1 Month (Full day)",
    message: "",
  });
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [error, setError] = useState<string | null>(null);

  const update = (k: keyof typeof form) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
      setForm({ ...form, [k]: e.target.value });

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (form.name.trim().length < 2) return setError("Please enter your full name.");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim()))
      return setError("Please enter a valid email.");
    if (form.message.trim().length < 5) return setError("Please write a short message.");

    setStatus("sending");

    try {
      const res = await fetch(`https://formsubmit.co/ajax/${ADMIN_EMAIL}`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          phone: form.phone || "—",
          program: form.program,
          message: form.message,
          _subject: `New Fashtex Application — ${form.program} (${form.name})`,
          _template: "table",
          _captcha: "false",
        }),
      });

      const data = await res.json().catch(() => ({}));
      if (res.ok && (data.success === "true" || data.success === true)) {
        setStatus("sent");
        setForm({ name: "", email: "", phone: "", program: "Level 1 — 1 Month (Full day)", message: "" });
      } else {
        setStatus("error");
        setError("Could not send right now. Please WhatsApp or call us instead.");
      }
    } catch {
      setStatus("error");
      setError("Network error. Please WhatsApp or call us instead.");
    }
  };

  return (
    <section id="contact" className="py-24 md:py-32 bg-secondary/40">
      <div className="mx-auto max-w-7xl px-6">
        <SectionTitle kicker="Contact" title={<>Get in <span className="italic text-gold">touch.</span></>} />

        <div className="grid lg:grid-cols-5 gap-10 max-w-6xl mx-auto">
          <form onSubmit={onSubmit} className="lg:col-span-3 bg-card border border-border p-8 md:p-10 space-y-5">
            <div className="grid sm:grid-cols-2 gap-5">
              <Field label="Full Name">
                <input required value={form.name} onChange={update("name")} maxLength={100} className={inputCls} />
              </Field>
              <Field label="Email">
                <input required type="email" value={form.email} onChange={update("email")} maxLength={255} className={inputCls} />
              </Field>
            </div>
            <div className="grid sm:grid-cols-2 gap-5">
              <Field label="Phone">
                <input value={form.phone} onChange={update("phone")} maxLength={30} className={inputCls} />
              </Field>
              <Field label="Program of Interest">
                <select value={form.program} onChange={update("program")} className={inputCls}>
                  <option>Level 1 — 1 Month (Full day)</option>
                  <option>Level 2 — 2 Months (Half day)</option>
                  <option>Level 3 — 3 Months (3 days/week)</option>
                  <option>Extended Program — 6 Months</option>
                  <option>Advanced Program — 1 Year</option>
                </select>
              </Field>
            </div>
            <Field label="Message">
              <textarea required value={form.message} onChange={update("message")} rows={5} maxLength={1000} className={inputCls + " resize-none"} />
            </Field>

            {error && <p className="text-sm text-destructive">{error}</p>}
            {status === "sent" && (
              <p className="text-sm text-gold">
                Thank you — your application has been sent. We'll be in touch shortly.
              </p>
            )}

            <button
              type="submit"
              disabled={status === "sending"}
              className="w-full sm:w-auto border border-gold bg-gold px-8 py-4 text-xs uppercase tracking-[0.3em] text-gold-foreground hover:bg-transparent hover:text-gold transition-colors disabled:opacity-60"
            >
              {status === "sending" ? "Sending…" : "Submit Application"}
            </button>
          </form>

          <aside className="lg:col-span-2 space-y-6">
            <div className="bg-card border border-border p-8 space-y-5">
              <InfoRow icon={MapPin} label="Address" value={ADDRESS} />
              <InfoRow icon={Phone} label="Phone" value={PHONE_DISPLAY} href={`tel:+${WHATSAPP_NUMBER}`} />
              <InfoRow icon={Mail} label="Email" value={ADMIN_EMAIL} href={`mailto:${ADMIN_EMAIL}`} />
              <InfoRow icon={Clock} label="Hours" value="Mon – Sat, 8AM – 6PM" />
            </div>

            <div className="border border-border overflow-hidden h-64">
              <iframe
                title="Fashtex on Google Maps"
                src="https://www.google.com/maps?q=Addis+Ababa,+Ethiopia&output=embed"
                className="w-full h-full grayscale-[40%]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}

const inputCls =
  "w-full bg-input/40 border border-border focus:border-gold focus:outline-none px-4 py-3 text-sm transition-colors";

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="block text-[10px] uppercase tracking-[0.25em] text-muted-foreground mb-2">{label}</span>
      {children}
    </label>
  );
}

function InfoRow({ icon: Icon, label, value, href }: { icon: typeof MapPin; label: string; value: string; href?: string }) {
  const inner = (
    <div className="flex items-start gap-4">
      <Icon className="h-5 w-5 text-gold mt-0.5 flex-shrink-0" />
      <div>
        <p className="text-[10px] uppercase tracking-[0.25em] text-muted-foreground">{label}</p>
        <p className="mt-1 text-sm break-all">{value}</p>
      </div>
    </div>
  );
  return href ? <a href={href} className="block hover:text-gold transition-colors">{inner}</a> : inner;
}

function Footer() {
  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid md:grid-cols-3 gap-10">
          <div>
            <div className="flex items-center gap-3">
              <img src={logo} alt="" className="h-10 w-auto object-contain bg-white rounded px-2 py-1" />
              <span className="font-display tracking-[0.2em] uppercase">Fashtex</span>
            </div>
            <p className="mt-4 text-sm text-muted-foreground italic font-display">
              Empowering Ethiopian Fashion.
            </p>
          </div>

          <div>
            <p className="text-[10px] uppercase tracking-[0.3em] text-gold mb-4">Quick Links</p>
            <ul className="space-y-2 text-sm">
              {NAV.map((n) => (
                <li key={n.id}>
                  <button onClick={() => scrollTo(n.id)} className="text-muted-foreground hover:text-gold transition-colors">
                    {n.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-[10px] uppercase tracking-[0.3em] text-gold mb-4">Follow</p>
            <div className="flex gap-3">
              {[Instagram, Facebook, Linkedin, Youtube].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  aria-label="social"
                  className="border border-border p-2.5 hover:border-gold hover:text-gold transition-colors"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
            <p className="mt-6 text-sm text-muted-foreground">{ADDRESS}</p>
            <p className="text-sm text-muted-foreground">{PHONE_DISPLAY}</p>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-border text-center text-xs text-muted-foreground">
          © {new Date().getFullYear()} Fashtex Fashion Design School. All Rights Reserved.
        </div>
      </div>
    </footer>
  );
}

function FloatingActions() {
  return (
    <a
      href={`https://wa.me/${WHATSAPP_NUMBER}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="WhatsApp"
      className="fixed bottom-6 right-6 z-40 bg-[#25D366] text-white rounded-full p-4 shadow-lg hover:scale-110 transition-transform"
    >
      <MessageCircle className="h-6 w-6" />
    </a>
  );
}

function HomePage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Programs />
        <WhyChoose />
        <Testimonials />
        <Admission />
        <Contact />
      </main>
      <Footer />
      <FloatingActions />
    </div>
  );
}
