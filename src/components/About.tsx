import FadeIn from "./FadeIn";

export default function About() {
  return (
    <section id="sobre" className="bg-beau-blue py-24 md:py-32">
      <div className="max-w-5xl mx-auto px-6">
        <FadeIn>
          <p className="section-label mb-6">Quem é Rodolfo</p>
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
                Rodolfo Oliveira é psicólogo especializado em desenvolvimento de
                habilidades clínicas e comunicativas por meio de Prática
                Deliberada. Trabalha com profissionais que querem melhorar de
                fato — não apenas acumular certificados.
              </p>
              <p>
                Sua trajetória começou pela insatisfação com o modelo de formação
                que separa teoria e prática. A pesquisa em expertise e desempenho
                humano ofereceu um caminho diferente: treino intencional, feedback
                sistemático e foco no desempenho real — não no discurso sobre o
                desempenho.
              </p>
              <p>
                Hoje, Rodolfo treina psicólogos, comunicadores e formadores na
                interseção entre psicoterapia e comunicação — duas formas
                sofisticadas de interação humana que podem e devem ser aprimoradas
                com método e rigor.
              </p>
              <p className="font-cormorant font-light italic text-dark/90 text-xl pt-4">
                "Não me interessa defender uma abordagem. Me interessa que você
                melhore de forma mensurável."
              </p>
              <a
                href="#contato"
                className="inline-block mt-4 text-sm font-medium text-indigo hover:text-moonstone transition-colors tracking-wide"
              >
                Conversar com Rodolfo &rarr;
              </a>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
