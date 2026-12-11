import { MapPin } from "lucide-react";
import { useMood, useSanJoseTime, describe } from "@/lib/mood";

const OPTS = [["sunny", "Sun"], ["rain", "Rain"], ["fog", "Fog"], ["cold", "Cold"]];

export default function WeatherCard() {
  const { weather, status, override, setOverride, festive, look, mood } = useMood();
  const time = useSanJoseTime();
  const live = override === null && !festive;
  return (
    <div data-testid="weather-status-pill" className="w-full max-w-md rounded-2xl border hair bg-[var(--bg)]/70 p-4 backdrop-blur-md" style={{ backgroundColor: "color-mix(in srgb, var(--bg) 75%, transparent)" }}>
      <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
        <span className="flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.14em]">
          <span className={`h-2 w-2 rounded-full ${status === "live" ? "bg-[#4CAF7A] animate-pulse" : "bg-[var(--muted)]"}`} />
          <MapPin size={12} /> Mithi's weather · San Jose, CA
        </span>
        <span data-testid="local-time" className="font-mono text-[11px] uppercase tracking-[0.1em] text-[var(--muted)]">{time} · Pacific</span>
      </div>
      <button data-testid="weather-preview-live" disabled={festive} onClick={() => setOverride(null)}
        className={`float-right ml-3 mt-3 rounded-full border px-3 py-1 font-mono text-[11px] uppercase tracking-[0.1em] transition-colors duration-200 disabled:opacity-40 ${live ? "border-[var(--ink)] bg-[var(--ink)] text-[var(--bg)]" : "hair hover:border-[var(--pink)]"}`}>
        Live
      </button>
      <p data-testid="weather-readout" className="mt-3 font-display text-2xl font-medium leading-tight">
        {weather ? `${weather.tempF}°F, ${describe(weather.code)}` : status === "loading" ? "checking the sky…" : "weather's napping"}
        {!live && <span className="ml-2 align-middle font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--pink-ink)]">preview: {look.label}</span>}
      </p>
      <p data-testid="mood-line" className="mt-1 text-sm text-[var(--muted)]">
        Caramel is wearing <b className="text-[var(--ink)]">{look.outfit}</b>, and I'm sipping <b className="text-[var(--ink)]">{look.drinkName}</b>.
      </p>
      <div className="mt-4 flex flex-wrap items-center gap-2">
        <span className="label mr-1">Try different weathers</span>
        {OPTS.map(([v, l]) => {
          const on = !festive && override === v;
          return (
            <button key={l} data-testid={`weather-preview-${l.toLowerCase()}`} disabled={festive} onClick={() => setOverride(v)}
              className={`rounded-full border px-3 py-1 font-mono text-[11px] uppercase tracking-[0.1em] transition-colors duration-200 disabled:opacity-40 ${on ? "border-[var(--ink)] bg-[var(--ink)] text-[var(--bg)]" : "hair hover:border-[var(--pink)]"}`}>
              {l}
            </button>
          );
        })}
      </div>
      {festive && mood === "festive" && <p className="mt-2 font-cute text-lg text-[var(--pink-ink)]">festive mode is on — cocoa for everyone!</p>}
    </div>
  );
}
