
import { useEffect, useRef, useState, useCallback } from "react";

import {
  AnimatePresence,
  motion,
  useInView,
  useScroll,
  useSpring,
  useReducedMotion,
} from "framer-motion";

import {
  ArrowDown,
  ArrowUpRight,
  Menu,
  X,
  Layers,
  Sparkles,
} from "lucide-react";

import "./App.css";

/* =========================================
   EXOVOGUE — PAGE CONFIGURATION
========================================= */

const pages = [
  "Home",
  "Collections",
  "Campaigns",
  "Editorial",
  "Lookbook",
  "About",
  "Contact",
  "FAQ",
  "Privacy Policy",
  "Terms",
];

/* =========================================
   COLLECTION DATA
========================================= */

const collections = [
  {
    number: "01",
    code: "DRP-001 // ORIGIN",
    name: "Essential Form",
    category: "220 GSM HEAVYWEIGHT / UNISEX",
    image: "/images/collection-01.jpg",
    fallback:
      "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?auto=format&fit=crop&w=1000&q=80",
    description:
      "Architectural oversized silhouettes engineered in deep black, charcoal & pure white.",
  },
  {
    number: "02",
    code: "DRP-002 // KINETIC",
    name: "Urban Expression",
    category: "STREETWEAR / CULTURE",
    image: "/images/collection-02.jpg",
    fallback:
      "https://images.unsplash.com/photo-1515886657613-9f3515b0c784?auto=format&fit=crop&w=1000&q=80",
    description:
      "Raw street geometry meets minimalist dark-mode tailoring.",
  },
  {
    number: "03",
    code: "DRP-003 // VANGUARD",
    name: "Future Uniform",
    category: "CONTEMPORARY / UNISEX",
    image: "/images/collection-03.jpg",
    fallback:
      "https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?auto=format&fit=crop&w=1000&q=80",
    description:
      "A new uniform built for unrestricted movement and modern identity.",
  },
];

/* =========================================
   ADDITIONAL VISUALS
========================================= */

const extraVisuals = {
  heroSecondary:
    "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=1400&q=80",

  editorial1:
    "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=1100&q=80",

  editorial2:
    "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=1100&q=80",

  lookbookExtra1:
    "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=1000&q=80",

  lookbookExtra2:
    "https://images.unsplash.com/photo-1487222477894-8943e31ef7b2?auto=format&fit=crop&w=1000&q=80",

  lookbookExtra3:
    "https://images.unsplash.com/photo-1523398002811-999ca8dec234?auto=format&fit=crop&w=1000&q=80",
};

/* =========================================
   REVEAL ANIMATION
========================================= */

function Reveal({
  children,
  className = "",
  delay = 0,
  direction = "up",
}) {
  const ref = useRef(null);

  const visible = useInView(ref, {
    once: true,
    margin: "-60px 0px",
  });

  const reduce = useReducedMotion();

  const offsets = {
    up: { y: 34, x: 0 },
    left: { x: -34, y: 0 },
    right: { x: 34, y: 0 },
    none: { x: 0, y: 0 },
  };

  if (reduce) {
    return (
      <div ref={ref} className={className}>
        {children}
      </div>
    );
  }

  return (
    <motion.div
      ref={ref}
      className={className}
      initial={{
        opacity: 0,
        ...offsets[direction],
      }}
      animate={
        visible
          ? {
              opacity: 1,
              x: 0,
              y: 0,
            }
          : {}
      }
      transition={{
        duration: 0.78,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      style={{ willChange: "opacity, transform" }}
    >
      {children}
    </motion.div>
  );
}

/* =========================================
   EX GEOMETRIC MARK
========================================= */

function ExMark({ width = 34, height = 16 }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 260 120"
      width={width}
      height={height}
      fill="currentColor"
      aria-hidden="true"
      className="ex-vector-mark"
    >
      <polygon points="73,6 184,6 162,33 51,33" />

      <polygon points="63,50 146,50 124,77 78,77 64,94 114,94 199,6 254,6 144,120 6,120" />

      <polygon points="185,93 212,65 253,120 211,120" />
    </svg>
  );
}

/* =========================================
   BRAND LOGO
========================================= */

function Logo({ footer = false, onClick }) {
  return (
    <a
      className={`brand-logo ${footer ? "footer-brand" : ""}`}
      href="#home"
      onClick={onClick}
      aria-label="EXOVOGUE home"
    >
      <span className="logo-badge">
        <ExMark
          width={footer ? 38 : 32}
          height={footer ? 18 : 15}
        />
      </span>

      <span className="logo-wordmark">
        EXOVOGUE<sup>®</sup>
      </span>
    </a>
  );
}

/* =========================================
   SMART IMAGE
   Local image → Fallback image → Placeholder
========================================= */

function SmartImage({
  src,
  fallbackSrc,
  alt,
  className = "",
}) {
  const [currentSrc, setCurrentSrc] = useState(src);
  const [failedAll, setFailedAll] = useState(false);

  useEffect(() => {
    setCurrentSrc(src);
    setFailedAll(false);
  }, [src]);

  const handleError = () => {
    if (fallbackSrc && currentSrc !== fallbackSrc) {
      setCurrentSrc(fallbackSrc);
    } else {
      setFailedAll(true);
    }
  };

  return (
    <div className={`image-frame ${className}`}>
      {failedAll ? (
        <div className="image-fallback" aria-label={alt}>
          <ExMark width={56} height={26} />
          <span>EXOVOGUE®</span>
        </div>
      ) : (
        <motion.img
          src={currentSrc}
          alt={alt}
          loading="lazy"
          decoding="async"
          whileHover={{ scale: 1.05 }}
          transition={{
            duration: 0.75,
            ease: [0.22, 1, 0.36, 1],
          }}
          onError={handleError}
        />
      )}
    </div>
  );
}

/* =========================================
   MARQUEE
========================================= */

function MarqueeStrip() {
  const items = [
    "WEAR BEYOND ORDINARY",
    "DROP 001 // ORIGIN",
    "220 GSM HEAVYWEIGHT",
    "UNISEX ARCHITECTURE",
    "INDEPENDENT STREETWEAR",
    "EST. 2026",
  ];

  return (
    <div className="marquee-strip" aria-hidden="true">
      <div className="marquee-track">
        {[...items, ...items].map((text, idx) => (
          <span key={idx} className="marquee-item">
            <span className="lime-square" />
            {text}
          </span>
        ))}
      </div>
    </div>
  );
}

/* =========================================
   SECTION HEADING
========================================= */

function SectionHeading({
  eyebrow,
  title,
  description,
}) {
  return (
    <Reveal className="section-heading">
      <div className="heading-meta">
        <span className="eyebrow">{eyebrow}</span>
        <span className="meta-line" />
      </div>

      <h2>{title}</h2>

      {description && <p>{description}</p>}
    </Reveal>
  );
}

/* =========================================
   COLLECTION GRID
========================================= */

function CollectionGrid({ goTo }) {
  return (
    <div className="collection-grid">
      {collections.map((item, index) => (
        <Reveal key={item.number} delay={index * 0.1}>
          <article
            className="collection-card"
            onClick={() => goTo && goTo("Lookbook")}
          >
            <div className="collection-top-bar">
              <span className="mono-tag">{item.code}</span>
              <span className="mono-tag">
                [{item.number}]
              </span>
            </div>

            <div className="collection-photo">
              <SmartImage
                src={item.image}
                fallbackSrc={item.fallback}
                alt={item.name}
              />

              <span className="collection-hover">
                <ExMark width={24} height={11} />
                EXPLORE
              </span>
            </div>

            <div className="collection-info">
              <div>
                <span className="eyebrow">
                  {item.category}
                </span>

                <h3>{item.name}</h3>

                <p>{item.description}</p>
              </div>

              <span className="icon-box">
                <ArrowUpRight
                  size={18}
                  aria-hidden="true"
                />
              </span>
            </div>
          </article>
        </Reveal>
      ))}
    </div>
  );
}

/* =========================================
   HOME PAGE
========================================= */

function HomePage({ goTo }) {
  return (
    <>
      {/* HERO */}

      <section className="hero" id="home">
        <div className="hero-grid-bg" aria-hidden="true" />

        <div className="hero-split">
          <div className="hero-left">
            <motion.div
              className="hero-pill"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.65,
                delay: 0.15,
              }}
            >
              <span className="pulse-dot" />
              <span>
                DROP 001: ORIGIN — ARCHIVE 2026
              </span>
            </motion.div>

            <h1 className="hero-title">
              <motion.span
                initial={{ opacity: 0, y: 60 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.9,
                  delay: 0.25,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                WEAR
              </motion.span>

              <motion.span
                className="outline-stroke"
                initial={{ opacity: 0, y: 60 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.9,
                  delay: 0.38,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                BEYOND
              </motion.span>

              <motion.span
                initial={{ opacity: 0, y: 60 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.9,
                  delay: 0.5,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                ORDINARY
                <span className="lime-dot">.</span>
              </motion.span>
            </h1>

            <motion.p
              className="hero-sub"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{
                duration: 0.85,
                delay: 0.7,
              }}
            >
              Independent unisex streetwear engineered
              with heavy 220 GSM fabrics, sharp geometry,
              and zero compromise.
            </motion.p>

            <motion.div
              className="hero-actions"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.75,
                delay: 0.85,
              }}
            >
              <button
                type="button"
                className="lime-button"
                onClick={() => goTo("Collections")}
              >
                EXPLORE COLLECTIONS
                <ArrowUpRight size={16} aria-hidden="true" />
              </button>

              <button
                type="button"
                className="ghost-button"
                onClick={() => goTo("Lookbook")}
              >
                VIEW LOOKBOOK
              </button>
            </motion.div>
          </div>

          <motion.div
            className="hero-right"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{
              duration: 1,
              delay: 0.3,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <div className="hero-main-card">
              <SmartImage
                src="/images/hero-campaign.jpg"
                fallbackSrc={extraVisuals.heroSecondary}
                alt="EXOVOGUE Drop 001 Campaign"
                className="hero-image"
              />

              <div className="hero-card-caption">
                <span>CAMPAIGN // 001</span>
                <span>UNISEX STREETWEAR</span>
              </div>
            </div>

            <div className="hero-floating-card">
              <SmartImage
                src="/images/collection-01.jpg"
                fallbackSrc={extraVisuals.editorial1}
                alt="EXOVOGUE Detail Study"
              />

              <div className="floating-meta">
                <ExMark width={26} height={12} />
                <span>220 GSM / ORIGIN</span>
              </div>
            </div>
          </motion.div>
        </div>

        <div className="hero-bottom">
          <span>
            EXOVOGUE® — INTERNATIONAL STREETWEAR
          </span>

          <span>
            SCROLL TO DECODE
            <ArrowDown size={14} aria-hidden="true" />
          </span>
        </div>
      </section>

      <MarqueeStrip />

      {/* MANIFESTO */}

      <Reveal>
        <section className="intro-section">
          <div className="intro-grid">
            <div className="intro-tag">
              <span className="eyebrow">
                00 // MANIFESTO
              </span>
              <ExMark width={46} height={21} />
            </div>

            <div>
              <h2>
                NOT MADE TO FOLLOW.
                <br />
                <span className="lime-text">
                  MADE TO DEFINE.
                </span>
              </h2>

              <p>
                EXOVOGUE operates at the intersection
                of minimalist architecture and street
                culture. Every piece is built as a
                uniform for those who refuse to blend
                into the background.
              </p>
            </div>
          </div>
        </section>
      </Reveal>

      {/* COLLECTIONS */}

      <section className="section-wrap">
        <SectionHeading
          eyebrow="01 // SELECTED ARCHIVE"
          title="Core Collections"
          description="Structured silhouettes, monochrome palettes, and heavyweight craftsmanship."
        />

        <CollectionGrid goTo={goTo} />

        <div className="center-action">
          <button
            type="button"
            className="text-link"
            onClick={() => goTo("Collections")}
          >
            VIEW FULL ARCHIVE
            <ArrowUpRight size={16} aria-hidden="true" />
          </button>
        </div>
      </section>

      {/* MATERIAL SPECS */}

      <section className="section-wrap">
        <SectionHeading
          eyebrow="02 // DROP 001: ORIGIN"
          title="Material & Palette Specs"
          description="Engineered oversized fits crafted in five signature monochrome and earth tones."
        />

        <div className="bento-grid">
          <Reveal className="bento-card bento-large">
            <SmartImage
              src="/images/brand-story.jpg"
              fallbackSrc={extraVisuals.editorial2}
              alt="EXOVOGUE Fabric Architecture"
            />

            <div className="bento-overlay">
              <span className="mono-tag">
                TEXTILE SPECIFICATION
              </span>

              <h3>220 GSM COMBED COTTON</h3>

              <p>
                Structured drape, drop-shoulder cut,
                high-density collar ribbing.
              </p>
            </div>
          </Reveal>

          <Reveal
            className="bento-card bento-specs"
            delay={0.1}
          >
            <Layers size={22} className="lime-text" />

            <h3>ORIGIN COLORWAY SYSTEM</h3>

            <p>
              Five essential dark & neutral shades
              designed for effortless layering.
            </p>

            <div className="swatch-list">
              <div className="swatch-item">
                <span style={{ background: "#0A0A0A" }} />
                Obsidian Black
              </div>

              <div className="swatch-item">
                <span style={{ background: "#F2F2F0" }} />
                Pure Chalk White
              </div>

              <div className="swatch-item">
                <span style={{ background: "#2E3033" }} />
                Charcoal Slate
              </div>

              <div className="swatch-item">
                <span style={{ background: "#141D2B" }} />
                Midnight Navy
              </div>

              <div className="swatch-item">
                <span style={{ background: "#15261D" }} />
                Deep Forest
              </div>
            </div>
          </Reveal>

          <Reveal
            className="bento-card bento-visual"
            delay={0.18}
          >
            <SmartImage
              src="/images/collection-02.jpg"
              fallbackSrc={extraVisuals.lookbookExtra1}
              alt="EXOVOGUE Silhouette"
            />

            <div className="bento-overlay">
              <span className="mono-tag">
                FIT PROFILE // 01
              </span>

              <h3>BOXY UNISEX CUT</h3>
            </div>
          </Reveal>
        </div>
      </section>

      {/* STORY */}

      <section className="story-preview">
        <Reveal
          className="story-photo"
          direction="left"
        >
          <SmartImage
            src="/images/brand-story.jpg"
            fallbackSrc={extraVisuals.editorial1}
            alt="EXOVOGUE brand story"
          />
        </Reveal>

        <Reveal
          className="story-copy"
          direction="right"
          delay={0.1}
        >
          <span className="eyebrow">
            03 // THE IDENTITY
          </span>

          <h2>
            MORE THAN
            <br />
            WHAT YOU WEAR.
          </h2>

          <p>
            Style is personal. Identity is permanent.
            Clothing should amplify who you are—never
            dictate who you should be.
          </p>

          <button
            type="button"
            className="lime-button"
            onClick={() => goTo("About")}
          >
            READ BRAND STORY
            <ArrowUpRight size={16} aria-hidden="true" />
          </button>
        </Reveal>
      </section>

      {/* CAMPAIGN BANNER */}

      <section className="campaign-banner">
        <SmartImage
          src="/images/hero-campaign.jpg"
          fallbackSrc={extraVisuals.heroSecondary}
          alt="EXOVOGUE campaign"
        />

        <div className="campaign-overlay" />

        <Reveal className="campaign-copy">
          <span className="eyebrow light">
            CHAPTER 01 // VISUAL STUDY
          </span>

          <h2>
            DEFINE
            <br />
            YOUR OWN<span className="lime-dot">.</span>
          </h2>

          <button
            type="button"
            className="lime-button"
            onClick={() => goTo("Campaigns")}
          >
            ENTER CAMPAIGNS
            <ArrowUpRight size={16} aria-hidden="true" />
          </button>
        </Reveal>
      </section>

      {/* CLOSING */}

      <Reveal>
        <section className="closing-section">
          <ExMark width={52} height={24} />

          <h2>
            YOUR IDENTITY.
            <br />
            YOUR EXPRESSION.
          </h2>

          <button
            type="button"
            className="text-link"
            onClick={() => goTo("Contact")}
          >
            CONNECT WITH EXOVOGUE
            <ArrowUpRight size={16} aria-hidden="true" />
          </button>
        </section>
      </Reveal>
    </>
  );
}

/* =========================================
   INNER PAGE LAYOUT
========================================= */

function PageLayout({
  eyebrow,
  title,
  description,
  children,
}) {
  return (
    <main className="inner-page">
      <div className="page-heading">
        <Reveal>
          <span className="eyebrow">{eyebrow}</span>

          <h1>{title}</h1>

          <p>{description}</p>
        </Reveal>
      </div>

      <div className="page-content">
        {children}
      </div>
    </main>
  );
}

/* =========================================
   COLLECTIONS PAGE
========================================= */

function CollectionsPage({ goTo }) {
  return (
    <PageLayout
      eyebrow="ARCHIVE // 01"
      title="Collections"
      description="Discover the visual direction, fabric weight, and design language of EXOVOGUE."
    >
      <CollectionGrid goTo={goTo} />

      <Reveal className="editorial-note">
        <span className="eyebrow">
          DESIGN PHILOSOPHY
        </span>

        <h2>
          ENGINEERED FOR
          <br />
          INDIVIDUALITY.
        </h2>

        <p>
          Contemporary oversized silhouettes.
          Uncomplicated expression. Built to outlast
          seasonal noise.
        </p>
      </Reveal>
    </PageLayout>
  );
}

/* =========================================
   CAMPAIGNS PAGE
========================================= */

function CampaignsPage() {
  return (
    <PageLayout
      eyebrow="VISUAL STORIES"
      title="Campaigns"
      description="A visual archive of the EXOVOGUE world and its evolving identity."
    >
      <Reveal className="campaign-feature">
        <SmartImage
          src="/images/hero-campaign.jpg"
          fallbackSrc={extraVisuals.heroSecondary}
          alt="EXOVOGUE campaign feature"
        />

        <div>
          <span className="eyebrow">
            CAMPAIGN 001 / 2026
          </span>

          <h2>WEAR BEYOND ORDINARY</h2>

          <p>
            Our inaugural visual chapter. A study
            in contrast, shadow, and architectural form.
          </p>
        </div>
      </Reveal>

      <div className="campaign-small-grid">
        {collections.map((item, index) => (
          <Reveal
            key={item.number}
            delay={index * 0.1}
          >
            <div className="campaign-small">
              <SmartImage
                src={item.image}
                fallbackSrc={item.fallback}
                alt={item.name}
              />

              <span>
                STUDY // {item.number} — {item.name.toUpperCase()}
              </span>
            </div>
          </Reveal>
        ))}
      </div>
    </PageLayout>
  );
}

/* =========================================
   EDITORIAL PAGE
========================================= */

function EditorialPage() {
  return (
    <PageLayout
      eyebrow="THOUGHTS & PERSPECTIVES"
      title="Editorial"
      description="Ideas, street culture, and architectural minimalism shaping EXOVOGUE."
    >
      <Reveal className="editorial-feature">
        <SmartImage
          src="/images/brand-story.jpg"
          fallbackSrc={extraVisuals.editorial1}
          alt="Editorial fashion story"
        />

        <div>
          <span className="eyebrow">
            01 / BRAND PERSPECTIVE
          </span>

          <h2>
            THE ARCHITECTURE OF MINIMALISM.
          </h2>

          <p>
            Removing excess reveals true form.
            In heavy cotton and sharp cuts,
            simplicity becomes a bold statement.
          </p>
        </div>
      </Reveal>

      <Reveal
        className="editorial-feature reverse"
        delay={0.1}
      >
        <SmartImage
          src={extraVisuals.editorial2}
          fallbackSrc="/images/collection-03.jpg"
          alt="Street culture study"
        />

        <div>
          <span className="eyebrow">
            02 / CULTURE & UNIFORM
          </span>

          <h2>
            BEYOND SEASONAL TRENDS.
          </h2>

          <p>
            True streetwear isn't disposable.
            It is a daily uniform refined through
            proportion, texture, and attitude.
          </p>
        </div>
      </Reveal>
    </PageLayout>
  );
}

/* =========================================
   LOOKBOOK PAGE
   c1.png - c5.png included
========================================= */

function LookbookPage() {
  const frames = [
    {
      src: "/images/hero-campaign.jpg",
      fallback: extraVisuals.heroSecondary,
      tag: "LOOK 01 // ORIGIN",
    },
    {
      src: "/images/collection-01.jpg",
      fallback: extraVisuals.editorial1,
      tag: "LOOK 02 // MONOLITH",
    },
    {
      src: "/images/c1.png",
      fallback: "/images/collection-02.jpg",
      tag: "LOOK 03 // SHADOW",
    },
    {
      src: "/images/collection-02.jpg",
      fallback: extraVisuals.editorial2,
      tag: "LOOK 04 // KINETIC",
    },
    {
      src: "/images/c2.png",
      fallback: "/images/collection-01.jpg",
      tag: "LOOK 05 // FORM",
    },
    {
      src: "/images/c3.png",
      fallback: "/images/collection-03.jpg",
      tag: "LOOK 06 // VANGUARD",
    },
    {
      src: "/images/c4.png",
      fallback: "/images/collection-02.jpg",
      tag: "LOOK 07 // STRUCTURE",
    },
    {
      src: "/images/c5.png",
      fallback: "/images/collection-01.jpg",
      tag: "LOOK 08 // IDENTITY",
    },
  ];

  return (
    <PageLayout
      eyebrow="VISUAL ARCHIVE // 2026"
      title="Lookbook"
      description="Complete visual index of EXOVOGUE Drop 001 & studio studies."
    >
      <div className="lookbook-grid">
        {frames.map((frame, index) => (
          <Reveal
            key={frame.tag}
            delay={index * 0.06}
            className="lookbook-item"
          >
            <SmartImage
              src={frame.src}
              fallbackSrc={frame.fallback}
              alt={frame.tag}
            />

            <span className="lookbook-tag">
              {frame.tag}
            </span>
          </Reveal>
        ))}
      </div>
    </PageLayout>
  );
}

/* =========================================
   ABOUT PAGE
   tag.png = Clothing label
   pack.png = Packaging
========================================= */

function AboutPage() {
  return (
    <PageLayout
      eyebrow="WHO WE ARE"
      title="About EXOVOGUE"
      description="An independent streetwear identity built around precision and individuality."
    >
      <Reveal className="about-feature">
        <SmartImage
          src="/images/brand-story.jpg"
          fallbackSrc={extraVisuals.editorial1}
          alt="EXOVOGUE brand identity"
        />

        <div>
          <span className="eyebrow">
            OUR STORY
          </span>

          <h2>
            WEAR BEYOND
            <br />
            ORDINARY.
          </h2>

          <p>
            EXOVOGUE was founded on a clear principle:
            modern clothing should feel intentional,
            sculptural, and personal. We merge
            minimalist dark aesthetics with
            heavyweight everyday streetwear.
          </p>
        </div>
      </Reveal>

      {/* BRAND VALUES */}

      <div className="values-grid">
        {[
          [
            "01",
            "IDENTITY",
            "Confidence rooted in authenticity rather than hype.",
          ],
          [
            "02",
            "CRAFTSMANSHIP",
            "220 GSM fabrics and disciplined geometric proportions.",
          ],
          [
            "03",
            "INDIVIDUALITY",
            "Unisex designs made to adapt to your own expression.",
          ],
        ].map(([number, title, desc], index) => (
          <Reveal
            key={number}
            delay={index * 0.1}
          >
            <div className="value-card">
              <span className="mono-tag">
                {number}
              </span>

              <h3>{title}</h3>

              <p>{desc}</p>
            </div>
          </Reveal>
        ))}
      </div>

      {/* NEW: BRAND IDENTITY ASSETS */}

      <Reveal className="editorial-note">
        <span className="eyebrow">
          BRAND IDENTITY // DETAILS
        </span>

        <h2>
          EVERY DETAIL
          <br />
          DEFINES THE BRAND.
        </h2>

        <p>
          From the garment label to the final
          packaging, every visual detail belongs
          to the EXOVOGUE identity.
        </p>
      </Reveal>

      <div className="campaign-small-grid">
        {/* CLOTHING LABEL */}

        <Reveal>
          <div className="campaign-small">
            <SmartImage
              src="/images/tag.png"
              fallbackSrc="/images/collection-01.jpg"
              alt="EXOVOGUE clothing label design"
            />

            <span>
              BRAND DETAIL // CLOTHING LABEL
            </span>
          </div>
        </Reveal>

        {/* PACKAGING */}

        <Reveal delay={0.12}>
          <div className="campaign-small">
            <SmartImage
              src="/images/pack.png"
              fallbackSrc="/images/collection-02.jpg"
              alt="EXOVOGUE premium packaging design"
            />

            <span>
              BRAND EXPERIENCE // PACKAGING
            </span>
          </div>
        </Reveal>
      </div>
    </PageLayout>
  );
}

/* =========================================
   CONTACT PAGE
========================================= */

function ContactPage() {
  return (
    <PageLayout
      eyebrow="START A CONVERSATION"
      title="Contact"
      description="For collaborations, press, and brand enquiries."
    >
      <Reveal className="contact-layout">
        <div>
          <span className="eyebrow">
            DIRECT CHANNELS
          </span>

          <h2>
            LET'S
            <br />
            CONNECT<span className="lime-dot">.</span>
          </h2>

          <p>
            Reach out to the EXOVOGUE team
            through our official platforms.
          </p>
        </div>

        <div className="contact-details">
          <span className="eyebrow">
            OFFICIAL SOCIALS
          </span>

          <a
            href="https://www.instagram.com/exovoguefashion/"
            target="_blank"
            rel="noreferrer noopener"
          >
            Instagram (@exovoguefashion)
            <ArrowUpRight size={16} aria-hidden="true" />
          </a>

          <a
            href="https://www.tiktok.com/@exovogue?is_from_webapp=1&sender_device=pc"
            target="_blank"
            rel="noreferrer noopener"
          >
            TikTok
            <ArrowUpRight size={16} aria-hidden="true" />
          </a>

          <span className="eyebrow contact-label">
            COLLABORATIONS & PRESS
          </span>

          <p>
            Direct message us on Instagram for
            lookbook requests and partnerships.
          </p>
        </div>
      </Reveal>
    </PageLayout>
  );
}

/* =========================================
   FAQ DATA
========================================= */

const faqItems = [
  [
    "What is EXOVOGUE?",
    "EXOVOGUE is an independent unisex streetwear label built around minimalist dark aesthetics and heavyweight essentials.",
  ],
  [
    "What is Drop 001: ORIGIN?",
    "ORIGIN is our debut capsule featuring 220 GSM combed cotton oversized tees in five signature monochrome and earth tones.",
  ],
  [
    "Where can I follow EXOVOGUE?",
    "Follow @exovoguefashion on Instagram and our official TikTok for drop dates and visual campaigns.",
  ],
  [
    "Does this website process online orders?",
    "This platform serves as our official brand archive and lookbook showcase.",
  ],
];

/* =========================================
   FAQ PAGE
========================================= */

function FAQPage() {
  const [open, setOpen] = useState(0);

  return (
    <PageLayout
      eyebrow="NEED TO KNOW"
      title="FAQ"
      description="Key details about the EXOVOGUE label and drops."
    >
      <div className="faq-list">
        {faqItems.map(([question, answer], index) => {
          const isOpen = open === index;

          return (
            <Reveal
              key={question}
              delay={index * 0.04}
            >
              <div
                className={`faq-item ${isOpen ? "open" : ""}`}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() =>
                    setOpen(isOpen ? -1 : index)
                  }
                >
                  <span>{question}</span>

                  <span
                    className="faq-symbol"
                    aria-hidden="true"
                  >
                    {isOpen ? "−" : "+"}
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      className="faq-answer"
                      initial={{
                        opacity: 0,
                        height: 0,
                      }}
                      animate={{
                        opacity: 1,
                        height: "auto",
                      }}
                      exit={{
                        opacity: 0,
                        height: 0,
                      }}
                      transition={{
                        duration: 0.3,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                    >
                      <p>{answer}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </Reveal>
          );
        })}
      </div>
    </PageLayout>
  );
}

/* =========================================
   PRIVACY POLICY / TERMS
========================================= */

function PolicyPage({ type }) {
  const isPrivacy = type === "Privacy Policy";

  return (
    <PageLayout
      eyebrow="LEGAL // INFORMATION"
      title={type}
      description={`Official information regarding the EXOVOGUE ${type.toLowerCase()}.`}
    >
      <Reveal className="policy-content">
        <h2>
          {isPrivacy
            ? "Your privacy matters."
            : "Website terms of use."}
        </h2>

        {isPrivacy ? (
          <>
            <p>
              This website functions as a brand
              showcase and digital archive. It does
              not store customer accounts or
              payment credentials.
            </p>

            <p>
              External interactions via Instagram
              or TikTok are governed by their
              respective platform privacy policies.
            </p>
          </>
        ) : (
          <>
            <p>
              All trademarks, the geometric EX
              emblem, EXOVOGUE® wordmark, campaign
              visuals, and copy belong to EXOVOGUE.
            </p>

            <p>
              Unauthorized reproduction or
              commercial use of brand assets
              is prohibited.
            </p>
          </>
        )}

        <span className="eyebrow">
          LAST UPDATED: NOVEMBER 2026
        </span>
      </Reveal>
    </PageLayout>
  );
}

/* =========================================
   MAIN APP
========================================= */

export default function App() {
  const [page, setPage] = useState("Home");
  const [menuOpen, setMenuOpen] = useState(false);

  const { scrollYProgress } = useScroll();

  const progress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 26,
    restDelta: 0.001,
  });

  /* NAVIGATION */

  const goTo = useCallback((nextPage) => {
    setPage(nextPage);
    setMenuOpen(false);

    const slug = nextPage
      .toLowerCase()
      .replaceAll(" ", "-");

    if (window.location.hash !== `#${slug}`) {
      window.history.pushState(
        { page: nextPage },
        "",
        `#${slug}`
      );
    }

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }, []);

  /* BROWSER BACK / FORWARD */

  useEffect(() => {
    const syncPage = () => {
      const slug = window.location.hash.replace("#", "");

      const found = pages.find(
        (item) =>
          item.toLowerCase().replaceAll(" ", "-") === slug
      );

      setPage(found || "Home");
      setMenuOpen(false);
    };

    syncPage();

    window.addEventListener("popstate", syncPage);
    window.addEventListener("hashchange", syncPage);

    return () => {
      window.removeEventListener("popstate", syncPage);
      window.removeEventListener("hashchange", syncPage);
    };
  }, []);

  /* DOCUMENT TITLE */

  useEffect(() => {
    document.title =
      page === "Home"
        ? "EXOVOGUE® — Wear Beyond Ordinary"
        : `${page} — EXOVOGUE®`;
  }, [page]);

  /* MOBILE MENU SCROLL LOCK */

  useEffect(() => {
    document.body.style.overflow = menuOpen
      ? "hidden"
      : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  /* ESCAPE TO CLOSE MENU */

  useEffect(() => {
    if (!menuOpen) return;

    const onKey = (event) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };

    window.addEventListener("keydown", onKey);

    return () => {
      window.removeEventListener("keydown", onKey);
    };
  }, [menuOpen]);

  /* PAGE RENDERER */

  const renderPage = () => {
    switch (page) {
      case "Collections":
        return <CollectionsPage goTo={goTo} />;

      case "Campaigns":
        return <CampaignsPage />;

      case "Editorial":
        return <EditorialPage />;

      case "Lookbook":
        return <LookbookPage />;

      case "About":
        return <AboutPage />;

      case "Contact":
        return <ContactPage />;

      case "FAQ":
        return <FAQPage />;

      case "Privacy Policy":
        return <PolicyPage type="Privacy Policy" />;

      case "Terms":
        return <PolicyPage type="Terms" />;

      default:
        return <HomePage goTo={goTo} />;
    }
  };

  /* MAIN UI */

  return (
    <div className="app-shell">

      {/* SCROLL PROGRESS */}

      <motion.div
        className="scroll-progress"
        style={{ scaleX: progress }}
        aria-hidden="true"
      />

      {/* HEADER */}

      <header className="site-header">
        <Logo
          onClick={(event) => {
            event.preventDefault();
            goTo("Home");
          }}
        />

        <nav
          className={`desktop-nav ${menuOpen ? "nav-open" : ""}`}
          aria-label="Main navigation"
        >
          {pages.slice(0, 7).map((item) => (
            <button
              key={item}
              type="button"
              className={page === item ? "active" : ""}
              aria-current={
                page === item ? "page" : undefined
              }
              onClick={() => goTo(item)}
            >
              {item}
            </button>
          ))}
        </nav>

        <button
          type="button"
          className="menu-toggle"
          onClick={() =>
            setMenuOpen((value) => !value)
          }
          aria-label={
            menuOpen ? "Close menu" : "Open menu"
          }
          aria-expanded={menuOpen}
        >
          {menuOpen ? (
            <X size={20} />
          ) : (
            <Menu size={20} />
          )}
        </button>
      </header>

      {/* PAGE CONTENT */}

      <AnimatePresence mode="wait">
        <motion.div
          key={page}
          initial={{
            opacity: 0,
            y: 14,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          exit={{
            opacity: 0,
            y: -10,
          }}
          transition={{
            duration: 0.38,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          {renderPage()}
        </motion.div>
      </AnimatePresence>

      {/* FOOTER */}

      <footer className="site-footer">
        <div className="footer-top">

          <div className="footer-brand-col">
            <Logo
              footer
              onClick={(event) => {
                event.preventDefault();
                goTo("Home");
              }}
            />

            <p>WEAR BEYOND ORDINARY.</p>
          </div>

          <div className="footer-links">
            <span className="eyebrow">
              ARCHIVE
            </span>

            {[
              "Collections",
              "Campaigns",
              "Lookbook",
              "About",
              "Contact",
            ].map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => goTo(item)}
              >
                {item}
              </button>
            ))}
          </div>

          <div className="footer-links">
            <span className="eyebrow">
              INFO
            </span>

            {[
              "Editorial",
              "FAQ",
              "Privacy Policy",
              "Terms",
            ].map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => goTo(item)}
              >
                {item}
              </button>
            ))}
          </div>

          <div className="footer-links">
            <span className="eyebrow">
              CHANNELS
            </span>

            <a
              href="https://www.instagram.com/exovoguefashion/"
              target="_blank"
              rel="noreferrer noopener"
            >
              Instagram
              <ArrowUpRight
                size={14}
                aria-hidden="true"
              />
            </a>

            <a
              href="https://www.tiktok.com/"
              target="_blank"
              rel="noreferrer noopener"
            >
              TikTok
              <ArrowUpRight
                size={14}
                aria-hidden="true"
              />
            </a>
          </div>

        </div>

        <div className="footer-bottom">
          <span>
            © 2026 EXOVOGUE®. ALL RIGHTS RESERVED.
          </span>

          <span>
            DROP 001 // ORIGIN
          </span>
        </div>
      </footer>

    </div>
  );
}
