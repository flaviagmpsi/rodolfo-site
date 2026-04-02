import { useState, useEffect } from "react";

const links = [
  { label: "Treinamentos", href: "#servicos" },
  { label: "Quem sou eu", href: "#sobre" },
  { label: "Por que treinar?", href: "#por-que" },
  { label: "Método", href: "#metodo" },
  { label: "Clínica", href: "#clinica" },
  { label: "Comunicação", href: "#comunicacao" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-indigo/95 backdrop-blur-sm shadow-lg"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between h-16">
        <a
          href="#"
          className="font-playfair text-lg text-white hover:text-beau-blue transition-colors"
        >
          Rodolfo Oliveira
        </a>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-8">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-xs tracking-[0.15em] uppercase text-beau-blue/80 hover:text-white transition-colors"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contato"
            className="text-xs tracking-[0.15em] uppercase px-5 py-2 border border-moonstone text-moonstone hover:bg-moonstone hover:text-indigo transition-all rounded-sm"
          >
            Contato
          </a>
        </div>

        {/* Mobile hamburger */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden text-white p-2"
          aria-label="Menu"
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            {menuOpen ? (
              <path d="M6 6l12 12M6 18L18 6" />
            ) : (
              <path d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-indigo/98 backdrop-blur-sm border-t border-moonstone/20 px-6 py-6 flex flex-col gap-4">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="text-xs tracking-[0.15em] uppercase text-beau-blue/80 hover:text-white transition-colors py-2"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contato"
            onClick={() => setMenuOpen(false)}
            className="text-xs tracking-[0.15em] uppercase px-5 py-2 border border-moonstone text-moonstone hover:bg-moonstone hover:text-indigo transition-all rounded-sm text-center mt-2"
          >
            Contato
          </a>
        </div>
      )}
    </nav>
  );
}
