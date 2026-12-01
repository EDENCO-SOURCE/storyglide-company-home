// Adapted from React Bits "LogoLoop": an endless logo strip with a pause control.
import { Pause, Play } from "lucide-react";
import { useState } from "react";

export function LogoLoop({ logos }: { logos: Array<{ url: string; name: string }> }) {
  const [paused, setPaused] = useState(false);
  const row = [...logos, ...logos];
  return (
    <div className="relative">
      <div className="overflow-hidden border-y border-border py-8">
        <ul
          className="animate-marquee flex w-max items-center gap-16 hover:[animation-play-state:paused]"
          style={paused ? { animationPlayState: "paused" } : undefined}
        >
          {row.map((l, i) => (
            <li key={i} aria-hidden={i >= logos.length} className="flex h-16 w-36 shrink-0 items-center justify-center">
              <img src={l.url} alt={i < logos.length ? l.name : ""} loading="lazy" className="max-h-16 max-w-36 object-contain mix-blend-multiply grayscale transition duration-500 hover:grayscale-0" />
            </li>
          ))}
        </ul>
      </div>
      <button
        type="button"
        onClick={() => setPaused((p) => !p)}
        className="absolute -top-10 right-0 inline-flex items-center gap-2 eyebrow text-muted-foreground hover:text-foreground"
      >
        {paused ? <Play className="size-3" /> : <Pause className="size-3" />}
        {paused ? "Play" : "Pause"}
      </button>
    </div>
  );
}
