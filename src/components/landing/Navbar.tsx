import { Menu, X } from "lucide-react";
import { Menu, X } from "lucide-react";
import { useState } from "react";

const WA_LINK = "https://wa.me/6281269413344?text=Halo%20Admin%2C%20saya%20ingin%20bertanya%20tentang%20pelatihan";

const navItems = [
  { label: "Program", href: "#program" },
  { label: "Fasilitas", href: "#fasilitas" },
  { label: "Lokasi", href: "#lokasi" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-lg border-b border-border">
      <div className="max-w-6xl mx-auto flex items-center justify-between px-4 py-3">
        <a href="#" className="flex items-center gap-1">
          <span className="text-2xl font-extrabold tracking-tight">
            <span className="text-accent">ZEIN</span>
          </span>
          <span className="text-xs font-semibold text-muted-foreground leading-tight hidden sm:block">
            Training<br />Center
          </span>
        </a>

        {/* Desktop */}
        <div className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <a key={item.href} href={item.href} className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
              {item.label}
            </a>
          ))}
          <a href={WA_LINK} target="_blank" rel="noopener noreferrer" className="shimmer-btn bg-accent text-accent-foreground font-bold text-sm px-5 py-2.5 rounded-lg hover:brightness-110 transition">
            Daftar Sekarang
          </a>
        </div>

        {/* Mobile toggle */}
        <button onClick={() => setOpen(!open)} className="md:hidden text-foreground">
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden bg-background border-t border-border px-4 pb-4 space-y-3">
          {navItems.map((item) => (
            <a key={item.href} href={item.href} onClick={() => setOpen(false)} className="block text-sm font-medium text-muted-foreground hover:text-foreground py-2">
              {item.label}
            </a>
          ))}
          <a href={WA_LINK} target="_blank" rel="noopener noreferrer" className="block text-center bg-accent text-accent-foreground font-bold text-sm px-5 py-2.5 rounded-lg">
            Daftar Sekarang
          </a>
        </div>
      )}
    </nav>
  );
}
