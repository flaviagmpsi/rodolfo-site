import FadeIn from "./FadeIn";

export default function Clinic() {
  return (
    <section id="clinica" className="bg-off-white py-24 md:py-32">
      <div className="max-w-3xl mx-auto px-6">
        <FadeIn>
          <p className="section-label mb-6">Visão Clínica</p>
        </FadeIn>

        <FadeIn delay={0.1}>
          <h2 className="font-playfair text-3xl sm:text-4xl md:text-[2.75rem] leading-snug text-dark mb-4">
            A técnica não pode se tornar identidade.
          </h2>
        </FadeIn>

        <FadeIn delay={0.15}>
          <p className="font-cormorant text-lg text-beaver italic mb-12">
            Como Rodolfo pensa a supervisão clínica que oferece
          </p>
        </FadeIn>

        <FadeIn delay={0.2}>
          <div className="text-dark/80 text-base leading-relaxed space-y-5 mb-14">
            <p>
              A cosmovisão do terapeuta é inalienável — todos operam a partir de
              pressupostos sobre a natureza humana, o sofrimento e a mudança. Mas
              a técnica deve estar a serviço da pessoa e do momento, não de uma
              doutrina. Quando a fidelidade a um modelo se sobrepõe à
              responsividade ao caso, é o paciente que paga o preço.
            </p>
            <p>
              Isso não significa ecletismo ingênuo. Significa reconhecer que a
              rigidez técnica é, muitas vezes, uma forma de conforto intelectual
              para o terapeuta — não necessariamente o que o caso exige. Na
              supervisão, isso significa que você não precisa "ser" de nenhuma
              abordagem para trabalhar comigo.
            </p>
          </div>
        </FadeIn>

        <FadeIn delay={0.3}>
          <div className="grid md:grid-cols-2 gap-6 mb-14">
            <div className="border-l-4 border-quincy p-6 bg-off-white">
              <p className="font-cormorant text-lg text-quincy mb-3 font-semibold">
                Aplicar rigidamente a técnica
              </p>
              <p className="text-dark/70 text-sm leading-relaxed">
                Coerência filosófica garantida. Mas possível falha clínica —
                quando o modelo não corresponde à singularidade daquele paciente,
                naquele momento.
              </p>
            </div>
            <div className="border-l-4 border-indigo p-6 bg-off-white">
              <p className="font-cormorant text-lg text-indigo mb-3 font-semibold">
                Responder à singularidade do caso
              </p>
              <p className="text-dark/70 text-sm leading-relaxed">
                Possível incoerência filosófica momentânea. Mas acerto clínico —
                porque a intervenção se ajustou ao que o caso realmente pedia.
              </p>
            </div>
          </div>
        </FadeIn>

        <FadeIn delay={0.4}>
          <p className="font-cormorant font-light italic text-2xl sm:text-3xl text-center text-dark leading-relaxed max-w-2xl mx-auto">
            "No final das contas, a psicoterapia não acontece no plano das
            teorias. Ela acontece na relação."
          </p>
        </FadeIn>
      </div>

      <div className="section-separator mt-24" />
    </section>
  );
}
