// components/StorySection.jsx
import Image from "next/image";

export default function StorySection() {
  return (
    <section className="bg-black text-white py-20 px-6 md:px-12 lg:px-24">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
        
        {/* --- COLUMNA IZQUIERDA: TEXTO --- */}
        <div className="flex flex-col gap-6">
          
          {/* Título Principal */}
          {/* TR: Daha fazla içeriğe ihtiyacım yoktu. İşe yarayan içeriğe ihtiyacım vardı. */}
          <h2 className="text-4xl md:text-5xl font-bold leading-tight mb-4">
            Daha fazla içeriğe <br />
            ihtiyacım yoktu. <br />
            <span className="text-neutral-400">İşe yarayan</span> <br />
            içeriğe <br />
            ihtiyacım vardı.
          </h2>

          {/* Bloques de texto con estilos específicos */}
          <div className="space-y-6 text-base md:text-lg text-neutral-300 leading-relaxed font-light">
            <p>
              Birkaç yıl önce, her şeyi &quot;doğru&quot; yapıyordum.
            </p>

            <p>
              İki küçük çocuk annesiydim, 9-5 bir işte çalışıyordum, bir yandan kendi işimi kurmaya çalışıyor ve tükendiğimde bile kendimi içerik çekmeye zorluyordum.
            </p>

            <p>
              Sorun çaba değildi.<br />
              Sorun <strong className="text-white font-bold">tükenmişlikti (burnout)</strong>.
            </p>

            <p>
              İçeriğim tamamen enerjime bağlıydı — ve enerjim düştüğünde satışlarım da düşüyordu.
            </p>

            <p>
              Her şey, <em className="italic text-white">daha fazla</em> görünmeye çalışmayı bırakıp, fikirlerimin <strong className="text-white font-bold">benim yerime</strong> görünmesini sağlayan bir sistem kurduğumda değişti.
            </p>

            <p>
              Önce güven inşa eden podcast tarzı otorite içeriğine geçiş yaptım — ve çekim yapma ve tutarlılık zorluğunu ortadan kaldırmak için yapay zekayı kullandım.
            </p>

            <p>
              Bu geçiş bana sadece zaman kazandırmakla kalmadı.<br />
              İçeriğimin dönüşüm sağlamasını (satış getirmesini) sağladı.
            </p>

            <p>
              Twin Talk, <strong className="text-white font-bold">motivasyona, çekim yapmaya veya her gün &quot;aktif&quot; olmaya güvenmeden</strong> satış yapan içerikler oluşturmak için kullandığım sistemdir.
            </p>

            <p>
              Ve şimdi, bunu sizinle paylaşıyorum.
            </p>
          </div>
        </div>

        {/* --- COLUMNA DERECHA: IMAGEN --- */}
        <div className="relative w-full aspect-[3/4] md:aspect-auto md:h-full max-h-[800px]">
           {/* Asegúrate de que la ruta de la imagen sea correcta */}
          <Image
            src="/images/story-portrait.png" 
            alt="Kurucu Portresi"
            width={600}
            height={800}
            className="rounded-lg object-cover w-full h-auto md:h-full shadow-2xl"
          />
        </div>

      </div>
    </section>
  );
}