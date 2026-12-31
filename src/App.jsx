import React from "react";
import { Sparkles } from "lucide-react";
import { HERO_DATA, WHY_AI_ENGINEER } from "./data/content";
import {
  BeforeAfterColumns,
  BuyButton,
  FaqAccordion,
  Footer,
  GuaranteeCard,
  ModulesAccordion,
  OfferBox,
  PdfPreviewGrid,
} from "./components/SharedSections";

export default function App() {
  return (
    <div className="min-h-screen bg-[#0A0F1E] text-slate-50">
      <section className="mx-auto max-w-6xl px-4 pt-12 pb-16 sm:pt-16">
        <div className="grid items-center gap-10 lg:grid-cols-[1.2fr_0.8fr]">
          <div>
            <span className="inline-flex items-center gap-2 rounded-lg border border-emerald-400/30 bg-emerald-400/10 px-3.5 py-1.5 font-mono text-xs sm:text-sm font-semibold text-emerald-300">
              <Sparkles className="h-4 w-4" /> {HERO_DATA.badge}
            </span>
            <h1 className="mt-5 text-3xl font-black tracking-tight text-white sm:text-5xl leading-[1.12]">
              {HERO_DATA.headline}
            </h1>
            <p className="mt-4 text-base text-slate-300 sm:text-xl leading-relaxed">
              {HERO_DATA.subheadline}
            </p>
            <div className="mt-7 flex flex-col sm:flex-row sm:items-center gap-4">
              <BuyButton label="Garantir Kit por R$ 37,00" />
              <span className="text-sm text-slate-400">
                Acesso imediato • 7 dias de garantia
              </span>
            </div>
          </div>
          <div className="mx-auto w-72 sm:w-80 rounded-2xl border border-slate-700/80 bg-[#111827] p-3 shadow-2xl shadow-cyan-500/10">
            <img
              src="/images/capa-ai-engineer-2027.jpg"
              alt="Capa Kit AI Engineer 2027"
              className="rounded-xl w-full h-auto"
            />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12">
        <div className="grid gap-6 md:grid-cols-2">
          {WHY_AI_ENGINEER.pillars.map((p) => (
            <div
              key={p.title}
              className="rounded-2xl border border-slate-800 bg-[#111827] p-6"
            >
              <h3 className="font-bold text-cyan-400 text-lg">{p.title}</h3>
              <p className="mt-2 text-base text-slate-300">{p.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12">
        <h2 className="mb-8 text-2xl font-extrabold text-white sm:text-4xl">
          Prévia real das páginas internas
        </h2>
        <PdfPreviewGrid />
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12">
        <BeforeAfterColumns />
      </section>

      <section className="mx-auto max-w-5xl px-4 py-12">
        <h2 className="mb-8 text-2xl font-extrabold text-white sm:text-4xl">
          Os 3 Módulos do Kit
        </h2>
        <ModulesAccordion />
      </section>

      <section className="mx-auto max-w-5xl px-4 py-12 space-y-6">
        <OfferBox variant="highlight" />
        <GuaranteeCard />
      </section>

      <section className="mx-auto max-w-3xl px-4 py-12">
        <h2 className="mb-8 text-center text-2xl font-extrabold text-white sm:text-3xl">
          Dúvidas Frequentes
        </h2>
        <FaqAccordion />
      </section>

      <Footer />
    </div>
  );
}
