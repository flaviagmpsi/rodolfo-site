import FadeIn from "./FadeIn";

export default function Problem() {
  return (
    <section id="por-que" className="bg-off-white py-24 md:py-32">
      <div className="max-w-3xl mx-auto px-6">
        <FadeIn>
          <p className="section-label mb-6">Por que isso importa</p>
        </FadeIn>

        <FadeIn delay={0.1}>
          <h2 className="font-playfair text-3xl sm:text-4xl md:text-[2.75rem] leading-snug text-dark mb-12">
            A maioria dos psicólogos nunca foi treinada para fazer psicoterapia.
            Só para <em className="text-indigo">falar sobre ela</em>.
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
              Os cursos de psicologia dedicam a maior parte do tempo a
              disciplinas teóricas. A prática clínica fica para o final — um
              estágio breve e frequentemente mal supervisionado. O resultado:
              profissionais que sabem falar sobre psicoterapia, mas não foram
              treinados para fazê-la.
            </p>
            <p>
              E não é só impressão. Mais de quatro décadas de pesquisa mostram
              que esse modelo não produziu melhora significativa nos resultados
              clínicos. Experiência, por si só, não gera expertise.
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
            "Foi por isso que eu construí um modelo de treinamento diferente.
            Baseado não em mais teoria, mas em prática com método."
          </p>
        </FadeIn>
      </div>
    </section>
  );
}
