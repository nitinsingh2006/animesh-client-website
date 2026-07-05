"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { ArrowRight, Flame, Star, ChefHat, Users, Award, Clock, MapPin } from "lucide-react"
import { SectionReveal, StaggerChildren, StaggerItem } from "@/components/section-reveal"

const sparks = [...Array(20)].map(() => ({
  width: 2 + Math.random() * 4,
  height: 2 + Math.random() * 4,
  left: `${Math.random() * 100}%`,
  top: `${Math.random() * 100}%`,
  duration: 3 + Math.random() * 2,
  delay: Math.random() * 2,
}))

// ─── Hero section content ──────────────────────────────
function Hero() {
  return (
    <section className="relative min-h-[90dvh] flex items-center justify-center overflow-hidden">
      {/* Warm ambient background */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#1A120B] via-[#2C1810] to-[#1A120B]" />
      <div className="absolute inset-0 opacity-20 bg-[radial-gradient(ellipse_at_top,_rgba(230,126,34,0.15),_transparent_60%)]" />

      {/* Floating particles / sparks */}
      {sparks.map((s, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full bg-[#E67E22]"
          style={{
            width: s.width,
            height: s.height,
            left: s.left,
            top: s.top,
          }}
          animate={{ y: [0, -30, 0], opacity: [0, 0.8, 0] }}
          transition={{ duration: s.duration, repeat: Infinity, delay: s.delay }}
        />
      ))}

      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 text-xs font-medium tracking-widest uppercase text-[#E67E22] border border-[#E67E22]/20 rounded-full mb-8">
            <Flame size={14} />A Culinary Legacy Since 2015
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-5xl sm:text-6xl md:text-8xl font-display font-bold mb-6 leading-[0.95] tracking-tight"
        >
          <span className="bg-gradient-to-r from-[#FFF5E6] via-[#FFE8CC] to-[#E67E22] bg-clip-text text-transparent">
            Taste the
          </span>
          <br />
          <span className="text-[#E67E22]">Untold</span> Stories
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-lg md:text-xl text-[#FDF6E9]/60 max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          Where heritage meets innovation. Sufiaana Rasoi crafts unforgettable dining experiences
          rooted in centuries of culinary tradition, reimagined for the modern palate.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Link
            href="/sufiaana-rasoi/menu"
            className="group px-8 py-4 bg-gradient-to-r from-[#E67E22] to-[#D35400] text-white font-semibold rounded-full hover:shadow-lg hover:shadow-[#E67E22]/30 transition-all duration-300 flex items-center gap-2"
          >
            Explore Our Menu
            <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
          </Link>
          <Link
            href="/sufiaana-rasoi/experience"
            className="px-8 py-4 text-[#FDF6E9] border border-[#E67E22]/30 rounded-full hover:bg-[#E67E22]/10 transition-all duration-300"
          >
            The Experience
          </Link>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <div className="w-6 h-10 rounded-full border-2 border-[#E67E22]/30 flex items-start justify-center p-1.5">
          <div className="w-1 h-2.5 bg-[#E67E22] rounded-full" />
        </div>
      </motion.div>
    </section>
  )
}

// ─── Stats ─────────────────────────────────────────────
function Stats() {
  const stats = [
    { value: "250+", label: "Signature Dishes", icon: ChefHat },
    { value: "12", label: "Expert Chefs", icon: Users },
    { value: "4.9", label: "Guest Rating", icon: Star },
    { value: "50K+", label: "Happy Guests", icon: Award },
  ]

  return (
    <section className="py-20 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-[#1A120B] to-[#2C1810]" />
      <div className="relative max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.7 }}
              className="text-center p-6 rounded-2xl bg-[#2C1810]/50 border border-[#E67E22]/10 backdrop-blur-sm"
            >
              <stat.icon className="w-8 h-8 text-[#E67E22] mx-auto mb-3" />
              <div className="text-3xl md:text-4xl font-display font-bold text-white mb-1">
                {stat.value}
              </div>
              <div className="text-sm text-[#FDF6E9]/50">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ─── Featured dishes ───────────────────────────────────
function FeaturedDishes() {
  const dishes = [
    {
      name: "Nihari Gosht",
      description:
        "Slow-cooked lamb shank with aromatic whole spices, served with saffron khamiri roti.",
      price: "₹1,200",
      tag: "Chef's Pick",
    },
    {
      name: "Truffle Paneer Tikka",
      description:
        "Cottage cheese marinated in white truffle oil and yogurt, grilled to perfection.",
      price: "₹850",
      tag: "Vegetarian",
    },
    {
      name: "Murgh Biryani",
      description: "Layers of fragrant basmati rice and tender chicken, finished with silver warq.",
      price: "₹1,100",
      tag: "Signature",
    },
    {
      name: "Haleem",
      description:
        "A rich, thick stew of pounded wheat, lentils, and mutton — comfort in every spoon.",
      price: "₹950",
      tag: "Seasonal",
    },
  ]

  return (
    <section className="py-32 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-[#2C1810] to-[#1A120B]" />
      <div className="relative max-w-7xl mx-auto px-6">
        <SectionReveal>
          <div className="text-center mb-16">
            <span className="text-[#E67E22] text-sm font-medium tracking-widest uppercase">
              Menu Highlights
            </span>
            <h2 className="text-4xl md:text-5xl font-display font-bold text-white mt-3">
              Signature <span className="text-[#E67E22]">Creations</span>
            </h2>
            <p className="text-[#FDF6E9]/50 mt-4 max-w-2xl mx-auto">
              Each dish is a masterpiece, crafted with rare spices, fresh ingredients, and decades
              of culinary wisdom.
            </p>
          </div>
        </SectionReveal>

        <StaggerChildren>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {dishes.map((dish) => (
              <StaggerItem key={dish.name}>
                <div className="group relative overflow-hidden rounded-2xl border border-[#E67E22]/10 bg-gradient-to-br from-[#2C1810] to-[#1A120B] p-8 hover:border-[#E67E22]/30 transition-all duration-500">
                  <div className="flex justify-between items-start mb-4">
                    <span className="inline-block px-3 py-1 text-xs font-medium text-[#E67E22] border border-[#E67E22]/20 rounded-full">
                      {dish.tag}
                    </span>
                    <span className="text-xl font-display font-bold text-[#E67E22]">
                      {dish.price}
                    </span>
                  </div>
                  <h3 className="text-2xl font-display font-bold text-white mb-2">{dish.name}</h3>
                  <p className="text-[#FDF6E9]/50 text-sm leading-relaxed">{dish.description}</p>
                  <div className="absolute -bottom-20 -right-20 w-40 h-40 bg-[#E67E22]/5 rounded-full blur-3xl group-hover:bg-[#E67E22]/10 transition-colors" />
                </div>
              </StaggerItem>
            ))}
          </div>
        </StaggerChildren>

        <div className="text-center mt-12">
          <Link
            href="/sufiaana-rasoi/menu"
            className="inline-flex items-center gap-2 px-8 py-4 border border-[#E67E22]/30 text-[#E67E22] rounded-full hover:bg-[#E67E22]/10 transition-all duration-300 group"
          >
            View Full Menu
            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>
    </section>
  )
}

// ─── About teaser ──────────────────────────────────────
function AboutTeaser() {
  return (
    <section className="py-32 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-[#1A120B] to-[#2C1810]" />
      <div className="relative max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <SectionReveal>
            <div>
              <span className="text-[#E67E22] text-sm font-medium tracking-widest uppercase">
                Our Story
              </span>
              <h2 className="text-4xl md:text-5xl font-display font-bold text-white mt-3 mb-6">
                From <span className="text-[#E67E22]">Royal Kitchens</span> to Your Table
              </h2>
              <div className="space-y-4 text-[#FDF6E9]/60 leading-relaxed">
                <p>
                  Sufiaana Rasoi was born from a deep reverence for the lost art of royal Mughlai
                  cooking. Our founder, Chef Ayaan Khan, trained in the kitchens of Rampur and
                  Awadh, bringing forward recipes that had been guarded for generations.
                </p>
                <p>
                  Today, we marry centuries-old techniques with modern presentation and
                  farm-to-table philosophy. Every spice is hand-ground, every daig is slow-cooked
                  overnight, and every plate is a story waiting to be told.
                </p>
              </div>
              <div className="flex flex-wrap gap-4 mt-8">
                {["Heritage Recipes", "Farm-to-Table", "Wood-Fired Oven", "Slow Cooking"].map(
                  (item) => (
                    <span
                      key={item}
                      className="px-4 py-2 text-sm text-[#E67E22] border border-[#E67E22]/20 rounded-full"
                    >
                      {item}
                    </span>
                  ),
                )}
              </div>
              <Link
                href="/sufiaana-rasoi/about"
                className="inline-flex items-center gap-2 mt-8 text-[#E67E22] font-semibold group"
              >
                Read Our Story{" "}
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </SectionReveal>
          <SectionReveal>
            <div className="relative">
              <div className="aspect-[4/5] rounded-3xl overflow-hidden border border-[#E67E22]/10 bg-gradient-to-br from-[#2C1810] to-[#1A120B] flex items-center justify-center">
                <div className="text-center p-12">
                  <div className="w-24 h-24 mx-auto rounded-full bg-gradient-to-br from-[#E67E22]/20 to-[#E67E22]/5 border border-[#E67E22]/20 flex items-center justify-center mb-6">
                    <ChefHat size={40} className="text-[#E67E22]" />
                  </div>
                  <p className="text-[#FDF6E9]/50 italic">
                    &ldquo;We don&apos;t just serve food — we serve memories passed down through
                    generations.&rdquo;
                  </p>
                  <p className="text-[#E67E22] mt-4 font-semibold">— Chef Ayaan Khan</p>
                </div>
              </div>
              <div className="absolute -bottom-4 -right-4 w-32 h-32 rounded-full bg-[#E67E22]/5 blur-3xl" />
            </div>
          </SectionReveal>
        </div>
      </div>
    </section>
  )
}

// ─── Experience teaser ─────────────────────────────────
function ExperienceTeaser() {
  const experiences = [
    {
      title: "Private Dining",
      desc: "Intimate gatherings in our heritage courtyard setting.",
      icon: Flame,
    },
    { title: "Chef's Table", desc: "An exclusive 8-course journey with Chef Ayaan.", icon: Star },
    {
      title: "Corporate Events",
      desc: "Tailored menus for board dinners and celebrations.",
      icon: Users,
    },
    { title: "Cooking Workshops", desc: "Learn the secrets of royal Awadhi cuisine.", icon: Award },
  ]

  return (
    <section className="py-32 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-[#2C1810] to-[#1A120B]" />
      <div className="relative max-w-7xl mx-auto px-6">
        <SectionReveal>
          <div className="text-center mb-16">
            <span className="text-[#E67E22] text-sm font-medium tracking-widest uppercase">
              Experiences
            </span>
            <h2 className="text-4xl md:text-5xl font-display font-bold text-white mt-3">
              More Than <span className="text-[#E67E22]">Dining</span>
            </h2>
          </div>
        </SectionReveal>
        <StaggerChildren>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {experiences.map((exp) => (
              <StaggerItem key={exp.title}>
                <div className="group p-8 rounded-2xl border border-[#E67E22]/10 bg-gradient-to-br from-[#1A120B] to-[#2C1810] hover:border-[#E67E22]/30 transition-all duration-500 flex items-start gap-6">
                  <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-[#E67E22]/20 to-[#E67E22]/5 flex items-center justify-center flex-shrink-0">
                    <exp.icon className="text-[#E67E22]" size={24} />
                  </div>
                  <div>
                    <h3 className="text-xl font-display font-bold text-white mb-2">{exp.title}</h3>
                    <p className="text-[#FDF6E9]/50 text-sm leading-relaxed mb-4">{exp.desc}</p>
                    <Link
                      href="/sufiaana-rasoi/experience"
                      className="text-[#E67E22] text-sm font-medium flex items-center gap-1 group/link"
                    >
                      Learn More{" "}
                      <ArrowRight
                        size={14}
                        className="transition-transform group-hover/link:translate-x-1"
                      />
                    </Link>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </div>
        </StaggerChildren>
      </div>
    </section>
  )
}

// ─── Testimonials teaser ───────────────────────────────
function Testimonials() {
  const reviews = [
    {
      name: "Priyanka Verma",
      role: "Food Blogger",
      text: "The Nihari is quite simply the best I have ever had outside of Rampur. The depth of flavor is extraordinary.",
    },
    {
      name: "Raj Malhotra",
      role: "Regular Guest",
      text: "Sufiaana Rasoi is not just a restaurant — it is a pilgrimage. Every visit feels like a journey into history.",
    },
    {
      name: "Fatima Khan",
      role: "Chef & Author",
      text: "Authentic, soulful, and deeply respectful of tradition. This is how Mughlai food should taste.",
    },
  ]

  return (
    <section className="py-32 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-[#1A120B] to-[#2C1810]" />
      <div className="relative max-w-7xl mx-auto px-6">
        <SectionReveal>
          <div className="text-center mb-16">
            <span className="text-[#E67E22] text-sm font-medium tracking-widest uppercase">
              What Guests Say
            </span>
            <h2 className="text-4xl md:text-5xl font-display font-bold text-white mt-3">
              Rave <span className="text-[#E67E22]">Reviews</span>
            </h2>
          </div>
        </SectionReveal>
        <StaggerChildren>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {reviews.map((review) => (
              <StaggerItem key={review.name}>
                <div className="h-full p-8 rounded-2xl border border-[#E67E22]/10 bg-gradient-to-br from-[#2C1810] to-[#1A120B]">
                  <div className="flex gap-1 mb-6">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={16} className="text-[#E67E22] fill-[#E67E22]" />
                    ))}
                  </div>
                  <p className="text-[#FDF6E9]/70 leading-relaxed mb-6 italic">
                    &ldquo;{review.text}&rdquo;
                  </p>
                  <div className="pt-6 border-t border-[#E67E22]/10">
                    <div className="font-semibold text-white">{review.name}</div>
                    <div className="text-sm text-[#FDF6E9]/50">{review.role}</div>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </div>
        </StaggerChildren>
      </div>
    </section>
  )
}

// ─── CTA ───────────────────────────────────────────────
function CTA() {
  return (
    <section className="py-32 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-[#2C1810] to-[#1A120B]" />
      <div className="relative max-w-4xl mx-auto px-6 text-center">
        <SectionReveal>
          <h2 className="text-4xl md:text-6xl font-display font-bold text-white mb-6">
            Reserve Your <span className="text-[#E67E22]">Table</span>
          </h2>
          <p className="text-[#FDF6E9]/50 text-lg mb-10 max-w-2xl mx-auto">
            Every meal at Sufiaana is an event. Book in advance to secure the best experience.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/sufiaana-rasoi/contact"
              className="px-10 py-4 bg-gradient-to-r from-[#E67E22] to-[#D35400] text-white font-semibold rounded-full hover:shadow-lg hover:shadow-[#E67E22]/30 transition-all duration-300 flex items-center gap-2"
            >
              Book Now <ArrowRight size={18} />
            </Link>
            <Link
              href="/sufiaana-rasoi/menu"
              className="px-10 py-4 text-[#FDF6E9] border border-[#E67E22]/30 rounded-full hover:bg-[#E67E22]/10 transition-all duration-300"
            >
              View Menu
            </Link>
          </div>
          <div className="flex items-center justify-center gap-6 mt-8 text-sm text-[#FDF6E9]/40">
            <span className="flex items-center gap-1.5">
              <Clock size={14} /> Reservation Only
            </span>
            <span>|</span>
            <span className="flex items-center gap-1.5">
              <MapPin size={14} /> Chandigarh, India
            </span>
          </div>
        </SectionReveal>
      </div>
    </section>
  )
}

// ─── Main Page ─────────────────────────────────────────
export default function SufiaanaRasoiPage() {
  return (
    <>
      <Hero />
      <Stats />
      <FeaturedDishes />
      <AboutTeaser />
      <ExperienceTeaser />
      <Testimonials />
      <CTA />
    </>
  )
}
