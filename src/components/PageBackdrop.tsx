"use client";

export function PageBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[#09090B]"
    >
      {/* Subtle studio wall vertical gradient */}
      <div className="absolute inset-0 bg-[linear-gradient(180deg,#0C0E14_0%,#09090B_45%,#070709_100%)]" />

      {/* Feathered architectural hairline grid */}
      <div
        className="absolute inset-0 opacity-70"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(255, 255, 255, 0.032) 1px, transparent 1px), linear-gradient(to bottom, rgba(255, 255, 255, 0.032) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
          WebkitMaskImage:
            "radial-gradient(ellipse 80% 58% at 50% 10%, #000 10%, transparent 78%)",
          maskImage:
            "radial-gradient(ellipse 80% 58% at 50% 10%, #000 10%, transparent 78%)",
        }}
      />

      {/* Smooth drifting ambient studio light — matched to deep black theme */}
      <div
        className="animate-wall-drift absolute -top-48 left-1/2 h-[620px] w-[min(92vw,960px)] -translate-x-1/2 rounded-full blur-[130px]"
        style={{
          background:
            "radial-gradient(circle, rgba(59, 130, 246, 0.11) 0%, rgba(30, 41, 59, 0.16) 45%, transparent 75%)",
        }}
      />

      <div
        className="animate-wall-drift-slow absolute right-[-12%] top-[42%] h-[520px] w-[520px] rounded-full blur-[140px]"
        style={{
          background:
            "radial-gradient(circle, rgba(59, 130, 246, 0.06) 0%, rgba(39, 39, 42, 0.16) 50%, transparent 75%)",
        }}
      />

      {/* Soft edge vignette to prevent banding and anchor the black frame */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_55%,rgba(4,4,6,0.72)_100%)]" />
    </div>
  );
}
