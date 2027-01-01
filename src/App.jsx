import React, { useCallback, useState } from "react";
import {
  Audience,
  Author,
  Faq,
  FinalCta,
  Footer,
  FreeSample,
  GuaranteeAndDelivery,
  Header,
  Hero,
  Modules,
  Plans,
  StickyMobileCta,
  Trail,
} from "./components/SharedSections";

export default function App() {
  // Esconde o CTA fixo mobile enquanto a seção de planos está na tela,
  // para não cobrir os cards nem duplicar os botões de compra.
  const [plansVisible, setPlansVisible] = useState(false);
  const handlePlansVisibility = useCallback((visible) => {
    setPlansVisible(visible);
  }, []);

  return (
    <div className="min-h-screen bg-[#0A0F1E] pb-24 text-slate-50 md:pb-0">
      <a
        href="#conteudo"
        className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-cyan-400 focus:px-4 focus:py-2 focus:font-bold focus:text-slate-950"
      >
        Pular para o conteúdo
      </a>
      <Header />
      <main>
        <Hero />
        <Audience />
        <Trail />
        <Modules />
        <FreeSample />
        <Plans onVisibilityChange={handlePlansVisibility} />
        <Author />
        <GuaranteeAndDelivery />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
      <StickyMobileCta hidden={plansVisible} />
    </div>
  );
}
