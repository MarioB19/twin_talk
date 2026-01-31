// components/MeetTheCreatorSection.jsx
import Image from "next/image";
import Link from "next/link";

export default function MeetTheCreatorSection() {
  return (
    // 1. Color de fondo actualizado a #e3e3dd
    <section className="bg-[#e3e3dd] text-black py-10 px-4">
      <div className="max-w-4xl mx-auto flex flex-col items-center text-center">

        {/* --- TÍTULO ELIMINADO --- 
            (Ya viene integrado en la imagen)
        */}

        {/* --- 2. Imagen del Collage --- */}
        {/* Cambios:
            - Quité las clases de rotación y transición (transform, rotate, etc).
            - Aumenté el tamaño: de 'max-w-sm' a 'max-w-md' en móviles y 'max-w-lg' en escritorio.
        */}
        <div className="w-full max-w-md md:max-w-lg relative mb-12">
          <Image
            src="/images/about_me.png" 
            alt="Kate - Dijital Pazarlamacı"
            width={0}
            height={0}
            sizes="100vw"
            className="w-full h-auto object-contain" // Quité drop-shadow si la imagen ya tiene sombra propia, si no, puedes agregar 'shadow-xl'
          />
        </div>

        {/* --- 3. Titular de Impacto --- */}
        <h3 className="text-lg md:text-xl font-black uppercase tracking-wide mb-8 text-black">
          BU ÇERÇEVEYİ KULLANMAK İŞİMİ NASIL ETKİLEDİ
        </h3>

        {/* --- 4. Historia (Body Text) --- */}
        <div className="space-y-6 text-sm md:text-base font-medium text-neutral-800 leading-relaxed max-w-2xl">
          <p>
            Ben Kate — her gün kamera karşısında olmamı gerektirmeden işe yarayan içerikler kullanarak çok haneli bir çevrimiçi iş kuran bir dijital pazarlamacıyım.
          </p>

          <p>
            Sosyal medya üzerinden yıllarca satış yaptıktan sonra önemli bir şey öğrendim:
            <br />
            <span className="font-bold">İçerik, daha fazla paylaştığınız için dönüşüm sağlamaz.</span>
          </p>

          <p>
            Dönüşüm sağlar çünkü insanlar sizi <span className="italic">tanır</span>, size <span className="italic">güvenir</span> ve <span className="italic">aşina hisseder</span>.
          </p>

          <p>
            Twin Talk, fikirlerimi önce güven inşa eden otorite tarzı içeriğe dönüştürmek için kullandığım sistemdir — böylece satış yapmak zorlama değil, doğal hissettirir.
          </p>

          <p className="italic text-neutral-600">
            Bu bir teori değil.
            <br />
            Bu, hayat zorlaştığında bile içeriğimin tutarlı bir şekilde görünmesinin arkasındaki süreçtir.
          </p>

          <p className="font-bold">
            Ve şimdi, bunu sizinle paylaşıyorum.
          </p>
        </div>

        {/* --- 5. Botón Negro --- */}
        <div className="mt-12">
          <Link
            href="#signup"
            className="inline-block bg-black hover:bg-neutral-800 text-white text-xs md:text-sm font-black uppercase tracking-widest py-4 px-10 rounded-sm transition-transform hover:-translate-y-1 shadow-lg"
          >
            HADİ YAPALIM!
          </Link>
        </div>

      </div>
    </section>
  );
}