// components/TestimonialsSection.jsx
import Image from "next/image";
import Link from "next/link";

export default function TestimonialsSection() {
  return (
    // Usamos bg-white para que resalte después de la sección gris anterior
    <section className="bg-white text-black py-20 px-4">
      <div className="max-w-4xl mx-auto flex flex-col items-center text-center">

        {/* --- 1. TÍTULO --- */}
        {/* EN: WHAT PEOPLE ARE SAYING */}
        <h2 className="text-3xl md:text-4xl font-extrabold uppercase tracking-tight mb-12 text-black">
          İNSANLAR NE DİYOR
        </h2>

        {/* --- 2. IMAGEN DE LOS CHATS --- */}
        {/* Reemplaza '/images/testimonials-chat.png' con tu imagen de las burbujas de chat */}
        <div className="w-full max-w-2xl relative mb-16 transition-transform hover:scale-[1.01] duration-500">
          <Image
            src="/images/success2.png" 
            alt="Müşteri Yorumları"
            width={0}
            height={0}
            sizes="100vw"
            className="w-full h-auto object-contain"
          />
        </div>

        {/* --- 3. BOTÓN VERDE LIMA --- */}
        {/* EN: SAY NO MORE, I'M IN! */}
        <div>
          <Link
            href="#signup"
            className="inline-block bg-[#d9f99d] hover:bg-[#bef264] text-black text-xs md:text-sm font-black uppercase tracking-widest py-4 px-12 rounded-sm transition-transform hover:-translate-y-1 shadow-md"
          >
            DAHA FAZLA SÖZE GEREK YOK, BEN VARIM!
          </Link>
        </div>

      </div>
    </section>
  );
}