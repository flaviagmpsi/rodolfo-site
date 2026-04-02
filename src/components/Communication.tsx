import FadeIn from "./FadeIn";

export default function Communication() {
  return (
    <section id="comunicacao" className="bg-beau-blue py-24 md:py-32">
      <div className="max-w-3xl mx-auto px-6">
        <FadeIn>
          <p className="section-label mb-6">Treinamento em Comunicação</p>
        </FadeIn>

        <FadeIn delay={0.1}>
          <h2 className="font-playfair text-3xl sm:text-4xl md:text-[2.5rem] leading-snug text-dark mb-8 max-w-2xl">
            Comunicação eficaz não é dom. É habilidade treinável.
          </h2>
        </FadeIn>

        <FadeIn delay={0.15}>
          <p className="text-dark/80 text-base leading-relaxed mb-8 max-w-2xl">
            Seja em uma sessão clínica, uma palestra ou uma aula — a comunicação
            de impacto pode ser decomposta em componentes específicos e treinada
            com intencionalidade. Os mesmos princípios da Prática Deliberada que
            melhoram terapeutas melhoram comunicadores.
          </p>
        </FadeIn>

        <FadeIn delay={0.25}>
          <blockquote className="pull-quote max-w-2xl">
            "Você pode saber tudo sobre comunicação e ainda assim comunicar mal.
            O treinamento é sobre o fazer, não sobre o saber."
          </blockquote>
        </FadeIn>
      </div>
    </section>
  );
}
