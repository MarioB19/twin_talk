// components/CheckHero.jsx
import Image from "next/image";
import Link from "next/link";

export default function CheckHero() {
  return (
    <section className="w-full max-w-5xl mx-auto py-12 px-4 flex flex-col items-center text-center bg-white">
      
      {/* --- 1. Titular (Headline) --- */}
      {/* EN: The AI System That Turns Your Camera Roll Into Viral Content */}
      <h1 className="text-2xl md:text-4xl font-bold text-black mb-8 leading-tight">
        Film Rulonuzu Viral İçeriğe Dönüştüren <br className="hidden md:block" />
        Yapay Zeka Sistemi
      </h1>

      {/* --- 2. Imagen Central (Bundle) --- */}
      {/* Usamos la misma imagen del bundle que ya tienes, ajustada al ancho */}
      <div className="w-full relative mb-10">
         <Image
           src="/images/test3.png" // <--- Asegúrate de tener esta imagen o usa la correcta
           alt="Twin Talk Sistemi"
           width={0}
           height={0}
           sizes="100vw"
           className="w-full h-auto object-contain"
           priority
         />
      </div>

      {/* --- 3. Precio (Price) --- */}
      {/* EN: TODAY'S PRICE: $44 (Color verde esmeralda #22c55e o similar) */}
      <p className="text-[#22c55e] font-black text-xl md:text-3xl uppercase tracking-wide mb-8">
        BUGÜNÜN FİYATI: $44
      </p>

      {/* --- 4. Botón (Button) --- */}
      {/* EN: UNLOCK TWIN TALK NOW (Fondo verde lima #d9f99d) */}
      <Link
        href="#" // Aquí pondrías tu link de Stripe más adelante
        className="inline-block bg-[#d9f99d] hover:bg-[#bef264] text-black text-sm md:text-base font-black uppercase tracking-widest py-4 px-12 rounded-sm shadow-md transition-transform hover:-translate-y-1"
      >
        TWIN TALK ERİŞİMİNİ ŞİMDİ AÇ
      </Link>

    </section>
  );
}