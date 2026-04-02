import FadeIn from "./FadeIn";

export default function About() {
  return (
    <section id="sobre" className="bg-beau-blue py-24 md:py-32">
      <div className="max-w-5xl mx-auto px-6">
        <FadeIn>
          <p className="section-label mb-6">Sobre</p>
        </FadeIn>

        <div className="grid md:grid-cols-[1fr_1.5fr] gap-12 items-start">
          <FadeIn delay={0.1}>
            <div className="aspect-[3/4] bg-indigo/10 rounded-sm flex items-center justify-center">
              <p className="text-indigo/40 text-sm font-jost text-center px-4">
                Foto — Rodolfo Oliveira
              </p>
            </div>
          </FadeIn>

          <FadeIn delay={0.2}>
            <div className="space-y-5 text-dark/80 text-base leading-relaxed">
              <p>
                Rodolfo Oliveira é psicólogo com formação e atuação voltadas ao
                desenvolvimento de habilidades clínicas e comunicativas. Seu
                trabalho parte de uma premissa simples, mas com consequências
                profundas: se psicoterapia é uma habilidade, ela precisa ser
                treinada como tal.
              </p>
              <p>
                Seu interesse pela Prática Deliberada surgiu da insatisfação com
                o modelo tradicional de formação — onde teoria e prática vivem em
                mundos separados, e o desenvolvimento do terapeuta é deixado ao
                acaso da experiência acumulada. A pesquisa em expertise e
                desempenho humano ofereceu um caminho diferente: treino
                intencional, feedback sistemático e foco no desempenho real.
              </p>
              <p>
                Na interseção entre psicoterapia e comunicação, Rodolfo
                encontrou um terreno fértil: ambas são formas sofisticadas de
                interação humana que podem — e devem — ser aprimoradas com método
                e rigor. Hoje, ele trabalha com psicólogos, comunicadores e
                formadores que querem ir além do discurso e treinar o que
                realmente importa.
              </p>
              <p className="font-cormorant font-light italic text-dark/90 text-xl pt-4">
                "Não me interessa defender uma abordagem. Me interessa formar
                profissionais que de fato melhorem ao longo do tempo."
              </p>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
