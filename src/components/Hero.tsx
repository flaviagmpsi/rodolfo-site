import { m } from "framer-motion";

const words = "Por que a formação de Psicologia Clínica está fadada ao fracasso?".split(" ");

export default function Hero() {
  return (
    <section
      id="hero"
      className="grain-overlay relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{
        background:
          "radial-gradient(ellipse at 20% 80%, #685045 0%, transparent 50%), radial-gradient(ellipse at 80% 20%, #74B9C7 0%, transparent 40%), radial-gradient(ellipse at 50% 50%, #174C53 0%, #101C1E 100%)",
      }}
    >
      <div className="relative z-10 max-w-4xl mx-auto px-6 py-32 text-center">
        <h1 className="font-playfair text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-semibold leading-tight text-white mb-8">
          {words.map((word, i) => (
            <m.span
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 + i * 0.08, ease: "easeOut" }}
              className="inline-block mr-[0.3em]"
            >
              {word}
            </m.span>
          ))}
        </h1>

        <m.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.2 }}
          className="font-playfair italic text-beau-blue text-lg sm:text-xl mb-4"
        >
          Prática Deliberada aplicada à psicoterapia e à comunicação
        </m.p>

        <m.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.5 }}
          className="font-cormorant-sc text-moonstone text-sm tracking-wide mb-12"
        >
          Rodolfo Oliveira — Psicólogo
        </m.p>

        <m.a
          href="#problema"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.8 }}
          className="inline-block px-8 py-3 border border-moonstone text-moonstone hover:bg-moonstone hover:text-indigo transition-all duration-300 rounded-sm text-sm tracking-wider uppercase font-jost"
        >
          Entender a proposta
        </m.a>
      </div>
    </section>
  );
}
