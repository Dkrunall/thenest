"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "framer-motion";
import Link from "next/link";
import CustomCursor from "@/components/CustomCursor";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { getPost, formatPostDate } from "@/lib/posts";

gsap.registerPlugin(ScrollTrigger);

const post = getPost("the-nest-at-waikiki-rooftop-reopening-andheri-east");

const faqs = [
  {
    q: "Is The Nest at Waikiki open again?",
    a: "Yes. The rooftop restaurant is reopening after its monsoon break, on 28th October 2026.",
  },
  {
    q: "Where is The Nest at Waikiki located?",
    a: "It is on the 2nd floor of the Grand Pavilion at Peninsula Grand Hotel, Sakinaka Junction, Andheri East, Mumbai 400072.",
  },
  {
    q: "What are the opening hours?",
    a: "The rooftop is open every night from 6:00 PM to 1:30 AM.",
  },
  {
    q: "What kind of food and drinks are served?",
    a: "The menu blends Japanese and Continental cuisine, with dishes such as Tebasake, Furikake Prawns and Creamy Salmon, alongside tiki-inspired cocktails.",
  },
  {
    q: "How can I book a table?",
    a: "Call +91 81500 00345 or reserve online. The team confirms bookings via WhatsApp.",
  },
  {
    q: "Is there a dress code or cover charge?",
    a: "The dress code is smart casual, and open footwear and athletic wear are discouraged. A cover charge applies on Fridays and Saturdays for skyline-edge seating.",
  },
  {
    q: "Is it a good venue for birthdays and celebrations?",
    a: "Yes. The setting suits birthdays, anniversaries, date nights and private gatherings. Advance booking is recommended.",
  },
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      q: "Is The Nest at Waikiki open again?",
      a: "Yes. The rooftop restaurant is reopening after its monsoon break, on 28th October 2026.",
    },
    {
      q: "Where is The Nest at Waikiki located?",
      a: "It is on the 2nd floor of the Grand Pavilion at Peninsula Grand Hotel, Sakinaka Junction, Andheri East, Mumbai 400072.",
    },
    {
      q: "What are the opening hours of The Nest at Waikiki?",
      a: "The rooftop is open every night from 6:00 PM to 1:30 AM.",
    },
    {
      q: "What kind of food and drinks are served at The Nest at Waikiki?",
      a: "The menu blends Japanese and Continental cuisine, with dishes such as Tebasake, Furikake Prawns and Creamy Salmon, alongside tiki-inspired cocktails like the Island Grog and Waikiki Grog 2.0.",
    },
    {
      q: "How can I book a table at The Nest at Waikiki?",
      a: "Call +91 81500 00345 or reserve online at thenestatwaikiki.com/book. The hosting team confirms bookings via WhatsApp.",
    },
    {
      q: "Is there a dress code or cover charge at The Nest at Waikiki?",
      a: "The dress code is smart casual, and open footwear and athletic apparel are discouraged. A cover charge applies on Fridays and Saturdays for skyline-edge seating.",
    },
    {
      q: "Is The Nest at Waikiki a good venue for birthdays and celebrations?",
      a: "Yes. The rooftop setting suits birthdays, anniversaries, date nights and private gatherings. Advance booking is recommended.",
    },
  ].map(({ q, a }) => ({
    "@type": "Question",
    name: q,
    acceptedAnswer: { "@type": "Answer", text: a },
  })),
};

export default function BlogPostRooftopReopening() {
  useEffect(() => {
    const lenis = new Lenis({ lerp: 0.08, smoothWheel: true });
    lenis.on("scroll", ScrollTrigger.update);
    const tick = gsap.ticker.add((time) => lenis.raf(time * 1000));
    gsap.ticker.lagSmoothing(0);
    return () => { gsap.ticker.remove(tick); lenis.destroy(); };
  }, []);

  return (
    <main className="bg-nest-black min-h-screen">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <CustomCursor />
      <Navbar />

      {/* Hero */}
      <section className="relative pt-44 pb-16 px-6 overflow-hidden">
        <div className="absolute top-0 right-0 w-[40vw] h-[40vw] rounded-full bg-nest-gold/5 blur-3xl pointer-events-none" />
        <div className="max-w-4xl mx-auto relative z-10">
          {/* Breadcrumb */}
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="flex items-center gap-2 mb-8 text-[10px] tracking-widest uppercase font-light" style={{ fontFamily: "var(--font-inter), sans-serif" }}>
            <Link href="/" className="text-nest-cream/70 hover:text-nest-gold transition-colors cursor-none">Home</Link>
            <span className="text-nest-cream/70">·</span>
            <Link href="/blog" className="text-nest-cream/70 hover:text-nest-gold transition-colors cursor-none">Journal</Link>
            <span className="text-nest-cream/70">·</span>
            <span className="text-nest-gold">Reopening</span>
          </motion.div>

          {/* Tags */}
          <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.1 }} className="flex flex-wrap gap-2 mb-6">
            {post.tags.map((tag) => (
              <span key={tag} className="bg-nest-dark border border-nest-gold/15 text-nest-gold text-[9px] px-3 py-1 rounded-full tracking-widest uppercase font-medium" style={{ fontFamily: "var(--font-inter), sans-serif" }}>{tag}</span>
            ))}
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.0, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
            className="font-cormorant font-light text-[clamp(2.2rem,6vw,4.5rem)] text-nest-cream leading-tight mb-6"
            style={{ fontFamily: "var(--font-cormorant), serif" }}
          >
            {post.title}
          </motion.h1>

          <motion.time
            dateTime={post.date}
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.7, delay: 0.25 }}
            className="block text-nest-cream/70 text-[10px] tracking-[0.3em] uppercase font-light"
            style={{ fontFamily: "var(--font-inter), sans-serif" }}
          >
            {formatPostDate(post.date)}
          </motion.time>
        </div>
      </section>

      {/* Article */}
      <section className="px-6 pb-32">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.3 }}
            className="prose-nest"
          >
            <p>When the monsoon arrives in Mumbai, open-air venues pause for the rains. Now the skies are clearing, the evenings are cooling and the lights are coming back on above Sakinaka. The Nest at Waikiki, the rooftop restaurant and cocktail bar at Peninsula Grand Hotel, is reopening for a new season of golden-hour dinners, tiki cocktails and nights under the stars.</p>
            <p>For returning guests, it is a welcome comeback. For anyone yet to climb up, it is the perfect time to start. Those planning an evening can also read the companion guide on <Link href="/blog/rooftop-dining-andheri-east-nest-at-waikiki">rooftop dining in Andheri East</Link>.</p>

            <h2>Why Rooftops Pause for the Monsoon, and Why the Return Matters</h2>
            <p>Open-air restaurants are built around the sky. During Mumbai&rsquo;s heavy rains, wind and wet weather make rooftop service impractical, so venues close temporarily rather than compromise comfort. It is a familiar rhythm in the city&rsquo;s hospitality scene.</p>
            <p>That makes the reopening of a rooftop restaurant in Andheri East a real moment on the social calendar. Post-monsoon Mumbai brings clearer horizons, fresher air and gentler evenings, which makes the coming months some of the best of the year for dining outdoors.</p>

            <h2>What Is The Nest at Waikiki?</h2>
            <p>Perched on the second floor of the Grand Pavilion at Peninsula Grand Hotel, The Nest at Waikiki describes itself as a high-fashion tropical sanctuary, where Hawaiian soul meets Mumbai&rsquo;s skyline. Opened in 2025, the rooftop is built around:</p>
            <ul>
              <li>A signature egg-shaped bar that anchors the space</li>
              <li>Panoramic skyline views across the city horizon</li>
              <li>Artisanal design touches and tropical cabanas (see the <Link href="/gallery">rooftop gallery</Link>)</li>
              <li>Three experiences in one venue: dine, sip and vibe</li>
            </ul>
            <p>Guests rate it 4.5 on Swiggy and Zomato, and its position above Andheri East&rsquo;s bustle gives it a character few neighbourhood venues match. You can learn more in the <Link href="/#about">our story</Link> section of the website.</p>

            <h2>A Menu Where Japanese Precision Meets Continental Comfort</h2>
            <p>The kitchen draws from two culinary worlds: the disciplined artistry of Japanese cooking and the hearty elegance of Continental cuisine. Signature plates include Tebasake, Treasure Pouch, Furikake Prawns, Prawn Tempura and Creamy Salmon, all designed for sharing under open skies. Browse the <Link href="/#menu">full menu</Link> before you book.</p>
            <p>Shared plates suit a rooftop evening. They keep conversation flowing, let groups order widely and make the table feel like a celebration.</p>

            <h2>Modern Tiki Mixology</h2>
            <p>The bar program pairs Polynesian tiki tradition with modern craft. Guests can look forward to creations such as the Powhiri Picante, Island Grog, Spicy Tropical Zombie and Waikiki Grog 2.0. Bold, tropical and made for sunset, they are a signature part of the rooftop experience.</p>
            <p>The rooftop is open again. <Link href="/book">Reserve your table at The Nest at Waikiki</Link> and be among the first back under the skyline. Call <a href="tel:+918150000345">+91 81500 00345</a>.</p>

            <h2>An Atmosphere for Every Evening</h2>
            <p>The rooftop shifts through the night, from calm golden hour to lively late hours with DJ-led energy. It suits:</p>
            <ul>
              <li>Date nights beneath an open sky</li>
              <li>Birthday and anniversary celebrations with a standout backdrop</li>
              <li>Friends&rsquo; reunions that run late</li>
              <li>After-work drinks for colleagues winding down</li>
              <li>Private and corporate gatherings that need a memorable setting</li>
            </ul>

            <h2>Plan Your Visit</h2>
            <ul>
              <li><strong>Location:</strong> 2nd Floor, Grand Pavilion, Peninsula Grand Hotel, Sakinaka Junction, Andheri East, Mumbai 400072</li>
              <li><strong>Timings:</strong> Every night, 6:00 PM to 1:30 AM</li>
              <li><strong>Dress code:</strong> Smart casual. Open footwear and athletic apparel are discouraged.</li>
              <li><strong>Reservations:</strong> Tables are held for up to 15 minutes past the booking slot.</li>
              <li><strong>Cover charge:</strong> Applicable on Fridays and Saturdays for skyline-edge seating.</li>
              <li><strong>Contact:</strong> <a href="tel:+918150000345">+91 81500 00345</a>, also reachable on WhatsApp</li>
            </ul>
            <p>Planning a birthday, date night or group evening? <Link href="/book">Book a table at The Nest at Waikiki</Link> today, and the hosting team will confirm on WhatsApp.</p>

            <h2>Why the Reopening Is Good News for Andheri East</h2>
            <p>For a part of Mumbai known for offices, travel and pace, a rooftop that invites guests to slow down is a valued addition to local life. Its return marks the start of the city&rsquo;s best outdoor season and gives residents and visitors a place to dine, sip and celebrate. Follow upcoming <Link href="/#events">DJ nights and events</Link> as the calendar is announced.</p>

            <h2>Frequently Asked Questions</h2>
            {faqs.map((item, i) => (
              <div key={item.q}>
                <p><strong>{i + 1}. {item.q}</strong></p>
                <p>{item.a}</p>
              </div>
            ))}
          </motion.div>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}
            className="mt-14 p-10 sm:p-14 glass-card rounded-3xl border border-nest-gold/20 text-center relative overflow-hidden"
          >
            <div className="absolute top-5 left-5 w-5 h-5 border-t border-l border-nest-gold/40" />
            <div className="absolute top-5 right-5 w-5 h-5 border-t border-r border-nest-gold/40" />
            <div className="absolute bottom-5 left-5 w-5 h-5 border-b border-l border-nest-gold/40" />
            <div className="absolute bottom-5 right-5 w-5 h-5 border-b border-r border-nest-gold/40" />
            <p className="text-nest-gold text-[10px] tracking-[0.4em] uppercase mb-4 font-semibold" style={{ fontFamily: "var(--font-inter), sans-serif" }}>Reserve Now</p>
            <h3 className="font-cormorant text-3xl sm:text-4xl font-light text-nest-cream mb-4" style={{ fontFamily: "var(--font-cormorant), serif" }}>
              The Rooftop Is <span className="text-gold-gradient italic">Open Again</span>
            </h3>
            <p className="text-nest-cream/70 text-sm max-w-md mx-auto mb-8 font-light leading-relaxed" style={{ fontFamily: "var(--font-inter), sans-serif" }}>
              Reserve your table at The Nest at Waikiki and be among the first back under the skyline.
            </p>
            <Link
              href="/book"
              className="inline-block btn-gold rounded-full px-10 py-4 text-[10px] tracking-[0.25em] cursor-none"
              style={{ fontFamily: "var(--font-inter), sans-serif" }}
            >
              Book a Table
            </Link>
          </motion.div>

          {/* Back link */}
          <div className="mt-10 text-center">
            <Link href="/blog" className="text-nest-cream/70 hover:text-nest-gold text-xs tracking-widest uppercase transition-colors cursor-none" style={{ fontFamily: "var(--font-inter), sans-serif" }}>
              ← Back to Journal
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
