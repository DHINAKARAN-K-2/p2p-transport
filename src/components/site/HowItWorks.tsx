import { motion } from "framer-motion";
import { FiEdit3, FiClipboard, FiPackage, FiActivity, FiCheckCircle } from "react-icons/fi";

const steps = [
  { icon: FiEdit3, title: "Request Transport", desc: "Submit shipment details in minutes through our portal or your account manager." },
  { icon: FiClipboard, title: "Shipment Planning", desc: "We optimize the route, assign equipment, and lock in your delivery window." },
  { icon: FiPackage, title: "Pickup", desc: "A vetted driver arrives on time, ready to load and document your cargo." },
  { icon: FiActivity, title: "Live Tracking", desc: "Follow your shipment in real-time with instant milestone notifications." },
  { icon: FiCheckCircle, title: "Safe Delivery", desc: "Cargo arrives intact and on schedule — every promise kept." },
];

export default function HowItWorks() {
  return (
    <section id="how" className="bg-background py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-2xl text-center"
        >
          <span className="text-xs font-semibold uppercase tracking-widest text-accent">
            How It Works
          </span>
          <h2 className="mt-3 text-3xl font-extrabold text-primary sm:text-4xl lg:text-5xl">
            Five steps to a delivered promise
          </h2>
        </motion.div>

        <div className="relative mt-16">
          {/* vertical line on mobile / horizontal on lg */}
          <div className="absolute left-6 top-0 hidden h-full w-px bg-gradient-to-b from-accent/40 via-accent/20 to-transparent lg:block lg:left-0 lg:right-0 lg:top-10 lg:h-px lg:w-full lg:bg-gradient-to-r" />

          <div className="grid gap-8 lg:grid-cols-5">
            {steps.map((s, i) => (
              <motion.div
                key={s.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ delay: i * 0.12, duration: 0.5 }}
                className="relative flex gap-4 lg:flex-col lg:gap-0 lg:text-center"
              >
                <div className="relative z-10 grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-accent-gradient text-accent-foreground shadow-glow lg:mx-auto">
                  <s.icon className="h-6 w-6" />
                  <span className="absolute -top-2 -right-2 grid h-6 w-6 place-items-center rounded-full bg-primary text-[10px] font-bold text-white">
                    {i + 1}
                  </span>
                </div>
                <div className="lg:mt-6">
                  <h3 className="text-lg font-bold text-primary">{s.title}</h3>
                  <p className="mt-1.5 text-sm text-muted-foreground">{s.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
