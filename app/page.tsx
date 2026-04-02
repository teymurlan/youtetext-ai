const howItWorks = [
  {
    step: "01",
    title: "Вставьте ссылку YouTube",
    text: "AI понимает структуру ролика, основные тезисы, тональность и контекст за секунды."
  },
  {
    step: "02",
    title: "Настройте голос бренда",
    text: "Выберите стиль: concise, editorial или conversion-first. Итог выглядит как работа контент-команды."
  },
  {
    step: "03",
    title: "Получите контент-пакет",
    text: "Готовый summary, Telegram-пост и Shorts-идеи с форматированием, которое сразу можно публиковать."
  }
];

const outcomes = [
  "Короткий executive summary для команды",
  "Telegram post с сильным хук-открытием",
  "5+ Shorts идей с заголовками и углами подачи",
  "История недавних видео и повторное использование",
  "Единый стандарт качества для контента"
];

const plans = [
  { name: "Free", price: "$0", note: "Для личного теста", cta: "Начать бесплатно" },
  { name: "Pro", price: "$24", note: "Для creators и small teams", cta: "Перейти на Pro", featured: true },
  { name: "Business", price: "$99", note: "Для контент-команд", cta: "Запросить демо" }
];

const recentVideos = [
  "How to build a personal brand in 2026",
  "Cold outreach that gets replies",
  "Product storytelling for SaaS founders"
];

export default function HomePage() {
  return (
    <main className="min-h-screen bg-hero-radial text-pearl">
      <div className="pointer-events-none fixed inset-0 -z-10">
        <div className="absolute left-[-10rem] top-[-8rem] h-[28rem] w-[28rem] rounded-full bg-glacier/20 blur-[130px]" />
        <div className="absolute right-[-8rem] top-[20rem] h-[24rem] w-[24rem] rounded-full bg-aura/25 blur-[130px]" />
      </div>

      <section className="mx-auto grid max-w-7xl gap-8 px-6 pb-16 pt-10 md:px-10 lg:grid-cols-[1.2fr_0.8fr] lg:pt-16">
        <div className="rounded-[2.2rem] border border-white/10 bg-white/[0.03] p-8 shadow-panel backdrop-blur-sm md:p-12">
          <p className="inline-flex rounded-full border border-white/15 bg-white/5 px-4 py-1 text-xs tracking-[0.22em] text-white/70">
            YOUTEXT AI · PREMIUM CONTENT ENGINE
          </p>
          <h1 className="mt-8 text-4xl font-semibold leading-[1.04] text-white md:text-6xl lg:text-7xl">
            Преврати YouTube-видео в готовый контент за минуту.
          </h1>
          <p className="mt-6 max-w-xl text-base text-white/70 md:text-lg">
            Сильный summary, Telegram post и Shorts ideas в едином бренд-стиле — без хаоса, ручной рутины и потери качества.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <button className="rounded-2xl border border-white/20 bg-white px-7 py-3 text-sm font-semibold text-ink transition hover:scale-[1.02] hover:shadow-halo">
              Try YouText AI
            </button>
            <button className="rounded-2xl border border-white/20 bg-white/5 px-7 py-3 text-sm font-semibold text-white transition hover:bg-white/10">
              Watch 90-sec demo
            </button>
          </div>
          <div className="mt-12 grid gap-4 text-sm text-white/60 sm:grid-cols-3">
            <div>
              <p className="text-2xl font-semibold text-white">70%</p>
              faster content ops
            </div>
            <div>
              <p className="text-2xl font-semibold text-white">4.9/5</p>
              creator satisfaction
            </div>
            <div>
              <p className="text-2xl font-semibold text-white">12k+</p>
              videos processed
            </div>
          </div>
        </div>

        <article className="relative overflow-hidden rounded-[2.2rem] border border-white/15 bg-gradient-to-b from-white/10 to-white/[0.02] p-6 shadow-panel backdrop-blur-sm">
          <div className="mb-6 flex items-center justify-between">
            <span className="rounded-full bg-white/10 px-3 py-1 text-xs">Live result preview</span>
            <span className="text-xs text-white/60">~58 sec</span>
          </div>
          <div className="space-y-4">
            <div className="rounded-2xl border border-white/10 bg-[#101622] p-4">
              <p className="mb-2 text-xs uppercase tracking-[0.16em] text-white/45">Summary</p>
              <p className="text-sm text-white/80">Видео о стратегии роста: выделить 1 ICP, контент-систему и цикличный workflow вместо хаотичных публикаций.</p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-[#101622] p-4">
              <p className="mb-2 text-xs uppercase tracking-[0.16em] text-white/45">Telegram Post</p>
              <p className="text-sm text-white/80">Большинство не проигрывают из-за таланта. Они проигрывают из-за отсутствия системы…</p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-[#101622] p-4">
              <p className="mb-2 text-xs uppercase tracking-[0.16em] text-white/45">Shorts Ideas</p>
              <ul className="list-disc space-y-1 pl-5 text-sm text-white/80">
                <li>Почему 90% контента не конвертирует</li>
                <li>3 сигнала, что у вас сломан workflow</li>
                <li>Формула viral hooks для B2B</li>
              </ul>
            </div>
          </div>
        </article>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-10 md:px-10">
        <div className="grid gap-5 lg:grid-cols-[1fr_1.25fr]">
          <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-8">
            <p className="text-xs uppercase tracking-[0.2em] text-white/50">Как это работает</p>
            <h2 className="mt-3 text-3xl font-semibold leading-tight">Сложный процесс упакован в 3 шага</h2>
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            {howItWorks.map((item) => (
              <article key={item.step} className="rounded-3xl border border-white/10 bg-white/[0.02] p-6 transition hover:-translate-y-1 hover:border-white/20">
                <p className="text-sm text-glacier">{item.step}</p>
                <h3 className="mt-3 text-lg font-semibold">{item.title}</h3>
                <p className="mt-3 text-sm text-white/65">{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-10 md:px-10">
        <div className="grid gap-5 lg:grid-cols-[1.15fr_0.85fr]">
          <article className="rounded-3xl border border-white/10 bg-white/[0.025] p-8">
            <p className="text-xs uppercase tracking-[0.2em] text-white/50">Что вы получаете</p>
            <h2 className="mt-3 text-3xl font-semibold">Content OS для YouTube-направления</h2>
            <ul className="mt-6 grid gap-3 text-sm text-white/75 sm:grid-cols-2">
              {outcomes.map((item) => (
                <li key={item} className="rounded-xl border border-white/10 bg-black/20 px-4 py-3">
                  {item}
                </li>
              ))}
            </ul>
          </article>

          <article className="rounded-3xl border border-white/10 bg-white/[0.025] p-8">
            <p className="text-xs uppercase tracking-[0.2em] text-white/50">История / recent videos</p>
            <div className="mt-5 space-y-3">
              {recentVideos.map((video) => (
                <div key={video} className="rounded-2xl border border-white/10 bg-black/25 px-4 py-3 text-sm text-white/80">
                  {video}
                </div>
              ))}
            </div>
            <button className="mt-6 w-full rounded-2xl border border-white/15 bg-white/5 py-3 text-sm font-medium transition hover:bg-white/10">
              Open workspace
            </button>
          </article>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-10 md:px-10">
        <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-8">
          <p className="text-xs uppercase tracking-[0.2em] text-white/50">Тарифы</p>
          <div className="mt-6 grid gap-5 md:grid-cols-3">
            {plans.map((plan) => (
              <article
                key={plan.name}
                className={`rounded-3xl border p-6 ${plan.featured ? "border-white/35 bg-white/10" : "border-white/10 bg-black/20"}`}
              >
                <h3 className="text-xl font-semibold">{plan.name}</h3>
                <p className="mt-3 text-3xl font-semibold">{plan.price}</p>
                <p className="mt-1 text-sm text-white/60">{plan.note}</p>
                <button className="mt-6 w-full rounded-2xl border border-white/20 bg-white/5 py-3 text-sm font-semibold transition hover:bg-white/10">
                  {plan.cta}
                </button>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-16 pt-10 md:px-10">
        <div className="rounded-[2.5rem] border border-white/15 bg-gradient-to-r from-white/10 via-white/5 to-white/10 p-10 text-center">
          <p className="text-xs uppercase tracking-[0.22em] text-white/55">Final CTA</p>
          <h2 className="mx-auto mt-4 max-w-3xl text-3xl font-semibold md:text-5xl">Запустите премиум-контент pipeline за 1 минуту</h2>
          <p className="mx-auto mt-4 max-w-2xl text-white/70">YouText AI превращает каждое видео в контент-актив, который работает в Telegram, Shorts и ваших внутренних процессах.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <button className="rounded-2xl border border-white/20 bg-white px-7 py-3 text-sm font-semibold text-ink">Start Free</button>
            <button className="rounded-2xl border border-white/20 bg-white/5 px-7 py-3 text-sm font-semibold text-white">Contact Sales</button>
          </div>
        </div>
      </section>
    </main>
  );
}
