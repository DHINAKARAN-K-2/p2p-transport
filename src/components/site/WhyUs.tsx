import { motion } from "framer-motion";
import { FiMapPin, FiUser, FiShield, FiDollarSign, FiGlobe, FiPhoneCall } from "react-icons/fi";

const features = [
  { icon: FiMapPin, title: "Real-Time GPS Tracking", desc: "Always know your shipment's exact location and ETA." },
  { icon: FiUser, title: "Experienced Drivers", desc: "Trained, vetted professionals with millions of safe miles." },
  { icon: FiShield, title: "Secure Transportation", desc: "Insured cargo and tamper-proof handling end-to-end." },
  { icon: FiDollarSign, title: "Cost-Effective Solutions", desc: "Smart logistics that reduce overhead without compromise." },
  { icon: FiGlobe, title: "Nationwide Coverage", desc: "From coast to coast with a presence in every major hub." },
  { icon: FiPhoneCall, title: "Dedicated Support", desc: "A real human, anytime — your account team is one call away." },
];

export default function WhyUs() {
  return (
    <section id="why" className="relative overflow-hidden bg-hero-gradient py-24 text-white lg:py-32">
      <div className="pointer-events-none absolute -top-32 right-1/4 h-96 w-96 rounded-full bg-accent/20 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 left-0 h-96 w-96 rounded-full bg-primary-glow/30 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-2xl text-center"
        >
          <span className="text-xs font-semibold uppercase tracking-widest text-accent">
            Why Choose Us
          </span>
          <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl lg:text-5xl">
            Built on reliability. Powered by technology.
          </h2>
          <p className="mt-4 text-white/70">
            Six reasons leading businesses choose P2P Haulier as their logistics partner.
          </p>
        </motion.div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: i * 0.07, duration: 0.5 }}
              whileHover={{ y: -4 }}
              className="glass-card rounded-2xl p-6 transition-all hover:bg-white/15"
            >
              <div className="grid h-12 w-12 place-items-center rounded-xl bg-accent-gradient text-accent-foreground">
                <f.icon className="h-6 w-6" />
              </div>
              <h3 className="mt-5 text-lg font-bold">{f.title}</h3>
              <p className="mt-1.5 text-sm text-white/70">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
