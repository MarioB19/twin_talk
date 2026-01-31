// components/LandingHero.jsx
import Image from "next/image";
import Link from "next/link";

export default function LandingHero() {
  return (
    <section className="flex flex-col items-center w-full min-h-screen justify-center px-4 md:px-6 lg:px-8 py-8 md:py-12 bg-white text-black">
      
      {/* --- Headline Principal (Başlık) --- */}
      <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold tracking-tight mb-3 md:mb-4 leading-[1.05] text-black w-full text-center">
        Fotoğraflarınızı Çekim Yapmadan{" "}
        <span className="text-[#65a30d] italic">Satan</span> Podcast Tarzı İçeriklere Dönüştürün
      </h1>
      
      {/* --- Subtítulo (Alt Başlık) --- */}
      <p className="text-lg md:text-xl lg:text-2xl font-serif italic text-black mb-8 md:mb-12 w-full text-center">
        Her gün <span className="underline decoration-1 underline-offset-2">çekim yapmak istemeyen</span> içerik üreticileri için yapay zeka destekli içerik sistemi.
      </p>

      {/* --- IMAGEN CENTRAL DE ALTA CALIDAD --- */}
      <div className="w-full relative mb-8 md:mb-12" style={{ aspectRatio: '16/9' }}>
        <Image 
           src="/images/test3.png" 
           alt="Twin Talk Önizleme" 
           fill 
           className="object-contain"
           priority
           quality={100}
           sizes="(max-width: 768px) 100vw, (max-width: 1200px) 90vw, 85vw"
           unoptimized={false}
        /> 
      </div>

      {/* --- Texto Inferior (İkincil Başlık) --- */}
      <h2 className="text-xl md:text-2xl lg:text-3xl font-bold mb-4 text-black leading-snug w-full text-center px-4">
        Fikirleri satışa dönüştürmek için içerik üreticilerinin kullandığı yapay zeka sistemini kapın — kamera karşısına geçmeden.
      </h2>
      
      <p className="text-xs md:text-sm text-neutral-500 font-medium tracking-wider mb-8 uppercase">
        ÇEKİM YOK. STÜDYO YOK. GÜNLÜK İÇERİK STRESİ YOK.
      </p>

      {/* --- Botón CTA (Eylem Çağrısı) --- */}
    <Link
  href="/check"
  className="inline-block bg-[#d9f99d] hover:bg-[#bef264] text-black text-sm md:text-base font-black py-4 md:py-5 px-10 md:px-12 uppercase tracking-widest rounded-sm transition-colors mb-10 md:mb-12 shadow-[0_2px_10px_rgba(0,0,0,0.05)]"
>
  Evet - Bana Nasıl Yapıldığını Göster
</Link>

      {/* --- Footer Note (Alt Not) --- */}
      <p className="text-xs md:text-sm text-neutral-500 max-w-3xl leading-relaxed text-center px-4">
        Twin Talk, fotoğraflarınızı ve fikirlerinizi podcast tarzı konuşan içeriklere dönüştüren adım adım bir yapay zeka sistemidir — böylece siz çevrimdışıyken bile içeriğiniz satış yapar.
      </p>
    </section>
  );
}