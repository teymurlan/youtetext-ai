import { PrimaryButton, SecondaryButton } from "@/components/pill-button";
import { SectionTitle } from "@/components/section-title";
import { SiteShell } from "@/components/site-shell";

const steps = [
  {
    title: "Вставьте YouTube-ссылку",
    description: "YouText AI за секунды извлекает структуру, тезисы и сигналы, важные для контент-задач."
  },
  {
    title: "Выберите тон и формат",
    description: "Редакционный стиль, продающий стиль или спокойный экспертный тон — в одном клике."
  },
  {
    title: "Заберите контент-пакет",
    description: "Summary, Telegram post и Shorts ideas сразу готовы к публикации или работе в команде."
  }
];

const plans = [
  { name: "Free", price: "$0", desc: "Старт и тест" },
  { name: "Pro", price: "$29", desc: "Для создателей и small teams", featured: true },
  { name: "Business", price: "$119", desc: "Для growth и media-команд" }
];

export default function HomePage() {
  return (
    <SiteShell>
      <section className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
        <div className="rounded-[2rem] border border-white/15 bg-white/[0.045] p-7 shadow-card backdrop-blur md:p-12">
          <p className="inline-flex rounded-full border border-white/15 bg-black/20 px-4 py-1 text-xs tracking-[0.22em] text-white/70">
            YOUTEXT AI · PREMIUM WORKFLOW
          </p>
          <h1 className="mt-7 max-w-4xl text-4xl font-semibold leading-[1.03] md:text-6xl lg:text-7xl">
            Преврати YouTube-видео в готовый контент за минуту
          </h1>
          <p className="mt-6 max-w-2xl text-base text-white/70 md:text-lg">
            Современный продукт для summary, Telegram post и Shorts ideas — чтобы контент-команда работала быстрее и стабильнее.
          </p>

          <div className="mt-9 flex flex-wrap gap-3">
            <PrimaryButton>Start free</PrimaryButton>
            <SecondaryButton>Watch demo</SecondaryButton>
          </div>

          <div className="mt-10 grid gap-3 text-sm text-white/60 sm:grid-cols-3">
            <div className="rounded-2xl border border-white/10 bg-black/20 px-4 py-4">
              <p className="text-2xl font-semibold text-white">12k+</p>
              processed videos
            </div>
            <div className="rounded-2xl border border-white/10 bg-black/20 px-4 py-4">
              <p className="text-2xl font-semibold text-white">70%</p>
              faster content cycle
            </div>
            <div className="rounded-2xl border border-white/10 bg-black/20 px-4 py-4">
              <p className="text-2xl font-semibold text-white">4.9/5</p>
              user rating
            </div>
          </div>
        </div>

        <aside className="animate-float rounded-[2rem] border border-white/15 bg-gradient-to-b from-white/10 to-white/[0.03] p-5 shadow-card md:p-6">
          <div className="mb-5 flex items-center justify-between text-xs text-white/65">
            <span className="rounded-full border border-white/15 bg-white/10 px-3 py-1">Live analysis preview</span>
            <span>~54 sec</span>
          </div>
          <div className="space-y-3">
            <article className="rounded-2xl border border-white/10 bg-[#0d1322] p-4">
              <p className="mb-1 text-xs uppercase tracking-[0.16em] text-haze">Summary</p>
              <p className="text-sm text-white/80">Фокус на узком ICP, единый контент-loop и система переупаковки вместо случайных публикаций.</p>
            </article>
            <article className="rounded-2xl border border-white/10 bg-[#0d1322] p-4">
              <p className="mb-1 text-xs uppercase tracking-[0.16em] text-iris">Telegram post</p>
              <p className="text-sm text-white/80">Вы не проигрываете из-за качества мысли. Вы проигрываете из-за отсутствия repeatable-процесса.</p>
            </article>
            <article className="rounded-2xl border border-white/10 bg-[#0d1322] p-4">
              <p className="mb-1 text-xs uppercase tracking-[0.16em] text-mint">Shorts ideas</p>
              <ul className="list-disc space-y-1 pl-5 text-sm text-white/80">
                <li>3 причины, почему контент не конвертит</li>
                <li>Формула hooks для B2B Shorts</li>
                <li>Как ускорить production без потери качества</li>
              </ul>
            </article>
          </div>
        </aside>
      </section>

      <section className="mt-14 grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-8">
          <SectionTitle
            label="How it works"
            title="Три шага от видео к контент-машине"
            description="Без перегруженного интерфейса — только последовательный flow, который понимает любой член команды."
          />
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {steps.map((step, index) => (
            <article key={step.title} className="rounded-3xl border border-white/10 bg-white/[0.02] p-6">
              <p className="text-sm font-medium text-haze">0{index + 1}</p>
              <h3 className="mt-3 text-lg font-semibold">{step.title}</h3>
              <p className="mt-2 text-sm text-white/65">{step.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="mt-14 grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
        <article className="rounded-3xl border border-white/10 bg-white/[0.03] p-8">
          <SectionTitle
            label="What you get"
            title="Результат, который приятно отправлять команде"
            description="Каждый output уже оформлен как production-ready контент: логика, тон, структура и CTA внутри."
          />
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            {[
              "Executive summary для команды",
              "Telegram post с сильным открытием",
              "5+ идей для Shorts",
              "История последних анализов",
              "Единый quality standard"
            ].map((point) => (
              <div key={point} className="rounded-2xl border border-white/10 bg-black/20 px-4 py-3 text-sm text-white/80">
                {point}
              </div>
            ))}
          </div>
        </article>

        <article className="rounded-3xl border border-white/10 bg-white/[0.03] p-8">
          <SectionTitle label="Recent videos" title="История и повторное использование" />
          <div className="mt-5 space-y-3">
            {[
              "How to build creator systems in 2026",
              "Distribution strategy for short-form content",
              "Turn one long video into 12 assets"
            ].map((item) => (
              <div key={item} className="rounded-2xl border border-white/10 bg-black/20 px-4 py-3 text-sm text-white/80">
                {item}
              </div>
            ))}
          </div>
          <SecondaryButton className="mt-6 w-full">Open workspace</SecondaryButton>
        </article>
      </section>

      <section className="mt-14 rounded-3xl border border-white/10 bg-white/[0.035] p-8">
        <SectionTitle label="Pricing" title="Free · Pro · Business" description="Современные тарифы для индивидуальных создателей и команд." />
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {plans.map((plan) => (
            <article
              key={plan.name}
              className={`rounded-3xl border p-6 ${plan.featured ? "border-white/30 bg-white/10" : "border-white/10 bg-black/20"}`}
            >
              <h3 className="text-xl font-semibold">{plan.name}</h3>
              <p className="mt-2 text-3xl font-semibold">{plan.price}</p>
              <p className="mt-1 text-sm text-white/60">{plan.desc}</p>
              <PrimaryButton className="mt-6 w-full">Choose {plan.name}</PrimaryButton>
            </article>
          ))}
        </div>
      </section>

      <section className="mt-14 rounded-[2rem] border border-white/15 bg-gradient-to-r from-white/10 via-white/5 to-white/10 p-8 text-center md:p-12">
        <p className="text-xs uppercase tracking-[0.24em] text-white/60">Final CTA</p>
        <h2 className="mx-auto mt-4 max-w-3xl text-3xl font-semibold leading-tight md:text-5xl">
          Создайте премиум-контент pipeline за 1 минуту
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-white/70">
          YouText AI превращает каждое видео в актив для Telegram, Shorts и внутренних knowledge-процессов.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <PrimaryButton>Start free now</PrimaryButton>
          <SecondaryButton>Book demo</SecondaryButton>
        </div>
      </section>
    </SiteShell>
  );
}
