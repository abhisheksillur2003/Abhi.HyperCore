/**
 * Pure-CSS fallback for the hero 3D scene. Rendered under reduced-motion,
 * while the 3D chunk loads, and on devices where WebGL is undesirable.
 * Conveys the same "energy core" identity with layered gradients.
 */
export function StaticFallback() {
  return (
    <div aria-hidden className="absolute inset-0 overflow-hidden">
      <div className="absolute top-1/2 left-1/2 h-[42rem] w-[42rem] -translate-x-1/2 -translate-y-1/2">
        <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_center,rgba(79,140,255,0.35),transparent_60%)] blur-2xl" />
        <div className="absolute inset-10 rounded-full bg-[radial-gradient(circle_at_40%_40%,rgba(139,92,246,0.28),transparent_55%)] blur-2xl" />
        <div className="absolute inset-24 rounded-full border border-white/10" />
        <div className="absolute inset-40 rounded-full border border-white/5" />
        <div className="absolute top-1/2 left-1/2 h-40 w-40 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle_at_center,rgba(34,211,238,0.5),transparent_70%)] blur-xl" />
      </div>
    </div>
  );
}
