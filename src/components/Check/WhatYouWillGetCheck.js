// components/WhatYouWillGetCheck.jsx
import Link from "next/link";

export default function WhatYouWillGetCheck() {
  return (
    <section className="w-full max-w-7xl mx-auto py-16 px-4 bg-white text-black">
  

      {/* --- TÍTULO --- */}
      <h2 className="text-3xl md:text-5xl font-extrabold text-center mb-16 tracking-tight">
        İşte Elde Edecekleriniz
      </h2>

      {/* --- CONTENEDOR PRINCIPAL (Flex en Desktop) --- */}
      <div className="flex flex-col lg:flex-row gap-12 items-start">
        
        {/* --- COLUMNA IZQUIERDA: Checklist (Beneficios) --- */}
        <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-10 text-left">
          
          {/* Item 1 */}
          <div className="flex items-start gap-3">
            <div className="shrink-0 mt-1 w-5 h-5 bg-[#4ade80] rounded-[4px] flex items-center justify-center">
               <svg className="w-3.5 h-3.5 text-white stroke-current stroke-2" fill="none" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>
            </div>
            <p className="text-sm leading-relaxed text-neutral-800">
              <strong className="font-black text-black">TWIN TALK TEMEL EĞİTİMİ</strong> AI ikizinizi gerçekçi, podcast tarzı konuşan içeriğe dönüştürmeyi tam olarak gösteren adım adım mini kurs. (Değer: $197).
            </p>
          </div>

          {/* Item 2 */}
          <div className="flex items-start gap-3">
            <div className="shrink-0 mt-1 w-5 h-5 bg-[#4ade80] rounded-[4px] flex items-center justify-center">
               <svg className="w-3.5 h-3.5 text-white stroke-current stroke-2" fill="none" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>
            </div>
            <p className="text-sm leading-relaxed text-neutral-800">
              <strong className="font-black text-black">GÖRÜNTÜ NETLİĞİ + KESKİNLİK DÜZELTME</strong> Cilt dokusunu bozmadan profesyonel stüdyo netliğini ve keskinliğini geri kazandıran kurtarma komutu (Değer: $37).
            </p>
          </div>

          {/* Item 3 */}
          <div className="flex items-start gap-3">
            <div className="shrink-0 mt-1 w-5 h-5 bg-[#4ade80] rounded-[4px] flex items-center justify-center">
               <svg className="w-3.5 h-3.5 text-white stroke-current stroke-2" fill="none" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>
            </div>
            <p className="text-sm leading-relaxed text-neutral-800">
              <strong className="font-black text-black">PODCAST STÜDYOSU KOMUTU</strong> Profesyonel mikrofonlar ve sinematik ışıklandırma ile modern bir CEO röportaj görünümü oluşturmak için tam komut (Değer: $47).
            </p>
          </div>

          {/* Item 4 */}
          <div className="flex items-start gap-3">
            <div className="shrink-0 mt-1 w-5 h-5 bg-[#4ade80] rounded-[4px] flex items-center justify-center">
               <svg className="w-3.5 h-3.5 text-white stroke-current stroke-2" fill="none" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>
            </div>
            <p className="text-sm leading-relaxed text-neutral-800">
              <strong className="font-black text-black">3/4 AÇILI PODCAST RÖPORTAJ KOMUTU</strong> Düz görüntüleri, derinlik ve Netflix tarzı ışıklandırma ile sinematik üç çeyrek röportaj çekimlerine dönüştürün (Değer: $47).
            </p>
          </div>

          {/* Item 5 */}
          <div className="flex items-start gap-3">
            <div className="shrink-0 mt-1 w-5 h-5 bg-[#4ade80] rounded-[4px] flex items-center justify-center">
               <svg className="w-3.5 h-3.5 text-white stroke-current stroke-2" fill="none" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>
            </div>
            <p className="text-sm leading-relaxed text-neutral-800">
              <strong className="font-black text-black">GERÇEKÇİ CİLT DOKUSU KOMUTU</strong> Plastik AI yüzlerini düzeltin. Doğal gözenekler ve dergi kalitesinde gerçekçilik ekler (Değer: $37).
            </p>
          </div>

          {/* Item 6 */}
          <div className="flex items-start gap-3">
            <div className="shrink-0 mt-1 w-5 h-5 bg-[#4ade80] rounded-[4px] flex items-center justify-center">
               <svg className="w-3.5 h-3.5 text-white stroke-current stroke-2" fill="none" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>
            </div>
            <p className="text-sm leading-relaxed text-neutral-800">
              <strong className="font-black text-black">BONUS: AI İKİZİNİZİ OLUŞTURMA</strong> Film rulonuzdaki fotoğrafları kullanarak kendinizin AI ikizini oluşturmak için basit rehber (Değer: $97).
            </p>
          </div>

        </div>

        {/* --- COLUMNA DERECHA: TARJETA DE RESULTADOS (Social Proof) --- */}
        {/* Aquí integramos el contenido de la nueva imagen */}
     

      </div>

      {/* --- BOTÓN INFERIOR (Grande) --- */}
      <div className="flex justify-center mt-16">
        <Link 
          href="#" 
          className="inline-block bg-[#efffbd] hover:bg-[#d9f99d] text-black text-lg md:text-xl font-black uppercase tracking-widest py-5 px-10 rounded-sm shadow-md transition-transform hover:-translate-y-1 border-b-4 border-[#d9f99d]"
        >
          TWIN TALK ERİŞİMİNİ ŞİMDİ AÇ
        </Link>
      </div>

    </section>
  );
}