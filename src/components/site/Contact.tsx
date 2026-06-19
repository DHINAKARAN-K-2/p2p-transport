import { motion } from "framer-motion";
import { useState } from "react";
import { FiMail, FiPhone, FiMapPin, FiSend } from "react-icons/fi";

export default function Contact() {
  const [sent, setSent] = useState(false);
  return (
    <section id="contact" className="bg-navy-soft py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-2xl text-center"
        >
          <span className="text-xs font-semibold uppercase tracking-widest text-accent">
            Contact
          </span>
          <h2 className="mt-3 text-3xl font-extrabold text-primary sm:text-4xl lg:text-5xl">
            Let's plan your next shipment
          </h2>
          <p className="mt-4 text-muted-foreground">
            Tell us what you need to move. We'll get back within one business hour.
          </p>
        </motion.div>

        <div className="mt-14 grid gap-8 lg:grid-cols-5">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="space-y-5 lg:col-span-2"
          >
            {[
              { icon: FiMail, label: "Email", value: "hello@p2phaulier.com" },
              { icon: FiPhone, label: "Phone", value: "+1 (800) 555-0142" },
              { icon: FiMapPin, label: "HQ Address", value: "240 Freight Way, Chicago, IL 60607" },
            ].map((c) => (
              <div key={c.label} className="flex items-start gap-4 rounded-2xl border border-border bg-card p-5 shadow-card">
                <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-accent/10 text-accent">
                  <c.icon className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs uppercase tracking-widest text-muted-foreground">{c.label}</p>
                  <p className="mt-1 truncate font-semibold text-primary">{c.value}</p>
                </div>
              </div>
            ))}

            <div className="relative overflow-hidden rounded-2xl border border-border bg-card shadow-card">
              <div className="aspect-[4/3] w-full bg-hero-gradient">
                <div className="grid h-full w-full place-items-center">
                  <div className="text-center text-white/90">
                    <FiMapPin className="mx-auto h-10 w-10 text-accent" />
                    <p className="mt-3 font-display font-bold">Interactive Map</p>
                    <p className="text-xs text-white/60">240 Freight Way, Chicago, IL</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.form
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            onSubmit={(e) => {
              e.preventDefault();
              setSent(true);
              setTimeout(() => setSent(false), 3000);
            }}
            className="space-y-5 rounded-3xl border border-border bg-card p-7 shadow-elegant lg:col-span-3 lg:p-9"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <Field label="Full Name" type="text" placeholder="Jane Doe" />
              <Field label="Company" type="text" placeholder="Acme Inc." />
              <Field label="Email" type="email" placeholder="jane@acme.com" />
              <Field label="Phone" type="tel" placeholder="+1 (555) 000-0000" />
            </div>
            <div>
              <label className="text-sm font-medium text-primary">How can we help?</label>
              <textarea
                rows={5}
                placeholder="Tell us about your shipment, pickup location, destination, and timing..."
                className="mt-2 w-full rounded-xl border border-input bg-background px-4 py-3 text-sm outline-none transition-all focus:border-accent focus:ring-2 focus:ring-accent/30"
              />
            </div>
            <button
              type="submit"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-accent-gradient px-6 py-3.5 text-sm font-semibold text-accent-foreground shadow-glow transition-transform hover:scale-[1.01] sm:w-auto"
            >
              {sent ? "Message Sent " : "Send Message"}
              {!sent && <FiSend />}
              {sent && "✓"}
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  );
}

function Field({ label, ...props }: { label: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div>
      <label className="text-sm font-medium text-primary">{label}</label>
      <input
        {...props}
        className="mt-2 w-full rounded-xl border border-input bg-background px-4 py-3 text-sm outline-none transition-all focus:border-accent focus:ring-2 focus:ring-accent/30"
      />
    </div>
  );
}
