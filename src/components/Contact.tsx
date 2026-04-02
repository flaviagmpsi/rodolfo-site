import FadeIn from "./FadeIn";

export default function Contact() {
  const year = new Date().getFullYear();

  return (
    <section
      id="contato"
      className="grain-overlay relative py-24 md:py-32"
      style={{
        background:
          "radial-gradient(ellipse at 20% 80%, #685045 0%, transparent 50%), radial-gradient(ellipse at 80% 20%, #74B9C7 0%, transparent 40%), radial-gradient(ellipse at 50% 50%, #174C53 0%, #101C1E 100%)",
      }}
    >
      <div className="relative z-10 max-w-3xl mx-auto px-6 text-center">
        <FadeIn>
          <h2 className="font-playfair text-3xl sm:text-4xl md:text-5xl text-white leading-snug mb-6">
            Vamos conversar sobre o seu treinamento?
          </h2>
        </FadeIn>

        <FadeIn delay={0.1}>
          <p className="font-cormorant font-light italic text-beau-blue/80 text-xl sm:text-2xl mb-12 max-w-xl mx-auto">
            Me conte onde você está na sua trajetória profissional e como posso
            ajudar. A primeira conversa é sem compromisso.
          </p>
        </FadeIn>

        <FadeIn delay={0.2}>
          <a
            href="https://wa.me/5581984324611"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-10 py-4 bg-moonstone text-indigo font-medium text-sm tracking-wider uppercase hover:bg-beau-blue transition-colors rounded-sm"
          >
            Agendar conversa pelo WhatsApp
          </a>
        </FadeIn>
      </div>

      {/* Footer */}
      <footer className="relative z-10 max-w-5xl mx-auto px-6 mt-24 pt-8 border-t border-moonstone/20">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-beau-blue/50 text-xs">
          <p>
            &copy; {year} Rodolfo Oliveira. Todos os direitos reservados.
          </p>
          <div className="flex items-center gap-6">
            <a
              href="#"
              className="hover:text-white transition-colors"
              aria-label="Instagram"
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <rect x="2" y="2" width="20" height="20" rx="5" />
                <circle cx="12" cy="12" r="5" />
                <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
              </svg>
            </a>
            <a
              href="#"
              className="hover:text-white transition-colors"
              aria-label="LinkedIn"
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z" />
                <rect x="2" y="9" width="4" height="12" />
                <circle cx="4" cy="4" r="2" />
              </svg>
            </a>
          </div>
        </div>
      </footer>
    </section>
  );
}
