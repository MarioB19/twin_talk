// components/ContentLeverageSection.jsx
import Image from "next/image";
import Link from "next/link";

export default function ContentLeverageSection() {
  return (
    <section className="bg-white text-black py-20 px-4">
      <div className="max-w-4xl mx-auto flex flex-col items-center text-center">

        {/* --- Título Principal --- */}
        <h2 className="text-3xl md:text-4xl font-extrabold uppercase tracking-tight mb-8 text-black">
          DAHA FAZLA ÇALIŞMADAN DAHA FAZLA İÇERİK AVANTAJI.
        </h2>

        {/* --- Primer Párrafo de Texto --- */}
        <p className="text-base md:text-lg text-neutral-800 mb-6 max-w-3xl leading-relaxed">
          Otoriter görünmek için her hafta yeni bir fotoğraf çekimine ihtiyacınız yok. Twin Talk içinde, tek bir yüksek kaliteli yapay zeka görselini düzinelerce tutarlı varyasyona nasıl dönüştüreceğinizi de öğreneceksiniz — böylece içeriğiniz tanınabilir, profesyonel ve markanıza uygun kalır.
        </p>

        {/* --- Segundo Párrafo y Lista de Viñetas --- */}
        <div className="text-base md:text-lg text-neutral-800 mb-12 max-w-3xl leading-relaxed flex flex-col items-center">
          <p className="mb-4">Bu önemlidir çünkü:</p>
          <ul className="list-disc text-left pl-6 space-y-2 inline-block">
            <li>Aşinalık güven inşa eder</li>
            <li>Güven, satın alma kararını hızlandırır</li>
            <li>Tutarlılık, markanızı olduğundan daha büyük gösterir</li>
          </ul>
        </div>

        {/* --- Tu Imagen Compuesta (Mujeres, Flecha, Texto) --- */}
        <div className="w-full max-w-2xl relative mb-10">
             <Image
               src="/images/leverage-looks.png" 
               alt="Tek bir fotoğraftan sonsuz sayıda görünüm oluşturun"
               width={0}
               height={0}
               sizes="100vw"
               className="w-full h-auto object-contain"
             />
        </div>

        {/* --- Texto del Pie de la Imagen --- */}
        <p className="text-xs md:text-sm font-serif italic text-neutral-600 mb-10">
          Bu &quot;Yapay Zeka içeriği&quot; değildir. Bu, siz olmadan satış yapabilmesi için çoğaltılmış markanızdır.
        </p>

        {/* --- Botón Verde Lima --- */}
        <div>
          <Link
            href="/check" // <--- Enlace actualizado a la página de pago
            className="inline-block bg-[#d9f99d] hover:bg-[#bef264] text-black text-[10px] md:text-xs font-black uppercase tracking-[0.2em] py-4 px-8 rounded-sm transition-colors shadow-sm"
          >
            TWIN TALK ERİŞİMİNİ AÇ
          </Link>
        </div>

      </div>
    </section>
  );
}