// components/NoTechSection.jsx
import Link from "next/link";

export default function NoTechSection() {
  return (
    // Reduje el padding vertical de py-20 a py-10 o py-12 para que ocupe menos altura
    <section className="bg-[#ECECEA] py-10 md:py-12 px-4 text-black">
      <div className="max-w-3xl mx-auto text-center flex flex-col items-center">
        
        {/* Emoji: Reduje el margen inferior (mb-4) */}
        <div className="text-4xl md:text-5xl mb-4 drop-shadow-sm">
          🛑
        </div>

        {/* Título: Ajusté el leading (interlineado) para que sea más compacto */}
        <h2 className="text-2xl md:text-4xl font-extrabold tracking-tight mb-2 text-black leading-tight">
          Bunu yapmak için teknoloji kurdu olmanıza GEREK YOK
        </h2>

        {/* Subtítulo: Reduje el margen inferior (mb-6) */}
        <p className="text-base md:text-lg italic text-neutral-700 mb-6 font-medium">
          (Yapay zeka sizi genelde bunaltsa bile.)
        </p>

        {/* Cuerpo del texto: 
            - space-y-5: Menos espacio entre bloques.
            - leading-snug: Texto más apretado verticalmente.
        */}
        <div className="space-y-5 text-base md:text-xl leading-snug font-medium text-neutral-900 max-w-2xl">
          <p>
            Bir fotoğraf yükleyip bir cümle yazabiliyorsanız, Twin Talk&apos;u kullanabilirsiniz.
          </p>

          {/* Agrupamos estas líneas con <br /> para que queden pegadas como en la imagen */}
          <p>
            Kodlama yok.<br />
            Karmaşık yazılımlar yok.<br />
            Teknik kurulum karmaşası yok.
          </p>

          <p>
            Sizi adım adım - ekran ekran - yönlendiriyorum, böylece neye tıklayacağınızı tahmin etmeye çalışmaz veya &quot;doğru&quot; yapıp yapmadığınızı merak etmezsiniz.
          </p>

          <p>
            Zor işi Yapay Zeka yapar.<br />
            Siz sadece sesinizi katarsınız.
          </p>
        </div>

        {/* Botón: Reduje el margen superior (mt-8) */}
        <div className="mt-8">
            <Link 
              href="/check" 
              className="inline-block bg-black hover:bg-neutral-800 text-white text-xs md:text-sm font-bold uppercase tracking-widest py-3 px-8 rounded-sm transition-colors shadow-lg"
            >
              BUNA HAZIRIM
            </Link>
        </div>

      </div>
    </section>
  );
}