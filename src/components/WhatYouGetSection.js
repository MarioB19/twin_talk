// components/WhatYouGetSection.jsx
import Image from "next/image";
import Link from "next/link";

export default function WhatYouGetSection() {
  return (
    <section className="bg-white text-black py-16 md:py-24 px-4">
      <div className="max-w-4xl mx-auto flex flex-col items-center">

        {/* --- 1. Título y Subtítulo --- */}
        {/* EN: WHAT YOU GET: */}
        <h2 className="text-3xl md:text-4xl font-extrabold uppercase tracking-tight mb-4 text-center text-black">
          NELER ALACAKSINIZ:
        </h2>

        {/* EN: This isn't a bundle of random tools... */}
        <p className="text-xs md:text-sm font-bold text-center max-w-2xl mb-10 leading-relaxed">
          Bu rastgele araçlardan oluşan bir paket değil.<br className="hidden md:block" />
          Fikirlerinizi podcast tarzı konuşan içeriklere dönüştüren — çekim yapmadan, aşırı düşünmeden veya tükenmeden — <span className="underline decoration-1 underline-offset-2">eksiksiz bir içerik sistemidir</span>.
        </p>

        {/* --- 2. Imagen Central del Bundle --- */}
        <div className="w-full max-w-3xl relative mb-12">
          {/* Reemplaza con tu imagen del bundle (la laptop con las pantallas) */}
          <Image
            src="/images/test3.png" 
            alt="Twin Talk Paketi"
            width={0}
            height={0}
            sizes="100vw"
            className="w-full h-auto object-contain"
          />
        </div>

        {/* --- 3. Lista de Características (Checklist) --- */}
        <div className="w-full max-w-3xl space-y-6 text-left mb-16">
          
          {/* Feature 1 */}
          <div className="flex items-start gap-3">
            <div className="mt-1 min-w-[16px] w-4 h-4 bg-[#65a30d] flex items-center justify-center rounded-[2px]">
              <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3">
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <p className="text-xs md:text-sm text-neutral-800 leading-relaxed">
              <strong className="font-black text-black uppercase">TWIN TALK TEMEL EĞİTİMİ:</strong> Tek bir fotoğrafı, sizin gibi — sakin, kendinden emin ve doğal — duyulan gerçekçi, podcast tarzı konuşan içeriğe nasıl dönüştüreceğinizi tam olarak gösteren adım adım bir mini kurs.<br />
              <span className="text-neutral-500">Teknoloji karmaşası yok. Sırada ne yapacağım diye düşünmek yok.</span>
            </p>
          </div>

          {/* Feature 2 */}
          <div className="flex items-start gap-3">
            <div className="mt-1 min-w-[16px] w-4 h-4 bg-[#65a30d] flex items-center justify-center rounded-[2px]">
              <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3">
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <p className="text-xs md:text-sm text-neutral-800 leading-relaxed">
              <strong className="font-black text-black uppercase">ÜCRETSİZ BONUS: YAPAY ZEKA İKİZİNİZİ OLUŞTURMA EĞİTİMİ:</strong> Zaten sahip olduğunuz fotoğrafları kullanarak kendinizin inandırıcı bir yapay zeka versiyonunu oluşturmak için basit bir rehber. Stüdyo yok. Çekim yok. Karmaşık kurulum yok.
            </p>
          </div>

          {/* Feature 3 */}
          <div className="flex items-start gap-3">
            <div className="mt-1 min-w-[16px] w-4 h-4 bg-[#65a30d] flex items-center justify-center rounded-[2px]">
              <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3">
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <p className="text-xs md:text-sm text-neutral-800 leading-relaxed">
              <strong className="font-black text-black uppercase">PODCAST STÜDYOSU GÖRSEL KOMUTU:</strong> Bir stüdyoya adım bile atmadan profesyonel ışıklandırma, derinlik ve duruşa sahip, cilalı, podcast tarzı görseller oluşturun.
            </p>
          </div>

          {/* Feature 4 */}
          <div className="flex items-start gap-3">
            <div className="mt-1 min-w-[16px] w-4 h-4 bg-[#65a30d] flex items-center justify-center rounded-[2px]">
              <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3">
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <p className="text-xs md:text-sm text-neutral-800 leading-relaxed">
              <strong className="font-black text-black uppercase">GERÇEKÇİ CİLT DOKUSU KOMUTU:</strong> &quot;Plastik yapay zeka&quot; görünümünü ortadan kaldıran ve doğal dokuyu, netliği ve gerçekçiliği geri getiren hızlı komutlar — böylece içeriğiniz üretilmiş değil, insani hissettirir.
            </p>
          </div>

          {/* Feature 5 */}
          <div className="flex items-start gap-3">
            <div className="mt-1 min-w-[16px] w-4 h-4 bg-[#65a30d] flex items-center justify-center rounded-[2px]">
              <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3">
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <p className="text-xs md:text-sm text-neutral-800 leading-relaxed">
              <strong className="font-black text-black uppercase">SİNEMATİK RÖPORTAJ AÇILARI:</strong> Düz görüntüleri, yapmacık veya kurgu değil, sohbet havasında hissettiren doğal, üç çeyrek röportaj tarzı görsellere dönüştürün.
            </p>
          </div>
        </div>

        {/* --- 4. Precio y CTA 1 --- */}
        <div className="flex flex-col items-center mb-16">
          <h3 className="text-2xl md:text-3xl font-black text-[#65a30d] uppercase tracking-tighter mb-6">
            SINIRLI SÜRELİ ERİŞİM: 44$
          </h3>
          
          <Link
            href="#signup"
            className="inline-block bg-black hover:bg-neutral-800 text-white text-xs font-bold uppercase tracking-widest py-4 px-12 rounded-sm transition-transform hover:-translate-y-1 shadow-lg border border-[#f0ab00]"
          >
            ⚡ ANINDA ERİŞİM SAĞLA
          </Link>
        </div>

        {/* --- 5. Texto de Cierre y CTA 2 --- */}
        <div className="text-center max-w-lg mx-auto">
          <p className="text-xs md:text-sm font-bold text-neutral-900 mb-2">
            Algoritmanın hacmi ödüllendirdiğini söylüyorlar.
          </p>
          <p className="text-xs md:text-sm text-neutral-600 mb-2 italic">
            Daha çok paylaş. Daha çok çek. Her yerde ol.
          </p>
          <p className="text-xs md:text-sm text-neutral-800 mb-2">
            Ancak insanlar aceleye getirilmiş veya zorlama hissettiren içeriklerle bağ kurmazlar.
          </p>
          <p className="text-xs md:text-sm text-neutral-800 mb-8">
            Tanıdık gelen seslere güvenirler — bir performans değil, bir sohbet gibi.
          </p>
          <p className="text-xs md:text-sm font-medium text-neutral-900 mb-10">
            <span className="italic">Daha fazla</span> görünmeye çalışmayı bırakıp<br/>
            sesinizin <span className="italic">sizin yerinize</span> görünmesine izin verdiğinizde,<br/>
            kamera karşısında olmasanız bile içerik sonunda dönüşüm sağlar.
          </p>

          <Link
            href="#signup"
            className="inline-block bg-[#d9f99d] hover:bg-[#bef264] text-black text-xs font-black uppercase tracking-widest py-4 px-12 rounded-sm transition-transform hover:-translate-y-1 shadow-md"
          >
            👉 ANINDA ERİŞİM SAĞLA
          </Link>
        </div>

      </div>
    </section>
  );
}