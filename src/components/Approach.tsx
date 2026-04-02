import FadeIn from "./FadeIn";

const cards = [
  {
    title: "Treino intencional",
    text: "Não basta acumular horas de atendimento. O que muda resultados é a qualidade do treino — a prática focada em componentes específicos da habilidade clínica.",
  },
  {
    title: "Observação sistemática",
    text: "Refletir sobre a própria prática de forma estruturada e contínua. Sair do modo automático e olhar para o que de fato se faz na sessão.",
  },
  {
    title: "Feedback específico",
    text: "Receber retorno preciso sobre como você conduz seus atendimentos — não genérico, não teórico, mas diretamente vinculado ao desempenho observado.",
  },
];

export default function Approach() {
  return (
    <section id="abordagem" className="bg-beau-blue py-24 md:py-32">
      <div className="max-w-5xl mx-auto px-6">
        <FadeIn>
          <p className="section-label mb-6">A Abordagem</p>
        </FadeIn>

        <FadeIn delay={0.1}>
          <h2 className="font-playfair text-3xl sm:text-4xl md:text-[2.75rem] leading-snug text-dark mb-6 max-w-3xl">
            Excelência clínica não é um acidente. É uma habilidade construída.
          </h2>
        </FadeIn>

        <FadeIn delay={0.15}>
          <p className="text-dark/80 text-base leading-relaxed mb-16 max-w-2xl">
            A Prática Deliberada é o modelo de desenvolvimento de expertise mais
            robusto que a ciência já produziu. Originalmente estudada em domínios
            como música, xadrez e esportes, ela vem sendo aplicada à
            psicoterapia com resultados consistentes: terapeutas que treinam
            deliberadamente melhoram seus resultados clínicos ao longo do tempo.
            Os que não treinam, não melhoram — independentemente dos anos de
            experiência.
          </p>
        </FadeIn>

        <div className="grid md:grid-cols-3 gap-6 mb-16">
          {cards.map((card, i) => (
            <FadeIn key={card.title} delay={0.2 + i * 0.1}>
              <div className="bg-off-white/90 rounded-sm p-8 shadow-sm hover:shadow-md transition-shadow h-full">
                <h3 className="font-cormorant text-xl text-indigo mb-4 font-semibold">
                  {card.title}
                </h3>
                <p className="text-dark/75 text-sm leading-relaxed">
                  {card.text}
                </p>
              </div>
            </FadeIn>
          ))}
        </div>

        <FadeIn delay={0.5}>
          <div className="text-center max-w-2xl mx-auto">
            <p className="font-cormorant text-2xl sm:text-3xl text-dark leading-relaxed font-normal">
              O fator mais importante da psicoterapia não é a abordagem.{" "}
              <span className="text-indigo">É o próprio terapeuta.</span>
            </p>
            <p className="font-jost text-beaver/70 text-xs mt-4">
              Wampold & Imel, 2015; Goldberg et al., 2016
            </p>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
