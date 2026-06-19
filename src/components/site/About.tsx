import { motion } from "framer-motion";
import { FiAward, FiTrendingUp, FiHeart } from "react-icons/fi";

const pillars = [
  { icon: FiAward, label: "Trust", desc: "Earned through every on-time mile." },
  { icon: FiTrendingUp, label: "Efficiency", desc: "Smarter logistics, lower overhead." },
  { icon: FiHeart, label: "Care", desc: "Your cargo treated like our own." },
];

export default function About() {
  return (
    <section id="about" className="bg-navy-soft py-24 lg:py-32">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 lg:grid-cols-2 lg:items-center lg:px-8">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="text-xs font-semibold uppercase tracking-widest text-accent">
            About Us
          </span>
          <h2 className="mt-3 text-3xl font-extrabold text-primary sm:text-4xl lg:text-5xl">
            Delivering More Than Cargo
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
            P2P Haulier believes every shipment carries a promise. Our mission is to connect
            businesses with dependable transportation solutions that improve efficiency, reduce
            delays, and build long-term trust.
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {pillars.map((p) => (
              <div key={p.label} className="rounded-2xl border border-border bg-card p-5 shadow-card">
                <div className="grid h-10 w-10 place-items-center rounded-xl bg-accent/10 text-accent">
                  <p.icon className="h-5 w-5" />
                </div>
                <p className="mt-3 font-display text-base font-bold text-primary">{p.label}</p>
                <p className="mt-1 text-xs text-muted-foreground">{p.desc}</p>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative"
        >
          <div className="relative overflow-hidden rounded-3xl bg-hero-gradient p-10 text-white shadow-elegant">
            <div className="pointer-events-none absolute -right-10 -bottom-10 h-72 w-72 rounded-full bg-accent/30 blur-3xl" />
            <p className="font-display text-7xl font-extrabold leading-none">12+</p>
            <p className="mt-2 text-sm uppercase tracking-widest text-white/70">
              Years on the road
            </p>
            <div className="mt-10 grid grid-cols-2 gap-6">
              <div>
                <p className="font-display text-3xl font-bold">50</p>
                <p className="mt-1 text-xs uppercase tracking-widest text-white/60">States Served</p>
              </div>
              <div>
                <p className="font-display text-3xl font-bold">350+</p>
                <p className="mt-1 text-xs uppercase tracking-widest text-white/60">Fleet Vehicles</p>
              </div>
              <div>
                <p className="font-display text-3xl font-bold">120M</p>
                <p className="mt-1 text-xs uppercase tracking-widest text-white/60">Miles Driven</p>
              </div>
              <div>
                <p className="font-display text-3xl font-bold">99.9%</p>
                <p className="mt-1 text-xs uppercase tracking-widest text-white/60">Cargo Safety</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
