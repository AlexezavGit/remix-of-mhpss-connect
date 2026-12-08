import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";

/**
 * CylinderDial — the global menu as a heavy physical drum.
 *
 * Geometry is derived from the viewport: the drum's radius is ~1.7x the
 * screen width, so items travel past the screen edge and the ring reads as
 * much wider than the viewport. Releasing a drag keeps the drum spinning
 * with inertia, then an underdamped spring brings it to the nearest item
 * with a light backward feed. The tick band slides through the same
 * transmission as the labels (background-position driven by the angle).
 */
export interface DialItem { id: string; label: string; }

const DRAG_GAIN = 0.42;   // deg per px, same as the reference drum
const FRICTION = 6.44;    // 1/s — inertia velocity decays as exp(-FRICTION * t)
const SPRING_K = 170;     // settle stiffness
const SPRING_C = 15;      // settle damping — underdamped, so it feeds back a little

type Mode = "idle" | "drag" | "inertia" | "settle";

const CylinderDial = ({
  items,
  activeIndex,
  onSelect,
}: {
  items: DialItem[];
  activeIndex: number;
  onSelect: (i: number, tapped?: boolean) => void;
}) => {
  const n = items.length;
  const reducedMotion = useReducedMotion();

  const [width, setWidth] = useState(() => (typeof window !== "undefined" ? window.innerWidth : 1280));
  useEffect(() => {
    const on = () => setWidth(window.innerWidth);
    window.addEventListener("resize", on);
    return () => window.removeEventListener("resize", on);
  }, []);

  // The drum is deliberately wider than the screen: spacing is a fraction of
  // the viewport, so the radius (and therefore the diameter) grows with it.
  const wide = width >= 768;
  const per = wide ? 15 : 28;
  const RADIUS = (width * (wide ? 0.46 : 0.68)) / ((per * Math.PI) / 180);
  const PX_PER_DEG = (RADIUS * Math.PI) / 180;

  const rotRef = useRef(-Math.max(0, activeIndex) * per);
  const velRef = useRef(0);
  const targetRef = useRef(rotRef.current);
  const modeRef = useRef<Mode>("idle");
  const rafRef = useRef(0);
  const activeRef = useRef(activeIndex);
  useEffect(() => { activeRef.current = activeIndex; }, [activeIndex]);
  const [rot, setRot] = useState(rotRef.current);

  const stop = () => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    rafRef.current = 0;
  };
  useEffect(() => () => stop(), []);

  const indexOf = (r: number) => {
    let i = Math.round(-r / per) % n;
    if (i < 0) i += n;
    return i;
  };

  /** Unwrapped angle for item `i`, nearest to where the drum is right now. */
  const angleFor = (i: number) => {
    const base = -i * per;
    const loop = n * per;
    const k = Math.round((rotRef.current - base) / loop);
    return base + k * loop;
  };

  const run = () => {
    if (rafRef.current) return;
    let last = performance.now();
    const tick = (ts: number) => {
      const dt = Math.min(0.05, (ts - last) / 1000);
      last = ts;
      let r = rotRef.current;
      let v = velRef.current;
      const mode = modeRef.current;
      if (mode === "inertia") {
        r += v * dt;
        v *= Math.exp(-FRICTION * dt);
        if (Math.abs(v) < 10) modeRef.current = "settle";
      } else if (mode === "settle") {
        const target = targetRef.current;
        v += (-SPRING_K * (r - target) - SPRING_C * v) * dt;
        r += v * dt;
        if (Math.abs(r - target) < 0.02 && Math.abs(v) < 0.8) {
          r = target; v = 0; modeRef.current = "idle";
          // The drum may have been dragged onto an item that did not change
          // the route (an external link opens in its own tab). Pull it back.
          const ai = activeRef.current;
          if (ai >= 0 && indexOf(r) !== ai) {
            targetRef.current = angleFor(ai);
            modeRef.current = "settle";
          }
        }
      } else {
        rafRef.current = 0;
        return;
      }
      rotRef.current = r;
      velRef.current = v;
      setRot(r);
      rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);
  };

  // Align with the active route. A drum that is already spinning keeps its
  // momentum and is simply re-aimed; an idle one is pulled in by the spring.
  useEffect(() => {
    if (activeIndex < 0 || modeRef.current === "drag") return;
    targetRef.current = angleFor(activeIndex);
    if (reducedMotion) {
      rotRef.current = targetRef.current;
      velRef.current = 0;
      modeRef.current = "idle";
      setRot(rotRef.current);
      return;
    }
    if (modeRef.current === "idle") {
      modeRef.current = "settle";
      run();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeIndex, per, n, reducedMotion, width]);

  const onPointerDown = (e: React.PointerEvent) => {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    stop();
    const startX = e.clientX;
    const startRot = rotRef.current;
    modeRef.current = "drag";
    let moved = false;
    let lastT = performance.now();
    let lastX = e.clientX;
    let v = 0;

    const move = (ev: PointerEvent) => {
      const dx = ev.clientX - startX;
      if (Math.abs(dx) > 4) moved = true;
      const now = performance.now();
      const dt = Math.max(1, now - lastT) / 1000;
      const inst = ((ev.clientX - lastX) * DRAG_GAIN) / dt;
      v = v * 0.7 + inst * 0.3;
      lastT = now;
      lastX = ev.clientX;
      rotRef.current = startRot + dx * DRAG_GAIN;
      setRot(rotRef.current);
    };

    const up = () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
      if (!moved) {
        modeRef.current = "idle";
        return;
      }
      const r = rotRef.current;
      const predicted = indexOf(r + v / FRICTION);
      targetRef.current = angleFor(predicted);
      if (reducedMotion) {
        rotRef.current = targetRef.current;
        velRef.current = 0;
        modeRef.current = "idle";
        setRot(rotRef.current);
      } else {
        velRef.current = v;
        modeRef.current = "inertia";
        run();
      }
      onSelect(predicted);
    };

    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
  };

  const current = indexOf(rot);

  return (
    <div
      className="relative h-[44px] md:h-[40px] w-full overflow-hidden cursor-grab active:cursor-grabbing"
      style={{ perspective: Math.round(RADIUS * 1.2), touchAction: "pan-y" }}
      onPointerDown={onPointerDown}
      role="tablist"
      aria-label="Глобальне меню"
    >
      {items.map((it, i) => {
        let d = (i + rot / per) % n;
        if (d > n / 2) d -= n;
        if (d < -n / 2) d += n;
        const a = d * per;
        const rad = (a * Math.PI) / 180;
        const x = RADIUS * Math.sin(rad);
        const active = i === current;
        const opacity = Math.max(0, 1 - Math.abs(d) * 0.72);
        const reachable = Math.abs(d) < 1.2 && Math.abs(x) < width * 0.46;
        return (
          <button
            key={it.id}
            type="button"
            role="tab"
            aria-selected={active}
            tabIndex={active ? 0 : -1}
            onClick={() => { if (modeRef.current !== "drag") onSelect(i, true); }}
            className={`absolute left-1/2 top-1/2 h-8 px-1 whitespace-nowrap font-mono uppercase tracking-normal font-semibold
              ${active ? "text-[14px] md:text-[15px] text-[hsl(var(--gold-bright))]" : "text-[13px] md:text-[14px] text-foreground/70"}`}
            style={{
              transform: `translate(-50%,-50%) translateZ(-${RADIUS}px) rotateY(${a}deg) translateZ(${RADIUS}px)`,
              opacity,
              pointerEvents: reachable ? "auto" : "none",
              backfaceVisibility: "hidden",
            }}
          >
            {it.label}
          </button>
        );
      })}

      {/* Thin metal ring, edge-on, with the tick band sliding under it */}
      <div aria-hidden className="pointer-events-none absolute left-0 right-0 bottom-[5px]">
        <div className="metal-ring-edge" />
        <div className="drum-ticks" style={{ backgroundPositionX: `${-rot * PX_PER_DEG}px` }} />
      </div>

      {/* edge fades + centre pointer */}
      <div aria-hidden className="pointer-events-none absolute inset-y-0 left-0 w-6 bg-gradient-to-r from-background to-transparent" />
      <div aria-hidden className="pointer-events-none absolute inset-y-0 right-0 w-6 bg-gradient-to-l from-background to-transparent" />
      <div aria-hidden className="pointer-events-none absolute left-1/2 -translate-x-1/2 bottom-[3px] h-[6px] w-[2px] bg-[hsl(var(--gold-bright))]" />
    </div>
  );
};

export default CylinderDial;
