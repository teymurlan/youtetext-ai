import type { ReactNode } from "react";

export function SiteShell({ children }: { children: ReactNode }) {
  return (
    <main className="min-h-screen bg-brand-depth text-moon">
      <div className="premium-grid pointer-events-none fixed inset-0 opacity-40" aria-hidden="true" />
      <div className="pointer-events-none fixed inset-0" aria-hidden="true">
        <div className="absolute -left-28 top-[-5rem] h-80 w-80 rounded-full bg-haze/20 blur-3xl" />
        <div className="absolute -right-20 top-60 h-72 w-72 rounded-full bg-iris/20 blur-3xl" />
        <div className="absolute bottom-[-7rem] left-1/3 h-80 w-80 rounded-full bg-mint/10 blur-3xl" />
      </div>
      <div className="relative z-10 mx-auto max-w-7xl px-5 pb-16 pt-6 md:px-10 md:pt-10">{children}</div>
    </main>
  );
}
