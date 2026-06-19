import { motion } from "framer-motion";
import { FiArrowRight, FiMapPin } from "react-icons/fi";
import heroImg from "@/assets/hero-logistics.jpg";

export default function Hero() {
  return (
    <section id="top" className="relative isolate overflow-hidden bg-hero-gradient pt-28 pb-20 text-white lg:pt-36 lg:pb-32">
      <div className="absolute inset-0 -z-10">
        <img
          src={heroImg}
          alt="Fleet of P2P Haulier freight trucks on highway with logistics network overlay"
          width={1920}
          height={1080}
          className="h-full w-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-primary/70 via-primary/60 to-primary/95" />
      </div>

      {/* glow orbs */}
      <div className="pointer-events-none absolute -top-20 -left-20 h-80 w-80 rounded-full bg-accent/25 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 right-0 h-96 w-96 rounded-full bg-primary-glow/40 blur-3xl" />

      <div className="mx-auto grid max-w-7xl gap-12 px-5 lg:grid-cols-12 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="lg:col-span-7"
        >
          <span className="inline-flex items-center gap-2 rounded-full glass-card px-4 py-1.5 text-xs font-medium uppercase tracking-widest text-white/90">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            Transportation • Logistics • Freight
          </span>

          <h1 className="mt-6 text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl xl:text-7xl">
            Moving Businesses Forward,{" "}
            <span className="bg-accent-gradient bg-clip-text text-transparent">One Delivery</span>{" "}
            at a Time
          </h1>

          <p className="mt-6 max-w-2xl text-base text-white/80 sm:text-lg">
            P2P Haulier provides reliable transportation and logistics solutions that help
            businesses deliver on their promises. From local shipments to nationwide freight,
            we ensure speed, safety, and transparency at every mile.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#contact"
              className="group inline-flex items-center gap-2 rounded-full bg-accent-gradient px-6 py-3.5 text-sm font-semibold text-accent-foreground shadow-glow transition-transform hover:scale-[1.03]"
            >
              Get a Quote
              <FiArrowRight className="transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="#how"
              className="inline-flex items-center gap-2 rounded-full glass-card px-6 py-3.5 text-sm font-semibold text-white hover:bg-white/15"
            >
              <FiMapPin /> Track Shipment
            </a>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-6 text-xs uppercase tracking-widest text-white/60">
            <span>ISO 9001 Certified</span>
            <span className="h-1 w-1 rounded-full bg-white/40" />
            <span>Nationwide Network</span>
            <span className="h-1 w-1 rounded-full bg-white/40" />
            <span>24/7 Live Support</span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="lg:col-span-5"
        >
          <div className="glass-card rounded-3xl p-6 shadow-elegant">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs uppercase tracking-widest text-white/60">Live Shipment</p>
                <p className="mt-1 font-display text-lg font-bold">#P2P-48201</p>
              </div>
              <span className="rounded-full bg-emerald-400/20 px-3 py-1 text-xs font-semibold text-emerald-300">
                In Transit
              </span>
            </div>

            <div className="mt-6 space-y-4">
              {[
                { city: "Chicago, IL", label: "Origin", done: true },
                { city: "Indianapolis, IN", label: "Hub", done: true },
                { city: "Louisville, KY", label: "In Transit", done: false, active: true },
                { city: "Nashville, TN", label: "Destination", done: false },
              ].map((s, i) => (
                <div key={i} className="flex items-start gap-3">
                  <div className="flex flex-col items-center">
                    <span
                      className={`h-3 w-3 rounded-full ${
                        s.done ? "bg-accent" : s.active ? "bg-white animate-pulse" : "bg-white/30"
                      }`}
                    />
                    {i < 3 && <span className="mt-1 h-8 w-px bg-white/20" />}
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-semibold">{s.city}</p>
                    <p className="text-xs text-white/60">{s.label}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 rounded-2xl bg-white/5 p-4">
              <div className="flex justify-between text-xs text-white/60">
                <span>ETA</span>
                <span>Progress</span>
              </div>
              <div className="mt-1 flex justify-between font-display font-bold">
                <span>2h 14m</span>
                <span className="text-accent">68%</span>
              </div>
              <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-white/10">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: "68%" }}
                  transition={{ duration: 1.5, delay: 0.6 }}
                  className="h-full bg-accent-gradient"
                />
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
