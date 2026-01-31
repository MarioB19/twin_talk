// components/HowItWorksSection.jsx
import Image from "next/image";
import Link from "next/link";

export default function HowItWorksSection() {
  return (
    <section className="bg-white text-black py-20 px-4">
      <div className="max-w-4xl mx-auto flex flex-col items-center text-center">

        {/* --- Título Principal --- */}
        {/* EN: HOW DOES IT WORK? */}
        <h2 className="text-3xl md:text-4xl font-extrabold uppercase tracking-tight mb-8 text-black">
          NASIL ÇALIŞIR?
        </h2>

        {/* --- Texto Descriptivo 1 (Serif Itálico) --- */}
        {/* EN: This isn't faceless content... */}
        <p className="text-base md:text-lg font-serif italic text-neutral-800 mb-6 max-w-2xl leading-relaxed">
          Bu sıradan bir &quot;yüzsüz&quot; (faceless) içerik değildir. Bu sizin sesiniz, yüzünüz ve fikirlerinizdir... kamera karşısında olmanın baskısı olmadan.
        </p>

        {/* --- Texto Descriptivo 2 (Sans-Serif Bold Itálico) --- */}
        {/* EN: If you can scroll your camera roll... */}
        <p className="text-sm md:text-base font-bold italic text-black mb-10">
          Galerinizde gezinebiliyorsanız, bunu da yapabilirsiniz.
        </p>

        {/* --- Botón Verde Lima --- */}
        {/* EN: THIS WAS MADE FOR ME */}
        <div className="mb-12">
          <Link
            href="#signup"
            className="inline-block bg-[#d9f99d] hover:bg-[#bef264] text-black text-[10px] md:text-xs font-black uppercase tracking-[0.2em] py-4 px-8 rounded-sm transition-colors shadow-sm"
          >
            BU TAM BANA GÖRE
          </Link>
        </div>

        {/* --- Imagen de los Pasos --- */}
        <div className="w-full max-w-lg relative mb-8">
             <Image
               src="/images/phone.png" // <--- TU IMAGEN AQUÍ
               alt="Nasıl çalışır adımları"
               width={0}
               height={0}
               sizes="100vw"
               className="w-full h-auto object-contain"
             />
        </div>

        {/* --- Texto Final (El que faltaba) --- */}
        {/* EN: That's it. No filming. No setup. No tech rabbit holes. */}
        <p className="text-[10px] md:text-xs font-serif italic text-neutral-500 tracking-wide">
          İşte bu kadar. Çekim yok. Kurulum yok. Teknik karmaşa yok.
        </p>

      </div>
    </section>
  );
}