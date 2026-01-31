// components/ContentLeverageSection.jsx
import Image from "next/image";
import Link from "next/link";

export default function ContentLeverageSection() {
  return (
    <section className="bg-white text-black py-20 px-4">
      <div className="max-w-4xl mx-auto flex flex-col items-center text-center">

        {/* --- Título Principal --- */}
        <h2 className="text-3xl md:text-4xl font-extrabold uppercase tracking-tight mb-8 text-black">
          MORE CONTENT LEVERAGE WITHOUT MORE WORK.
        </h2>

        {/* --- Primer Párrafo de Texto --- */}
        <p className="text-base md:text-lg text-neutral-800 mb-6 max-w-3xl leading-relaxed">
          You don&apos;t need a new photoshoot every week to look established. Inside Twin Talk, you&apos;ll also learn how to turn one high-quality AI image into dozens of consistent variations - so your content stays recognizable, polished, and on-brand.
        </p>

        {/* --- Segundo Párrafo y Lista de Viñetas --- */}
        <div className="text-base md:text-lg text-neutral-800 mb-12 max-w-3xl leading-relaxed flex flex-col items-center">
          <p className="mb-4">This matters because:</p>
          <ul className="list-disc text-left pl-6 space-y-2 inline-block">
            <li>Familiarity builds trust</li>
            <li>Trust shortens the buying decision</li>
            <li>Consistency makes your brand feel bigger than it is</li>
          </ul>
        </div>

        {/* --- Tu Imagen Compuesta (Mujeres, Flecha, Texto) --- */}
        {/* Usamos un contenedor para limitar el ancho y que se vea bien */}
        <div className="w-full max-w-2xl relative mb-10">
             <Image
               src="/images/leverage-looks.png" // <--- ¡REEMPLAZA CON LA RUTA DE TU IMAGEN!
               alt="Generate endless amount of looks from one photo"
               width={0}
               height={0}
               sizes="100vw"
               className="w-full h-auto object-contain"
             />
        </div>

        {/* --- Texto del Pie de la Imagen --- */}
        <p className="text-xs md:text-sm font-serif italic text-neutral-600 mb-10">
          This is not &quot;AI content.&quot; It&apos;s your brand duplicated so it can sell without you.
        </p>

        {/* --- Botón Verde Lima --- */}
        <div>
          <Link
            href="#signup"
            className="inline-block bg-[#d9f99d] hover:bg-[#bef264] text-black text-[10px] md:text-xs font-black uppercase tracking-[0.2em] py-4 px-8 rounded-sm transition-colors shadow-sm"
          >
            UNLOCK TWIN TALK
          </Link>
        </div>

      </div>
    </section>
  );
}