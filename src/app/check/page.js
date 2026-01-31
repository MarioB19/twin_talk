// app/check/page.js
import CheckHero from "@/components/Check/CheckHero";
import InteractiveOrderSummary from "@/components/Check/InteractiveOrderSummary";
import WhatYouWillGetCheck from "@/components/Check/WhatYouWillGetCheck";
export const metadata = {
  title: "Ödeme | İkiz Sohbet™", // Título de la pestaña
  description: "Erişiminizi şimdi açın.",
    icons: {
    icon: '/images/logo_checkout.png',
  },
};

export default function CheckPage() {
  return (
    // 'min-h-screen' y 'flex items-center' centran el contenido en toda la pantalla
    <>

      <CheckHero />
      <WhatYouWillGetCheck></WhatYouWillGetCheck>
      <InteractiveOrderSummary></InteractiveOrderSummary>
      </>

  
  );
}