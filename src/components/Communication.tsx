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
          <p className="section-label !text-moonstone/70 mb-6">Comunicação</p>
        </FadeIn>

        <FadeIn delay={0.1}>
          <h2 className="font-playfair text-3xl sm:text-4xl md:text-[2.5rem] leading-snug text-white mb-8 max-w-2xl">
            Se a psicoterapia é uma forma sofisticada de comunicação, os mesmos
            princípios se aplicam.
          </h2>
        </FadeIn>

        <FadeIn delay={0.15}>
          <p className="text-beau-blue/80 text-base leading-relaxed mb-14 max-w-2xl">
            A comunicação eficaz — em uma sessão clínica, em uma palestra, em uma
            aula — não é dom. É habilidade. E como toda habilidade, pode ser
            decomposta, observada e treinada com intencionalidade. Os princípios
            da Prática Deliberada se aplicam tanto à condução de um atendimento
            clínico quanto ao domínio de uma apresentação em público.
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
            "Compreender como a comunicação funciona não significa saber se
            comunicar bem. A diferença entre saber e saber fazer é enorme."
          </blockquote>
        </FadeIn>
      </div>
    </section>
  );
}
