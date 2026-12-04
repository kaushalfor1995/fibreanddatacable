import { useId, useState, type PointerEvent } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

export function BeforeAfterComparison() {
  const [position, setPosition] = useState(50);
  const helpId = useId();

  function updateFromPointer(event: PointerEvent<HTMLDivElement>) {
    const bounds = event.currentTarget.getBoundingClientRect();
    setPosition(Math.max(0, Math.min(100, Math.round(((event.clientX - bounds.left) / bounds.width) * 100))));
  }

  return (
    <figure className="mx-auto max-w-2xl">
      <div className="relative isolate aspect-[3/4] overflow-hidden rounded-3xl bg-slate-200 focus-within:ring-4 focus-within:ring-blue-500 focus-within:ring-offset-4">
        <img src="/job-photos/nbn-backup-after.webp" alt="After: backup power unit installed beneath the indoor NBN connection box" width="1152" height="1536" loading="lazy" draggable={false} className="absolute inset-0 h-full w-full object-contain" />
        <div className="pointer-events-none absolute inset-0" style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}>
          <img src="/job-photos/nbn-backup-before.webp" alt="Before: existing indoor NBN connection box without the backup power unit" width="1152" height="1536" loading="lazy" draggable={false} className="h-full w-full object-contain" />
        </div>
        <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 w-1 -translate-x-1/2 bg-white shadow-lg" style={{ left: `${position}%` }}>
          <span className="absolute left-1/2 top-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white text-slate-900 shadow-lg">
            <ChevronLeft className="h-6 w-6" /><ChevronRight className="h-6 w-6" />
          </span>
        </div>
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-5 flex justify-between gap-4 px-5">
          <span className="rounded-full bg-slate-950/80 px-4 py-2 text-sm font-bold uppercase tracking-wide text-white">Before</span>
          <span className="rounded-full bg-slate-950/80 px-4 py-2 text-sm font-bold uppercase tracking-wide text-white">After</span>
        </div>
        <div
          role="slider"
          tabIndex={0}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={position}
          aria-label="Compare NBN installation before and after"
          aria-describedby={helpId}
          aria-valuetext={`${position}% before, ${100 - position}% after`}
          className="absolute inset-0 z-10 cursor-ew-resize select-none outline-none"
          style={{ touchAction: "pan-y" }}
          onPointerDown={(event) => {
            if (event.button !== 0) return;
            event.currentTarget.focus({ preventScroll: true });
            event.currentTarget.setPointerCapture(event.pointerId);
            updateFromPointer(event);
          }}
          onPointerMove={(event) => {
            if (event.currentTarget.hasPointerCapture(event.pointerId)) updateFromPointer(event);
          }}
          onPointerUp={(event) => {
            if (event.currentTarget.hasPointerCapture(event.pointerId)) {
              updateFromPointer(event);
              event.currentTarget.releasePointerCapture(event.pointerId);
            }
          }}
          onKeyDown={(event) => {
            const step = event.shiftKey ? 10 : 1;
            if (["ArrowLeft", "ArrowDown", "ArrowRight", "ArrowUp", "Home", "End"].includes(event.key)) {
              event.preventDefault();
              setPosition((value) => event.key === "Home" ? 0 : event.key === "End" ? 100 : Math.max(0, Math.min(100, value + (["ArrowLeft", "ArrowDown"].includes(event.key) ? -step : step))));
            }
          }}
        />
      </div>
      <figcaption className="mt-5 text-center">
        <p className="font-semibold text-slate-900">NBN backup power installation</p>
        <p id={helpId} className="mt-2 text-sm text-slate-600">Drag the slider to compare before and after. You can also use the arrow keys.</p>
        <p className="mt-3 flex justify-center gap-5 text-sm font-medium text-blue-700">
          <a href="/job-photos/nbn-backup-before.webp" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">View before photo</a>
          <a href="/job-photos/nbn-backup-after.webp" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">View after photo</a>
        </p>
      </figcaption>
    </figure>
  );
}
