import FadeIn from "./FadeIn";

export default function Problem() {
  return (
    <section id="problema" className="bg-off-white py-24 md:py-32">
      <div className="max-w-3xl mx-auto px-6">
        <FadeIn>
          <p className="section-label mb-6">O Problema</p>
        </FadeIn>

        <FadeIn delay={0.1}>
          <h2 className="font-playfair text-3xl sm:text-4xl md:text-[2.75rem] leading-snug text-dark mb-12">
            Formamos psicólogos como se psicoterapia fosse conhecimento. Ela é,
            fundamentalmente, uma <em className="text-indigo">habilidade</em>.
          </h2>
        </FadeIn>

        <FadeIn delay={0.2}>
          <blockquote className="pull-quote my-12">
            "Imagine uma escola de natação em que, nos primeiros semestres, você
            estuda teoricamente o nado borboleta. Lê sobre a biomecânica do
            movimento, analisa vídeos de atletas olímpicos, discute a história da
            natação. No último ano, finalmente, te colocam na piscina — com
            supervisão mínima — e esperam que você nade."
            <footer className="mt-3 text-sm not-italic text-beaver font-jost">
              — Scott D. Miller
            </footer>
          </blockquote>
        </FadeIn>

        <FadeIn delay={0.3}>
          <div className="space-y-5 text-dark/80 text-base leading-relaxed mb-12">
            <p>
              A formação em psicologia clínica é, em grande medida, construída
              sobre a premissa de que conhecer teorias é equivalente a saber
              praticá-las. Os cursos dedicam a maior parte do tempo a disciplinas
              teóricas, enquanto a prática clínica permanece periférica — um
              estágio tardio, breve e frequentemente mal supervisionado.
            </p>
            <p>
              O resultado é previsível: profissionais que sabem falar sobre
              psicoterapia, mas que não foram treinados para fazê-la. E décadas
              de pesquisa mostram que esse modelo não produziu melhora
              significativa nos resultados clínicos.
            </p>
          </div>
        </FadeIn>

        <FadeIn delay={0.4}>
          <div className="text-center my-16">
            <p className="font-playfair text-6xl sm:text-7xl md:text-8xl font-bold text-indigo leading-none">
              +40 anos
            </p>
            <p className="font-jost text-beaver text-sm mt-3 max-w-md mx-auto">
              sem aumento significativo na eficácia global da psicoterapia
            </p>
            <p className="font-jost text-beaver/60 text-xs mt-2">
              Prochaska, 1999; Wampold & Imel, 2015
            </p>
          </div>
        </FadeIn>

        <FadeIn delay={0.5}>
          <p className="font-cormorant font-light italic text-2xl sm:text-3xl text-center text-dark leading-relaxed max-w-2xl mx-auto">
            "Psicólogos passam anos falando sobre terapia. Raramente aprendem a
            fazer terapia."
          </p>
        </FadeIn>
      </div>
    </section>
  );
}
