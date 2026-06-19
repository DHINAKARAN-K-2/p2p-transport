import { motion } from "framer-motion";
import { FiArrowRight, FiPhone } from "react-icons/fi";

export default function CTA() {
  return (
    <section className="bg-background px-5 py-16 lg:px-8 lg:py-24">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="relative mx-auto max-w-6xl overflow-hidden rounded-[2rem] bg-hero-gradient px-8 py-16 text-center text-white shadow-elegant lg:px-16 lg:py-20"
      >
        <div className="pointer-events-none absolute -top-20 -left-20 h-80 w-80 rounded-full bg-accent/30 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-20 -right-20 h-80 w-80 rounded-full bg-primary-glow/40 blur-3xl" />

        <div className="relative">
          <h2 className="text-3xl font-extrabold sm:text-4xl lg:text-5xl">
            Ready to Move Your Business{" "}
            <span className="bg-accent-gradient bg-clip-text text-transparent">Faster?</span>
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-base text-white/80 sm:text-lg">
            Partner with P2P Haulier and experience transportation built on reliability,
            technology, and trust.
          </p>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <a
              href="#contact"
              className="group inline-flex items-center gap-2 rounded-full bg-accent-gradient px-7 py-3.5 text-sm font-semibold text-accent-foreground shadow-glow transition-transform hover:scale-[1.03]"
            >
              Request Free Quote
              <FiArrowRight className="transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full glass-card px-7 py-3.5 text-sm font-semibold text-white hover:bg-white/15"
            >
              <FiPhone /> Contact Us
            </a>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
