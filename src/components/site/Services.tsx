import { motion } from "framer-motion";
import {
  FiTruck,
  FiSettings,
  FiMap,
  FiActivity,
  FiBox,
  FiNavigation,
  FiArrowUpRight,
} from "react-icons/fi";

const services = [
  { icon: FiTruck, title: "Freight Transportation", desc: "Reliable LTL and FTL freight services across the country with guaranteed delivery windows." },
  { icon: FiSettings, title: "Fleet Management", desc: "Modern fleet maintained to the highest safety and efficiency standards, available 24/7." },
  { icon: FiMap, title: "Route Optimization", desc: "AI-driven route planning that cuts fuel costs and shortens delivery times every trip." },
  { icon: FiActivity, title: "Real-Time Tracking", desc: "Live GPS tracking with milestone alerts so you always know exactly where your cargo is." },
  { icon: FiBox, title: "Warehouse Solutions", desc: "Secure storage, cross-docking, and inventory management across strategic locations." },
  { icon: FiNavigation, title: "Last-Mile Delivery", desc: "Fast and dependable last-mile delivery that keeps your customers coming back." },
];

export default function Services() {
  return (
    <section id="services" className="bg-navy-soft py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-2xl text-center"
        >
          <span className="text-xs font-semibold uppercase tracking-widest text-accent">
            Our Services
          </span>
          <h2 className="mt-3 text-3xl font-extrabold text-primary sm:text-4xl lg:text-5xl">
            End-to-end logistics, built for momentum
          </h2>
          <p className="mt-4 text-muted-foreground">
            Every service is engineered around one promise: your cargo moves on time, every time.
          </p>
        </motion.div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <motion.a
              key={s.title}
              href="#contact"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: i * 0.08, duration: 0.5 }}
              whileHover={{ y: -6 }}
              className="group relative overflow-hidden rounded-3xl border border-border bg-card p-7 shadow-card transition-shadow hover:shadow-elegant"
            >
              <div className="absolute -right-12 -top-12 h-32 w-32 rounded-full bg-accent/10 transition-transform duration-500 group-hover:scale-150" />
              <div className="relative">
                <div className="grid h-14 w-14 place-items-center rounded-2xl bg-hero-gradient text-white shadow-elegant">
                  <s.icon className="h-7 w-7" />
                </div>
                <h3 className="mt-6 text-xl font-bold text-primary">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.desc}</p>
                <span className="mt-6 inline-flex items-center gap-1 text-sm font-semibold text-accent">
                  Learn more
                  <FiArrowUpRight className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
