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

const post = getPost("rooftop-dining-andheri-east-nest-at-waikiki");

const faqs = [
  {
    q: "Is there a rooftop restaurant in Andheri East?",
    a: "Yes. The Nest at Waikiki is a rooftop restaurant and cocktail bar on the 2nd floor of Peninsula Grand Hotel, Sakinaka Junction, Andheri East.",
  },
  {
    q: "Is the rooftop open after the monsoon?",
    a: "Yes. It is reopening after its seasonal monsoon break, on 28th October 2026. Read the reopening announcement or check the Google Business Profile for the latest status.",
  },
  {
    q: "What are the timings?",
    a: "Open every night from 6:00 PM to 1:30 AM.",
  },
  {
    q: "What cuisine and drinks does it serve?",
    a: "Japanese and Continental plates, along with tiki-inspired cocktails such as the Island Grog and Waikiki Grog 2.0.",
  },
  {
    q: "What is the best time to visit a rooftop in Mumbai?",
    a: "Around sunset, when the light is softer and the temperature is more comfortable.",
  },
  {
    q: "How do I reserve a table?",
    a: "Call +91 81500 00345 or book online. The team confirms via WhatsApp.",
  },
  {
    q: "Are there any rules I should know about?",
    a: "Smart casual dress code, a 15-minute table hold and a cover charge on Fridays and Saturdays for skyline-edge seating.",
  },
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      q: "Is there a rooftop restaurant in Andheri East?",
      a: "Yes. The Nest at Waikiki is a rooftop restaurant and cocktail bar on the 2nd floor of Peninsula Grand Hotel, Sakinaka Junction, Andheri East, Mumbai.",
    },
    {
      q: "Is the rooftop at The Nest at Waikiki open after the monsoon?",
      a: "Yes. The rooftop is reopening on 28th October 2026 after its seasonal monsoon break. Check thenestatwaikiki.com or the Google Business Profile for the latest status.",
    },
    {
      q: "What are the timings of The Nest at Waikiki?",
      a: "The rooftop is open every night from 6:00 PM to 1:30 AM.",
    },
    {
      q: "What cuisine and drinks does The Nest at Waikiki serve?",
      a: "The menu features Japanese and Continental plates, along with tiki-inspired cocktails such as the Island Grog and Waikiki Grog 2.0.",
    },
    {
      q: "What is the best time to visit a rooftop restaurant in Mumbai?",
      a: "Around sunset is widely considered the best time, when the light is softer and the temperature is more comfortable. Arriving 30 to 45 minutes before sunset allows time to settle in and enjoy golden hour.",
    },
    {
      q: "How do I reserve a rooftop table at The Nest at Waikiki?",
      a: "Call +91 81500 00345 or book online at thenestatwaikiki.com/book. The team confirms reservations via WhatsApp.",
    },
    {
      q: "Are there any rules to know before visiting The Nest at Waikiki?",
      a: "The dress code is smart casual, tables are held for up to 15 minutes past the booking slot, and a cover charge applies on Fridays and Saturdays for skyline-edge seating.",
    },
  ].map(({ q, a }) => ({
    "@type": "Question",
    name: q,
    acceptedAnswer: { "@type": "Answer", text: a },
  })),
};

export default function BlogPostRooftopDiningAndheriEast() {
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
            <span className="text-nest-gold">Rooftop Dining</span>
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
            <p>Some evenings are meant to be spent above the city. As Mumbai&rsquo;s light turns golden and the horizon glows, a rooftop turns an ordinary dinner into an occasion. With the rains behind it, The Nest at Waikiki is welcoming guests back to its open-air terrace at Peninsula Grand Hotel, ready for a season of skyline dinners and tropical nights. New to the venue? Start with the story of its <Link href="/blog/the-nest-at-waikiki-rooftop-reopening-andheri-east">seasonal reopening</Link>.</p>

            <h2>The Lasting Appeal of Rooftop Dining in Mumbai</h2>
            <p>Rooftops hold a special place in Mumbai&rsquo;s social life. Open air, wider views and a sense of distance from street level create a mood that indoor rooms rarely match. Guests return for the same reasons: room to breathe, better conversation and a sense that the night is an event in itself.</p>
            <p>Demand for rooftop dining in Andheri East has grown alongside the neighbourhood. Residents and office-goers want an escape close to home, without a cross-city journey.</p>

            <h2>Why Post-Monsoon Is the Best Time to Dine Outdoors</h2>
            <p>Open-air restaurants in Mumbai generally close during the heaviest rains, which makes their return a seasonal highlight. After the monsoon, the city offers some of its best outdoor conditions:</p>
            <ul>
              <li>Clearer skies for sunsets and skyline views</li>
              <li>Fresher, cooler air after months of humidity</li>
              <li>Gentler evenings suited to long, unhurried dinners</li>
              <li>A festive mood as gatherings and celebrations pick up</li>
            </ul>

            <h2>Setting the Scene: Golden Hour to Afterhours</h2>
            <p>The Nest at Waikiki is designed around the rhythm of the evening. Doors open at 6:00 PM and the rooftop runs until 1:30 AM. Preview the space in the <Link href="/gallery">rooftop gallery</Link>.</p>
            <ul>
              <li><strong>Golden hour:</strong> Softer light, a calmer pace and a first round of drinks at the signature egg-shaped bar.</li>
              <li><strong>Twilight:</strong> The sky shifts colour while lighting and music settle into the mood.</li>
              <li><strong>Late night:</strong> The energy lifts with DJ-led sets and a livelier crowd.</li>
            </ul>
            <p>This progression is what separates rooftop dining from a standard restaurant visit. The setting changes while guests enjoy the meal.</p>
            <p>Want the best seat for sunset? <Link href="/book">Book your rooftop table at The Nest at Waikiki</Link> and plan your evening around golden hour. Call <a href="tel:+918150000345">+91 81500 00345</a>.</p>

            <h2>Dine: Japanese Precision, Continental Comfort</h2>
            <p>The kitchen blends Japanese technique with Continental warmth. Dishes such as Tebasake, Treasure Pouch, Furikake Prawns, Prawn Tempura and Creamy Salmon suit the rooftop format, and the shareable style keeps the table lively while letting groups sample across the menu. See the <Link href="/#menu">complete menu</Link>.</p>

            <h2>Sip: Modern Tiki Mixology</h2>
            <p>The bar leans into tropical craft, with signature serves like the Powhiri Picante, Island Grog, Spicy Tropical Zombie and Waikiki Grog 2.0. Bold and expressive, they pair naturally with open air and a skyline backdrop.</p>

            <h2>Vibe: DJ Nights Under the Stars</h2>
            <p>As night falls, the rooftop moves from dinner to celebration, with DJ sets and house grooves. Keep an eye on the <Link href="/#events">events calendar</Link> for upcoming nights. It suits guests who want dinner and an evening out in the same place.</p>

            <h2>Occasions That Shine on a Rooftop</h2>
            <ul>
              <li>Date nights and proposals with a romantic, skyline setting</li>
              <li>Birthday celebrations where the venue adds a sense of occasion</li>
              <li>Anniversaries that deserve something memorable</li>
              <li>Friends&rsquo; catch-ups that stretch late</li>
              <li>Corporate evenings and private parties that call for more than a boardroom</li>
            </ul>

            <h2>How to Plan the Perfect Rooftop Evening</h2>
            <ol>
              <li><strong>Book early,</strong> especially for weekends and sunset slots.</li>
              <li><strong>Arrive 30 to 45 minutes before sunset</strong> to settle in and catch golden hour.</li>
              <li><strong>Dress smart casual.</strong> Open footwear and athletic apparel are discouraged.</li>
              <li><strong>Know the cover charge.</strong> It applies on Fridays and Saturdays for skyline-edge seating.</li>
              <li><strong>Be on time.</strong> Tables are held for up to 15 minutes past the booking slot.</li>
            </ol>
            <p>Make your next evening unforgettable. <Link href="/book">Reserve your table at The Nest at Waikiki</Link> and enjoy Andheri East&rsquo;s rooftop season.</p>

            <h2>Easy to Reach in Andheri East</h2>
            <p>The Nest at Waikiki is on the 2nd floor of the Grand Pavilion at Peninsula Grand Hotel, Sakinaka Junction, Andheri East, Mumbai 400072. The area is well connected by road and metro, so guests can come straight from work or meet friends from across the western suburbs. Find all the details in the <Link href="/book">bookings section</Link>, or read more on the <Link href="/blog">blog</Link>.</p>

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
              Dine, Sip and <span className="text-gold-gradient italic">Unwind Above Andheri</span>
            </h3>
            <p className="text-nest-cream/70 text-sm max-w-md mx-auto mb-8 font-light leading-relaxed" style={{ fontFamily: "var(--font-inter), sans-serif" }}>
              Reserve your table at The Nest at Waikiki and enjoy Andheri East&rsquo;s rooftop season.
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
