"use client";

export function PageBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[#08090C]"
    >
      {/* Rich obsidian vertical depth gradient */}
      <div className="absolute inset-0 bg-[linear-gradient(180deg,#0E121B_0%,#09090B_48%,#06070A_100%)]" />

      {/* Feathered architectural grid + subtle intersection dots */}
      <div
        className="absolute inset-0 opacity-85"
        style={{
          backgroundImage:
            "radial-gradient(rgba(96, 165, 250, 0.22) 1px, transparent 1px), linear-gradient(to right, rgba(255, 255, 255, 0.038) 1px, transparent 1px), linear-gradient(to bottom, rgba(255, 255, 255, 0.038) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
          WebkitMaskImage:
            "radial-gradient(ellipse 85% 65% at 50% 25%, #000 18%, transparent 82%)",
          maskImage:
            "radial-gradient(ellipse 85% 65% at 50% 25%, #000 18%, transparent 82%)",
        }}
      />

      {/* Primary deep cobalt-blue top ambient light */}
      <div
        className="animate-wall-drift absolute -top-44 left-1/2 h-[640px] w-[min(96vw,1040px)] -translate-x-1/2 rounded-full blur-[125px]"
        style={{
          background:
            "radial-gradient(circle, rgba(59, 130, 246, 0.22) 0%, rgba(37, 99, 235, 0.12) 40%, rgba(15, 23, 42, 0.18) 65%, transparent 80%)",
        }}
      />

      {/* Secondary cool indigo-slate ambient light on mid-right */}
      <div
        className="animate-wall-drift-slow absolute -right-28 top-[36%] h-[560px] w-[560px] rounded-full blur-[135px]"
        style={{
          background:
            "radial-gradient(circle, rgba(99, 102, 241, 0.16) 0%, rgba(59, 130, 246, 0.08) 45%, transparent 75%)",
        }}
      />

      {/* Tertiary subtle cyan-slate lower-left light for bottom balance */}
      <div
        className="animate-wall-drift-reverse absolute -bottom-32 -left-24 h-[520px] w-[520px] rounded-full blur-[135px]"
        style={{
          background:
            "radial-gradient(circle, rgba(14, 165, 233, 0.13) 0%, rgba(30, 41, 59, 0.16) 48%, transparent 76%)",
        }}
      />

      {/* Slow sweeping soft studio light beam across the dark wall */}
      <div className="animate-wall-beam absolute inset-y-0 left-[-25%] w-[50%] rotate-12 bg-gradient-to-r from-transparent via-blue-500/[0.045] to-transparent blur-2xl" />

      {/* Outer edge vignette keeping black borders crisp and text high-contrast */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_50%,rgba(5,5,7,0.72)_100%)]" />

      {/* Subtle micro-grain overlay to eliminate dark gradient banding */}
      <div
        className="absolute inset-0 opacity-[0.03] mix-blend-overlay"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 160 160' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
        }}
      />
    </div>
  );
}
