import { FiTruck } from "react-icons/fi";
import { FaFacebookF, FaTwitter, FaLinkedinIn, FaInstagram } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-hero-gradient text-white">
      <div className="mx-auto max-w-7xl px-5 py-16 lg:px-8 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-4">
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-accent-gradient text-accent-foreground">
                <FiTruck className="h-5 w-5" />
              </span>
              <span className="text-lg font-bold">
                P2P <span className="text-accent">Haulier</span>
              </span>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-white/70">
              Reliable transportation and logistics for businesses that refuse to slow down.
            </p>
            <div className="mt-6 flex gap-3">
              {[FaFacebookF, FaTwitter, FaLinkedinIn, FaInstagram].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  aria-label="Social link"
                  className="grid h-9 w-9 place-items-center rounded-full glass-card transition-colors hover:bg-accent hover:text-accent-foreground"
                >
                  <Icon className="h-3.5 w-3.5" />
                </a>
              ))}
            </div>
          </div>

          <FooterCol title="Company" links={["About Us", "Careers", "Press", "Sustainability"]} />
          <FooterCol title="Services" links={["Freight Transport", "Fleet Management", "Warehouse", "Last-Mile"]} />
          <FooterCol title="Quick Links" links={["Get a Quote", "Track Shipment", "Support Center", "Partner Login"]} />
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 text-xs text-white/60 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} P2P Haulier. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-accent">Privacy Policy</a>
            <a href="#" className="hover:text-accent">Terms of Service</a>
            <a href="#" className="hover:text-accent">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, links }: { title: string; links: string[] }) {
  return (
    <div>
      <p className="font-display text-sm font-bold uppercase tracking-widest text-white">{title}</p>
      <ul className="mt-5 space-y-3 text-sm text-white/70">
        {links.map((l) => (
          <li key={l}>
            <a href="#" className="transition-colors hover:text-accent">
              {l}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
