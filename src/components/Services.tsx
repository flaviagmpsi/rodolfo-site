import FadeIn from "./FadeIn";

const services = [
  {
    number: "01",
    title: "Supervisão Clínica com Prática Deliberada",
    description:
      "Você envia gravações ou relatos de sessões reais. Eu observo, analiso e devolvo feedback específico sobre o que você faz — não sobre o que você sabe. Treino direto de habilidades clínicas com base em evidências.",
    cta: "Agendar conversa sobre supervisão",
  },
  {
    number: "02",
    title: "Treinamento em Comunicação e Oratória",
    description:
      "Trabalho prático sobre voz, corpo, presença e estrutura narrativa. Para psicólogos, professores e comunicadores que querem falar com mais impacto — não apenas 'saber sobre' comunicação.",
    cta: "Agendar conversa sobre comunicação",
  },
  {
    number: "03",
    title: "Consultoria para Instituições e Formadores",
    description:
      "Para coordenadores e instituições que querem integrar Prática Deliberada nos seus programas de formação clínica. Redesenho de currículo, supervisão e avaliação de competências.",
    cta: "Agendar conversa sobre consultoria",
  },
];

export default function Services() {
  return (
    <section id="servicos" className="bg-off-white py-24 md:py-32">
      <div className="max-w-5xl mx-auto px-6">
        <FadeIn>
          <p className="section-label mb-6">Treinamentos</p>
        </FadeIn>

        <FadeIn delay={0.1}>
          <h2 className="font-playfair text-3xl sm:text-4xl md:text-[2.5rem] leading-snug text-dark mb-16 max-w-3xl">
            Três formas de trabalhar comigo
          </h2>
        </FadeIn>

        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {services.map((service, i) => (
            <FadeIn key={service.title} delay={0.2 + i * 0.12}>
              <div className="bg-white rounded-sm border-t-4 border-moonstone p-8 hover:shadow-lg transition-shadow h-full flex flex-col">
                <span className="font-playfair text-4xl font-bold text-moonstone/30 mb-3">
                  {service.number}
                </span>
                <h3 className="font-cormorant text-[1.35rem] text-indigo mb-4 font-semibold leading-snug">
                  {service.title}
                </h3>
                <p className="text-dark/70 text-sm leading-relaxed flex-1">
                  {service.description}
                </p>
                <a
                  href="#contato"
                  className="inline-block mt-6 text-sm font-medium text-indigo hover:text-moonstone transition-colors tracking-wide"
                >
                  {service.cta} &rarr;
                </a>
              </div>
            </FadeIn>
          ))}
        </div>

        <FadeIn delay={0.6}>
          <p className="text-center text-dark/60 text-sm max-w-lg mx-auto">
            Todos os treinamentos são individuais ou em pequenos grupos, com
            formato adaptado à sua necessidade.
          </p>
        </FadeIn>
      </div>
    </section>
  );
}
