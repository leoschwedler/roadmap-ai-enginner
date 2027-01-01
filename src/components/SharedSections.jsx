import React, { useEffect, useId, useMemo, useRef, useState } from "react";
import {
  ArrowDown,
  ArrowRight,
  BookOpen,
  Check,
  ChevronDown,
  FileText,
  FolderGit2,
  Mail,
  Minus,
  ShieldCheck,
  Sparkles,
  X,
} from "lucide-react";
import {
  CHECKOUT_URLS,
  COMPARISON_ROWS,
  FAQS,
  FOR_YOU,
  FREE_SAMPLE_URL,
  MODULES,
  NOT_FOR_YOU,
  PLANS,
  PROJECT_STEPS,
  SUPPORT_EMAIL,
} from "../data/content";
import {
  buildTrackedUrl,
  trackInitiateCheckout,
  trackViewContentOnce,
} from "../lib/tracking";

/* ------------------------------------------------------------------ */
/* Botões de compra / amostra                                          */
/* ------------------------------------------------------------------ */

export function BuyButton({ plan, label, variant = "primary", className = "", tabIndex }) {
  const href = useMemo(() => buildTrackedUrl(CHECKOUT_URLS[plan.id]), [plan.id]);
  const styles =
    variant === "primary"
      ? "bg-cyan-400 text-slate-950 shadow-xl shadow-cyan-400/20 hover:bg-cyan-300"
      : "border border-cyan-400/60 bg-cyan-400/5 text-cyan-200 hover:bg-cyan-400/15";
  return (
    <a
      href={href}
      tabIndex={tabIndex}
      onClick={() => trackInitiateCheckout(plan)}
      className={`inline-flex items-center justify-center gap-2.5 rounded-xl px-6 py-3.5 text-center text-base font-extrabold whitespace-nowrap transition active:scale-[0.99] max-[400px]:px-4 max-[400px]:text-[15px] ${styles} ${className}`}
    >
      {label ?? plan.cta}
      <ArrowRight className="h-5 w-5 shrink-0" aria-hidden="true" />
    </a>
  );
}

export function SampleButton({ className = "" }) {
  const href = useMemo(() => buildTrackedUrl(FREE_SAMPLE_URL), []);
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className={`inline-flex items-center justify-center gap-2.5 rounded-xl border border-emerald-400/60 bg-emerald-400/5 px-6 py-3.5 text-base font-extrabold text-emerald-200 transition hover:bg-emerald-400/15 active:scale-[0.99] ${className}`}
    >
      <BookOpen className="h-5 w-5 shrink-0" aria-hidden="true" />
      Ler a amostra gratuita (guia M2-03)
    </a>
  );
}

/* ------------------------------------------------------------------ */
/* Cabeçalho                                                           */
/* ------------------------------------------------------------------ */

export function Header() {
  const completo = PLANS.find((p) => p.id === "completo");
  return (
    <header className="border-b border-slate-800/80 bg-[#0A0F1E]/95">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-4">
        <a href="#topo" className="shrink-0 font-mono text-sm font-bold whitespace-nowrap text-white sm:text-base">
          AI Engineer 2027
          <span className="mt-0.5 block font-sans text-xs font-medium text-slate-400">
            Kit Prático de Campo
          </span>
        </a>
        <nav aria-label="Seções da página" className="hidden items-center gap-6 text-sm font-medium text-slate-300 md:flex">
          <a className="hover:text-cyan-300" href="#conteudo">Conteúdo</a>
          <a className="hover:text-cyan-300" href="#amostra">Amostra gratuita</a>
          <a className="hover:text-cyan-300" href="#planos">Planos</a>
          <a className="hover:text-cyan-300" href="#faq">Dúvidas</a>
        </nav>
        <div className="hidden shrink-0 lg:block">
          <BuyButton
            plan={completo}
            label="Ver o Completo — R$ 37,00"
            className="px-4 py-2.5 text-sm"
          />
        </div>
      </div>
    </header>
  );
}

/* ------------------------------------------------------------------ */
/* Primeira dobra                                                      */
/* ------------------------------------------------------------------ */

function ProjectDiagram() {
  return (
    <figure
      aria-label="Diagrama do projeto contínuo: assistente de suporte da Loja Aurora, construído guia a guia"
      className="rounded-3xl border border-slate-700/80 bg-[#111827] p-5 shadow-2xl shadow-cyan-500/10 sm:p-6"
    >
      <figcaption className="flex items-center justify-between gap-3">
        <span className="font-mono text-xs font-bold tracking-wide text-cyan-300">
          PROJETO CONTÍNUO · LOJA AURORA (FICTÍCIA)
        </span>
        <FolderGit2 className="h-5 w-5 shrink-0 text-cyan-400" aria-hidden="true" />
      </figcaption>
      <ol className="mt-5 space-y-2.5">
        {PROJECT_STEPS.map((step, i) => (
          <li key={step.label}>
            <div className="flex items-center gap-3 rounded-xl border border-slate-800 bg-[#0D1322] px-4 py-3">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-cyan-400/10 font-mono text-xs font-bold text-cyan-300">
                {i + 1}
              </span>
              <span className="min-w-0">
                <span className="block truncate text-sm font-bold text-white sm:text-base">
                  {step.label}
                </span>
                <span className="block text-xs text-slate-400 sm:text-sm">{step.detail}</span>
              </span>
              <span className="ml-auto shrink-0 font-mono text-[11px] font-semibold text-slate-500">
                {step.guide}
              </span>
            </div>
            {i < PROJECT_STEPS.length - 1 && (
              <ArrowDown className="mx-auto mt-1 h-4 w-4 text-slate-600" aria-hidden="true" />
            )}
          </li>
        ))}
      </ol>
      <p className="mt-4 text-sm leading-relaxed text-slate-400">
        Um único sistema, montado em 15 passos: cada guia termina com uma entrega
        pequena e verificável desse assistente.
      </p>
    </figure>
  );
}

export function Hero() {
  const essencial = PLANS.find((p) => p.id === "essencial");
  const completo = PLANS.find((p) => p.id === "completo");
  return (
    <section id="topo" className="bg-tech-grid">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 pt-10 pb-14 sm:pt-14 lg:grid-cols-[1.15fr_0.85fr]">
        <div>
          <span className="inline-flex items-center gap-2 rounded-lg border border-emerald-400/30 bg-emerald-400/10 px-3.5 py-1.5 font-mono text-xs font-semibold text-emerald-300 sm:text-sm">
            <Sparkles className="h-4 w-4" aria-hidden="true" />
            PARA DEV QUE JÁ PROGRAMA EM PYTHON 3.11+
          </span>
          <h1 className="mt-5 text-3xl leading-[1.12] font-black tracking-tight text-white sm:text-5xl">
            Saia do chatbot de demo: construa uma aplicação com LLM, um guia e uma
            entrega verificável por vez
          </h1>
          <p className="mt-4 text-base leading-relaxed text-slate-300 sm:text-xl">
            15 guias em PDF, em 3 módulos, conectados a um projeto contínuo — o
            assistente de suporte da Loja Aurora. RAG com citações, ferramenta de
            pedidos com autorização, agente com limites, MCP, evals, guardrails e
            deploy com rollback, na ordem em que um sistema real pede.
          </p>

          <ul className="mt-6 grid gap-2.5 text-sm text-slate-200 sm:grid-cols-2 sm:text-base">
            {[
              "15 guias revisados + exercício por guia",
              "Trilha sugerida de 30 dias",
              "Completo: repositório executável com testes",
              "Amostra gratuita com um guia inteiro",
            ].map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <Check className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <BuyButton plan={completo} label="Completo — R$ 37,00" />
            <BuyButton plan={essencial} label="Essencial — R$ 19,90" variant="secondary" />
          </div>
          <p className="mt-4 text-sm leading-relaxed text-slate-400">
            Essencial {essencial.priceDisplay} · Completo {completo.priceDisplay} ·
            pagamento único pela Kiwify · garantia de 7 dias.{" "}
            <a href="#amostra" className="font-semibold text-emerald-300 underline decoration-emerald-400/50 underline-offset-4 hover:text-emerald-200">
              Antes, leia a amostra gratuita
            </a>
            .
          </p>
        </div>
        <ProjectDiagram />
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Para quem é / limites                                               */
/* ------------------------------------------------------------------ */

export function Audience() {
  return (
    <section aria-labelledby="para-quem" className="mx-auto max-w-6xl px-4 py-12">
      <h2 id="para-quem" className="text-2xl font-extrabold text-white sm:text-4xl">
        Para quem é — e para quem não é
      </h2>
      <p className="mt-3 max-w-3xl text-base leading-relaxed text-slate-300">
        Pré-requisitos declarados: Python 3.11+, terminal básico e Git básico.
        Nenhuma chave paga é exigida para estudar; conectar um provedor real é
        opcional, e os custos de API ou nuvem dessa escolha são seus.
      </p>
      <div className="mt-8 grid gap-6 md:grid-cols-2">
        <div className="rounded-2xl border border-emerald-500/25 bg-emerald-500/5 p-6 sm:p-8">
          <h3 className="font-mono text-sm font-bold tracking-wider text-emerald-300 uppercase">
            Faz sentido para você se
          </h3>
          <ul className="mt-5 space-y-3.5 text-base text-slate-200">
            {FOR_YOU.map((item) => (
              <li key={item} className="flex items-start gap-3">
                <Check className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-2xl border border-rose-500/25 bg-rose-950/10 p-6 sm:p-8">
          <h3 className="font-mono text-sm font-bold tracking-wider text-rose-300 uppercase">
            Não é para você se
          </h3>
          <ul className="mt-5 space-y-3.5 text-base text-slate-200">
            {NOT_FOR_YOU.map((item) => (
              <li key={item} className="flex items-start gap-3">
                <X className="mt-0.5 h-5 w-5 shrink-0 text-rose-400" aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Trilha de 30 dias                                                   */
/* ------------------------------------------------------------------ */

export function Trail() {
  const milestones = [
    { days: "Dias 1–7", text: "Mapa, modelos, prompt versionado e o cliente resiliente rodando" },
    { days: "Dias 8–19", text: "Busca semântica, RAG com citações, ferramenta de pedidos e servidor MCP" },
    { days: "Dias 20–30", text: "Evals, observabilidade, guardrails, deploy com rollback e README de portfólio" },
  ];
  return (
    <section aria-labelledby="trilha" className="mx-auto max-w-6xl px-4 py-12">
      <div className="rounded-3xl border border-slate-800 bg-[#111827] p-6 sm:p-10">
        <h2 id="trilha" className="text-2xl font-extrabold text-white sm:text-3xl">
          Uma trilha sugerida de 30 dias, sem promessa mágica
        </h2>
        <p className="mt-3 max-w-3xl text-base leading-relaxed text-slate-300">
          O roteiro distribui os 15 guias em 30 dias, com carga de referência de
          45 a 90 minutos por dia. É uma sugestão de ritmo, não uma garantia de
          domínio em 30 dias: quem tem menos tempo estica o calendário, e o
          critério de avanço são as entregas, não os dias.
        </p>
        <ol className="mt-8 grid gap-4 md:grid-cols-3">
          {milestones.map((m) => (
            <li key={m.days} className="rounded-2xl border border-slate-800 bg-[#0D1322] p-5">
              <span className="font-mono text-xs font-bold tracking-wide text-cyan-300">
                {m.days.toUpperCase()}
              </span>
              <p className="mt-2 text-base leading-relaxed text-slate-200">{m.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Módulos e guias                                                     */
/* ------------------------------------------------------------------ */

function AccordionItem({ title, subtitle, badge, defaultOpen = false, children }) {
  const [open, setOpen] = useState(defaultOpen);
  const panelId = useId();
  const buttonId = useId();
  return (
    <div className="overflow-hidden rounded-2xl border border-slate-800 bg-[#111827]">
      <h3>
        <button
          type="button"
          id={buttonId}
          aria-expanded={open}
          aria-controls={panelId}
          onClick={() => setOpen((v) => !v)}
          className="flex w-full items-center justify-between gap-4 p-5 text-left transition hover:bg-slate-800/30 sm:p-6"
        >
          <span>
            {badge && (
              <span className="font-mono text-xs font-bold tracking-wide text-cyan-300">
                {badge}
              </span>
            )}
            <span className="mt-1 block text-lg font-bold text-white sm:text-xl">{title}</span>
            {subtitle && (
              <span className="mt-1 block text-sm leading-relaxed text-slate-400 sm:text-base">
                {subtitle}
              </span>
            )}
          </span>
          <ChevronDown
            className={`h-6 w-6 shrink-0 text-cyan-400 transition-transform ${open ? "rotate-180" : ""}`}
            aria-hidden="true"
          />
        </button>
      </h3>
      <div id={panelId} role="region" aria-labelledby={buttonId} hidden={!open}>
        {children}
      </div>
    </div>
  );
}

export function Modules() {
  return (
    <section id="conteudo" aria-labelledby="conteudo-titulo" className="mx-auto max-w-5xl scroll-mt-6 px-4 py-12">
      <h2 id="conteudo-titulo" className="text-2xl font-extrabold text-white sm:text-4xl">
        Os 15 guias, módulo a módulo
      </h2>
      <p className="mt-3 max-w-3xl text-base leading-relaxed text-slate-300">
        Cada guia termina com uma entrega verificável do assistente da Loja
        Aurora e um exercício com critério de conclusão. Abra um módulo para ver
        título e entrega de cada guia.
      </p>
      <div className="mt-8 space-y-4">
        {MODULES.map((mod, i) => (
          <AccordionItem
            key={mod.code}
            badge={`${mod.code.toUpperCase()} · 5 GUIAS`}
            title={mod.title}
            subtitle={mod.desc}
            defaultOpen={i === 0}
          >
            <ul className="space-y-4 border-t border-slate-800 bg-[#0D1322] px-5 py-5 sm:px-6">
              {mod.guides.map((guide) => (
                <li key={guide.code} className="flex items-start gap-3">
                  <FileText className="mt-1 h-5 w-5 shrink-0 text-cyan-400" aria-hidden="true" />
                  <div>
                    <p className="text-base font-semibold text-white">
                      <span className="font-mono text-sm text-cyan-300">{guide.code}</span>{" "}
                      {guide.title}
                      {guide.sample && (
                        <span className="ml-2 rounded-full bg-emerald-400/10 px-2.5 py-0.5 align-middle text-xs font-bold text-emerald-300">
                          amostra gratuita
                        </span>
                      )}
                    </p>
                    <p className="mt-0.5 text-sm leading-relaxed text-slate-400 sm:text-base">
                      Entrega: {guide.delivery}.
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </AccordionItem>
        ))}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Amostra gratuita                                                    */
/* ------------------------------------------------------------------ */

export function FreeSample() {
  return (
    <section id="amostra" aria-labelledby="amostra-titulo" className="mx-auto max-w-6xl scroll-mt-6 px-4 py-12">
      <div className="grid items-center gap-8 rounded-3xl border border-emerald-500/30 bg-emerald-500/5 p-6 sm:p-10 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3.5 py-1 font-mono text-xs font-bold text-emerald-300">
            AMOSTRA GRATUITA · GUIA COMPLETO
          </span>
          <h2 id="amostra-titulo" className="mt-4 text-2xl font-extrabold text-white sm:text-3xl">
            Leia o guia M2-03 inteiro antes de decidir
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-300">
            A amostra é o guia <strong className="text-white">M2-03 — Arquitetura RAG passo a passo</strong>,
            completo e revisado, igual ao que entra no kit: não é capa nem trecho
            cortado. Você vê o nível de profundidade, o passo do projeto e o
            exercício com critério de conclusão — que dá para fazer manualmente,
            sem o repositório do plano Completo.
          </p>
          <div className="mt-6">
            <SampleButton className="w-full sm:w-auto" />
          </div>
          <p className="mt-3 text-sm text-slate-400">
            Sem cadastro nesta página: é só abrir o PDF da amostra.
          </p>
        </div>
        {/* Mock editorial derivado do guia-fonte M2-03 (sem imagem antiga). */}
        <div
          aria-hidden="true"
          className="rounded-2xl border border-slate-700/80 bg-[#0D1322] p-5 font-mono text-[13px] leading-relaxed text-slate-300 shadow-xl"
        >
          <p className="text-cyan-300"># M2-03 — Arquitetura RAG passo a passo</p>
          <p className="mt-3 text-slate-400">Entrega: pipeline ingestão → busca →</p>
          <p className="text-slate-400">resposta com citações e recusa sem evidência</p>
          <p className="mt-4">
            <span className="text-emerald-300">pergunta:</span> “qual o prazo para
            trocar um produto?”
          </p>
          <p className="mt-2">
            <span className="text-emerald-300">resposta:</span> “…conforme a política
            de trocas <span className="text-cyan-300">[trocas-e-devolucoes:trecho]</span>”
          </p>
          <p className="mt-2">
            <span className="text-emerald-300">sem evidência:</span> recusa e oferece
            escalonamento humano — sem inventar.
          </p>
          <p className="mt-4 border-t border-slate-800 pt-3 text-slate-500">
            exercício + critério de conclusão ao final do guia
          </p>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Planos                                                              */
/* ------------------------------------------------------------------ */

function PlanCard({ plan }) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return undefined;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          trackViewContentOnce(plan);
          observer.disconnect();
        }
      },
      { threshold: 0.35 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [plan]);

  return (
    <article
      ref={ref}
      aria-labelledby={`plano-${plan.id}`}
      className={`relative flex flex-col rounded-3xl border p-6 sm:p-8 ${
        plan.featured
          ? "border-cyan-400/60 bg-[#111827] shadow-2xl shadow-cyan-500/10"
          : "border-slate-800 bg-[#111827]"
      }`}
    >
      {plan.featured && (
        <span className="absolute -top-3.5 left-6 rounded-full bg-cyan-400 px-3.5 py-1 text-xs font-extrabold tracking-wide text-slate-950 uppercase">
          Com o projeto executável
        </span>
      )}
      <h3 id={`plano-${plan.id}`} className="text-xl font-extrabold text-white sm:text-2xl">
        {plan.name}
      </h3>
      <p className="mt-2 text-base leading-relaxed text-slate-300">{plan.tagline}</p>
      <p className="mt-5 flex flex-wrap items-baseline gap-x-3 gap-y-1">
        <span className={`text-4xl font-black sm:text-5xl ${plan.featured ? "text-cyan-300" : "text-white"}`}>
          {plan.priceDisplay}
        </span>
        <span className="text-sm text-slate-400">pagamento único · pela Kiwify</span>
      </p>

      <ul className="mt-6 space-y-3 text-base text-slate-200">
        {plan.includes.map((item) => (
          <li key={item} className="flex items-start gap-2.5">
            <Check className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" aria-hidden="true" />
            {item}
          </li>
        ))}
      </ul>
      <ul className="mt-4 space-y-2.5 border-t border-slate-800 pt-4 text-sm text-slate-400 sm:text-base">
        {plan.excludes.map((item) => (
          <li key={item} className="flex items-start gap-2.5">
            <Minus className="mt-0.5 h-5 w-5 shrink-0 text-slate-500" aria-hidden="true" />
            <span>
              <span className="sr-only">Não inclui: </span>
              {item}
            </span>
          </li>
        ))}
      </ul>

      <div className="mt-auto pt-7">
        <BuyButton
          plan={plan}
          variant={plan.featured ? "primary" : "secondary"}
          className="w-full"
        />
        <p className="mt-3 text-center text-sm text-slate-400">
          Garantia de 7 dias · acesso pela área de membros da Kiwify
        </p>
      </div>
    </article>
  );
}

function ComparisonTable() {
  return (
    <div className="relative mt-10 overflow-x-auto rounded-2xl border border-slate-800">
      <table className="w-full min-w-[460px] border-collapse bg-[#111827] text-left text-sm sm:text-base">
        <caption className="sr-only">
          Comparação item a item entre os planos Essencial e Completo
        </caption>
        <thead>
          <tr className="border-b border-slate-800">
            <th scope="col" className="px-5 py-4 font-bold text-white">O que está incluído</th>
            <th scope="col" className="px-5 py-4 text-center font-bold text-white">
              Essencial
              <span className="block text-sm font-medium text-slate-400">R$ 19,90</span>
            </th>
            <th scope="col" className="px-5 py-4 text-center font-bold text-cyan-300">
              Completo
              <span className="block text-sm font-medium text-slate-400">R$ 37,00</span>
            </th>
          </tr>
        </thead>
        <tbody>
          {COMPARISON_ROWS.map((row) => (
            <tr key={row.label} className="border-b border-slate-800/60 last:border-0">
              <th scope="row" className="px-5 py-3.5 font-medium text-slate-200">{row.label}</th>
              {[row.essencial, row.completo].map((included, i) => (
                <td key={i} className="relative px-5 py-3.5 text-center">
                  {included ? (
                    <>
                      <Check className="mx-auto h-5 w-5 text-emerald-400" aria-hidden="true" />
                      <span className="sr-only">Incluído</span>
                    </>
                  ) : (
                    <>
                      <Minus className="mx-auto h-5 w-5 text-slate-600" aria-hidden="true" />
                      <span className="sr-only">Não incluído</span>
                    </>
                  )}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function Plans({ onVisibilityChange }) {
  const sectionRef = useRef(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === "undefined" || !onVisibilityChange) {
      return undefined;
    }
    const observer = new IntersectionObserver(
      (entries) => onVisibilityChange(entries.some((e) => e.isIntersecting)),
      { threshold: 0.12 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [onVisibilityChange]);

  return (
    <section
      id="planos"
      ref={sectionRef}
      aria-labelledby="planos-titulo"
      className="mx-auto max-w-6xl scroll-mt-6 px-4 py-12"
    >
      <h2 id="planos-titulo" className="text-center text-2xl font-extrabold text-white sm:text-4xl">
        Dois planos, sem letra miúda
      </h2>
      <p className="mx-auto mt-3 max-w-3xl text-center text-base leading-relaxed text-slate-300">
        O Essencial é o material de estudo completo. O Completo adiciona o
        projeto pronto para rodar, medir e adaptar. Nenhum dos dois inclui
        mentoria, comunidade ou certificado.
      </p>
      <div className="mt-10 grid items-stretch gap-6 pt-2 lg:grid-cols-2">
        {PLANS.map((plan) => (
          <PlanCard key={plan.id} plan={plan} />
        ))}
      </div>
      <ComparisonTable />
      <p className="mt-5 text-center text-sm leading-relaxed text-slate-400">
        Já comprou a versão anterior por R$ 37,00? Você recebe o plano Completo
        revisado. Dúvidas:{" "}
        <a href={`mailto:${SUPPORT_EMAIL}`} className="font-semibold text-cyan-300 underline decoration-cyan-400/50 underline-offset-4 hover:text-cyan-200">
          {SUPPORT_EMAIL}
        </a>
        .
      </p>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Autor                                                               */
/* ------------------------------------------------------------------ */

export function Author() {
  return (
    <section aria-labelledby="autor-titulo" className="mx-auto max-w-6xl px-4 py-12">
      <div className="mx-auto max-w-4xl rounded-3xl border border-slate-800 bg-[#111827] p-6 sm:p-10">
        <span className="font-mono text-xs font-bold tracking-wide text-cyan-300">
          QUEM ESCREVEU O KIT
        </span>
        <h2 id="autor-titulo" className="mt-2 text-2xl font-extrabold text-white sm:text-3xl">
          Leonardo Schwedler
        </h2>
        <p className="mt-3 text-base leading-relaxed text-slate-300">
          Desenvolvedor de software pleno, com 4 anos de experiência, fullstack
          Java e front-end React. Este kit organiza, em português e com um
          projeto contínuo em Python, o caminho que eu gostaria de ter
          encontrado ao sair dos tutoriais soltos para construir aplicações com
          LLM com critério de pronto.
        </p>
        <p className="mt-3 text-base leading-relaxed text-slate-300">
          Sem promessa de emprego, sem número de alunos inventado: o material
          se sustenta no que entrega — 15 guias, exercícios verificáveis e,
          no Completo, um repositório que você roda e testa. Julgue pela{" "}
          <a href="#amostra" className="font-semibold text-emerald-300 underline decoration-emerald-400/50 underline-offset-4 hover:text-emerald-200">
            amostra gratuita
          </a>
          .
        </p>
        <p className="mt-4 text-sm leading-relaxed text-slate-400">
          Suporte:{" "}
          <a href={`mailto:${SUPPORT_EMAIL}`} className="font-semibold text-cyan-300 underline decoration-cyan-400/50 underline-offset-4 hover:text-cyan-200">
            {SUPPORT_EMAIL}
          </a>
        </p>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Garantia e entrega                                                  */
/* ------------------------------------------------------------------ */

export function GuaranteeAndDelivery() {
  const steps = [
    {
      title: "1. Escolha o plano",
      text: "Essencial (R$ 19,90) ou Completo (R$ 37,00), pagamento único no checkout da Kiwify.",
    },
    {
      title: "2. Receba pela Kiwify",
      text: "Após a confirmação do pagamento, o material do plano fica na sua área de membros, no e-mail da compra.",
    },
    {
      title: "3. Estude com entregas",
      text: "Siga a trilha sugerida ou o seu ritmo: cada guia fecha com uma entrega verificável do projeto.",
    },
  ];
  return (
    <section aria-labelledby="garantia-titulo" className="mx-auto max-w-6xl px-4 py-12">
      <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="flex items-start gap-5 rounded-3xl border border-emerald-500/30 bg-emerald-500/5 p-6 sm:p-8">
          <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-emerald-500/15 text-emerald-300">
            <ShieldCheck className="h-8 w-8" aria-hidden="true" />
          </span>
          <div>
            <h2 id="garantia-titulo" className="text-xl font-extrabold text-white sm:text-2xl">
              Garantia de 7 dias
            </h2>
            <p className="mt-2 text-base leading-relaxed text-slate-300">
              Você tem 7 dias a partir da compra para avaliar o kit. Se não
              fizer sentido para você, peça o reembolso pela Kiwify ou pelo
              suporte, conforme a configuração final do checkout.
            </p>
          </div>
        </div>
        <ol className="grid gap-4 sm:grid-cols-3">
          {steps.map((step) => (
            <li key={step.title} className="rounded-3xl border border-slate-800 bg-[#111827] p-6">
              <h3 className="font-bold text-cyan-300">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300 sm:text-base">
                {step.text}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* FAQ                                                                 */
/* ------------------------------------------------------------------ */

export function Faq() {
  return (
    <section id="faq" aria-labelledby="faq-titulo" className="mx-auto max-w-3xl scroll-mt-6 px-4 py-12">
      <h2 id="faq-titulo" className="text-center text-2xl font-extrabold text-white sm:text-3xl">
        Dúvidas frequentes
      </h2>
      <div className="mt-8 space-y-3">
        {FAQS.map((item) => (
          <AccordionItem key={item.q} title={item.q}>
            <p className="border-t border-slate-800/80 px-5 py-4 text-base leading-relaxed text-slate-300 sm:px-6">
              {item.a}
            </p>
          </AccordionItem>
        ))}
      </div>
      <p className="mt-6 text-center text-base text-slate-300">
        Outra dúvida? Escreva para{" "}
        <a href={`mailto:${SUPPORT_EMAIL}`} className="font-semibold text-cyan-300 underline decoration-cyan-400/50 underline-offset-4 hover:text-cyan-200">
          {SUPPORT_EMAIL}
        </a>
        .
      </p>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* CTA final + rodapé + sticky mobile                                  */
/* ------------------------------------------------------------------ */

export function FinalCta() {
  const essencial = PLANS.find((p) => p.id === "essencial");
  const completo = PLANS.find((p) => p.id === "completo");
  return (
    <section aria-labelledby="cta-final" className="mx-auto max-w-6xl px-4 py-12">
      <div className="bg-tech-grid rounded-3xl border border-cyan-400/30 bg-[#111827] p-6 text-center sm:p-12">
        <h2 id="cta-final" className="mx-auto max-w-2xl text-2xl font-extrabold text-white sm:text-4xl">
          Comece pelo guia gratuito. Continue pelo projeto inteiro.
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-base leading-relaxed text-slate-300">
          15 guias, um projeto contínuo e um exercício verificável por guia —
          Essencial por {essencial.priceDisplay} ou Completo, com repositório
          executável, por {completo.priceDisplay}. Garantia de 7 dias.
        </p>
        <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
          <BuyButton plan={completo} />
          <BuyButton plan={essencial} variant="secondary" />
        </div>
        <p className="mt-5 text-sm text-slate-400">
          Ou{" "}
          <a href="#amostra" className="font-semibold text-emerald-300 underline decoration-emerald-400/50 underline-offset-4 hover:text-emerald-200">
            leia primeiro a amostra gratuita (M2-03 completo)
          </a>
          .
        </p>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-slate-800/80 py-10 text-sm text-slate-400">
      <div className="mx-auto max-w-6xl space-y-3 px-4 text-center">
        <p className="text-base font-bold text-slate-100">
          AI Engineer 2027 — Kit Prático de Campo
        </p>
        <p>
          Produto digital de Leonardo Schwedler · venda e entrega pela Kiwify ·
          suporte:{" "}
          <a href={`mailto:${SUPPORT_EMAIL}`} className="text-cyan-300 underline decoration-cyan-400/50 underline-offset-4 hover:text-cyan-200">
            {SUPPORT_EMAIL}
          </a>
        </p>
        <p className="mx-auto max-w-3xl leading-relaxed">
          Material de estudo independente, sem afiliação com provedores de
          modelos ou plataformas citadas. A Loja Aurora é uma empresa fictícia
          criada para o projeto. Resultados de estudo e carreira dependem de
          prática e contexto; nenhum resultado é garantido.
        </p>
        {/* TODO(pré-publicação): confirmar identificação final do vendedor,
            termos de uso e política de privacidade e linká-los aqui. */}
        <p className="flex items-center justify-center gap-2 text-slate-500">
          <Mail className="h-4 w-4" aria-hidden="true" />
          Essencial R$ 19,90 · Completo R$ 37,00 · garantia de 7 dias
        </p>
      </div>
    </footer>
  );
}

export function StickyMobileCta({ hidden }) {
  const essencial = PLANS.find((p) => p.id === "essencial");
  const completo = PLANS.find((p) => p.id === "completo");
  return (
    <div
      aria-hidden={hidden}
      className={`fixed inset-x-0 bottom-0 z-40 border-t border-slate-700/80 bg-[#0A0F1E]/95 backdrop-blur transition-transform duration-300 md:hidden ${
        hidden ? "pointer-events-none translate-y-full" : "translate-y-0"
      }`}
      style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
    >
      <div className="grid grid-cols-2 gap-2.5 px-3 py-3">
        <BuyButton
          plan={essencial}
          label="Essencial · R$ 19,90"
          variant="secondary"
          tabIndex={hidden ? -1 : undefined}
          className="px-3 py-3 text-sm"
        />
        <BuyButton
          plan={completo}
          label="Completo · R$ 37,00"
          tabIndex={hidden ? -1 : undefined}
          className="px-3 py-3 text-sm"
        />
      </div>
    </div>
  );
}
