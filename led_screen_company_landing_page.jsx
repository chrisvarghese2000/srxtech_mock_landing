import React from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import {
  Phone,
  ArrowRight,
  Check,
  Clock3,
  ShieldCheck,
  Star,
  Building2,
  Church,
  Music2,
  Briefcase,
  PartyPopper,
  MonitorPlay,
  PanelsTopLeft,
  Tv2,
  MapPin,
} from "lucide-react";

const clientLogos = ["VISION", "NOVA", "AURELIA", "SUMMIT", "LUXE", "AMPLIFY"];

const testimonials = [
  {
    quote:
      "Fast quote, clean install, zero stress. The LED wall made our wedding feel like a luxury production.",
    name: "Sarah M.",
    role: "Wedding Client",
  },
  {
    quote:
      "They handled setup, testing, and breakdown flawlessly. The screen looked incredible for our keynote.",
    name: "Daniel R.",
    role: "Corporate Event Producer",
  },
  {
    quote:
      "Reliable team, bright panels, and real communication. We booked them again for our next venue launch.",
    name: "Maya T.",
    role: "Venue Manager",
  },
];

const services = [
  {
    title: "Event Rentals",
    icon: MonitorPlay,
    image:
      "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?auto=format&fit=crop&w=1200&q=80",
    description:
      "Indoor and outdoor LED wall rentals for weddings, concerts, conferences, and live experiences that need to stand out.",
  },
  {
    title: "LED Installations",
    icon: PanelsTopLeft,
    image:
      "https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=1200&q=80",
    description:
      "Permanent and semi-permanent LED display installation for venues, churches, retail spaces, and commercial environments.",
  },
  {
    title: "LED Screen Sales",
    icon: Tv2,
    image:
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=80",
    description:
      "Purchase premium LED panels with expert guidance on sizing, pixel pitch, mounting, processors, and long-term support.",
  },
];

const portfolio = [
  {
    title: "Wedding LED Wall – Chicago",
    type: "Full Ceremony Backdrop",
    image:
      "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "Corporate Event – 500+ attendees",
    type: "Main Stage LED Wall",
    image:
      "https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "Venue Installation – Downtown",
    type: "Permanent LED Display",
    image:
      "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "Trade Show Booth – Custom Build",
    type: "High-Impact Brand Display",
    image:
      "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "Church LED Upgrade",
    type: "Stage Visual Enhancement",
    image:
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "Nightclub Visual Wall",
    type: "Immersive Venue Experience",
    image:
      "https://images.unsplash.com/photo-1571266028243-d220c9adf3aa?auto=format&fit=crop&w=1200&q=80",
  },
];

const packages = [
  {
    name: "Starter Event Package",
    price: "$1,500–$2,500",
    description: "For intimate events that still need a premium visual centerpiece.",
    features: [
      "Small-format LED wall",
      "Delivery + setup",
      "On-site testing",
      "Ideal for weddings & private events",
    ],
  },
  {
    name: "Pro Event Package",
    price: "$3,000–$5,500",
    description: "For events that need stronger visual impact and professional support.",
    features: [
      "Medium LED wall configuration",
      "Processor + cabling included",
      "Full install + teardown",
      "Best for corporate & live events",
    ],
    featured: true,
  },
  {
    name: "Premium Event Package",
    price: "$6,000+",
    description: "For large-scale productions, venues, and custom experiences.",
    features: [
      "Large custom LED wall",
      "Advanced staging coordination",
      "Operator support available",
      "Best for concerts, expos & venues",
    ],
  },
];

const industries = [
  { title: "Weddings", icon: PartyPopper },
  { title: "Corporate Events", icon: Briefcase },
  { title: "Trade Shows", icon: Building2 },
  { title: "Nightclubs / Venues", icon: Music2 },
  { title: "Churches", icon: Church },
];

const differentiators = [
  "Fast response in under 30 minutes",
  "Professional setup team",
  "High-quality LED panels",
  "Stress-free service from quote to teardown",
];

function SectionHeading({ eyebrow, title, description }) {
  return (
    <div className="max-w-3xl space-y-4">
      <Badge className="border border-cyan-400/30 bg-cyan-400/10 px-3 py-1 text-cyan-300 hover:bg-cyan-400/10">
        {eyebrow}
      </Badge>
      <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-5xl">
        {title}
      </h2>
      {description ? (
        <p className="text-base leading-7 text-zinc-400 sm:text-lg">{description}</p>
      ) : null}
    </div>
  );
}

export default function LedScreenLandingPage() {
  return (
    <div className="min-h-screen bg-black text-white selection:bg-cyan-400/30 selection:text-white">
      <div className="fixed inset-0 -z-20 bg-[radial-gradient(circle_at_top,rgba(59,130,246,0.16),transparent_25%),radial-gradient(circle_at_right,rgba(168,85,247,0.14),transparent_25%),linear-gradient(to_bottom,#050505,#09090b_35%,#050505)]" />
      <div className="fixed inset-0 -z-10 bg-[linear-gradient(to_right,rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:44px_44px] opacity-20" />

      <header className="sticky top-0 z-50 border-b border-white/10 bg-black/60 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <a href="#top" className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-400 to-violet-500 font-black text-black shadow-[0_0_30px_rgba(34,211,238,0.35)]">
              LX
            </div>
            <div>
              <div className="text-sm font-semibold uppercase tracking-[0.25em] text-zinc-400">
                LED Display Co.
              </div>
              <div className="text-base font-semibold text-white">Rental • Sales • Installation</div>
            </div>
          </a>

          <nav className="hidden items-center gap-8 text-sm text-zinc-300 md:flex">
            <a href="#services" className="transition hover:text-white">Services</a>
            <a href="#portfolio" className="transition hover:text-white">Portfolio</a>
            <a href="#pricing" className="transition hover:text-white">Packages</a>
            <a href="#contact" className="transition hover:text-white">Contact</a>
          </nav>

          <Button asChild className="rounded-full bg-white px-5 text-black hover:bg-zinc-200">
            <a href="#contact">Get a Quote</a>
          </Button>
        </div>
      </header>

      <main id="top" className="scroll-smooth">
        <section className="relative overflow-hidden">
          <div className="absolute inset-0">
            <video
              className="h-full w-full object-cover opacity-35"
              autoPlay
              muted
              loop
              playsInline
              poster="https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?auto=format&fit=crop&w=1800&q=80"
            >
              <source src="https://cdn.coverr.co/videos/coverr-crowd-at-a-concert-1569646608205?download=1080p" type="video/mp4" />
            </video>
            <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/60 to-black" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(0,0,0,0.45)_50%,rgba(0,0,0,0.88)_100%)]" />
          </div>

          <div className="relative mx-auto grid min-h-[calc(100vh-80px)] max-w-7xl items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[1.15fr_0.85fr] lg:px-8 lg:py-20">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="max-w-3xl space-y-8"
            >
              <Badge className="w-fit rounded-full border border-amber-400/30 bg-amber-400/10 px-4 py-1.5 text-amber-300 hover:bg-amber-400/10">
                Limited availability for weekends
              </Badge>

              <div className="space-y-4">
                <h1 className="max-w-4xl text-5xl font-semibold leading-[0.95] tracking-tight text-white sm:text-6xl md:text-7xl lg:text-8xl">
                  Make Your Event <span className="bg-gradient-to-r from-cyan-300 via-cyan-400 to-violet-400 bg-clip-text text-transparent">Impossible to Ignore</span>
                </h1>
                <p className="max-w-2xl text-lg leading-8 text-zinc-300 sm:text-xl">
                  LED Screen Rentals, Installations &amp; Sales – Fast, Reliable, Professional.
                </p>
                <p className="max-w-2xl text-sm leading-7 text-zinc-400 sm:text-base">
                  Built for lead generation with local SEO terms like <span className="text-white">LED screen rental [city]</span>, <span className="text-white">LED wall rental</span>, and <span className="text-white">LED display installation</span> woven naturally into the page.
                </p>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row">
                <Button asChild size="lg" className="h-14 rounded-full bg-white px-7 text-base font-semibold text-black hover:bg-zinc-200">
                  <a href="#contact">
                    Get a Quote in 30 Minutes <ArrowRight className="ml-2 h-4 w-4" />
                  </a>
                </Button>
                <Button asChild size="lg" variant="outline" className="h-14 rounded-full border-white/20 bg-white/5 px-7 text-base text-white hover:bg-white/10">
                  <a href="#portfolio">View Our Work</a>
                </Button>
              </div>

              <div className="grid max-w-2xl grid-cols-2 gap-4 pt-4 sm:grid-cols-4">
                {[
                  ["100+", "events & businesses served"],
                  ["<30 min", "average response time"],
                  ["Same-week", "availability on many installs"],
                  ["5★", "client-rated service"],
                ].map(([value, label]) => (
                  <div key={label} className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-sm">
                    <div className="text-2xl font-semibold text-white">{value}</div>
                    <div className="mt-1 text-xs uppercase tracking-[0.2em] text-zinc-400">{label}</div>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.15 }}
              className="rounded-[2rem] border border-white/10 bg-white/5 p-5 shadow-2xl shadow-cyan-500/10 backdrop-blur-xl"
            >
              <div className="mb-5 flex items-center justify-between">
                <div>
                  <div className="text-sm uppercase tracking-[0.25em] text-zinc-400">Fast Quote Form</div>
                  <div className="mt-1 text-2xl font-semibold text-white">Check Availability</div>
                </div>
                <div className="rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-1 text-xs font-medium text-emerald-300">
                  30-minute response goal
                </div>
              </div>

              <div className="grid gap-3">
                <Input className="h-12 rounded-2xl border-white/10 bg-black/40 text-white placeholder:text-zinc-500" placeholder="Name" />
                <Input className="h-12 rounded-2xl border-white/10 bg-black/40 text-white placeholder:text-zinc-500" placeholder="Phone" />
                <Input className="h-12 rounded-2xl border-white/10 bg-black/40 text-white placeholder:text-zinc-500" placeholder="Event date" />
                <Input className="h-12 rounded-2xl border-white/10 bg-black/40 text-white placeholder:text-zinc-500" placeholder="Budget" />
                <Textarea className="min-h-[110px] rounded-2xl border-white/10 bg-black/40 text-white placeholder:text-zinc-500" placeholder="Tell us about your event or installation" />
                <Button className="mt-2 h-12 rounded-2xl bg-gradient-to-r from-cyan-400 to-violet-500 text-base font-semibold text-black hover:opacity-90">
                  Get My Quote
                </Button>
                <div className="flex items-center gap-2 text-sm text-zinc-400">
                  <Clock3 className="h-4 w-4 text-cyan-300" />
                  Short form. Fast reply. No back-and-forth.
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        <section className="border-y border-white/10 bg-zinc-950/80">
          <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <p className="text-sm uppercase tracking-[0.3em] text-zinc-400">Trusted by 100+ events and businesses</p>
                <h2 className="mt-2 text-2xl font-semibold text-white sm:text-3xl">Premium visuals. Dependable execution.</h2>
              </div>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
                {clientLogos.map((logo) => (
                  <div
                    key={logo}
                    className="flex h-16 min-w-[120px] items-center justify-center rounded-2xl border border-white/10 bg-white/[0.03] px-5 text-sm font-semibold tracking-[0.28em] text-zinc-500"
                  >
                    {logo}
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-10 grid gap-4 md:grid-cols-3">
              {testimonials.map((item) => (
                <Card key={item.name} className="rounded-[1.75rem] border-white/10 bg-white/[0.03] text-white">
                  <CardContent className="p-6">
                    <div className="mb-4 flex gap-1 text-cyan-300">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star key={i} className="h-4 w-4 fill-current" />
                      ))}
                    </div>
                    <p className="text-base leading-7 text-zinc-300">“{item.quote}”</p>
                    <div className="mt-5 border-t border-white/10 pt-4">
                      <div className="font-medium text-white">{item.name}</div>
                      <div className="text-sm text-zinc-500">{item.role}</div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section id="services" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Services"
            title="Everything you need to rent, install, or buy LED screens with confidence"
            description="Minimal copy. Clear value. Strong visuals. Built to convert local traffic searching for LED wall rental and LED display installation services."
          />

          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <motion.div
                  key={service.title}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5, delay: index * 0.08 }}
                >
                  <Card className="group overflow-hidden rounded-[2rem] border-white/10 bg-white/[0.03] text-white transition duration-300 hover:-translate-y-1 hover:border-cyan-400/30 hover:bg-white/[0.045]">
                    <div className="relative h-64 overflow-hidden">
                      <img
                        src={service.image}
                        alt={service.title}
                        className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
                      <div className="absolute left-5 top-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-black/60 text-cyan-300 backdrop-blur-sm">
                        <Icon className="h-6 w-6" />
                      </div>
                    </div>
                    <CardContent className="p-6">
                      <h3 className="text-2xl font-semibold">{service.title}</h3>
                      <p className="mt-3 text-base leading-7 text-zinc-400">{service.description}</p>
                      <a href="#contact" className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-cyan-300 transition hover:text-cyan-200">
                        Learn More <ArrowRight className="h-4 w-4" />
                      </a>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </section>

        <section id="portfolio" className="border-y border-white/10 bg-zinc-950/60">
          <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
            <SectionHeading
              eyebrow="Portfolio / Case Studies"
              title="Real setups. Real impact. Real-world proof."
              description="Use this section to showcase event LED walls, before-and-after installations, and local projects that build trust fast."
            />

            <div className="mt-12 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
              {portfolio.map((item, index) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.5, delay: index * 0.06 }}
                  className="group relative overflow-hidden rounded-[1.75rem] border border-white/10"
                >
                  <div className="aspect-[4/5] overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-5">
                    <div className="inline-block rounded-full border border-white/10 bg-black/50 px-3 py-1 text-xs uppercase tracking-[0.25em] text-zinc-300 backdrop-blur-sm">
                      {item.type}
                    </div>
                    <h3 className="mt-3 text-xl font-semibold text-white">{item.title}</h3>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section id="pricing" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Packages"
            title="Simple pricing tiers that help visitors self-qualify fast"
            description="Clear ranges reduce friction and increase quote intent while keeping room for custom scope."
          />

          <div className="mt-12 grid gap-6 xl:grid-cols-3">
            {packages.map((pkg, index) => (
              <motion.div
                key={pkg.name}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
              >
                <Card
                  className={`h-full rounded-[2rem] border text-white ${
                    pkg.featured
                      ? "border-cyan-400/40 bg-gradient-to-b from-cyan-400/10 to-violet-500/10 shadow-[0_0_60px_rgba(34,211,238,0.08)]"
                      : "border-white/10 bg-white/[0.03]"
                  }`}
                >
                  <CardContent className="flex h-full flex-col p-8">
                    {pkg.featured ? (
                      <Badge className="mb-4 w-fit border border-cyan-400/30 bg-cyan-400/10 text-cyan-300 hover:bg-cyan-400/10">
                        Most Popular
                      </Badge>
                    ) : null}
                    <h3 className="text-2xl font-semibold">{pkg.name}</h3>
                    <div className="mt-4 text-4xl font-semibold tracking-tight text-white">{pkg.price}</div>
                    <p className="mt-3 text-base leading-7 text-zinc-400">{pkg.description}</p>
                    <div className="mt-6 space-y-3">
                      {pkg.features.map((feature) => (
                        <div key={feature} className="flex items-start gap-3 text-sm text-zinc-300">
                          <div className="mt-0.5 flex h-5 w-5 items-center justify-center rounded-full bg-cyan-400/15 text-cyan-300">
                            <Check className="h-3.5 w-3.5" />
                          </div>
                          <span>{feature}</span>
                        </div>
                      ))}
                    </div>
                    <Button className="mt-8 h-12 rounded-full bg-white text-black hover:bg-zinc-200">
                      Check Availability
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </section>

        <section className="border-y border-white/10 bg-zinc-950/70">
          <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
            <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
              <SectionHeading
                eyebrow="How It Works"
                title="A fast 3-step process designed to remove friction"
                description="Perfect for mobile visitors who want answers quickly and do not want to fill out a long form."
              />

              <div className="grid gap-5">
                {[
                  ["01", "Tell us about your event", "Share your date, venue, audience size, and what kind of LED screen setup you need."],
                  ["02", "Get a fast quote", "We recommend the right LED wall rental or installation solution and send pricing fast."],
                  ["03", "We deliver & set up", "Our team handles delivery, installation, testing, and teardown so you can focus on the event."],
                ].map(([num, title, desc]) => (
                  <div key={num} className="rounded-[1.75rem] border border-white/10 bg-white/[0.03] p-6 sm:p-7">
                    <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
                      <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-400 to-violet-500 text-lg font-black text-black">
                        {num}
                      </div>
                      <div>
                        <h3 className="text-2xl font-semibold text-white">{title}</h3>
                        <p className="mt-2 max-w-xl text-base leading-7 text-zinc-400">{desc}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-2">
            <div className="rounded-[2rem] border border-white/10 bg-white/[0.03] p-8">
              <SectionHeading
                eyebrow="Why Choose Us"
                title="Built around the details that actually close leads"
                description="The strongest conversion points are fast response, professional execution, and zero-hassle communication."
              />
              <div className="mt-8 grid gap-4">
                {differentiators.map((item) => (
                  <div key={item} className="flex items-start gap-4 rounded-2xl border border-white/10 bg-black/30 p-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-cyan-400/10 text-cyan-300">
                      <ShieldCheck className="h-5 w-5" />
                    </div>
                    <div className="text-base text-zinc-300">{item}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-[2rem] border border-white/10 bg-gradient-to-br from-cyan-400/10 via-transparent to-violet-500/10 p-8">
              <SectionHeading
                eyebrow="Industries / Use Cases"
                title="Designed for the events and venues that need impact fast"
                description="This supports relevance for commercial, event, and venue search intent."
              />
              <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {industries.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div key={item.title} className="flex items-center gap-4 rounded-2xl border border-white/10 bg-black/30 p-5">
                      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/5 text-cyan-300">
                        <Icon className="h-6 w-6" />
                      </div>
                      <div className="text-lg font-medium text-white">{item.title}</div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 pb-8 sm:px-6 lg:px-8">
          <div className="overflow-hidden rounded-[2.25rem] border border-cyan-400/20 bg-[radial-gradient(circle_at_top_left,rgba(34,211,238,0.16),transparent_30%),radial-gradient(circle_at_bottom_right,rgba(168,85,247,0.16),transparent_30%),#09090b] p-8 shadow-[0_0_80px_rgba(34,211,238,0.08)] sm:p-10 lg:p-12">
            <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
              <div>
                <p className="text-sm uppercase tracking-[0.28em] text-cyan-300">Final CTA</p>
                <h2 className="mt-3 text-4xl font-semibold tracking-tight text-white sm:text-5xl">
                  Ready to elevate your event?
                </h2>
                <p className="mt-4 max-w-2xl text-lg leading-8 text-zinc-300">
                  Get a fast quote for your LED screen rental, LED wall rental, or LED display installation project today.
                </p>
              </div>
              <Button asChild className="h-14 rounded-full bg-white px-7 text-base text-black hover:bg-zinc-200">
                <a href="#contact">Get Your Quote Today</a>
              </Button>
            </div>
          </div>
        </section>

        <section id="contact" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
            <div className="space-y-6">
              <SectionHeading
                eyebrow="Contact"
                title="Speak with a real person and get your quote moving"
                description="Keep the form short to maximize submissions. Add your city name here for stronger local SEO, such as LED screen rental Chicago or LED wall rental Dallas."
              />

              <div className="grid gap-4">
                <a
                  href="tel:+13125551234"
                  className="flex items-center gap-4 rounded-[1.5rem] border border-white/10 bg-white/[0.03] p-5 transition hover:border-cyan-400/30 hover:bg-white/[0.05]"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-cyan-400/10 text-cyan-300">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="text-sm uppercase tracking-[0.2em] text-zinc-500">Call Now</div>
                    <div className="text-xl font-semibold text-white">(312) 555-1234</div>
                  </div>
                </a>

                <div className="rounded-[1.5rem] border border-white/10 bg-white/[0.03] p-5">
                  <div className="mb-3 flex items-center gap-3 text-zinc-300">
                    <MapPin className="h-5 w-5 text-cyan-300" />
                    <span className="font-medium">Serving your metro area and surrounding cities</span>
                  </div>
                  <div className="overflow-hidden rounded-2xl border border-white/10 bg-black/40">
                    <div className="flex h-56 items-center justify-center text-sm uppercase tracking-[0.24em] text-zinc-500">
                      Optional Map Embed
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <Card className="rounded-[2rem] border-white/10 bg-white/[0.03] text-white">
              <CardContent className="p-6 sm:p-8">
                <div className="grid gap-4 sm:grid-cols-2">
                  <Input className="h-12 rounded-2xl border-white/10 bg-black/40 text-white placeholder:text-zinc-500" placeholder="Name" />
                  <Input className="h-12 rounded-2xl border-white/10 bg-black/40 text-white placeholder:text-zinc-500" placeholder="Phone" />
                  <Input className="h-12 rounded-2xl border-white/10 bg-black/40 text-white placeholder:text-zinc-500 sm:col-span-2" placeholder="Email" />
                  <Input className="h-12 rounded-2xl border-white/10 bg-black/40 text-white placeholder:text-zinc-500" placeholder="Event date" />
                  <Input className="h-12 rounded-2xl border-white/10 bg-black/40 text-white placeholder:text-zinc-500" placeholder="Budget" />
                  <Input className="h-12 rounded-2xl border-white/10 bg-black/40 text-white placeholder:text-zinc-500 sm:col-span-2" placeholder="Venue / city" />
                  <Textarea className="min-h-[130px] rounded-2xl border-white/10 bg-black/40 text-white placeholder:text-zinc-500 sm:col-span-2" placeholder="What kind of LED screen setup do you need?" />
                </div>

                <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div className="text-sm text-zinc-400">Limited availability for weekends. Submit early to reserve your date.</div>
                  <Button className="h-12 rounded-full bg-gradient-to-r from-cyan-400 to-violet-500 px-6 text-base font-semibold text-black hover:opacity-90">
                    Get Your Quote Today
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>
      </main>
    </div>
  );
}
