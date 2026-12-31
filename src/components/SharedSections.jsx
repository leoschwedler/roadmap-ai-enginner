import React, { useState } from "react";
import {
  ArrowRight,
  Check,
  ChevronDown,
  FileText,
  ShieldCheck,
  Terminal,
  X,
} from "lucide-react";
import {
  BEFORE_AFTER,
  FAQS,
  getCheckoutUrl,
  MODULES,
  PDF_PREVIEWS,
  PRICE_DISPLAY,
  SUPPORT_EMAIL,
} from "../data/content";

export function BuyButton({ label = "Quero o Kit Completo — R$ 37", className = "" }) {
  return (
    <a
      href={getCheckoutUrl()}
      className={`inline-flex items-center justify-center gap-2.5 rounded-xl bg-cyan-400 px-8 py-4 text-base sm:text-lg font-extrabold text-slate-950 shadow-xl shadow-cyan-400/20 transition hover:bg-cyan-300 active:scale-[0.99] ${className}`}
    >
      <span>{label}</span>
      <ArrowRight className="h-5 w-5 shrink-0" />
    </a>
  );
}

export function PdfPreviewGrid() {
  return (
    <div className="grid gap-6 md:grid-cols-2">
      {PDF_PREVIEWS.map((item) => (
        <div
          key={item.code}
          className="group overflow-hidden rounded-2xl border border-slate-800 bg-[#111827] transition hover:border-cyan-400/50"
        >
          <div className="border-b border-slate-800 bg-slate-950/70 px-5 py-3 flex items-center justify-between">
            <span className="font-mono text-xs font-bold text-cyan-400">{item.code}</span>
            <span className="text-xs text-slate-400">Página real</span>
          </div>
          <div className="aspect-[16/10] overflow-hidden bg-slate-950">
            <img
              src={item.image}
              alt={item.title}
              loading="lazy"
              className="h-full w-full object-cover object-top transition duration-300 group-hover:scale-[1.02]"
            />
          </div>
          <div className="p-5 sm:p-6">
            <h4 className="font-bold text-white text-lg">{item.title}</h4>
            <p className="mt-1.5 text-sm sm:text-base text-slate-300 leading-relaxed">{item.caption}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

export function ModulesAccordion() {
  const [openModule, setOpenModule] = useState(0);

  return (
    <div className="space-y-4">
      {MODULES.map((m, idx) => {
        const isOpen = openModule === idx;
        return (
          <div
            key={m.code}
            className="overflow-hidden rounded-2xl border border-slate-800 bg-[#111827]"
          >
            <button
              type="button"
              onClick={() => setOpenModule(isOpen ? -1 : idx)}
              className="flex w-full items-center justify-between gap-4 p-6 text-left hover:bg-slate-800/30 transition"
            >
              <div>
                <div className="flex items-center gap-3">
                  <span className="font-mono text-xs font-bold text-cyan-400">{m.code}</span>
                  <span className="rounded-full bg-emerald-400/10 px-2.5 py-0.5 text-xs font-semibold text-emerald-300">
                    5 PDFs
                  </span>
                </div>
                <h3 className="mt-1.5 text-xl sm:text-2xl font-bold text-white">{m.title}</h3>
                <p className="mt-1 text-sm sm:text-base text-slate-400">{m.desc}</p>
              </div>
              <ChevronDown
                className={`h-5 w-5 shrink-0 text-cyan-400 transition-transform ${
                  isOpen ? "rotate-180" : ""
                }`}
              />
            </button>
            {isOpen && (
              <ul className="border-t border-slate-800 bg-[#0D1322] px-6 py-5 space-y-3 text-base text-slate-200">
                {m.pdfs.map((pdf) => (
                  <li key={pdf} className="flex items-start gap-3">
                    <FileText className="mt-1 h-4 w-4 shrink-0 text-cyan-400" />
                    <span>{pdf}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        );
      })}
    </div>
  );
}

export function FaqAccordion() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <div className="space-y-3">
      {FAQS.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div
            key={item.q}
            className="overflow-hidden rounded-2xl border border-slate-800 bg-[#111827]"
          >
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? -1 : idx)}
              className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left font-bold text-white hover:bg-slate-800/40"
            >
              <span className="text-base sm:text-lg">{item.q}</span>
              <ChevronDown
                className={`h-5 w-5 shrink-0 text-cyan-400 transition-transform ${
                  isOpen ? "rotate-180" : ""
                }`}
              />
            </button>
            {isOpen && (
              <div className="border-t border-slate-800/80 px-6 py-4 text-base leading-relaxed text-slate-300">
                {item.a}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

export function OfferBox({ variant = "default" }) {
  return (
    <div
      className={`rounded-3xl border ${
        variant === "highlight"
          ? "border-cyan-400/50 bg-gradient-to-b from-[#111827] to-[#0A0F1E]"
          : "border-slate-800 bg-[#111827]"
      } p-6 sm:p-10 shadow-2xl`}
    >
      <div className="grid gap-8 md:grid-cols-[260px_1fr] items-center">
        <div className="mx-auto w-56 sm:w-64 overflow-hidden rounded-2xl border border-slate-700/80 shadow-lg">
          <img
            src="/images/capa-ai-engineer-2027.jpg"
            alt="AI Engineer 2027 - Kit Prático de Campo"
            className="h-auto w-full object-cover"
          />
        </div>
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3.5 py-1 font-mono text-xs font-bold text-emerald-300">
            <Terminal className="h-3.5 w-3.5" /> KIT COMPLETO • 15 PDFs
          </span>
          <h3 className="mt-3 text-2xl sm:text-3xl font-black text-white">
            AI Engineer 2027 — Kit Prático de Campo
          </h3>
          <p className="mt-2 text-base text-slate-300">
            Acesso imediato aos 3 módulos na Kiwify. Pagamento único, sem assinatura.
          </p>

          <div className="mt-5 flex items-baseline gap-3">
            <span className="text-4xl sm:text-5xl font-black text-cyan-400">{PRICE_DISPLAY}</span>
            <span className="text-sm sm:text-base text-slate-400">à vista no Pix ou cartão</span>
          </div>

          <ul className="mt-6 grid gap-3 text-base text-slate-200 sm:grid-cols-2">
            {[
              "15 PDFs visuais em A4",
              "Baseado em roadmap.sh/ai-engineer",
              "Snippets Python & JSON prontos",
              "MCP, RAG, Agentes e Evals 2027",
            ].map((feat) => (
              <li key={feat} className="flex items-center gap-2.5">
                <Check className="h-5 w-5 shrink-0 text-emerald-400" />
                <span>{feat}</span>
              </li>
            ))}
          </ul>

          <div className="mt-7">
            <BuyButton label="Garantir acesso imediato — R$ 37,00" className="w-full sm:w-auto" />
          </div>
        </div>
      </div>
    </div>
  );
}

export function GuaranteeCard() {
  return (
    <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5 rounded-2xl border border-emerald-500/30 bg-emerald-500/5 p-6 sm:p-8">
      <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-emerald-500/15 text-emerald-400">
        <ShieldCheck className="h-8 w-8" />
      </div>
      <div>
        <h3 className="text-xl font-bold text-white">Garantia Incondicional de 7 Dias</h3>
        <p className="mt-1.5 text-base text-slate-300 leading-relaxed">
          Baixe os 15 PDFs e avalie na prática. Se não fizer sentido para você, peça reembolso integral pela Kiwify em até 7 dias.
        </p>
      </div>
    </div>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-slate-800/80 py-12 text-center text-sm text-slate-400">
      <div className="mx-auto max-w-5xl px-4 space-y-2">
        <p className="font-bold text-slate-200 text-base">AI Engineer 2027 — Kit Prático de Campo</p>
        <p>Produto 100% digital em PDF entregue pela Kiwify. Nenhum item físico é enviado.</p>
        <p>
          Suporte:{" "}
          <a href={`mailto:${SUPPORT_EMAIL}`} className="text-cyan-400 hover:underline">
            {SUPPORT_EMAIL}
          </a>
        </p>
      </div>
    </footer>
  );
}

export function BeforeAfterColumns() {
  return (
    <div className="grid gap-6 md:grid-cols-2">
      <div className="rounded-2xl border border-rose-500/25 bg-rose-950/10 p-6 sm:p-8">
        <h3 className="font-mono text-sm font-bold uppercase tracking-wider text-rose-400">
          ✗ Antes (Estudando Solto)
        </h3>
        <ul className="mt-5 space-y-3.5 text-base text-slate-300">
          {BEFORE_AFTER.before.map((t) => (
            <li key={t} className="flex items-start gap-3">
              <X className="mt-1 h-5 w-5 shrink-0 text-rose-400" />
              <span>{t}</span>
            </li>
          ))}
        </ul>
      </div>
      <div className="rounded-2xl border border-emerald-500/30 bg-emerald-950/10 p-6 sm:p-8">
        <h3 className="font-mono text-sm font-bold uppercase tracking-wider text-emerald-400">
          ✓ Depois (Com o Kit Prático)
        </h3>
        <ul className="mt-5 space-y-3.5 text-base text-slate-200">
          {BEFORE_AFTER.after.map((t) => (
            <li key={t} className="flex items-start gap-3">
              <Check className="mt-1 h-5 w-5 shrink-0 text-emerald-400" />
              <span>{t}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
