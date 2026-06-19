import { motion } from "framer-motion";
import { FiStar } from "react-icons/fi";

const testimonials = [
  {
    name: "Sarah Mitchell",
    role: "Supply Chain Director, Verde Foods",
    img: "https://i.pravatar.cc/120?img=47",
    text: "P2P Haulier transformed our distribution. On-time deliveries jumped to 99% and the live tracking gives our team total peace of mind.",
  },
  {
    name: "James O'Connor",
    role: "Logistics Manager, Ironworks Co.",
    img: "https://i.pravatar.cc/120?img=12",
    text: "Their drivers are pros and their routing is sharp. We cut freight costs by 18% in the first quarter alone — without sacrificing speed.",
  },
  {
    name: "Priya Raman",
    role: "COO, NorthRiver Retail",
    img: "https://i.pravatar.cc/120?img=32",
    text: "Reliable, transparent, and genuinely partnership-minded. P2P feels like an extension of our own logistics team.",
  },
];

export default function Testimonials() {
  return (
    <section className="bg-background py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-2xl text-center"
        >
          <span className="text-xs font-semibold uppercase tracking-widest text-accent">
            Testimonials
          </span>
          <h2 className="mt-3 text-3xl font-extrabold text-primary sm:text-4xl lg:text-5xl">
            Trusted by businesses that don't compromise
          </h2>
        </motion.div>

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {testimonials.map((t, i) => (
            <motion.figure
              key={t.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              whileHover={{ y: -6 }}
              className="flex flex-col rounded-3xl border border-border bg-card p-7 shadow-card transition-shadow hover:shadow-elegant"
            >
              <div className="flex gap-1 text-accent">
                {Array.from({ length: 5 }).map((_, idx) => (
                  <FiStar key={idx} className="h-4 w-4 fill-current" />
                ))}
              </div>
              <blockquote className="mt-4 flex-1 text-base leading-relaxed text-foreground/85">
                "{t.text}"
              </blockquote>
              <figcaption className="mt-6 flex items-center gap-3 border-t border-border pt-5">
                <img
                  src={t.img}
                  alt={t.name}
                  loading="lazy"
                  width={48}
                  height={48}
                  className="h-12 w-12 rounded-full object-cover ring-2 ring-accent/30"
                />
                <div>
                  <p className="font-semibold text-primary">{t.name}</p>
                  <p className="text-xs text-muted-foreground">{t.role}</p>
                </div>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
