/*
 * Design: Modern Field & Forest — Contemporary Organic Minimalism
 * Colors: Forest green primary (#1a3a2a equiv), gold accent, cream background
 * Fonts: Fraunces (headings) + DM Sans (body)
 * Layout: Full-bleed hero, diagonal section breaks, asymmetric service grid
 */

import { useEffect, useRef, useState } from "react";
import {
  Scissors,
  Layers,
  Leaf,
  Truck,
  Shovel,
  Phone,
  Star,
  CheckCircle2,
  ChevronDown,
  MapPin,
  Clock,
  Shield,
  ThumbsUp,
  Menu,
  X,
} from "lucide-react";

// ─── Image CDN URLs ───────────────────────────────────────────────────────────
const HERO_IMG =
  "https://d2xsxph8kpxj0f.cloudfront.net/310519663500029313/4Bp6YT8WwJXdY4RrcLYShU/hero-lawn-CAByvR82b9pBVDizff3gp4.webp";
const MOWING_IMG =
  "https://d2xsxph8kpxj0f.cloudfront.net/310519663500029313/4Bp6YT8WwJXdY4RrcLYShU/lawn-mowing-aKHomsgNCBq2yyjAygKQAK.webp";
const MULCHING_IMG =
  "https://d2xsxph8kpxj0f.cloudfront.net/310519663500029313/4Bp6YT8WwJXdY4RrcLYShU/mulching-service-eAZ3VxMi64NxXKxWdNxMBP.webp";
const SHRUB_IMG =
  "https://d2xsxph8kpxj0f.cloudfront.net/310519663500029313/4Bp6YT8WwJXdY4RrcLYShU/shrub-trimming-gtQTszRsVkKPGDN3w4Bcwc.webp";
const BACKHOE_IMG =
  "https://d2xsxph8kpxj0f.cloudfront.net/310519663500029313/4Bp6YT8WwJXdY4RrcLYShU/backhoe-service-6FdueLPFb4c6TJWd9jHCew.webp";

// ─── Scroll Reveal Hook ───────────────────────────────────────────────────────
function useScrollReveal() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        });
      },
      { threshold: 0.12 }
    );
    document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
}

// ─── Nav Component ────────────────────────────────────────────────────────────
function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close menu on link click
  const handleLinkClick = () => setMenuOpen(false);

  const navLinks = [
    { label: "Services", href: "#services" },
    { label: "Why Us", href: "#why-us" },
    { label: "About", href: "#about" },
    { label: "Reviews", href: "#reviews" },
    { label: "FAQ", href: "#faq" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "nav-scrolled" : "bg-transparent"
      }`}
    >
      <div className="container mx-auto flex items-center justify-between py-3 md:py-4">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2 group flex-shrink-0">
          <div className="w-10 h-10 rounded-full bg-[oklch(0.72_0.14_85)] flex items-center justify-center shadow-md">
            <Leaf className="w-5 h-5 text-[oklch(0.18_0.07_145)]" />
          </div>
          <div className="leading-tight hidden sm:block">
            <span
              className="block text-white font-bold text-sm tracking-wide"
              style={{ fontFamily: "Fraunces, serif" }}
            >
              No More Weeds
            </span>
            <span className="block text-[oklch(0.85_0.10_85)] text-xs tracking-widest uppercase">
              Landscaping
            </span>
          </div>
        </a>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-6 lg:gap-8">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-white/85 hover:text-[oklch(0.85_0.10_85)] text-sm font-medium transition-colors duration-200 tracking-wide"
            >
              {link.label}
            </a>
          ))}
          <a
            href="tel:xxxxxxxxxx"
            className="btn-shimmer flex items-center gap-2 bg-[oklch(0.72_0.14_85)] text-[oklch(0.15_0.01_145)] px-5 py-2.5 rounded-full text-sm font-semibold hover:bg-[oklch(0.78_0.14_85)] transition-colors duration-200 shadow-md"
          >
            <Phone className="w-4 h-4" />
            Call Now
          </a>
        </div>

        {/* Mobile Menu Toggle - Larger touch target */}
        <button
          className="md:hidden text-white p-2.5 -mr-2.5 touch-target"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu - Full screen overlay */}
      {menuOpen && (
        <div className="md:hidden fixed inset-0 top-[60px] bg-[oklch(0.18_0.07_145)] border-t border-white/10 flex flex-col overflow-y-auto">
          <div className="px-5 py-6 flex flex-col gap-3">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-white/85 hover:text-[oklch(0.85_0.10_85)] text-base font-medium py-3 px-3 rounded-lg hover:bg-white/5 transition-colors duration-150 touch-target"
                onClick={handleLinkClick}
              >
                {link.label}
              </a>
            ))}
            <div className="border-t border-white/10 pt-4 mt-2">
              <a
                href="tel:xxxxxxxxxx"
                className="flex items-center justify-center gap-2 bg-[oklch(0.72_0.14_85)] text-[oklch(0.15_0.01_145)] px-6 py-4 rounded-full text-sm font-semibold hover:bg-[oklch(0.78_0.14_85)] transition-colors duration-200 touch-target"
                onClick={handleLinkClick}
              >
                <Phone className="w-5 h-5" />
                Call Now: (xxx) xxx-xxxx
              </a>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}

// ─── Hero Section ─────────────────────────────────────────────────────────────
function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-start overflow-hidden"
    >
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src={HERO_IMG}
          alt="Beautifully landscaped home in Pottstown PA"
          className="w-full h-full object-cover object-center"
          loading="eager"
        />
        {/* Dark gradient overlay — stronger on mobile for text legibility */}
        <div className="absolute inset-0 bg-gradient-to-r from-[oklch(0.10_0.06_145/0.92)] md:from-[oklch(0.10_0.06_145/0.88)] via-[oklch(0.12_0.06_145/0.70)] md:via-[oklch(0.12_0.06_145/0.65)] to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[oklch(0.10_0.06_145/0.70)] md:from-[oklch(0.10_0.06_145/0.60)] via-transparent to-transparent" />
      </div>

      {/* Content */}
      <div className="relative container mx-auto pt-24 pb-20 md:pt-28 md:pb-24 lg:pt-36 lg:pb-32">
        <div className="max-w-2xl">
          {/* Badge */}
          <div className="animate-fade-up inline-flex items-center gap-2 bg-[oklch(0.72_0.14_85/0.15)] border border-[oklch(0.72_0.14_85/0.4)] text-[oklch(0.85_0.10_85)] px-3.5 py-2 md:px-4 md:py-1.5 rounded-full text-xs md:text-sm font-medium mb-4 md:mb-6 backdrop-blur-sm">
            <MapPin className="w-3.5 h-3.5 flex-shrink-0" />
            <span>Serving Pottstown, PA &amp; Surrounding Areas</span>
          </div>

          {/* Headline */}
          <h1
            className="animate-fade-up-delay-1 text-white font-bold leading-tight mb-4 md:mb-5"
            style={{
              fontFamily: "Fraunces, serif",
              fontSize: "clamp(1.875rem, 6vw, 4.2rem)",
              lineHeight: "1.15",
            }}
          >
            Your Yard Deserves{" "}
            <span className="italic text-[oklch(0.85_0.10_85)]">
              Better.
            </span>
            <br />
            We Make It Happen.
          </h1>

          {/* Subheadline */}
          <p className="animate-fade-up-delay-2 text-white/80 text-base md:text-lg lg:text-xl leading-relaxed mb-6 md:mb-8 max-w-xl">
            Professional lawn mowing, mulching, shrub trimming, backhoe &amp;
            dump trailer services — done right, on time, at a fair price.
            Pottstown's 5-star landscaping team.
          </p>

          {/* Star Rating */}
          <div className="animate-fade-up-delay-2 flex items-center gap-2 mb-6 md:mb-8 flex-wrap">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className="w-4 h-4 md:w-5 md:h-5 fill-[oklch(0.72_0.14_85)] text-[oklch(0.72_0.14_85)]"
                />
              ))}
            </div>
            <span className="text-white/80 text-xs md:text-sm font-medium">
              5.0 Stars — Google Verified Reviews
            </span>
          </div>

          {/* CTA Buttons - Larger touch targets on mobile */}
          <div className="animate-fade-up-delay-3 flex flex-col gap-3 md:gap-4">
            <a
              href="tel:xxxxxxxxxx"
              className="btn-shimmer touch-target inline-flex items-center justify-center gap-2.5 bg-[oklch(0.72_0.14_85)] text-[oklch(0.15_0.01_145)] px-6 md:px-8 py-4 md:py-4 rounded-full text-base md:text-base font-bold hover:bg-[oklch(0.78_0.14_85)] active:scale-95 transition-all duration-200 shadow-xl hover:shadow-2xl hover:-translate-y-0.5"
            >
              <Phone className="w-5 h-5" />
              Call for a Free Quote
            </a>
            <a
              href="#services"
              className="touch-target inline-flex items-center justify-center gap-2 border-2 border-white/40 text-white px-6 md:px-8 py-4 md:py-4 rounded-full text-base font-semibold hover:bg-white/10 hover:border-white/70 active:scale-95 transition-all duration-200"
            >
              View Our Services
              <ChevronDown className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>

      {/* Scroll indicator - hidden on small mobile */}
      <div className="absolute bottom-6 md:bottom-8 left-1/2 -translate-x-1/2 animate-bounce hidden sm:block">
        <ChevronDown className="w-6 h-6 text-white/50" />
      </div>
    </section>
  );
}

// ─── Stats Bar ────────────────────────────────────────────────────────────────
function StatsBar() {
  const stats = [
    { value: "5.0★", label: "Google Rating" },
    { value: "6+", label: "Verified Reviews" },
    { value: "5", label: "Services Offered" },
    { value: "100%", label: "Satisfaction Goal" },
  ];

  return (
    <div className="bg-[oklch(0.28_0.09_145)] py-6">
      <div className="container mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {stats.map((s) => (
            <div key={s.label} className="reveal">
              <div
                className="text-[oklch(0.85_0.10_85)] text-2xl font-bold mb-0.5"
                style={{ fontFamily: "Fraunces, serif" }}
              >
                {s.value}
              </div>
              <div className="text-white/65 text-xs uppercase tracking-widest font-medium">
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── Services Section ─────────────────────────────────────────────────────────
function Services() {
  const services = [
    {
      icon: <Scissors className="w-7 h-7" />,
      title: "Lawn Mowing",
      desc: "Crisp, clean cuts every time. We use professional-grade commercial mowers to deliver perfectly striped, evenly trimmed lawns that boost your home's curb appeal all season long. Regular or one-time service available.",
      img: MOWING_IMG,
      alt: "Professional lawn mowing service in Pottstown PA",
    },
    {
      icon: <Layers className="w-7 h-7" />,
      title: "Mulching",
      desc: "Fresh mulch transforms your garden beds — suppressing weeds, retaining moisture, and giving your landscape a polished, finished look. We handle delivery, spreading, and clean edging for a result that lasts.",
      img: MULCHING_IMG,
      alt: "Mulching service for garden beds in Pottstown PA",
    },
    {
      icon: <Leaf className="w-7 h-7" />,
      title: "Shrub Trimming",
      desc: "Overgrown shrubs drag down your entire property's appearance. Our precision trimming and shaping services keep your hedges, bushes, and ornamental shrubs looking neat, healthy, and well-defined year-round.",
      img: SHRUB_IMG,
      alt: "Shrub and hedge trimming service Pottstown PA",
    },
    {
      icon: <Shovel className="w-7 h-7" />,
      title: "Backhoe Services",
      desc: "From grading and excavation to drainage work and landscape prep, our backhoe services tackle the heavy-duty projects that hand tools simply can't. Ideal for new landscape installations, pond digging, and site clearing.",
      img: BACKHOE_IMG,
      alt: "Backhoe excavation landscaping service Pottstown PA",
    },
    {
      icon: <Truck className="w-7 h-7" />,
      title: "Dump Trailer Services",
      desc: "Debris, brush, leaves, soil — we haul it all away. Our dump trailer service is perfect for large cleanups, renovation projects, and seasonal yard clearing. One call and the mess disappears.",
      img: null,
      alt: "Dump trailer debris removal service Pottstown PA",
    },
  ];

  return (
    <section id="services" className="py-20 md:py-28 bg-[oklch(0.98_0.008_90)]">
      <div className="container mx-auto">
        {/* Section Header */}
        <div className="text-center mb-10 md:mb-14 reveal">
          <p className="text-[oklch(0.42_0.10_145)] text-xs md:text-sm font-semibold uppercase tracking-widest mb-2 md:mb-3">
            What We Do
          </p>
          <h2
            className="heading-accent-center text-[oklch(0.18_0.07_145)] text-3xl md:text-4xl lg:text-5xl font-bold mb-3 md:mb-4"
            style={{ fontFamily: "Fraunces, serif" }}
          >
            Our Services
          </h2>
          <p className="text-[oklch(0.40_0.04_145)] text-base md:text-lg max-w-2xl mx-auto mt-4 md:mt-6">
            From routine lawn maintenance to heavy equipment work, No More Weeds
            Landscaping handles every aspect of your outdoor space in Pottstown
            and the surrounding communities.
          </p>
        </div>

        {/* Services Grid — 2 large + 3 below */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 md:gap-7 mb-5 md:mb-7">
          {services.slice(0, 2).map((svc, i) => (
            <ServiceCard key={svc.title} svc={svc} delay={i * 0.1} large />
          ))}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-7">
          {services.slice(2).map((svc, i) => (
            <ServiceCard key={svc.title} svc={svc} delay={(i + 2) * 0.1} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ServiceCard({
  svc,
  delay,
  large = false,
}: {
  svc: {
    icon: React.ReactNode;
    title: string;
    desc: string;
    img: string | null;
    alt: string;
  };
  delay: number;
  large?: boolean;
}) {
  return (
    <div
      className="service-card reveal bg-white rounded-2xl overflow-hidden shadow-sm border border-[oklch(0.90_0.015_145)] flex flex-col h-full"
      style={{ transitionDelay: `${delay}s` }}
    >
      {svc.img && (
        <div className={`overflow-hidden ${large ? "h-48 md:h-56" : "h-40 md:h-44"}`}>
          <img
            src={svc.img}
            alt={svc.alt}
            className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
            loading="lazy"
          />
        </div>
      )}
      {!svc.img && (
        <div className={`${large ? "h-48 md:h-56" : "h-40 md:h-44"} bg-gradient-to-br from-[oklch(0.28_0.09_145)] to-[oklch(0.18_0.07_145)] flex items-center justify-center`}>
          <Truck className="w-14 md:w-16 h-14 md:h-16 text-[oklch(0.72_0.14_85/0.6)]" />
        </div>
      )}
      <div className="p-5 md:p-6 flex-1 flex flex-col">
        <div className="flex items-start gap-3 mb-3">
          <div className="w-10 h-10 rounded-xl bg-[oklch(0.94_0.015_145)] flex items-center justify-center text-[oklch(0.28_0.09_145)] flex-shrink-0">
            {svc.icon}
          </div>
          <h3
            className="text-[oklch(0.18_0.07_145)] text-lg md:text-xl font-bold leading-snug"
            style={{ fontFamily: "Fraunces, serif" }}
          >
            {svc.title}
          </h3>
        </div>
        <p className="text-[oklch(0.40_0.04_145)] text-sm leading-relaxed flex-1">
          {svc.desc}
        </p>
      </div>
    </div>
  );
}

// ─── Why Choose Us ────────────────────────────────────────────────────────────
function WhyUs() {
  const benefits = [
    {
      icon: <Star className="w-6 h-6" />,
      title: "5-Star Rated on Google",
      desc: "Our customers consistently award us perfect ratings. We've earned every star through reliable service, quality workmanship, and genuine care for each property we touch.",
    },
    {
      icon: <Clock className="w-6 h-6" />,
      title: "Fast Response Times",
      desc: "When you reach out, Mike responds quickly — no waiting days for a callback. We respect your time and make scheduling easy from the very first contact.",
    },
    {
      icon: <Shield className="w-6 h-6" />,
      title: "Quality You Can Count On",
      desc: "We don't cut corners — literally or figuratively. Every job is completed to the same high standard, whether it's a weekly mow or a major excavation project.",
    },
    {
      icon: <ThumbsUp className="w-6 h-6" />,
      title: "Fair, Transparent Pricing",
      desc: "No surprise invoices. We provide clear, honest quotes upfront so you always know exactly what you're paying for before any work begins.",
    },
    {
      icon: <CheckCircle2 className="w-6 h-6" />,
      title: "Full-Service Capabilities",
      desc: "From a simple lawn mow to full-scale backhoe work, we're equipped to handle it all. One trusted team for every outdoor project on your property.",
    },
    {
      icon: <MapPin className="w-6 h-6" />,
      title: "Locally Rooted",
      desc: "We're your neighbors. We know the soil, the seasons, and the specific needs of properties in Pottstown, Phoenixville, Boyertown, and the surrounding Montgomery County communities.",
    },
  ];

  return (
    <section
      id="why-us"
      className="py-20 md:py-28 bg-[oklch(0.28_0.09_145)] relative overflow-hidden"
    >
      {/* Subtle texture overlay */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage:
            "radial-gradient(circle at 2px 2px, white 1px, transparent 0)",
          backgroundSize: "32px 32px",
        }}
      />

      <div className="relative container mx-auto">
        {/* Header */}
        <div className="text-center mb-14 reveal">
          <p className="text-[oklch(0.72_0.14_85)] text-sm font-semibold uppercase tracking-widest mb-3">
            The Difference
          </p>
          <h2
            className="heading-accent-center text-white text-4xl md:text-5xl font-bold mb-4"
            style={{ fontFamily: "Fraunces, serif" }}
          >
            Why Choose No More Weeds?
          </h2>
          <p className="text-white/65 text-lg max-w-2xl mx-auto mt-6">
            There's no shortage of lawn care options in Pottstown. Here's why
            homeowners and property owners keep calling us back.
          </p>
        </div>

        {/* Benefits Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {benefits.map((b, i) => (
            <div
              key={b.title}
              className="reveal bg-white/8 border border-white/12 rounded-2xl p-7 hover:bg-white/12 transition-colors duration-200"
              style={{ transitionDelay: `${i * 0.08}s` }}
            >
              <div className="w-12 h-12 rounded-xl bg-[oklch(0.72_0.14_85/0.15)] border border-[oklch(0.72_0.14_85/0.3)] flex items-center justify-center text-[oklch(0.72_0.14_85)] mb-4">
                {b.icon}
              </div>
              <h3
                className="text-white text-lg font-semibold mb-2"
                style={{ fontFamily: "Fraunces, serif" }}
              >
                {b.title}
              </h3>
              <p className="text-white/60 text-sm leading-relaxed">{b.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── About Section ────────────────────────────────────────────────────────────
function About() {
  return (
    <section id="about" className="py-20 md:py-28 bg-[oklch(0.98_0.008_90)]">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
          {/* Image Side */}
          <div className="reveal order-2 lg:order-1">
            <div className="relative">
              <div className="rounded-2xl overflow-hidden shadow-2xl aspect-[4/3]">
                <img
                  src={HERO_IMG}
                  alt="No More Weeds Landscaping team at work in Pottstown PA"
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
              {/* Floating badge */}
              <div className="absolute -bottom-5 -right-5 bg-[oklch(0.28_0.09_145)] text-white rounded-2xl p-5 shadow-xl">
                <div className="flex items-center gap-1 mb-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className="w-4 h-4 fill-[oklch(0.72_0.14_85)] text-[oklch(0.72_0.14_85)]"
                    />
                  ))}
                </div>
                <div
                  className="text-2xl font-bold text-white"
                  style={{ fontFamily: "Fraunces, serif" }}
                >
                  5.0
                </div>
                <div className="text-white/60 text-xs">Google Rating</div>
              </div>
            </div>
          </div>

          {/* Text Side */}
          <div className="reveal order-1 lg:order-2">
            <p className="text-[oklch(0.42_0.10_145)] text-sm font-semibold uppercase tracking-widest mb-3">
              About Us
            </p>
            <h2
              className="heading-accent text-[oklch(0.18_0.07_145)] text-4xl md:text-5xl font-bold mb-6"
              style={{ fontFamily: "Fraunces, serif" }}
            >
              Pottstown's Trusted Landscaping Team
            </h2>
            <div className="space-y-4 text-[oklch(0.40_0.04_145)] leading-relaxed">
              <p>
                No More Weeds Landscaping was built on a simple belief: every
                homeowner deserves a beautiful yard without the hassle. Founded
                and operated by Mike, our team brings genuine passion and
                professional-grade equipment to every job in Pottstown and the
                surrounding communities.
              </p>
              <p>
                We're not a faceless franchise — we're your neighbors. When you
                call, Mike picks up. When we show up, we show up on time and
                ready to work. That personal accountability is what sets us
                apart from larger operations and keeps our customers coming back
                season after season.
              </p>
              <p>
                Whether you need a weekly lawn mowing schedule, a one-time
                mulch refresh, precision shrub shaping, or a heavy-duty backhoe
                project, we have the skills and equipment to handle it. We serve
                Pottstown, Phoenixville, Boyertown, Gilbertsville, Douglassville,
                Sanatoga, Limerick, Royersford, and all nearby areas throughout
                Montgomery and Berks County.
              </p>
            </div>

            {/* Service Area Tags */}
            <div className="flex flex-wrap gap-2 mt-6">
              {[
                "Pottstown",
                "Phoenixville",
                "Boyertown",
                "Gilbertsville",
                "Douglassville",
                "Sanatoga",
                "Limerick",
                "Royersford",
              ].map((town) => (
                <span
                  key={town}
                  className="inline-flex items-center gap-1 bg-[oklch(0.94_0.015_145)] text-[oklch(0.28_0.09_145)] text-xs font-medium px-2.5 md:px-3 py-1.5 rounded-full"
                >
                  <MapPin className="w-3 h-3 flex-shrink-0" />
                  <span className="hidden sm:inline">{town}, PA</span>
                  <span className="sm:hidden">{town}</span>
                </span>
              ))}
            </div>

            <a
              href="tel:xxxxxxxxxx"
              className="btn-shimmer touch-target mt-6 md:mt-8 inline-flex items-center gap-2.5 bg-[oklch(0.28_0.09_145)] text-white px-6 md:px-8 py-4 rounded-full text-base font-semibold hover:bg-[oklch(0.22_0.08_145)] active:scale-95 transition-all duration-200 shadow-lg"
            >
              <Phone className="w-5 h-5" />
              Get a Free Quote Today
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Testimonials ─────────────────────────────────────────────────────────────
function Testimonials() {
  const reviews = [
    {
      name: "Pottstown Homeowner",
      initials: "PH",
      text: "Mike does such a great job. Responds quickly, quality work at a reasonable price! Can't go wrong here for your landscaping needs.",
      stars: 5,
    },
    {
      name: "Satisfied Customer",
      initials: "SC",
      text: "I can't say enough about the incredible job No More Weeds Landscaping did on my fall leaf cleanup! Mike and his team are true professionals who take pride in their work.",
      stars: 5,
    },
    {
      name: "Happy Client",
      initials: "HC",
      text: "So happy with the landscaping done around our patio. Great communication and easy to work with. Highly recommend.",
      stars: 5,
    },
  ];

  return (
    <section
      id="reviews"
      className="py-20 md:py-28 bg-[oklch(0.96_0.012_145)]"
    >
      <div className="container mx-auto">
        {/* Header */}
        <div className="text-center mb-14 reveal">
          <p className="text-[oklch(0.42_0.10_145)] text-sm font-semibold uppercase tracking-widest mb-3">
            What Customers Say
          </p>
          <h2
            className="heading-accent-center text-[oklch(0.18_0.07_145)] text-4xl md:text-5xl font-bold mb-4"
            style={{ fontFamily: "Fraunces, serif" }}
          >
            Real Reviews, Real Results
          </h2>
          {/* Google Rating Summary */}
          <div className="flex items-center justify-center gap-3 mt-6">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className="w-6 h-6 fill-[oklch(0.72_0.14_85)] text-[oklch(0.72_0.14_85)]"
                />
              ))}
            </div>
            <span className="text-[oklch(0.28_0.09_145)] font-bold text-xl" style={{ fontFamily: "Fraunces, serif" }}>
              5.0
            </span>
            <span className="text-[oklch(0.50_0.04_145)] text-sm">
              from 6 Google Reviews
            </span>
          </div>
        </div>

        {/* Review Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-7">
          {reviews.map((r, i) => (
            <div
              key={r.name}
              className="reveal bg-white rounded-2xl p-7 shadow-sm border border-[oklch(0.90_0.015_145)] flex flex-col"
              style={{ transitionDelay: `${i * 0.12}s` }}
            >
              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {[...Array(r.stars)].map((_, j) => (
                  <Star
                    key={j}
                    className="w-4 h-4 fill-[oklch(0.72_0.14_85)] text-[oklch(0.72_0.14_85)]"
                  />
                ))}
              </div>

              {/* Quote */}
              <blockquote className="text-[oklch(0.35_0.04_145)] text-base leading-relaxed flex-1 mb-6 italic">
                "{r.text}"
              </blockquote>

              {/* Reviewer */}
              <div className="flex items-center gap-3 pt-4 border-t border-[oklch(0.92_0.01_145)]">
                <div className="w-10 h-10 rounded-full bg-[oklch(0.28_0.09_145)] flex items-center justify-center text-white text-sm font-bold">
                  {r.initials}
                </div>
                <div>
                  <div className="text-[oklch(0.18_0.07_145)] text-sm font-semibold">
                    {r.name}
                  </div>
                  <div className="text-[oklch(0.50_0.04_145)] text-xs flex items-center gap-1">
                    <svg className="w-3 h-3" viewBox="0 0 24 24" fill="none">
                      <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                      <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                      <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                      <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                    </svg>
                    Google Review
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── FAQ Section ─────────────────────────────────────────────────────────────
function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs = [
    {
      q: "What areas do you serve?",
      a: "We primarily serve Pottstown, PA and the surrounding communities including Phoenixville, Boyertown, Gilbertsville, Douglassville, Sanatoga, Limerick, Royersford, and other nearby areas in Montgomery and Berks County. Not sure if we cover your area? Give us a call — we're happy to discuss your location.",
    },
    {
      q: "How do I get a quote for my property?",
      a: "Getting a quote is easy — just give us a call at (xxx) xxx-xxxx. Mike will discuss your needs, ask a few questions about your property, and provide a fair, transparent estimate. There's no obligation and no pressure.",
    },
    {
      q: "How often should I have my lawn mowed?",
      a: "During the active growing season (spring through early fall in Pennsylvania), most lawns benefit from mowing every 7–10 days. We can set up a regular schedule that keeps your lawn looking its best without over- or under-cutting.",
    },
    {
      q: "When is the best time to have mulch applied?",
      a: "Spring is the most popular time for mulching — it helps retain moisture as temperatures rise and suppresses early weed growth. However, fall mulching is also beneficial for protecting plant roots through the winter. We can apply mulch any time the ground isn't frozen.",
    },
    {
      q: "What can a backhoe service be used for on my property?",
      a: "Our backhoe services are ideal for a wide range of projects: grading and leveling, drainage installation, pond or water feature excavation, removing large stumps or boulders, preparing ground for new landscaping, and general site clearing. If you have a project that requires moving significant amounts of earth, we can help.",
    },
    {
      q: "Do you offer one-time services or only recurring contracts?",
      a: "We offer both. Whether you need a single cleanup, a one-time mulch refresh, or a regular weekly mowing schedule, we're flexible and happy to accommodate your needs. No long-term contracts required.",
    },
    {
      q: "Are you insured?",
      a: "Yes. We carry appropriate insurance coverage for our landscaping operations, giving you peace of mind that your property is protected while we work.",
    },
  ];

  return (
    <section id="faq" className="py-20 md:py-28 bg-[oklch(0.98_0.008_90)]">
      <div className="container mx-auto">
        <div className="max-w-3xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12 reveal">
            <p className="text-[oklch(0.42_0.10_145)] text-sm font-semibold uppercase tracking-widest mb-3">
              Common Questions
            </p>
            <h2
              className="heading-accent-center text-[oklch(0.18_0.07_145)] text-4xl md:text-5xl font-bold"
              style={{ fontFamily: "Fraunces, serif" }}
            >
              Frequently Asked Questions
            </h2>
          </div>

          {/* FAQ Items */}
          <div className="space-y-3">
            {faqs.map((faq, i) => (
              <div
                key={i}
                className="reveal bg-white rounded-xl border border-[oklch(0.90_0.015_145)] overflow-hidden shadow-sm"
                style={{ transitionDelay: `${i * 0.06}s` }}
              >
                <button
                  className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left hover:bg-[oklch(0.97_0.01_145)] transition-colors duration-150 touch-target"
                  onClick={() => setOpenIndex(openIndex === i ? null : i)}
                  aria-expanded={openIndex === i}
                >
                  <span
                    className="text-[oklch(0.18_0.07_145)] font-semibold text-base"
                    style={{ fontFamily: "Fraunces, serif" }}
                  >
                    {faq.q}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-[oklch(0.42_0.10_145)] flex-shrink-0 transition-transform duration-200 ${
                      openIndex === i ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {openIndex === i && (
                  <div className="px-6 pb-5 text-[oklch(0.40_0.04_145)] text-sm leading-relaxed border-t border-[oklch(0.92_0.01_145)] pt-4">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── CTA Banner ───────────────────────────────────────────────────────────────
function CTABanner() {
  return (
    <section className="relative py-20 md:py-28 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <img
          src={MOWING_IMG}
          alt="Professional lawn care background"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-[oklch(0.10_0.06_145/0.88)]" />
      </div>

      <div className="relative container mx-auto text-center">
        <div className="max-w-2xl mx-auto reveal">
          <p className="text-[oklch(0.72_0.14_85)] text-sm font-semibold uppercase tracking-widest mb-4">
            Ready to Get Started?
          </p>
          <h2
            className="text-white text-4xl md:text-5xl font-bold mb-5 leading-tight"
            style={{ fontFamily: "Fraunces, serif" }}
          >
            Let's Make Your Yard the{" "}
            <span className="italic text-[oklch(0.85_0.10_85)]">
              Best on the Block
            </span>
          </h2>
          <p className="text-white/70 text-lg mb-10">
            Call Mike today for a free, no-obligation quote. Fast response,
            honest pricing, and results you'll be proud of.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="tel:xxxxxxxxxx"
              className="btn-shimmer touch-target inline-flex items-center justify-center gap-2.5 bg-[oklch(0.72_0.14_85)] text-[oklch(0.15_0.01_145)] px-6 md:px-10 py-4 rounded-full text-base md:text-lg font-bold hover:bg-[oklch(0.78_0.14_85)] active:scale-95 transition-all duration-200 shadow-xl hover:-translate-y-0.5"
            >
              <Phone className="w-5 h-5" />
              <span className="hidden sm:inline">Call (xxx) xxx-xxxx</span>
              <span className="sm:hidden">Call Now</span>
            </a>
            <a
              href="#contact"
              className="touch-target inline-flex items-center justify-center gap-2 border-2 border-white/40 text-white px-6 md:px-10 py-4 rounded-full text-base md:text-lg font-semibold hover:bg-white/10 hover:border-white/70 active:scale-95 transition-all duration-200"
            >
              Request a Quote
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Contact Section ──────────────────────────────────────────────────────────
function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    service: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real implementation this would send to a backend
    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-20 md:py-28 bg-[oklch(0.96_0.012_145)]">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-start">
          {/* Info Side */}
          <div className="reveal">
            <p className="text-[oklch(0.42_0.10_145)] text-sm font-semibold uppercase tracking-widest mb-3">
              Get in Touch
            </p>
            <h2
              className="heading-accent text-[oklch(0.18_0.07_145)] text-4xl md:text-5xl font-bold mb-6"
              style={{ fontFamily: "Fraunces, serif" }}
            >
              Request a Free Quote
            </h2>
            <p className="text-[oklch(0.40_0.04_145)] text-lg leading-relaxed mb-8">
              Ready to transform your outdoor space? Fill out the form and Mike
              will get back to you promptly with a free, no-obligation estimate
              for your property.
            </p>

            {/* Contact Details */}
            <div className="space-y-5">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-[oklch(0.28_0.09_145)] flex items-center justify-center text-[oklch(0.72_0.14_85)] flex-shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-[oklch(0.18_0.07_145)] font-semibold text-sm uppercase tracking-wide">
                    Phone
                  </div>
                  <a
                    href="tel:xxxxxxxxxx"
                    className="text-[oklch(0.28_0.09_145)] text-lg font-bold hover:text-[oklch(0.42_0.10_145)] transition-colors"
                  >
                    (xxx) xxx-xxxx
                  </a>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-[oklch(0.28_0.09_145)] flex items-center justify-center text-[oklch(0.72_0.14_85)] flex-shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-[oklch(0.18_0.07_145)] font-semibold text-sm uppercase tracking-wide">
                    Service Area
                  </div>
                  <div className="text-[oklch(0.40_0.04_145)]">
                    Pottstown, PA &amp; Surrounding Communities
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-[oklch(0.28_0.09_145)] flex items-center justify-center text-[oklch(0.72_0.14_85)] flex-shrink-0">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-[oklch(0.18_0.07_145)] font-semibold text-sm uppercase tracking-wide">
                    Hours
                  </div>
                  <div className="text-[oklch(0.40_0.04_145)]">
                    Mon–Sat: 7:00 AM – 6:00 PM
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Form Side */}
          <div className="reveal">
            {submitted ? (
              <div className="bg-white rounded-2xl p-10 shadow-sm border border-[oklch(0.90_0.015_145)] text-center">
                <div className="w-16 h-16 rounded-full bg-[oklch(0.94_0.015_145)] flex items-center justify-center mx-auto mb-4">
                  <CheckCircle2 className="w-8 h-8 text-[oklch(0.28_0.09_145)]" />
                </div>
                <h3
                  className="text-[oklch(0.18_0.07_145)] text-2xl font-bold mb-2"
                  style={{ fontFamily: "Fraunces, serif" }}
                >
                  Message Sent!
                </h3>
                <p className="text-[oklch(0.40_0.04_145)]">
                  Thank you for reaching out. Mike will be in touch with you
                  shortly to discuss your landscaping needs.
                </p>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="bg-white rounded-2xl p-8 shadow-sm border border-[oklch(0.90_0.015_145)] space-y-5"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-5">
                  <div>
                    <label className="block text-[oklch(0.18_0.07_145)] text-sm font-semibold mb-2">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) =>
                        setFormData({ ...formData, name: e.target.value })
                      }
                      className="w-full border border-[oklch(0.88_0.015_145)] rounded-xl px-4 py-3 text-base text-[oklch(0.18_0.07_145)] focus:outline-none focus:ring-2 focus:ring-[oklch(0.28_0.09_145/0.3)] focus:border-[oklch(0.28_0.09_145)] transition-all touch-target"
                      placeholder="John Smith"
                    />
                  </div>
                  <div>
                    <label className="block text-[oklch(0.18_0.07_145)] text-sm font-semibold mb-2">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) =>
                        setFormData({ ...formData, phone: e.target.value })
                      }
                      className="w-full border border-[oklch(0.88_0.015_145)] rounded-xl px-4 py-3 text-base text-[oklch(0.18_0.07_145)] focus:outline-none focus:ring-2 focus:ring-[oklch(0.28_0.09_145/0.3)] focus:border-[oklch(0.28_0.09_145)] transition-all touch-target"
                      placeholder="(xxx) xxx-xxxx"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[oklch(0.18_0.07_145)] text-sm font-semibold mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    className="w-full border border-[oklch(0.88_0.015_145)] rounded-xl px-4 py-3 text-base text-[oklch(0.18_0.07_145)] focus:outline-none focus:ring-2 focus:ring-[oklch(0.28_0.09_145/0.3)] focus:border-[oklch(0.28_0.09_145)] transition-all touch-target"
                    placeholder="john@example.com"
                  />
                </div>

                <div>
                  <label className="block text-[oklch(0.18_0.07_145)] text-sm font-semibold mb-2">
                    Service Needed
                  </label>
                  <select
                    value={formData.service}
                    onChange={(e) =>
                      setFormData({ ...formData, service: e.target.value })
                    }
                    className="w-full border border-[oklch(0.88_0.015_145)] rounded-xl px-4 py-3 text-base text-[oklch(0.18_0.07_145)] focus:outline-none focus:ring-2 focus:ring-[oklch(0.28_0.09_145/0.3)] focus:border-[oklch(0.28_0.09_145)] transition-all bg-white touch-target"
                  >
                    <option value="">Select a service...</option>
                    <option value="mowing">Lawn Mowing</option>
                    <option value="mulching">Mulching</option>
                    <option value="shrubs">Shrub Trimming</option>
                    <option value="backhoe">Backhoe Services</option>
                    <option value="dump">Dump Trailer Services</option>
                    <option value="multiple">Multiple Services</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[oklch(0.18_0.07_145)] text-sm font-semibold mb-2">
                    Tell Us About Your Project
                  </label>
                  <textarea
                    rows={4}
                    value={formData.message}
                    onChange={(e) =>
                      setFormData({ ...formData, message: e.target.value })
                    }
                    className="w-full border border-[oklch(0.88_0.015_145)] rounded-xl px-4 py-3 text-base text-[oklch(0.18_0.07_145)] focus:outline-none focus:ring-2 focus:ring-[oklch(0.28_0.09_145/0.3)] focus:border-[oklch(0.28_0.09_145)] transition-all resize-none touch-target"
                    placeholder="Describe your property and what you need done..."
                  />
                </div>

                <button
                  type="submit"
                  className="btn-shimmer touch-target w-full bg-[oklch(0.28_0.09_145)] text-white py-4 rounded-xl font-semibold text-base hover:bg-[oklch(0.22_0.08_145)] active:scale-95 transition-all duration-200 shadow-md"
                >
                  Send My Request
                </button>

                <p className="text-center text-[oklch(0.55_0.04_145)] text-xs">
                  Or call us directly:{" "}
                  <a
                    href="tel:xxxxxxxxxx"
                    className="text-[oklch(0.28_0.09_145)] font-semibold hover:underline"
                  >
                    (xxx) xxx-xxxx
                  </a>
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Footer ───────────────────────────────────────────────────────────────────
function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[oklch(0.12_0.06_145)] text-white">
      <div className="container mx-auto py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-full bg-[oklch(0.72_0.14_85)] flex items-center justify-center">
                <Leaf className="w-5 h-5 text-[oklch(0.18_0.07_145)]" />
              </div>
              <div>
                <span
                  className="block text-white font-bold text-sm"
                  style={{ fontFamily: "Fraunces, serif" }}
                >
                  No More Weeds Landscaping
                </span>
                <span className="block text-white/50 text-xs">
                  Pottstown, PA
                </span>
              </div>
            </div>
            <p className="text-white/55 text-sm leading-relaxed">
              Professional landscaping and lawn care services serving Pottstown
              and surrounding communities in Montgomery &amp; Berks County, PA.
            </p>
          </div>

          {/* Services */}
          <div>
            <h4
              className="text-white font-semibold text-sm uppercase tracking-widest mb-4"
              style={{ fontFamily: "Fraunces, serif" }}
            >
              Services
            </h4>
            <ul className="space-y-2 text-white/55 text-sm">
              {[
                "Lawn Mowing",
                "Mulching",
                "Shrub Trimming",
                "Backhoe Services",
                "Dump Trailer Services",
              ].map((s) => (
                <li key={s} className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[oklch(0.72_0.14_85)]" />
                  {s}
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4
              className="text-white font-semibold text-sm uppercase tracking-widest mb-4"
              style={{ fontFamily: "Fraunces, serif" }}
            >
              Contact
            </h4>
            <div className="space-y-3 text-white/55 text-sm">
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-[oklch(0.72_0.14_85)]" />
                <a
                  href="tel:xxxxxxxxxx"
                  className="hover:text-white transition-colors"
                >
                  (xxx) xxx-xxxx
                </a>
              </div>
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[oklch(0.72_0.14_85)] mt-0.5" />
                <span>
                  Pottstown, PA &amp; Surrounding Areas
                  <br />
                  Montgomery &amp; Berks County
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-[oklch(0.72_0.14_85)]" />
                <span>Mon–Sat: 7:00 AM – 6:00 PM</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-white/40 text-xs">
            © {currentYear} No More Weeds Landscaping. All rights reserved.
          </p>
          <p className="text-white/40 text-xs">
            Serving Pottstown, Phoenixville, Boyertown &amp; Nearby PA Communities
          </p>
        </div>
      </div>
    </footer>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────
export default function Home() {
  useScrollReveal();

  return (
    <div className="min-h-screen">
      <Nav />
      <Hero />
      <StatsBar />
      <Services />
      <WhyUs />
      <About />
      <Testimonials />
      <CTABanner />
      <FAQ />
      <Contact />
      <Footer />
    </div>
  );
}
