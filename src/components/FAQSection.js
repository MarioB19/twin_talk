// components/FAQSection.jsx
import Image from "next/image";
import Link from "next/link";

export default function FAQSection() {
  return (
    // Fondo #e3e3dd continuo
    <section className="bg-[#e3e3dd] pb-20 pt-4 px-4">
      <div className="max-w-2xl mx-auto flex flex-col items-center gap-6">

        {/* --- IMAGEN PREGUNTA 1 --- */}
        <div className="w-full relative transition-transform hover:scale-[1.01] duration-300">
          <Image
            src="/images/faq-1.png" 
            alt="Soru 1"
            width={0}
            height={0}
            sizes="100vw"
            className="w-full h-auto object-contain"
          />
        </div>

        {/* --- IMAGEN PREGUNTA 2 --- */}
        <div className="w-full relative transition-transform hover:scale-[1.01] duration-300">
          <Image
            src="/images/faq-2.png" 
            alt="Soru 2"
            width={0}
            height={0}
            sizes="100vw"
            className="w-full h-auto object-contain"
          />
        </div>

        {/* --- IMAGEN PREGUNTA 3 --- */}
        <div className="w-full relative transition-transform hover:scale-[1.01] duration-300">
          <Image
            src="/images/faq-3.png" 
            alt="Soru 3"
            width={0}
            height={0}
            sizes="100vw"
            className="w-full h-auto object-contain"
          />
        </div>

        {/* --- BOTÓN FINAL CON EMOJI --- */}
        <div className="mt-8">
          <Link
            href="#signup"
            className="inline-block bg-black hover:bg-neutral-800 text-white text-[10px] md:text-xs font-black uppercase tracking-widest py-4 px-10 rounded-sm transition-transform hover:-translate-y-1 shadow-lg"
          >
            👉 EVET - TAM OLARAK İHTİYACIM OLAN ŞEY
          </Link>
        </div>

      </div>
    </section>
  );
}