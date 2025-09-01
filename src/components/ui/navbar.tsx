"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";

const links = [
  { name: "Beranda", href: "#hero" },
  { name: "Tentang", href: "#about" },
  { name: "Proyek", href: "#projects" },
  { name: "Kontak", href: "#contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md shadow-sm w-full">
      <div className="relative max-w-7xl mx-auto flex justify-center items-center px-8 py-3">
        {/* Desktop Links di tengah */}
        <div className="hidden md:flex space-x-10">
          {links.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-black hover:text-blue-600 transition font-medium"
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* Mobile Menu Button di kanan */}
        <button
          className="absolute right-6 md:hidden text-black"
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Links */}
      {open && (
        <div className="md:hidden flex flex-col items-center space-y-4 py-4 bg-white shadow">
          {links.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-black hover:text-blue-600 transition"
              onClick={() => setOpen(false)}
            >
              {link.name}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
}
