import FadeIn from "./FadeIn";

const services = [
  {
    title: "Supervisão Clínica com foco em habilidades",
    description:
      "Observação sistemática da sua prática com feedback específico e orientado por evidências. Não é supervisão teórica — é treino direto sobre o que você faz na sessão.",
  },
  {
    title: "Treinamento em Comunicação e Oratória",
    description:
      "Desenvolvimento deliberado de habilidades expressivas para psicólogos, professores e comunicadores. Trabalho prático sobre voz, corpo, presença e estrutura narrativa.",
  },
  {
    title: "Consultoria para formadores",
    description:
      "Para instituições e coordenadores que desejam repensar o modelo de formação clínica. Como integrar Prática Deliberada no currículo e na supervisão acadêmica.",
  },
];

export default function Services() {
  return (
    <section id="servicos" className="bg-off-white py-24 md:py-32">
      <div className="max-w-5xl mx-auto px-6">
        <FadeIn>
          <p className="section-label mb-6">O que ofereço</p>
        </FadeIn>

        <FadeIn delay={0.1}>
          <h2 className="font-playfair text-3xl sm:text-4xl md:text-[2.5rem] leading-snug text-dark mb-16 max-w-3xl">
            Treinamento orientado por evidências. Feedback real. Prática com
            intencionalidade.
          </h2>
        </FadeIn>

        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {services.map((service, i) => (
            <FadeIn key={service.title} delay={0.2 + i * 0.12}>
              <div className="bg-white rounded-sm border-t-[3px] border-moonstone p-8 hover:shadow-md transition-shadow h-full flex flex-col">
                <h3 className="font-cormorant text-xl text-indigo mb-4 font-semibold">
                  {service.title}
                </h3>
                <p className="text-dark/70 text-sm leading-relaxed flex-1">
                  {service.description}
                </p>
                <a
                  href="#contato"
                  className="inline-block mt-6 text-sm font-medium text-indigo hover:text-moonstone transition-colors tracking-wide"
                >
                  Quero saber mais &rarr;
                </a>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
