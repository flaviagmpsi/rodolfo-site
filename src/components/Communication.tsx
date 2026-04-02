import FadeIn from "./FadeIn";

const skills = [
  "Gesticulação e movimentação",
  "Regulação emocional em público",
  "Ênfase e entonação de voz",
  "Ritmo e pausas na fala",
  "Escuta ativa e presença",
];

export default function Communication() {
  return (
    <section id="comunicacao" className="bg-indigo py-24 md:py-32">
      <div className="max-w-3xl mx-auto px-6">
        <FadeIn>
          <p className="section-label !text-moonstone/70 mb-6">Treinamento em Comunicação</p>
        </FadeIn>

        <FadeIn delay={0.1}>
          <h2 className="font-playfair text-3xl sm:text-4xl md:text-[2.5rem] leading-snug text-white mb-8 max-w-2xl">
            Comunicação eficaz não é dom. É habilidade treinável.
          </h2>
        </FadeIn>

        <FadeIn delay={0.15}>
          <p className="text-beau-blue/80 text-base leading-relaxed mb-14 max-w-2xl">
            Seja em uma sessão clínica, uma palestra ou uma aula — a comunicação
            de impacto pode ser decomposta em componentes específicos e treinada
            com intencionalidade. Os mesmos princípios da Prática Deliberada que
            melhoram terapeutas melhoram comunicadores.
          </p>
        </FadeIn>

        <div className="mb-14">
          {skills.map((skill, i) => (
            <FadeIn key={skill} delay={0.2 + i * 0.07}>
              <div className="flex items-center gap-4 py-4 border-b border-moonstone/15">
                <span className="w-2 h-2 rounded-full bg-moonstone shrink-0" />
                <span className="text-beau-blue text-base">{skill}</span>
              </div>
            </FadeIn>
          ))}
        </div>

        <FadeIn delay={0.6}>
          <blockquote className="pull-quote-light max-w-2xl">
            "Você pode saber tudo sobre comunicação e ainda assim comunicar mal.
            O treinamento é sobre o fazer, não sobre o saber."
          </blockquote>
        </FadeIn>
      </div>
    </section>
  );
}
