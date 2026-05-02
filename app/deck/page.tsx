"use client";

import { QRCodeSVG } from "qrcode.react";
import { useCallback, useEffect, useState, type ReactNode } from "react";

const SUBMISSIONS_URL = "https://community.vercel.com/hackathons/zero-to-agent";
const CREDITS_URL = "https://zerotoagent.dev/event/YyN_bPJtGKo9nmi8";
const CREDITS_FALLBACK_URL = "https://v0.app/ref/SYU0JU";
const COMMUNITY_URL = "https://crafters.chat/";

type Slide = {
  id: string;
  section: string;
  render: () => ReactNode;
};

const SLIDES: Slide[] = [
  {
    id: "cover",
    section: "Apertura",
    render: () => (
      <Center>
        <Eyebrow>v0 Global Build Week · 24 abril – 3 mayo, 2026</Eyebrow>
        <h1 className="mt-8 text-[88px] font-semibold leading-[0.95] tracking-[-0.04em] sm:text-[128px]">
          Zero to Agent
          <span className="block text-white/45">
            🇨🇴 Bogotá <span className="text-white/30">+</span> 🇵🇪 Lima
          </span>
        </h1>
        <p className="mt-10 max-w-2xl text-xl text-white/65">
          Dos ciudades. Una build week. Mismo huso horario, mismo Discord,
          mismo objetivo: enviar un agente real al showcase global.
        </p>
        <div className="mt-12 flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-[13px] uppercase tracking-[0.18em] text-white/55">
          <span>Sábado 2 de mayo, 2026</span>
          <Dot />
          <span>9:00 AM – 1:00 PM (UTC-5)</span>
          <Dot />
          <span>Chapinero + Miraflores</span>
        </div>
      </Center>
    ),
  },
  {
    id: "dos-ciudades",
    section: "Apertura",
    render: () => (
      <Layout
        eyebrow="Dos ciudades, una build week"
        title="Bogotá y Lima, conectadas en vivo."
        sub="Misma zona horaria (UTC-5 · sin conversión), misma agenda, mismo Discord. Cuando en Bogotá son las 9:00 AM, en Lima también — ambas salas arrancan al mismo minuto."
      >
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {[
            {
              flag: "🇨🇴",
              city: "Bogotá",
              country: "Colombia",
              venue: "Chapinero",
              note: "Café y pandebono. Crew local liderando la sala. After en la zona al cierre.",
            },
            {
              flag: "🇵🇪",
              city: "Lima",
              country: "Perú",
              venue: "Miraflores",
              note: "Café y bizcochos. Crew local liderando la sala. After en la zona al cierre.",
            },
          ].map((c) => (
            <div
              key={c.city}
              className="rounded-2xl border border-white/10 bg-white/[0.02] p-7"
            >
              <div className="font-mono text-[12px] uppercase tracking-[0.22em] text-white/45">
                {c.country}
              </div>
              <div className="mt-4 flex items-baseline gap-3 text-[44px] font-semibold tracking-[-0.03em]">
                <span className="text-[36px]">{c.flag}</span>
                <span>{c.city}</span>
              </div>
              <div className="mt-3 font-mono text-[13px] text-white/55">
                Sala: {c.venue}
              </div>
              <p className="mt-5 text-[15px] leading-6 text-white/65">{c.note}</p>
            </div>
          ))}
        </div>
        <div className="mt-8 grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-white/10 bg-white/[0.06] sm:grid-cols-3">
          <SyncCell t="Kickoff conjunto" b="Mismo welcome video, mismo minuto." />
          <SyncCell t="Discord compartido" b="Mentores y builders de ambas salas." />
          <SyncCell t="Saludo cross-stream" b="Antes de premiar, las dos salas se ven." />
        </div>
      </Layout>
    ),
  },
  {
    id: "agenda",
    section: "Apertura",
    render: () => (
      <Layout
        eyebrow="Agenda del día"
        title="Cinco bloques. Cero relleno."
      >
        <ol className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/[0.06]">
          {[
            ["9:00 AM", "Bienvenida & networking", "Bogotá: pandebono. Lima: bizcochos. Conoce a tu equipo."],
            ["9:15 AM", "Kickoff conjunto", "Welcome video + saludo cross-stream Bogotá ↔ Lima."],
            ["9:30 AM", "Build session", "Construyes y despliegas. Mentores en sala. Discord compartido."],
            ["12:30 PM", "Demo time", "5 minutos por equipo. Demos en cada sala."],
            ["1:00 PM", "Premiación + cross-stream", "Cada ciudad premia local. Saludo final entre ambas salas."],
          ].map(([time, title, body]) => (
            <li
              key={time}
              className="grid grid-cols-[140px_1fr] items-baseline gap-8 bg-black px-8 py-7"
            >
              <div className="font-mono text-[14px] uppercase tracking-[0.2em] text-white/55">
                {time}
              </div>
              <div>
                <div className="text-[22px] font-medium tracking-tight">{title}</div>
                <div className="mt-1 text-[16px] text-white/55">{body}</div>
              </div>
            </li>
          ))}
        </ol>
      </Layout>
    ),
  },
  {
    id: "que-es",
    section: "Contexto",
    render: () => (
      <Layout
        eyebrow="¿Qué es Zero to Agent?"
        title="Una build week global para enviar agentes reales."
      >
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <Card>
            <CardLabel>Formato</CardLabel>
            <p className="mt-4 text-[18px] leading-7 text-white/75">
              10 días. Eventos locales en 100+ ciudades del mundo, conectados a una
              competencia única en <strong className="text-white">Vercel Community</strong>.
              Cada submission compite globalmente.
            </p>
          </Card>
          <Card>
            <CardLabel>Misión</CardLabel>
            <p className="mt-4 text-[18px] leading-7 text-white/75">
              Construir agentes de IA <strong className="text-white">útiles, desplegados y públicos</strong>.
              Nada de demos de juguete: si no tiene URL en Vercel, no cuenta.
            </p>
          </Card>
          <Card>
            <CardLabel>Organizan</CardLabel>
            <p className="mt-4 text-[18px] leading-7 text-white/75">
              <strong className="text-white">Vercel</strong> en alianza con{" "}
              <strong className="text-white">Google DeepMind</strong>. La comunidad
              local hostea — hoy, Bogotá.
            </p>
          </Card>
          <Card>
            <CardLabel>Para quién</CardLabel>
            <p className="mt-4 text-[18px] leading-7 text-white/75">
              Todos los niveles. Desde quien hace su primer deploy hasta gente que ya
              vive en producción. Mix sano de devs, founders y curiosos.
            </p>
          </Card>
        </div>
      </Layout>
    ),
  },
  {
    id: "stats",
    section: "Contexto",
    render: () => (
      <Layout eyebrow="Las cifras" title="Lo que está en juego.">
        <div className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/[0.06] md:grid-cols-4">
          {[
            ["2", "Ciudades hermanas"],
            ["100+", "Ciudades globales"],
            ["USD$6K+", "En premios"],
            ["USD$30", "Créditos v0 / persona"],
          ].map(([v, l]) => (
            <div key={l} className="bg-black px-6 py-12 text-center">
              <div className="text-5xl font-semibold tracking-[-0.03em] sm:text-6xl">
                {v}
              </div>
              <div className="mt-3 font-mono text-[12px] uppercase tracking-[0.2em] text-white/50">
                {l}
              </div>
            </div>
          ))}
        </div>
        <p className="mt-10 max-w-2xl text-[16px] text-white/55">
          Tu envío desde Bogotá o Lima no compite solo con la región. Compite con SF,
          Londres, Bangalore, Toronto, Delhi y muchas más.
        </p>
      </Layout>
    ),
  },
  {
    id: "urgencia",
    section: "Contexto",
    render: () => (
      <Center>
        <Eyebrow>Hoy es 2 de mayo</Eyebrow>
        <h1 className="mt-8 text-[64px] font-semibold leading-[1] tracking-[-0.03em] sm:text-[112px]">
          Mañana
          <span className="block text-white/45">cierra todo.</span>
        </h1>
        <p className="mt-10 max-w-2xl text-xl leading-8 text-white/65">
          Las submissions cierran el <strong className="text-white">3 de mayo</strong>.
          Lo que no quede deployado y subido al showcase para mañana — no compite.
          Por eso esta mañana es para construir, no para investigar.
        </p>
      </Center>
    ),
  },
  {
    id: "kit",
    section: "Setup",
    render: () => (
      <Layout
        eyebrow="Tu kit de hoy"
        title="Escanea para reclamar tus USD$30 en v0."
        sub="Loguéate con tu cuenta de Vercel y se aplican automáticamente. Vigente durante toda la build week."
      >
        <div className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-2">
          <QRBlock
            label="Créditos · USD$30 en v0"
            title="Reclama tu link"
            url={CREDITS_URL}
            display="zerotoagent.dev/event/YyN_bPJtGKo9nmi8"
          />
          <QRBlock
            label="Backup · Si el link de arriba falla"
            title="Referral de v0"
            url={CREDITS_FALLBACK_URL}
            display="v0.app/ref/SYU0JU"
          />
        </div>
      </Layout>
    ),
  },
  {
    id: "reglas",
    section: "Setup",
    render: () => (
      <Layout
        eyebrow="Reglas básicas"
        title="Lo único que no es negociable."
      >
        <ul className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/[0.06] md:grid-cols-2">
          {[
            ["Una submission por persona", "Sin envíos por equipo. Cada quien sube lo suyo."],
            ["Deploy en Vercel obligatorio", "Si no tiene URL pública, no entra al showcase."],
            ["Construido con v0", "El track principal. Aprovéchalo desde el primer prompt."],
            ["Cierre el 3 de mayo", "Después de esa fecha el showcase no acepta más envíos."],
            ["Voto del 3 al 4 de mayo", "24 horas. Un voto por cuenta de Vercel."],
            ["Postea con #ZeroToAgent", "En LinkedIn o X mientras construyes. Amplificamos."],
          ].map(([t, b]) => (
            <li key={t} className="bg-black p-7">
              <div className="text-[19px] font-medium tracking-tight">{t}</div>
              <div className="mt-2 text-[15px] leading-6 text-white/55">{b}</div>
            </li>
          ))}
        </ul>
      </Layout>
    ),
  },
  {
    id: "tracks-overview",
    section: "Qué construir",
    render: () => (
      <Layout
        eyebrow="Los 3 tracks"
        title="Elige uno. No mezcles."
        sub="Cada track es un camino distinto al mismo destino: un agente real, desplegado, con URL pública. El jurado evalúa los tres con el mismo rasero."
      >
        <div className="mt-2 grid grid-cols-1 gap-5 md:grid-cols-3">
          {[
            {
              n: "Track 1",
              t: "Vercel Workflow (WDK)",
              b: "Agentes async durables. Sobreviven crashes y deploys, pueden pausar minutos o meses.",
              tag: "Largo aliento",
              best: "Pipelines, scrapers, flujos con espera humana.",
            },
            {
              n: "Track 2",
              t: "v0 + MCPs",
              b: "App generada con v0 conectada a por lo menos un servidor MCP — Vercel, propio o tercero.",
              tag: "El más rápido",
              best: "Llegar a demo presentable en una mañana.",
            },
            {
              n: "Track 3",
              t: "Chat SDK Agents",
              b: "Bots que viven en Slack, Discord, Teams, GitHub. Una codebase, todas las plataformas.",
              tag: "Multiplataforma",
              best: "Asistentes que viven en el flujo de trabajo.",
            },
          ].map((x) => (
            <div key={x.n} className="rounded-2xl border border-white/10 bg-white/[0.02] p-7">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[12px] uppercase tracking-[0.2em] text-white/45">
                  {x.n}
                </span>
                <span className="rounded-full border border-white/15 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-white/65">
                  {x.tag}
                </span>
              </div>
              <h3 className="mt-7 text-[22px] font-semibold tracking-tight">{x.t}</h3>
              <p className="mt-3 text-[14.5px] leading-6 text-white/60">{x.b}</p>
              <div className="mt-5 border-t border-white/10 pt-4">
                <div className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-white/40">
                  Mejor para
                </div>
                <div className="mt-1.5 text-[13.5px] leading-5 text-white/70">
                  {x.best}
                </div>
              </div>
            </div>
          ))}
        </div>
      </Layout>
    ),
  },

  /* ---------- TRACK 1: Vercel Workflow (WDK) ---------- */
  {
    id: "track-1",
    section: "Track 1 · WDK",
    render: () => (
      <Layout eyebrow="Track 1" title="Vercel Workflow (WDK)">
        <p className="-mt-2 max-w-3xl text-[18px] leading-7 text-white/65">
          Construye agentes <strong className="text-white">async y durables</strong> con
          el Workflow Development Kit. Tus agentes sobreviven crashes, resumen después de
          deploys, y pueden pausar de minutos a meses.
        </p>
        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
          <ConceptCard label="Qué hace" tone="default">
            <ul className="mt-4 space-y-2.5 text-[14.5px] leading-6 text-white/75">
              <Bullet>Funciones durables con <Mono>"use workflow"</Mono></Bullet>
              <Bullet>Pasos atómicos con <Mono>"use step"</Mono></Bullet>
              <Bullet>
                <Mono>DurableAgent</Mono> de <Mono>@workflow/ai/agent</Mono>
              </Bullet>
              <Bullet>Streaming, retries y observabilidad built-in</Bullet>
            </ul>
          </ConceptCard>
          <ConceptCard label="Cuándo usarlo" tone="good">
            <ul className="mt-4 space-y-2.5 text-[14.5px] leading-6 text-white/75">
              <Bullet>Pipelines de procesamiento largo</Bullet>
              <Bullet>Scrapers o jobs programados</Bullet>
              <Bullet>Flujos que esperan input humano</Bullet>
              <Bullet>Tareas que deben sobrevivir un deploy</Bullet>
            </ul>
          </ConceptCard>
          <ConceptCard label="Cuándo NO" tone="warn">
            <ul className="mt-4 space-y-2.5 text-[14.5px] leading-6 text-white/75">
              <Bullet>Solo quieres una demo bonita en 2 horas</Bullet>
              <Bullet>Tu agente responde en {"< "}5 segundos</Bullet>
              <Bullet>No necesitas persistencia ni queues</Bullet>
            </ul>
          </ConceptCard>
        </div>
      </Layout>
    ),
  },
  {
    id: "track-1-quick",
    section: "Track 1 · WDK",
    render: () => (
      <Layout eyebrow="Track 1 · Quick start" title="De cero a deploy en 7 pasos.">
        <ol className="grid grid-cols-1 gap-2.5 md:grid-cols-2">
          {[
            ["1", "Scaffold un Next.js", <Mono key="a">npx create-next-app@latest --no-src-dir</Mono>],
            ["2", "Agrega WDK", <Mono key="b">npx workflow@latest</Mono>],
            ["3", "Envuelve tu config", <Mono key="c">export default withWorkflow(nextConfig)</Mono>],
            ["4", "Crea workflows y steps", <span key="d">Funciones con <Mono>"use workflow"</Mono> y pasos con <Mono>"use step"</Mono></span>],
            ["5", "Usa DurableAgent", <span key="e">Desde <Mono>@workflow/ai/agent</Mono> para flujos AI con streaming + retries</span>],
            ["6", "API key del Gateway", <span key="f">Genera la key en el Vercel AI Gateway</span>],
            ["7", "Deploy a Vercel", <span key="g">Auto-provisiona queues, persistencia y routing</span>],
          ].map(([n, t, body]) => (
            <Step key={n as string} n={n as string} title={t as string} body={body as ReactNode} />
          ))}
        </ol>
      </Layout>
    ),
  },
  {
    id: "track-1-resources",
    section: "Track 1 · WDK",
    render: () => (
      <Layout
        eyebrow="Track 1 · Recursos"
        title="Todo lo que necesitas para WDK."
      >
        <ResourceTable
          rows={[
            ["📘", "Docs", "Workflow SDK Docs", "useworkflow.dev"],
            ["☁", "Docs", "Workflow on Vercel", "vercel.com/docs/workflow"],
            ["🛠", "Guide", "Building Durable AI Agents", "useworkflow.dev/docs/ai"],
            ["⚙", "Repo", "vercel/workflow", "github.com/vercel/workflow"],
            ["📰", "Blog", "Introducing WDK", "vercel.com/blog/introducing-workflow"],
            ["🧩", "Patterns", "Agent Patterns", "aisdkagents.com/explore/ai-agent-frameworks"],
          ]}
        />
      </Layout>
    ),
  },

  /* ---------- TRACK 2: v0 + MCPs ---------- */
  {
    id: "track-2",
    section: "Track 2 · v0 + MCP",
    render: () => (
      <Layout eyebrow="Track 2" title="v0 + MCPs">
        <p className="-mt-2 max-w-3xl text-[18px] leading-7 text-white/65">
          Usa <strong className="text-white">v0</strong> para construir rápido una app o
          agente que se conecte a por lo menos un{" "}
          <strong className="text-white">servidor MCP</strong>. v0 genera React/Next.js desde
          lenguaje natural; los MCPs le dan acceso a datos y herramientas externas.
        </p>
        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
          <ConceptCard label="Qué hace" tone="default">
            <ul className="mt-4 space-y-2.5 text-[14.5px] leading-6 text-white/75">
              <Bullet>UI generada con prompts</Bullet>
              <Bullet>Iteración en tiempo real</Bullet>
              <Bullet>AI features con AI SDK</Bullet>
              <Bullet>Conecta MCP: Vercel, propio, o tercero</Bullet>
            </ul>
          </ConceptCard>
          <ConceptCard label="Ejemplos ganadores" tone="good">
            <ul className="mt-4 space-y-2.5 text-[14.5px] leading-6 text-white/75">
              <Bullet>Dashboard que lee de GitHub vía MCP</Bullet>
              <Bullet>Asistente que consulta tus deployments</Bullet>
              <Bullet>Agente de soporte sobre knowledge base</Bullet>
              <Bullet>Bot que opera Sanity / Notion / Linear</Bullet>
            </ul>
          </ConceptCard>
          <ConceptCard label="Cuándo NO" tone="warn">
            <ul className="mt-4 space-y-2.5 text-[14.5px] leading-6 text-white/75">
              <Bullet>No tienes ningún dato externo que consultar</Bullet>
              <Bullet>Necesitas durabilidad de horas/días → Track 1</Bullet>
              <Bullet>El producto vive en Slack/Discord → Track 3</Bullet>
            </ul>
          </ConceptCard>
        </div>
        <div className="mt-6 rounded-xl border border-white/10 bg-white/[0.02] p-4 text-[13.5px] text-white/65">
          <strong className="text-white">Tip:</strong> es el track más rápido para llegar a
          una demo presentable. Si es tu primer agente, este es tu camino.
        </div>
      </Layout>
    ),
  },
  {
    id: "track-2-quick",
    section: "Track 2 · v0 + MCP",
    render: () => (
      <Layout eyebrow="Track 2 · Quick start" title="De prompt a agente desplegado.">
        <ol className="grid grid-cols-1 gap-2.5 md:grid-cols-2">
          {[
            ["1", "Abre v0.app", "Describe en lenguaje natural la app que quieres construir."],
            ["2", "Itera por prompts", "Ajusta UI y lógica conversando. Cambia hasta que se vea bien."],
            ["3", "Agrega features con AI SDK", "v0 scaffolds la integración del AI SDK por ti."],
            ["4", "Conecta un servidor MCP", <Mono key="d">v0.app/docs/api/platform/adapters/mcp-server</Mono>],
            ["5", "Deploy a Vercel", "Un click. URL pública lista."],
            ["6", "Tu propio MCP (opcional)", "Sigue la guía Deploy MCP Servers para hostear el tuyo."],
          ].map(([n, t, body]) => (
            <Step key={n as string} n={n as string} title={t as string} body={body as ReactNode} />
          ))}
        </ol>
      </Layout>
    ),
  },
  {
    id: "track-2-resources",
    section: "Track 2 · v0 + MCP",
    render: () => (
      <Layout
        eyebrow="Track 2 · Recursos"
        title="Todo lo que necesitas para v0 + MCP."
      >
        <ResourceTable
          rows={[
            ["⚡", "Tool", "v0 by Vercel", "v0.app"],
            ["🔌", "Docs", "MCP on Vercel", "vercel.com/docs/mcp"],
            ["🔑", "Docs", "Vercel MCP Server", "vercel.com/docs/agent-resources/vercel-mcp"],
            ["🚀", "Guide", "Deploy MCP Servers", "vercel.com/docs/mcp/deploy-mcp-servers-to-vercel"],
            ["🧰", "Docs", "AI SDK MCP Tools", "ai-sdk.dev/docs/ai-sdk-core/mcp"],
            ["📦", "Templates", "MCP + AI Templates", "vercel.com/templates/ai"],
          ]}
        />
      </Layout>
    ),
  },

  /* ---------- TRACK 3: Chat SDK Agents ---------- */
  {
    id: "track-3",
    section: "Track 3 · Chat SDK",
    render: () => (
      <Layout eyebrow="Track 3" title="Chat SDK Agents">
        <p className="-mt-2 max-w-3xl text-[18px] leading-7 text-white/65">
          Construye bots que viven en <strong className="text-white">Slack, Discord, Teams,
          GitHub y más</strong>. Escribes la lógica una vez con el Chat SDK
          (<Mono>npm i chat</Mono>) y deployas a cada plataforma con adapters
          intercambiables. Pair con AI SDK + AI Gateway para razonamiento multi-modelo.
        </p>
        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
          <ConceptCard label="Qué hace" tone="default">
            <ul className="mt-4 space-y-2.5 text-[14.5px] leading-6 text-white/75">
              <Bullet>Event routing entre plataformas</Bullet>
              <Bullet>Streaming + JSX cards</Bullet>
              <Bullet>Estado distribuido (Redis/memory)</Bullet>
              <Bullet>Adapters auto-detectan credenciales</Bullet>
            </ul>
          </ConceptCard>
          <ConceptCard label="Cuándo usarlo" tone="good">
            <ul className="mt-4 space-y-2.5 text-[14.5px] leading-6 text-white/75">
              <Bullet>Tu equipo vive en Slack o Discord</Bullet>
              <Bullet>Bot de soporte / on-call</Bullet>
              <Bullet>Asistente de comunidad o moderación</Bullet>
              <Bullet>Agentes que comentan en GitHub PRs</Bullet>
            </ul>
          </ConceptCard>
          <ConceptCard label="Cuándo NO" tone="warn">
            <ul className="mt-4 space-y-2.5 text-[14.5px] leading-6 text-white/75">
              <Bullet>El producto es una web app</Bullet>
              <Bullet>No tienes una plataforma de chat de destino</Bullet>
              <Bullet>Necesitas UI rica más allá de cards de chat</Bullet>
            </ul>
          </ConceptCard>
        </div>
      </Layout>
    ),
  },
  {
    id: "track-3-quick",
    section: "Track 3 · Chat SDK",
    render: () => (
      <Layout eyebrow="Track 3 · Quick start" title="Tu bot, en cualquier canal.">
        <ol className="grid grid-cols-1 gap-2.5 md:grid-cols-2">
          {[
            ["1", "Instala", <Mono key="a">npm i chat @chat-adapter/slack @chat-adapter/discord</Mono>],
            ["2", "Elige state adapter", <span key="b"><Mono>@chat-adapter/state-redis</Mono> en prod, <Mono>state-memory</Mono> en dev</span>],
            ["3", "Crea la instancia Chat", "Pasa tus adapters de plataforma + state adapter."],
            ["4", "Conecta handlers", <span key="c"><Mono>onNewMention</Mono>, <Mono>onSubscribedMessage</Mono>, <Mono>onReaction</Mono></span>],
            ["5", "Suma IA", <span key="d"><Mono>thread.post()</Mono> acepta streams del AI SDK nativamente</span>],
            ["6", "Activa el AI Gateway", "Acceso multi-proveedor sin manejar API keys una a una."],
            ["7", "Deploy a Vercel", "Los adapters detectan credenciales del env automáticamente."],
          ].map(([n, t, body]) => (
            <Step key={n as string} n={n as string} title={t as string} body={body as ReactNode} />
          ))}
        </ol>
      </Layout>
    ),
  },
  {
    id: "track-3-resources",
    section: "Track 3 · Chat SDK",
    render: () => (
      <Layout
        eyebrow="Track 3 · Recursos"
        title="Todo lo que necesitas para Chat SDK."
      >
        <ResourceTable
          rows={[
            ["💬", "Docs", "Chat SDK Docs", "chat-sdk.dev"],
            ["📂", "Repo", "vercel/chat", "github.com/vercel/chat"],
            ["📰", "Blog", "Chat SDK Launch Blog", "vercel.com/blog/chat-sdk-brings-agents-to-your-users"],
            ["🧠", "Template", "Knowledge Agent Template", "vercel.com/templates/nuxt/chat-sdk-knowledge-agent"],
            ["🏘", "Template", "Community Agent Template", "github.com/vercel-labs/community-agent-template"],
          ]}
        />
      </Layout>
    ),
  },
  {
    id: "tips",
    section: "Cómo ganar",
    render: () => (
      <Layout
        eyebrow="Hackathon Pro Tips"
        title="Lo que hace la diferencia entre demo y producto."
        sub="Seis cosas que los mentores te van a recordar toda la mañana — adelántate."
      >
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {[
            {
              n: "01",
              t: "Usa el AI Gateway",
              b: <>Sin manejar API keys una a una. Un endpoint para OpenAI, Anthropic, Google y más, con fallbacks built-in. Pasa strings tipo <Mono>'anthropic/claude-sonnet-4-6'</Mono>.</>,
            },
            {
              n: "02",
              t: "Vercel Plugin + Skills",
              b: <>¿Usas Claude Code, Cursor u otro coding agent? Agrega el skill: <Mono>npx skills add vercel/chat</Mono> para Chat SDK (o el equivalente para WDK). Mejor guidance dentro del IDE.</>,
            },
            {
              n: "03",
              t: "Alimenta llms.txt a tu LLM",
              b: <>Los docs completos del AI SDK como un solo Markdown en <Mono>ai-sdk.dev/llms.txt</Mono>. Pásalos a tu LLM para generación de código actualizada.</>,
            },
            {
              n: "04",
              t: "Arranca desde un template",
              b: "Si te bloqueas, clona el Chatbot, Knowledge Agent o Community Agent template y personalízalo. No empieces de cero.",
            },
            {
              n: "05",
              t: "AI SDK DevTools",
              b: "AI SDK 6 incluye DevTools para debuggear flujos multi-step. Visibilidad total: calls a LLM, tool use y trayectorias del agente.",
            },
            {
              n: "06",
              t: "Deploy temprano, itera rápido",
              b: "Push a Vercel después del primer feature funcional. Cada git push genera un preview deployment shareable con teammates y jueces.",
            },
          ].map((x) => (
            <div key={x.t} className="rounded-xl border border-white/10 bg-white/[0.02] p-5">
              <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/45">
                {x.n}
              </div>
              <div className="mt-3 text-[17px] font-medium tracking-tight">{x.t}</div>
              <div className="mt-2 text-[14px] leading-6 text-white/65">{x.b}</div>
            </div>
          ))}
        </div>
      </Layout>
    ),
  },
  {
    id: "recursos-core",
    section: "Recursos generales",
    render: () => (
      <Layout
        eyebrow="Recursos generales · Plataforma core"
        title="Lo que abrirás muchas veces hoy."
      >
        <ResourceTable
          rows={[
            ["⚡", "Tool", "v0", "v0.app"],
            ["📘", "Docs", "Vercel Docs", "vercel.com/docs"],
            ["🤖", "Docs", "Vercel AI Platform", "vercel.com/ai"],
            ["📘", "Docs", "AI SDK Docs", "ai-sdk.dev/docs"],
            ["📘", "Tool", "AI SDK", "ai-sdk.dev"],
            ["🌐", "Docs", "AI Gateway & Models", "vercel.com/ai-gateway/models"],
            ["📰", "Blog", "AI SDK 6 Announcement", "vercel.com/blog/ai-sdk-6"],
            ["📄", "Reference", "llms.txt (feed your LLM)", "ai-sdk.dev/llms.txt"],
            ["⚙", "Repo", "vercel/ai", "github.com/vercel/ai"],
          ]}
        />
      </Layout>
    ),
  },
  {
    id: "recursos-agents",
    section: "Recursos generales",
    render: () => (
      <Layout
        eyebrow="Recursos generales · Agents, MCP & Sandbox"
        title="Para agentes, integraciones y entornos."
      >
        <ResourceTable
          rows={[
            ["🧠", "Docs", "Agents Docs", "ai-sdk.dev/docs/agents"],
            ["❓", "Explainer", "What is an Agent?", "vercel.com/i/llm-agent"],
            ["🔌", "Docs", "MCP Docs", "vercel.com/docs/mcp"],
            ["🔗", "Docs", "Integrations", "vercel.com/integrations"],
            ["🛠", "Docs", "Agent Skills & Resources", "vercel.com/docs/agent-resources"],
            ["🧩", "Plugin", "Vercel Plugin (coding agents)", "Para Claude Code, Cursor — best practices"],
            ["📦", "Templates", "AI Templates Gallery", "vercel.com/templates/ai"],
            ["🏖", "Docs", "Sandbox", "vercel.com/docs/sandbox"],
            ["⚡", "SDK", "Workflow SDK", "useworkflow.dev"],
          ]}
        />
      </Layout>
    ),
  },
  {
    id: "recursos-learn",
    section: "Recursos generales",
    render: () => (
      <Layout
        eyebrow="Aprendizaje"
        title="Si te toca subir el nivel sobre la marcha."
        sub="Material para mentees, juniors o quien nunca ha tocado un agente."
      >
        <ResourceTable
          rows={[
            ["🎓", "Course", "Vercel Academy", "vercel.com/academy"],
            ["🎓", "Course", "AI SDK Course", "vercel.com/academy/ai-sdk"],
            ["🎓", "Course", "AI Summary App Course", "vercel.com/academy/ai-summary-app-with-nextjs"],
            ["🛠", "Guide", "Building AI Agents Guide", "vercel.com/kb/guide/how-to-build-ai-agents"],
          ]}
        />
      </Layout>
    ),
  },
  {
    id: "premios",
    section: "Premios",
    render: () => (
      <Layout
        eyebrow="Premios globales"
        title="USD$6,000+ en juego."
        sub="Tu envío de Bogotá compite mano a mano con todas las ciudades."
      >
        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {[
            { p: "1°", c: "USD$3,000 en créditos v0", e: ["USD$200/mes Vercel · 6 meses", "Vercel Pro"], top: true },
            { p: "2°", c: "USD$2,000 en créditos v0", e: ["USD$100/mes Vercel · 6 meses", "Vercel Pro"], top: false },
            { p: "3°", c: "USD$1,000 en créditos v0", e: ["USD$50/mes Vercel · 6 meses", "Vercel Pro"], top: false },
          ].map((x) => (
            <div
              key={x.p}
              className={`rounded-2xl border p-7 ${
                x.top
                  ? "border-white/30 bg-gradient-to-b from-white/[0.10] to-white/[0.02]"
                  : "border-white/10 bg-white/[0.02]"
              }`}
            >
              <div className="flex items-center justify-between">
                <div className="text-6xl font-semibold tracking-[-0.03em]">{x.p}</div>
                {x.top && (
                  <span className="rounded-full bg-white px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-black">
                    Top
                  </span>
                )}
              </div>
              <div className="mt-8 text-[18px] font-medium tracking-tight">{x.c}</div>
              <ul className="mt-3 space-y-2 text-[14px] text-white/65">
                {x.e.map((line) => (
                  <li key={line} className="flex gap-2">
                    <span className="mt-2 inline-block h-1 w-1 shrink-0 rounded-full bg-white/40" />
                    {line}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p className="mt-8 text-[14px] text-white/55">
          Premio adicional <strong className="text-white">Community Favorite</strong> elegido por voto público.
        </p>
      </Layout>
    ),
  },
  {
    id: "criterios",
    section: "Premios",
    render: () => (
      <Layout
        eyebrow="Criterios del jurado"
        title="Qué miran realmente."
      >
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {[
            {
              n: "01",
              t: "Utilidad real",
              b: "¿Resuelve un problema concreto? ¿Lo usarías el lunes? Demos sin caso de uso pierden frente a herramientas pequeñas pero útiles.",
            },
            {
              n: "02",
              t: "Ejecución técnica",
              b: "Construido con v0. Desplegado en Vercel. Funcional. Sin pantallas en blanco, sin errores en consola, sin claves expuestas.",
            },
            {
              n: "03",
              t: "Creatividad y originalidad",
              b: "Un ángulo nuevo gana sobre 'otro chatbot de notas'. Si tu agente hace algo que no esperabas, súbelo así.",
            },
          ].map((x) => (
            <div key={x.n} className="rounded-2xl border border-white/10 bg-white/[0.02] p-7">
              <div className="font-mono text-[12px] uppercase tracking-[0.2em] text-white/45">
                {x.n}
              </div>
              <h3 className="mt-6 text-[22px] font-semibold tracking-tight">{x.t}</h3>
              <p className="mt-3 text-[15px] leading-6 text-white/65">{x.b}</p>
            </div>
          ))}
        </div>
      </Layout>
    ),
  },
  {
    id: "fechas",
    section: "Premios",
    render: () => (
      <Layout
        eyebrow="Fechas clave"
        title="Marca esto en tu calendario ahora."
      >
        <div className="space-y-4">
          {[
            ["Sábado 2 de mayo", "HOY · Bogotá + Lima", "Construye tu agente esta mañana y empieza a deployar.", true],
            ["Domingo 3 de mayo", "Cierre de submissions", "Sube tu envío al showcase antes del cierre de día.", false],
            ["3 – 4 de mayo", "Voto de la comunidad", "24 horas. Un voto por cuenta de Vercel.", false],
            ["Después del 5 de mayo", "Anuncio de ganadores", "En Vercel Community y redes sociales.", false],
          ].map(([d, t, b, hl]) => (
            <div
              key={d as string}
              className={`grid grid-cols-1 gap-4 rounded-2xl border p-6 sm:grid-cols-[260px_1fr] ${
                hl
                  ? "border-white/35 bg-white/[0.06]"
                  : "border-white/10 bg-white/[0.02]"
              }`}
            >
              <div>
                <div className="font-mono text-[12px] uppercase tracking-[0.2em] text-white/55">
                  {d}
                </div>
                <div className="mt-2 text-[20px] font-semibold tracking-tight">{t}</div>
              </div>
              <p className="self-center text-[15px] leading-6 text-white/65">{b}</p>
            </div>
          ))}
        </div>
      </Layout>
    ),
  },
  {
    id: "submission",
    section: "Cierre",
    render: () => (
      <Layout
        eyebrow="Cómo enviar tu proyecto"
        title="Escanea, sube, postea."
      >
        <div className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-[minmax(0,360px)_1fr]">
          <QRBlock
            label="Submissions · Vercel Community"
            title="Sube tu envío"
            url={SUBMISSIONS_URL}
            display="community.vercel.com/hackathons/zero-to-agent"
          />
          <ol className="grid grid-cols-1 gap-4 sm:grid-cols-3 md:grid-cols-1">
            {[
              ["01", "Deploy a Vercel", "Asegúrate que la URL pública carga, sin errores."],
              ["02", "Postea con #ZeroToAgent", "LinkedIn o X. Etiqueta a @vercel y @v0byVercel."],
              ["03", "Sube al showcase", "Una submission por persona. Deploy en Vercel obligatorio."],
            ].map(([n, t, b]) => (
              <li
                key={n}
                className="rounded-2xl border border-white/10 bg-white/[0.02] p-6"
              >
                <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/45">
                  Paso {n}
                </div>
                <h3 className="mt-3 text-[18px] font-semibold tracking-tight">{t}</h3>
                <p className="mt-2 text-[14px] leading-6 text-white/65">{b}</p>
              </li>
            ))}
          </ol>
        </div>
        <div className="mt-8 rounded-xl border border-amber-300/25 bg-amber-300/[0.05] p-5 text-[15px] leading-6 text-amber-100/85">
          <strong className="text-amber-100">Importante:</strong> aunque tu evento termine
          al mediodía, las submissions siguen abiertas hasta el 3 de mayo. Si necesitas
          una hora más para terminar, no pasa nada — pero no la dejes para el último minuto.
        </div>
      </Layout>
    ),
  },
  {
    id: "faq",
    section: "Cierre",
    render: () => (
      <Layout
        eyebrow="FAQ rápido"
        title="Lo que la gente siempre pregunta."
      >
        <div className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/[0.06] md:grid-cols-2">
          {[
            ["¿Necesito saber programar?", "No. v0 está pensado para todos los niveles. Hay devs y founders no técnicos en la sala."],
            ["¿Puedo subir varios proyectos?", "No. Una submission por persona. Sin envíos por equipo."],
            ["¿Tengo que deployar en Vercel?", "Sí. Es requisito para que el showcase acepte el envío."],
            ["¿Y si mi link de créditos falla?", "Avisa al host de inmediato. Lo resolvemos en el momento."],
            ["¿Puedo seguir construyendo después del evento?", "Sí. La build week corre hasta el 3 de mayo."],
            ["¿Qué hace ganar a un envío?", "Un agente real, que resuelve algo real. Útil > vistoso."],
          ].map(([q, a]) => (
            <div key={q} className="bg-black p-6">
              <div className="text-[16px] font-medium tracking-tight">{q}</div>
              <div className="mt-2 text-[14px] leading-6 text-white/60">{a}</div>
            </div>
          ))}
        </div>
      </Layout>
    ),
  },
  {
    id: "comunidad",
    section: "Cierre",
    render: () => (
      <Layout
        eyebrow="No te quedes solo"
        title="Únete a la comunidad de Crafters."
        sub="Comunidad de WhatsApp para builders de la región. Pregunta dudas en caliente, comparte tu demo y entérate del próximo evento antes que nadie."
      >
        <div className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-[minmax(0,360px)_1fr]">
          <QRBlock
            label="Comunidad · WhatsApp"
            title="crafters.chat"
            url={COMMUNITY_URL}
            display="crafters.chat"
          />
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <BigCard
              n="01"
              title="Sigue construyendo"
              body="La build week corre hasta el 3 de mayo. Si te trabas, alguien en la comunidad ya pasó por eso."
            />
            <BigCard
              n="02"
              title="Próximos eventos"
              body="Anunciamos los siguientes encuentros y meetups primero por WhatsApp. No te enteres tarde."
            />
          </div>
        </div>
      </Layout>
    ),
  },
  {
    id: "cta",
    section: "Cierre",
    render: () => (
      <Center>
        <Eyebrow>Es tu turno</Eyebrow>
        <h1 className="mt-8 text-[80px] font-semibold leading-[0.95] tracking-[-0.04em] sm:text-[128px]">
          A construir.
        </h1>
        <p className="mt-10 max-w-2xl text-xl leading-8 text-white/65">
          La sala es tuya por las próximas 4 horas. Mentores listos.
          Café y pandebono recién hechos. La pregunta es solo:
          <br />
          <span className="text-white">¿qué agente quieres tener desplegado a la 1 PM?</span>
        </p>
        <div className="mt-12 flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-[12px] uppercase tracking-[0.2em] text-white/55">
          <span>#ZeroToAgent</span>
          <Dot />
          <span>community.vercel.com</span>
          <Dot />
          <span>🇨🇴 Bogotá + 🇵🇪 Lima · 2 mayo, 2026</span>
        </div>
      </Center>
    ),
  },
];

export default function Deck() {
  const [i, setI] = useState(0);
  const total = SLIDES.length;

  const next = useCallback(() => setI((x) => Math.min(total - 1, x + 1)), [total]);
  const prev = useCallback(() => setI((x) => Math.max(0, x - 1)), []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight" || e.key === " " || e.key === "PageDown") {
        e.preventDefault();
        next();
      } else if (e.key === "ArrowLeft" || e.key === "PageUp") {
        e.preventDefault();
        prev();
      } else if (e.key === "Home") {
        setI(0);
      } else if (e.key === "End") {
        setI(total - 1);
      } else if (/^[0-9]$/.test(e.key)) {
        const n = parseInt(e.key, 10);
        if (n > 0 && n <= total) setI(n - 1);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [next, prev, total]);

  const slide = SLIDES[i];

  return (
    <div className="fixed inset-0 flex flex-col bg-black text-white">
      {/* progress bar */}
      <div className="h-[3px] w-full bg-white/[0.06]">
        <div
          className="h-full bg-white transition-[width] duration-300 ease-out"
          style={{ width: `${((i + 1) / total) * 100}%` }}
        />
      </div>

      {/* top chrome */}
      <div className="flex items-center justify-between px-8 py-4 font-mono text-[11px] uppercase tracking-[0.22em] text-white/45">
        <div className="flex items-center gap-3">
          <div className="grid h-5 w-5 place-items-center rounded-sm bg-white text-black">
            <svg viewBox="0 0 24 24" className="h-3 w-3" fill="currentColor">
              <path d="M12 2L2 20h20L12 2z" />
            </svg>
          </div>
          <span>Zero to Agent · 🇨🇴 Bogotá + 🇵🇪 Lima · 2 may 2026</span>
        </div>
        <div className="flex items-center gap-4">
          <span>{slide.section}</span>
          <span className="text-white/30">·</span>
          <span className="tabular-nums text-white/70">
            {String(i + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
          </span>
        </div>
      </div>

      {/* slide */}
      <main className="relative flex flex-1 items-center justify-center overflow-hidden">
        {/* click zones */}
        <button
          onClick={prev}
          aria-label="Anterior"
          className="absolute inset-y-0 left-0 z-10 w-1/4 cursor-w-resize outline-none"
        />
        <button
          onClick={next}
          aria-label="Siguiente"
          className="absolute inset-y-0 right-0 z-10 w-1/4 cursor-e-resize outline-none"
        />

        <div className="absolute inset-x-0 top-0 h-[400px] glow pointer-events-none" />

        <div
          key={slide.id}
          className="relative z-0 mx-auto h-full w-full max-w-6xl overflow-y-auto px-8 py-10 sm:px-14"
        >
          {slide.render()}
        </div>
      </main>

      {/* bottom chrome */}
      <div className="flex items-center justify-between border-t border-white/[0.06] px-4 py-3 font-mono text-[11px] uppercase tracking-[0.2em] text-white/40 sm:px-8">
        <div className="hidden items-center gap-3 sm:flex">
          <Kbd>←</Kbd>
          <Kbd>→</Kbd>
          <span>navegar</span>
          <span className="ml-3">
            <Kbd>Home</Kbd> / <Kbd>End</Kbd> · saltar
          </span>
        </div>
        <div className="flex w-full items-center justify-between gap-3 sm:w-auto sm:justify-end">
          <button
            onClick={prev}
            disabled={i === 0}
            className="rounded-full border border-white/15 px-4 py-2 text-[11px] transition hover:border-white/40 hover:text-white disabled:opacity-30 disabled:hover:border-white/15 disabled:hover:text-white/40 sm:px-3 sm:py-1"
          >
            ← Atrás
          </button>
          <button
            onClick={next}
            disabled={i === total - 1}
            className="rounded-full bg-white px-4 py-2 text-[11px] text-black transition hover:bg-white/90 disabled:opacity-30 sm:px-3 sm:py-1"
          >
            Siguiente →
          </button>
        </div>
      </div>
    </div>
  );
}

/* ---------- presentational helpers ---------- */

function Layout({
  eyebrow,
  title,
  sub,
  children,
}: {
  eyebrow: string;
  title: string;
  sub?: string;
  children: ReactNode;
}) {
  return (
    <div className="flex h-full flex-col justify-center py-10">
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 className="mt-5 max-w-4xl text-[40px] font-semibold leading-[1.05] tracking-[-0.03em] sm:text-[56px]">
        {title}
      </h2>
      {sub && (
        <p className="mt-5 max-w-3xl text-[18px] leading-7 text-white/60">
          {sub}
        </p>
      )}
      <div className="mt-12">{children}</div>
    </div>
  );
}

function Center({ children }: { children: ReactNode }) {
  return (
    <div className="flex h-full flex-col items-center justify-center text-center">
      {children}
    </div>
  );
}

function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <div className="font-mono text-[12px] uppercase tracking-[0.22em] text-white/55">
      {children}
    </div>
  );
}

function Card({ children }: { children: ReactNode }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-7">
      {children}
    </div>
  );
}

function CardLabel({ children }: { children: ReactNode }) {
  return (
    <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-white/45">
      {children}
    </div>
  );
}

function BigCard({ n, title, body }: { n: string; title: string; body: string }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-7">
      <div className="font-mono text-[12px] uppercase tracking-[0.2em] text-white/45">
        {n}
      </div>
      <h3 className="mt-7 text-[22px] font-semibold tracking-tight">{title}</h3>
      <p className="mt-3 text-[15px] leading-6 text-white/60">{body}</p>
    </div>
  );
}

function Bullet({ children }: { children: ReactNode }) {
  return (
    <li className="flex gap-3">
      <span className="mt-2 inline-block h-1 w-1 shrink-0 rounded-full bg-white/40" />
      <span>{children}</span>
    </li>
  );
}

function ConceptCard({
  label,
  tone,
  children,
}: {
  label: string;
  tone: "default" | "good" | "warn";
  children: ReactNode;
}) {
  const ring =
    tone === "good"
      ? "border-emerald-300/25 bg-emerald-300/[0.04]"
      : tone === "warn"
      ? "border-amber-300/25 bg-amber-300/[0.04]"
      : "border-white/10 bg-white/[0.02]";
  const labelColor =
    tone === "good"
      ? "text-emerald-300/85"
      : tone === "warn"
      ? "text-amber-300/85"
      : "text-white/45";
  return (
    <div className={`rounded-2xl border p-6 ${ring}`}>
      <div className={`font-mono text-[11px] uppercase tracking-[0.22em] ${labelColor}`}>
        {label}
      </div>
      {children}
    </div>
  );
}

function Step({
  n,
  title,
  body,
}: {
  n: string;
  title: string;
  body: ReactNode;
}) {
  return (
    <li className="grid grid-cols-[44px_1fr] items-start gap-4 rounded-xl border border-white/10 bg-white/[0.02] px-4 py-4">
      <div className="grid h-9 w-9 place-items-center rounded-full border border-white/15 font-mono text-[13px] text-white/70">
        {n}
      </div>
      <div className="pt-1">
        <div className="text-[15px] font-medium tracking-tight">{title}</div>
        <div className="mt-1 text-[13.5px] leading-5 text-white/60">{body}</div>
      </div>
    </li>
  );
}

function ResourceTable({ rows }: { rows: [string, string, string, string][] }) {
  return (
    <div className="overflow-hidden rounded-2xl border border-white/10">
      <div className="grid grid-cols-[56px_110px_1fr_minmax(0,1.4fr)] gap-px bg-white/[0.06] font-mono text-[10.5px] uppercase tracking-[0.2em] text-white/45">
        <div className="bg-black px-4 py-3">·</div>
        <div className="bg-black px-4 py-3">Type</div>
        <div className="bg-black px-4 py-3">Resource</div>
        <div className="bg-black px-4 py-3">Link</div>
      </div>
      <div className="grid grid-cols-[56px_110px_1fr_minmax(0,1.4fr)] gap-px bg-white/[0.06]">
        {rows.flatMap((r, i) => [
          <div key={`${i}-icon`} className="bg-black px-4 py-4 text-[18px]">
            {r[0]}
          </div>,
          <div
            key={`${i}-type`}
            className="bg-black px-4 py-4 font-mono text-[11.5px] uppercase tracking-[0.18em] text-white/55"
          >
            {r[1]}
          </div>,
          <div
            key={`${i}-name`}
            className="bg-black px-4 py-4 text-[15px] font-medium tracking-tight"
          >
            {r[2]}
          </div>,
          <div
            key={`${i}-link`}
            className="bg-black px-4 py-4 font-mono text-[13px] text-white/65 break-all"
          >
            {r[3]}
          </div>,
        ])}
      </div>
    </div>
  );
}

function Mono({ children }: { children: ReactNode }) {
  return (
    <code className="rounded bg-white/[0.06] px-1.5 py-0.5 font-mono text-[0.92em] text-white/85">
      {children}
    </code>
  );
}

function Pill({ children }: { children: ReactNode }) {
  return (
    <span className="rounded-full border border-white/15 px-3 py-1 text-white/70">
      {children}
    </span>
  );
}

function Kbd({ children }: { children: ReactNode }) {
  return (
    <kbd className="rounded border border-white/15 bg-white/[0.04] px-1.5 py-0.5 text-[10px] text-white/70">
      {children}
    </kbd>
  );
}

function Dot() {
  return <span className="h-1 w-1 rounded-full bg-white/30" />;
}

function SyncCell({ t, b }: { t: string; b: string }) {
  return (
    <div className="bg-black px-5 py-5">
      <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/45">
        Sincronizado
      </div>
      <div className="mt-3 text-[16px] font-medium tracking-tight">{t}</div>
      <div className="mt-1 text-[13px] leading-5 text-white/55">{b}</div>
    </div>
  );
}

function QRBlock({
  label,
  title,
  url,
  display,
  size = 220,
}: {
  label: string;
  title: string;
  url: string;
  display: string;
  size?: number;
}) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noreferrer"
      className="group flex flex-col items-center gap-5 rounded-2xl border border-white/15 bg-white/[0.04] p-7 transition hover:border-white/35 hover:bg-white/[0.06]"
    >
      <div className="rounded-xl bg-white p-4">
        <QRCodeSVG
          value={url}
          size={size}
          level="M"
          marginSize={0}
          bgColor="#ffffff"
          fgColor="#000000"
        />
      </div>
      <div className="text-center">
        <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-white/55">
          {label}
        </div>
        <div className="mt-2 text-[19px] font-semibold tracking-tight">
          {title}
        </div>
        <div className="mt-2 break-all font-mono text-[12px] text-white/55 group-hover:text-white/75">
          {display}
        </div>
      </div>
    </a>
  );
}
