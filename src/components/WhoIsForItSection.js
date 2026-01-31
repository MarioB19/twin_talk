// components/WhoIsItForSection.jsx
import Image from "next/image";

export default function WhoIsItForSection() {
  return (
    // 1. min-h-screen: Obliga a la sección a tener AL MENOS la altura de la pantalla.
    // 2. bg-black: Fondo negro como pediste.
    // 3. flex items-center justify-center: Centra la imagen perfectamente en medio del negro.
    <section className="w-full min-h-screen bg-black flex items-center justify-center py-10 px-4">
      
      <div className="relative w-full h-full flex justify-center">
        {/* CAMBIOS CLAVE:
           - width={0} height={0} sizes="100vw": Mantenemos esto para la carga optimizada.
           - w-auto h-auto: Deja que la imagen use sus proporciones naturales.
           - max-h-[90vh]: Esto es lo importante. Le dice a la imagen: 
             "No midas más del 90% de la altura de la pantalla". 
             Así se asegura que quepa verticalmente.
           - object-contain: Asegura que se vea toda la imagen sin recortes.
        */}
        <Image
          src="/images/who-is-it-for.png" // <--- TU IMAGEN AQUÍ
          alt="Who Twin Talk is For"
          width={0}
          height={0}
          sizes="100vw"
          className="w-auto h-auto max-w-full max-h-[90vh] object-contain"
        />
      </div>

    </section>
  );
}