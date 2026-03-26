import { motion } from "framer-motion";

const navLinks = ["Home", "How It Works", "Philosophy", "Use Cases"];

function InstagramIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/>
      <circle cx="12" cy="12" r="4"/>
      <circle cx="17.5" cy="6.5" r="1.5" fill="currentColor" stroke="none"/>
    </svg>
  );
}

function LinkedinIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
      <rect width="4" height="12" x="2" y="9"/>
      <circle cx="4" cy="4" r="2"/>
    </svg>
  );
}

function TwitterIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
    </svg>
  );
}

const socialIcons = [InstagramIcon, LinkedinIcon, TwitterIcon];

export default function Navbar() {
  return (
    <motion.nav
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" as const }}
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 md:px-28 py-4"
    >
      {/* Logo */}
      <div className="flex items-center gap-2">
        <div className="relative flex items-center justify-center w-7 h-7 rounded-full border-2 border-foreground/60">
          <div className="w-3 h-3 rounded-full border border-foreground/60" />
        </div>
        <span className="font-bold text-foreground text-lg">Starsight</span>
      </div>

      {/* Nav Links */}
      <div className="hidden md:flex items-center gap-1 text-sm">
        {navLinks.map((link, i) => (
          <span key={link} className="flex items-center gap-1">
            <a
              href={`#${link.toLowerCase().replace(/\s+/g, "-")}`}
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              {link}
            </a>
            {i < navLinks.length - 1 && (
              <span className="text-muted-foreground/40 mx-1">&bull;</span>
            )}
          </span>
        ))}
      </div>

      {/* Social Icons */}
      <div className="flex items-center gap-2">
        {socialIcons.map((Icon, i) => (
          <button
            key={i}
            className="liquid-glass w-10 h-10 rounded-full flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors"
          >
            <Icon size={16} />
          </button>
        ))}
      </div>
    </motion.nav>
  );
}
