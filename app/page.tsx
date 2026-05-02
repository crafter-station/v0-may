import { QRCodeSVG } from "qrcode.react";

const EVENT_DATE = "Sábado 2 de mayo, 2026";
const EVENT_TIME = "9:00 AM – 1:00 PM (UTC-5)";
const VENUE_BOG = "Chapinero, Bogotá · COL";
const VENUE_LIM = "Miraflores, Lima · PER";
const VENUE_DETAIL = "Dirección exacta de cada sala enviada al confirmar registro";

const SUBMISSIONS_URL = "https://community.vercel.com/hackathons/zero-to-agent";
const CREDITS_URL = "https://zerotoagent.dev/event/YyN_bPJtGKo9nmi8";
const CREDITS_FALLBACK_URL = "https://v0.app/ref/SYU0JU";
const COMMUNITY_URL = "https://crafters.chat/";

const stats = [
  { value: "2", label: "Ciudades · 1 evento" },
  { value: "100+", label: "Ciudades globales" },
  { value: "USD$6K+", label: "En premios" },
  { value: "USD$30", label: "Créditos v0 / persona" },
];

const agenda = [
  { time: "9:00 AM", title: "Bienvenida & networking", body: "Bogotá: café y pandebono. Lima: café y bizcochos. Conoce a tu equipo." },
  { time: "9:15 AM", title: "Kickoff: el Agent Stack", body: "v0, AI SDK y Vercel. De la idea al deploy en una mañana." },
  { time: "9:30 AM", title: "Build session", body: "Construyes y despliegas tu agente. Mentores en sala. Discord compartido entre Bogotá y Lima." },
  { time: "12:30 PM", title: "Demo time", body: "Cinco minutos por equipo. Demos en vivo en cada sala. URL pública obligatoria." },
  { time: "1:00 PM", title: "Premiación + cross-stream", body: "Cada ciudad premia local. Saludo en vivo entre Bogotá y Lima. Cierre y almuerzo." },
];

const tracks = [
  {
    tag: "01",
    title: "Agentes que hacen trabajo real",
    body: "Resuelve un problema concreto: limpia bandejas, agenda, escribe reportes, contesta a tus clientes. No demos de juguete.",
  },
  {
    tag: "02",
    title: "Construido con v0",
    body: "Arranca con un prompt. v0 te genera la UI, tú conectas la lógica con AI SDK y lo despliegas en Vercel.",
  },
  {
    tag: "03",
    title: "Live en producción",
    body: "Si no tiene URL pública, no cuenta. Cada submission queda en el showcase global votable por la comunidad.",
  },
];

const prizes = [
  {
    place: "1°",
    credits: "USD$3,000 en créditos v0",
    extras: ["USD$200/mes en créditos Vercel · 6 meses", "Vercel Pro"],
  },
  {
    place: "2°",
    credits: "USD$2,000 en créditos v0",
    extras: ["USD$100/mes en créditos Vercel · 6 meses", "Vercel Pro"],
  },
  {
    place: "3°",
    credits: "USD$1,000 en créditos v0",
    extras: ["USD$50/mes en créditos Vercel · 6 meses", "Vercel Pro"],
  },
];

const steps = [
  { n: "01", t: "Llega con una idea", b: "Un problema que conoces. Algo pequeño, específico, real." },
  { n: "02", t: "Construye con v0", b: "UI por prompts. Lógica con AI SDK. Sin pelearte con boilerplate." },
  { n: "03", t: "Deploy a Vercel", b: "Push y URL pública en minutos. Tu agente vive en internet." },
  { n: "04", t: "Sube al showcase", b: "Tu envío entra al showcase global. La comunidad y Vercel votan a los ganadores." },
];

const faq = [
  {
    q: "¿Necesito saber programar?",
    a: "Si has hecho un prompt en v0 y entiendes JavaScript básico, te sobra. Hay mentores resolviendo dudas en sala toda la mañana.",
  },
  {
    q: "¿Tengo que ir solo o en equipo?",
    a: "Como prefieras. Equipos hasta 4 personas. Si llegas solo, te conectamos con builders en la bienvenida.",
  },
  {
    q: "¿Qué llevo?",
    a: "Laptop con cargador, una idea, buena energía. Las cuentas de Vercel y v0 son gratis — créalas antes para no perder tiempo.",
  },
  {
    q: "¿El cupo es gratis?",
    a: "Sí, totalmente gratis. Cupos limitados por la capacidad de cada sala. Confirmación por correo 48h antes.",
  },
  {
    q: "¿Por qué Bogotá y Lima al tiempo?",
    a: "Bogotá y Lima están en la misma zona horaria (UTC-5) y la región vive el mismo momento de IA. Compartimos kickoff, Discord y demo time vía streaming — dos salas, una build week.",
  },
  {
    q: "¿Y los créditos de v0?",
    a: "Cada asistente recibe USD$30 en créditos v0 para usar durante la build week (24 abril – 3 mayo).",
  },
];

export default function Home() {
  return (
    <div className="relative isolate flex min-h-screen flex-col bg-black text-white">
      {/* Top nav */}
      <header className="sticky top-0 z-50 border-b border-white/[0.06] bg-black/70 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-6">
          <div className="flex items-center gap-2">
            <div className="grid h-6 w-6 place-items-center rounded-sm bg-white text-black">
              <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="currentColor">
                <path d="M12 2L2 20h20L12 2z" />
              </svg>
            </div>
            <span className="font-mono text-[13px] tracking-tight">
              zero<span className="text-white/40">to</span>agent
              <span className="ml-2 rounded-full border border-white/10 px-2 py-0.5 text-[10px] uppercase tracking-[0.2em] text-white/60">
                Bogotá <span className="text-white/35">+</span> Lima
              </span>
            </span>
          </div>
          <nav className="hidden items-center gap-7 text-[13px] text-white/70 md:flex">
            <a href="#agenda" className="hover:text-white">Agenda</a>
            <a href="#premios" className="hover:text-white">Premios</a>
            <a href="#como-funciona" className="hover:text-white">Cómo funciona</a>
            <a href="#links" className="hover:text-white">Links</a>
            <a href="#faq" className="hover:text-white">FAQ</a>
            <a href="/deck" className="hover:text-white">Deck →</a>
          </nav>
          <a
            href="#registro"
            className="inline-flex h-8 items-center rounded-full bg-white px-3.5 text-[12.5px] font-medium text-black transition hover:bg-white/90"
          >
            Reservar cupo →
          </a>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-x-0 top-0 h-[600px] glow" aria-hidden />
        <div className="relative mx-auto max-w-6xl px-6 pt-24 pb-28 sm:pt-32 sm:pb-36">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 font-mono text-[11px] uppercase tracking-[0.18em] text-white/70">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            v0 Global Build Week · 24 abril – 3 mayo
          </div>

          <h1 className="mt-7 max-w-4xl text-[44px] font-semibold leading-[1.02] tracking-[-0.03em] sm:text-[72px] md:text-[88px]">
            Construye agentes con
            <br />
            el Agent Stack.
            <span className="text-white/45"> Bogotá + Lima.</span>
          </h1>

          <p className="mt-7 max-w-xl text-[17px] leading-7 text-white/65">
            Una mañana. Dos ciudades. Una build week.
            Bogotá y Lima sincronizan salas, kickoff y demo time —
            mismo huso horario, mismo Discord, una sola energía.
            Llega con una idea, sal con un agente desplegado.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <a
              href="#registro"
              className="inline-flex h-11 items-center rounded-full bg-white px-5 text-[14px] font-medium text-black transition hover:bg-white/90"
            >
              Reservar mi cupo
            </a>
            <a
              href="#agenda"
              className="inline-flex h-11 items-center rounded-full border border-white/15 px-5 text-[14px] font-medium text-white/85 transition hover:border-white/40 hover:text-white"
            >
              Ver agenda
            </a>
            <div className="ml-2 hidden items-center gap-3 font-mono text-[12px] text-white/50 sm:flex">
              <span>{EVENT_DATE}</span>
              <span className="h-1 w-1 rounded-full bg-white/30" />
              <span>Bogotá + Lima · UTC-5</span>
            </div>
          </div>

          {/* event card */}
          <div className="mt-16 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] sm:grid-cols-2">
            <CityCard
              flag="🇨🇴"
              city="Bogotá"
              country="Colombia"
              venue={VENUE_BOG}
              time={EVENT_TIME}
              luma="https://luma.com/zero-to-agent-bogota"
            />
            <CityCard
              flag="🇵🇪"
              city="Lima"
              country="Perú"
              venue={VENUE_LIM}
              time={EVENT_TIME}
              luma="https://luma.com/zero-to-agent-lima"
            />
          </div>
          <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-[11px] uppercase tracking-[0.2em] text-white/45">
            <span className="inline-flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              Mismo minuto · ambas salas arrancan al tiempo
            </span>
            <span className="text-white/30">·</span>
            <span>{VENUE_DETAIL}</span>
          </div>
        </div>

        {/* marquee */}
        <div className="relative border-y border-white/[0.06] bg-black">
          <div className="overflow-hidden py-5">
            <div className="marquee-track flex w-max gap-12 whitespace-nowrap font-mono text-[12px] uppercase tracking-[0.2em] text-white/40">
              {Array.from({ length: 2 }).map((_, i) => (
                <div key={i} className="flex gap-12">
                  <span>Powered by Vercel</span>
                  <span>·</span>
                  <span>v0</span>
                  <span>·</span>
                  <span>AI SDK</span>
                  <span>·</span>
                  <span>Google DeepMind</span>
                  <span>·</span>
                  <span>#ZeroToAgent</span>
                  <span>·</span>
                  <span>🇨🇴 Bogotá</span>
                  <span>+</span>
                  <span>🇵🇪 Lima</span>
                  <span>·</span>
                  <span>April 24 — May 3, 2026</span>
                  <span>·</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="border-b border-white/[0.06]">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-px bg-white/[0.06] sm:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="bg-black px-6 py-10">
              <div className="text-3xl font-semibold tracking-tight sm:text-4xl">
                {s.value}
              </div>
              <div className="mt-1 font-mono text-[11px] uppercase tracking-[0.2em] text-white/45">
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Tracks */}
      <section className="mx-auto max-w-6xl px-6 py-24 sm:py-32">
        <SectionHeader
          eyebrow="Qué construirás"
          title="Construye algo real. Lánzalo. Gana."
          sub="Los agentes ganadores no son los más bonitos — son los que de verdad usarías el lunes."
        />

        <div className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-3">
          {tracks.map((t) => (
            <div
              key={t.tag}
              className="group relative flex flex-col rounded-xl border border-white/10 bg-white/[0.02] p-6 transition hover:border-white/25 hover:bg-white/[0.04]"
            >
              <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/40">
                {t.tag}
              </span>
              <h3 className="mt-6 text-xl font-semibold tracking-tight">
                {t.title}
              </h3>
              <p className="mt-3 text-[15px] leading-6 text-white/60">
                {t.body}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Agenda */}
      <section
        id="agenda"
        className="border-y border-white/[0.06] bg-gradient-to-b from-white/[0.02] to-transparent"
      >
        <div className="mx-auto max-w-6xl px-6 py-24 sm:py-32">
          <SectionHeader
            eyebrow="Agenda · Sábado 2 de mayo"
            title="Una mañana. Cinco bloques. Cero relleno."
          />

          <div className="mt-14 overflow-hidden rounded-xl border border-white/10">
            {agenda.map((a, i) => (
              <div
                key={a.time}
                className={`grid grid-cols-[100px_1fr] gap-6 px-6 py-6 sm:grid-cols-[140px_1fr] sm:px-8 ${
                  i !== 0 ? "border-t border-white/[0.06]" : ""
                }`}
              >
                <div className="font-mono text-[12px] uppercase tracking-[0.18em] text-white/50">
                  {a.time}
                </div>
                <div>
                  <div className="text-[17px] font-medium tracking-tight">
                    {a.title}
                  </div>
                  <div className="mt-1 text-[14px] leading-6 text-white/55">
                    {a.body}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Cómo funciona */}
      <section id="como-funciona" className="mx-auto max-w-6xl px-6 py-24 sm:py-32">
        <SectionHeader
          eyebrow="Cómo funciona"
          title="De idea a agente, sin escala."
          sub="Cuatro pasos. La build week corre del 24 abril al 3 mayo — Bogotá entra el sábado 2."
        />

        <div className="mt-14 grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-white/10 bg-white/[0.06] sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s) => (
            <div key={s.n} className="bg-black p-7">
              <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/40">
                Paso {s.n}
              </div>
              <h3 className="mt-5 text-lg font-semibold tracking-tight">
                {s.t}
              </h3>
              <p className="mt-2 text-[14px] leading-6 text-white/55">
                {s.b}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Premios */}
      <section
        id="premios"
        className="border-y border-white/[0.06] bg-gradient-to-b from-transparent via-white/[0.02] to-transparent"
      >
        <div className="mx-auto max-w-6xl px-6 py-24 sm:py-32">
          <SectionHeader
            eyebrow="Premios globales"
            title="USD$6,000+ en premios."
            sub="Tu envío desde Bogotá o Lima compite con builders de 100+ ciudades. Vota la comunidad y el equipo de Vercel."
          />

          <div className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-3">
            {prizes.map((p, i) => (
              <div
                key={p.place}
                className={`relative flex flex-col rounded-xl border p-7 ${
                  i === 0
                    ? "border-white/30 bg-gradient-to-b from-white/[0.08] to-white/[0.02]"
                    : "border-white/10 bg-white/[0.02]"
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="text-5xl font-semibold tracking-tight">
                    {p.place}
                  </div>
                  {i === 0 && (
                    <span className="rounded-full bg-white px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-black">
                      Top
                    </span>
                  )}
                </div>
                <div className="mt-8 text-[17px] font-medium tracking-tight">
                  {p.credits}
                </div>
                <ul className="mt-3 space-y-2 text-[14px] text-white/60">
                  {p.extras.map((e) => (
                    <li key={e} className="flex gap-2">
                      <span className="mt-2 inline-block h-1 w-1 shrink-0 rounded-full bg-white/40" />
                      {e}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <p className="mt-10 max-w-2xl text-[14px] text-white/50">
            Criterios: utilidad del agente, ejecución técnica, innovación y experiencia de usuario.
            Hay un premio adicional <span className="text-white">Community Favorite</span> elegido por voto de la comunidad.
          </p>
        </div>
      </section>

      {/* Registro CTA */}
      <section id="registro" className="mx-auto max-w-6xl px-6 py-24 sm:py-32">
        <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-white/[0.06] to-white/[0.02] px-8 py-16 sm:px-14 sm:py-20">
          <div className="absolute -right-20 -top-20 h-80 w-80 rounded-full bg-white/[0.06] blur-3xl" aria-hidden />
          <div className="relative">
            <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-white/55">
              Cupo gratis · Cupos limitados
            </div>
            <h2 className="mt-5 max-w-2xl text-3xl font-semibold tracking-[-0.02em] sm:text-5xl">
              Llega con una idea.
              <br />
              <span className="text-white/55">Sal con un agente.</span>
            </h2>
            <p className="mt-5 max-w-lg text-[15px] leading-7 text-white/60">
              {EVENT_DATE} · {EVENT_TIME}. Elige tu ciudad — Bogotá o Lima.
              Confirmación y dirección exacta por correo 48h antes.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <a
                href="https://luma.com/zero-to-agent-bogota"
                className="inline-flex h-11 items-center rounded-full bg-white px-5 text-[14px] font-medium text-black transition hover:bg-white/90"
              >
                🇨🇴 Cupo en Bogotá →
              </a>
              <a
                href="https://luma.com/zero-to-agent-lima"
                className="inline-flex h-11 items-center rounded-full bg-white px-5 text-[14px] font-medium text-black transition hover:bg-white/90"
              >
                🇵🇪 Cupo en Lima →
              </a>
              <a
                href="https://community.vercel.com/host/zero-to-agent-2026"
                className="inline-flex h-11 items-center rounded-full border border-white/15 px-5 text-[14px] font-medium text-white/85 transition hover:border-white/40 hover:text-white"
              >
                ¿Quieres hostear en otra ciudad?
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Links del día (QR) */}
      <section id="links" className="border-t border-white/[0.06]">
        <div className="mx-auto max-w-6xl px-6 py-24 sm:py-32">
          <SectionHeader
            eyebrow="Links del día · Escanea desde tu celular"
            title="Reclama créditos. Sube tu envío. Únete a la comunidad."
            sub="Todo lo que vas a abrir hoy. Tenlo a mano desde el inicio del evento — incluido un referral de respaldo por si el link de créditos falla."
          />

          <div className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            <HomeQRCard
              label="Créditos · USD$30 en v0"
              title="Reclama tu link"
              body="Loguéate con tu cuenta de Vercel y se aplican automáticamente. Vigente toda la build week."
              url={CREDITS_URL}
              display="zerotoagent.dev/event/YyN_bPJtGKo9nmi8"
            />
            <HomeQRCard
              label="Backup · Si el link de créditos falla"
              title="Referral de v0"
              body="Si tienes problemas técnicos al reclamar los USD$30, usa este referral de respaldo. Avisa al host para que lo registremos."
              url={CREDITS_FALLBACK_URL}
              display="v0.app/ref/SYU0JU"
            />
            <HomeQRCard
              label="Submissions · Vercel Community"
              title="Sube tu envío"
              body="Hub global del hackathon. Una submission por persona, deploy en Vercel obligatorio. Cierra el 3 de mayo."
              url={SUBMISSIONS_URL}
              display="community.vercel.com/hackathons/zero-to-agent"
            />
            <HomeQRCard
              label="Comunidad · WhatsApp"
              title="Únete a Crafters"
              body="Comunidad de builders de la región. Pregunta, comparte tu demo y mantente al tanto del próximo evento."
              url={COMMUNITY_URL}
              display="crafters.chat"
            />
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="border-t border-white/[0.06]">
        <div className="mx-auto max-w-6xl px-6 py-24 sm:py-32">
          <SectionHeader eyebrow="FAQ" title="Lo que la gente pregunta." />

          <div className="mt-14 grid gap-px overflow-hidden rounded-xl border border-white/10 bg-white/[0.06] md:grid-cols-2">
            {faq.map((f) => (
              <div key={f.q} className="bg-black p-7">
                <h3 className="text-[16px] font-semibold tracking-tight">
                  {f.q}
                </h3>
                <p className="mt-3 text-[14px] leading-6 text-white/60">
                  {f.a}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/[0.06]">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 py-10 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <div className="grid h-6 w-6 place-items-center rounded-sm bg-white text-black">
              <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="currentColor">
                <path d="M12 2L2 20h20L12 2z" />
              </svg>
            </div>
            <span className="font-mono text-[12px] tracking-tight text-white/55">
              Zero to Agent · Bogotá + Lima · 2026
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-6 font-mono text-[12px] text-white/50">
            <a href="#" className="hover:text-white">Code of Conduct</a>
            <a href="https://vercel.com" className="hover:text-white">Vercel</a>
            <a href="https://v0.dev" className="hover:text-white">v0</a>
            <a href="#registro" className="hover:text-white">Registro</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

function CityCard({
  flag,
  city,
  country,
  venue,
  time,
  luma,
}: {
  flag: string;
  city: string;
  country: string;
  venue: string;
  time: string;
  luma: string;
}) {
  return (
    <div className="bg-black p-7">
      <div className="flex items-baseline justify-between">
        <div>
          <div className="font-mono text-[10.5px] uppercase tracking-[0.22em] text-white/45">
            {country}
          </div>
          <div className="mt-2 flex items-baseline gap-2 text-[28px] font-semibold tracking-[-0.02em]">
            <span className="text-[24px]">{flag}</span>
            <span>{city}</span>
          </div>
        </div>
        <a
          href={luma}
          className="inline-flex h-8 items-center rounded-full bg-white px-3 text-[12px] font-medium text-black transition hover:bg-white/90"
        >
          Cupo →
        </a>
      </div>
      <dl className="mt-6 grid grid-cols-2 gap-y-3 font-mono text-[12px] text-white/55">
        <dt className="uppercase tracking-[0.18em] text-white/40">Sala</dt>
        <dd className="text-right text-white/85">{venue}</dd>
        <dt className="uppercase tracking-[0.18em] text-white/40">Hora</dt>
        <dd className="text-right text-white/85">{time}</dd>
      </dl>
    </div>
  );
}

function Field({
  label,
  value,
  subvalue,
  mono,
}: {
  label: string;
  value: string;
  subvalue?: string;
  mono?: boolean;
}) {
  return (
    <div className="bg-black px-6 py-6">
      <div className="font-mono text-[10.5px] uppercase tracking-[0.22em] text-white/45">
        {label}
      </div>
      <div className={`mt-2 text-[16px] tracking-tight ${mono ? "" : ""}`}>
        {value}
      </div>
      {subvalue && (
        <div className="mt-1 text-[13px] text-white/45">{subvalue}</div>
      )}
    </div>
  );
}

function HomeQRCard({
  label,
  title,
  body,
  url,
  display,
}: {
  label: string;
  title: string;
  body: string;
  url: string;
  display: string;
}) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noreferrer"
      className="group flex flex-col gap-6 rounded-2xl border border-white/10 bg-white/[0.02] p-7 transition hover:border-white/30 hover:bg-white/[0.04] sm:flex-row sm:items-center sm:gap-7"
    >
      <div className="shrink-0 self-center rounded-xl bg-white p-3 sm:self-start">
        <QRCodeSVG
          value={url}
          size={160}
          level="M"
          marginSize={0}
          bgColor="#ffffff"
          fgColor="#000000"
        />
      </div>
      <div className="min-w-0 flex-1">
        <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-white/55">
          {label}
        </div>
        <div className="mt-3 text-[22px] font-semibold tracking-tight">
          {title}
        </div>
        <p className="mt-3 text-[14px] leading-6 text-white/60">{body}</p>
        <div className="mt-4 break-all font-mono text-[12px] text-white/55 group-hover:text-white/80">
          {display}
        </div>
      </div>
    </a>
  );
}

function SectionHeader({
  eyebrow,
  title,
  sub,
}: {
  eyebrow: string;
  title: string;
  sub?: string;
}) {
  return (
    <div className="max-w-3xl">
      <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-white/50">
        {eyebrow}
      </div>
      <h2 className="mt-5 text-3xl font-semibold tracking-[-0.025em] sm:text-5xl">
        {title}
      </h2>
      {sub && (
        <p className="mt-5 max-w-2xl text-[16px] leading-7 text-white/60">
          {sub}
        </p>
      )}
    </div>
  );
}
