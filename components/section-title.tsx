export function SectionTitle({ label, title, description }: { label: string; title: string; description?: string }) {
  return (
    <div className="space-y-3">
      <p className="text-xs uppercase tracking-[0.24em] text-white/50">{label}</p>
      <h2 className="text-3xl font-semibold leading-tight md:text-4xl">{title}</h2>
      {description ? <p className="max-w-2xl text-sm text-white/65 md:text-base">{description}</p> : null}
    </div>
  );
}
