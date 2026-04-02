import type { ButtonHTMLAttributes } from "react";

const base =
  "rounded-2xl border px-6 py-3 text-sm font-semibold transition duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-haze/60";

export function PrimaryButton(props: ButtonHTMLAttributes<HTMLButtonElement>) {
  return <button {...props} className={`${base} border-white/20 bg-white text-obsidian hover:shadow-glow ${props.className ?? ""}`} />;
}

export function SecondaryButton(props: ButtonHTMLAttributes<HTMLButtonElement>) {
  return <button {...props} className={`${base} border-white/20 bg-white/5 text-white hover:bg-white/10 ${props.className ?? ""}`} />;
}
