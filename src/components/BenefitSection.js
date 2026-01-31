// components/BenefitSection.jsx
import Image from "next/image";
import Link from "next/link";

export default function BenefitSection() {
  return (
    <div className="relative w-full max-w-xl py-10 mx-auto">
      
      {/* CONTENEDOR DE LA IMAGEN */}
      <div className="relative w-full">
        <Image
          src="/images/twin-talk-benefits.png" // ¡Asegúrate de que esta imagen sea la versión en Turco!
          alt="Twin Talk Avantajları"
          width={0}
          height={0}
          sizes="100vw"
          className="w-full h-auto rounded-sm block" 
        />
        
        {/* BOTÓN SOBREPUESTO */}
        <div className="absolute bottom-8 left-0 right-0 flex justify-center px-4">
          <Link 
            href="#signup" 
            className="inline-block bg-black hover:bg-zinc-800 text-white text-xs font-bold uppercase tracking-wider py-3 px-8 rounded-sm transition-colors shadow-md"
          >
            TAM OLARAK İHTİYACIM OLAN ŞEY
          </Link>
        </div>
      </div>

    </div>
  );
}