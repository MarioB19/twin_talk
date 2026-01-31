// components/SuccessStoriesSection.jsx
import Image from "next/image";

export default function SuccessStoriesSection() {
  return (
    // Mismo fondo #e3e3dd para continuidad visual
    <section className="bg-[#e3e3dd] text-black px-4">
      <div className="max-w-xl mx-auto flex flex-col items-center text-center">

        {/* --- Imagen de Historias de Éxito --- */}
        {/* Aquí va tu imagen que contiene el Post-it y los mensajes de chat */}
        <div className="w-full relative mb-12">
          <Image
            src="/images/success1.png" // <--- REEMPLAZA CON TU IMAGEN
            alt="Daha Fazla Başarı Hikayesi"
            width={0}
            height={0}
            sizes="100vw"
            className="w-full h-auto object-contain"
          />
        </div>

        {/* --- Texto Inferior --- */}
        {/* EN: I'VE GOT SOME QUESTIONS... */}
        {/* TR: BAZI SORULARIM VAR... */}
        <p className="text-xs md:text-sm font-black uppercase tracking-widest text-neutral-800">
          BAZI SORULARIM VAR...
        </p>

      </div>
    </section>
  );
}