"use client";
import { useState } from "react";
import Image from "next/image";

// Lista simple para la lógica de los checkboxes (Columna Izquierda)
const benefitsList = [
  { id: 1, text: "TWIN TALK TEMEL EĞİTİMİ ($197)" },
  { id: 2, text: "ÜCRETSİZ BONUS: AI İKİZ EĞİTİMİ ($97)" },
  { id: 3, text: "PODCAST STÜDYOSU KOMUTU ($47)" },
  { id: 4, text: "GERÇEKÇİ CİLT DOKUSU KOMUTU ($37)" },
  { id: 5, text: "GÖRÜNTÜ NETLİĞİ DÜZELTME ($37)" },
  { id: 6, text: "3/4 AÇILI RÖPORTAJ KOMUTU ($47)" },
];

export default function InteractiveOrderSummary() {
  const [selectedItems, setSelectedItems] = useState([]);

  // Lógica para marcar/desmarcar
  const toggleItem = (id) => {
    if (selectedItems.includes(id)) {
      setSelectedItems(selectedItems.filter((itemId) => itemId !== id));
    } else {
      setSelectedItems([...selectedItems, id]);
    }
  };

  const allSelected = selectedItems.length === benefitsList.length;

  return (
    <div className="w-full max-w-6xl mx-auto px-4 py-12">
      
      {/* Usamos un grid de 2 columnas equilibradas (lg:grid-cols-2) */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">
        
        {/* =======================================================
            COLUMNA IZQUIERDA - EL RESUMEN INTERACTIVO (CHECKBOXES)
            ======================================================= */}
        <div className="bg-white p-6 md:p-8 rounded-2xl border border-gray-100 shadow-[0_8px_30px_rgb(0,0,0,0.08)]">
            
            {/* Header Precio */}
            <div className="flex justify-between items-end border-b border-gray-100 pb-6 mb-6">
              <div>
                <h2 className="text-xl font-black uppercase tracking-tight text-black">
                  Sipariş Özeti
                </h2>
                <p className="text-sm text-gray-500 font-medium">Twin Talk™ System</p>
              </div>
              <div className="text-right">
                <div className="flex items-start gap-1 text-black justify-end">
                   <span className="text-sm font-bold mt-1">$</span>
                   <span className="text-4xl font-black tracking-tighter">44</span>
                </div>
                <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">USD Total</p>
              </div>
            </div>

            {/* Imagen del Bundle */}
            <div className="relative w-full mb-6 p-4 bg-gray-50 rounded-xl border border-gray-100">
              <Image
                src="/images/test3.png" 
                alt="Bundle Preview"
                width={0}
                height={0}
                sizes="100vw"
                className="w-full h-auto object-contain mix-blend-multiply"
              />
            </div>

            {/* Lista de Checkboxes Interactivos */}
            <div className="space-y-3 mb-8">
              <div className="flex items-center gap-2 mb-2">
                   <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></div>
                   <p className="text-xs font-bold text-red-500 uppercase tracking-wide">
                      Onaylamak için tıklayın:
                   </p>
              </div>

              {benefitsList.map((benefit) => {
                const isSelected = selectedItems.includes(benefit.id);
                return (
                  <div
                    key={benefit.id}
                    onClick={() => toggleItem(benefit.id)}
                    className={`group flex items-center gap-3 p-3 rounded-lg border cursor-pointer transition-all duration-200 select-none ${
                      isSelected
                        ? "bg-[#f0fdf4] border-[#22c55e] shadow-sm"
                        : "bg-white border-gray-200 hover:border-gray-300 hover:bg-gray-50"
                    }`}
                  >
                    <div
                      className={`w-5 h-5 flex-shrink-0 rounded flex items-center justify-center border transition-all duration-200 ${
                        isSelected
                          ? "bg-[#22c55e] border-[#22c55e]"
                          : "bg-white border-gray-300 group-hover:border-gray-400"
                      }`}
                    >
                      {isSelected && (
                        <svg className="w-3.5 h-3.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                        </svg>
                      )}
                    </div>
                    <p className={`text-xs md:text-sm font-medium transition-colors ${isSelected ? "text-neutral-900" : "text-gray-500"}`}>
                      {benefit.text}
                    </p>
                  </div>
                );
              })}
            </div>

            {/* Botón de Compra */}
            <div className="pt-6 border-t border-gray-100">
              <button
                disabled={!allSelected}
                className={`w-full py-4 px-6 rounded-lg uppercase font-black tracking-widest text-sm transition-all duration-300 shadow-lg ${
                  allSelected
                    ? "bg-[#d9f99d] hover:bg-[#bef264] text-black cursor-pointer hover:-translate-y-1 shadow-green-200"
                    : "bg-neutral-100 text-neutral-400 cursor-not-allowed shadow-none"
                }`}
                onClick={() => alert("Burada Stripe veya ödeme sayfasına yönlendirileceksiniz!")}
              >
                {allSelected ? "HEMEN SATIN AL - $44" : "TÜMÜNÜ ONAYLAYIN"}
              </button>
            </div>
        </div>

        {/* =======================================================
            COLUMNA DERECHA - SOLO LA TARJETA DE "SOCIAL PROOF"
            ======================================================= */}
        <div className="flex flex-col justify-center h-full">
          
          <div className="w-full bg-white p-8 md:p-12 rounded-2xl border-2 border-[#4ade80]/40 shadow-[0_20px_60px_-15px_rgba(74,222,128,0.25)] text-center relative overflow-hidden transform transition-transform hover:scale-[1.01] duration-500">
            
            {/* Barra superior decorativa */}
            <div className="absolute top-0 left-0 w-full h-3 bg-gradient-to-r from-[#4ade80] to-[#22c55e]"></div>
            
            {/* Icono de comillas decorativo */}
            <div className="text-[#d9f99d] opacity-20 text-9xl font-serif absolute top-4 left-4 leading-none">“</div>

            <h3 className="text-xl md:text-2xl font-bold text-[#15803d] leading-snug mb-8 relative z-10">
              2 küçük çocuk annesi olarak işimde (Nisan 2025 - Aralık 2025) <br/>
              <span className="font-black text-4xl md:text-5xl block mt-4 text-[#16a34a] drop-shadow-sm">
                $600k+ Pasif Gelir
              </span>
              <span className="block mt-4 text-lg md:text-xl font-medium text-[#15803d]">
                elde etmek için kullandığım içerik çerçevelerinin aynısı.
              </span>
            </h3>
            
            <p className="text-2xl md:text-3xl font-serif italic text-[#16a34a] mb-10 relative z-10">
              Yapay Zekanın gücü budur.
            </p>
            
            {/* Separador */}
            <div className="h-px w-24 mx-auto bg-green-100 mb-8"></div>
            
            {/* Disclaimer */}
            <p className="text-[11px] text-gray-400 italic leading-relaxed max-w-sm mx-auto">
              Bu benim kişisel iş sonuçlarımı temsil etmektedir ve gelecekteki kazançlar için bir garanti değildir. Bireysel sonuçlar çaba, deneyim ve uygulamaya göre değişiklik gösterecektir.
            </p>

          </div>

        </div>

      </div>
    </div>
  );
}