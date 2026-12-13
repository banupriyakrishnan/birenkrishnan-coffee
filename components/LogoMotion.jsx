/** Animated badge: the outer lettering turns slowly while the BK centre stays still. */
export default function LogoMotion({ className = '' }) {
  return (
    <div role="img" aria-label="BK Coffee Roasters, freshly roasted" className={`logo-in relative aspect-square ${className}`}>
      <div className="logo-glow absolute -inset-[16%] rounded-full" />
      <div className="logo-float relative size-full">
        <img src="/logo-ring.webp" alt="" width="960" height="960" fetchPriority="high" className="logo-spin size-full rounded-full shadow-2xl shadow-black/60" />
        <img src="/logo-centre.webp" alt="" width="588" height="588" className="absolute top-1/2 left-1/2 w-[61.22%] -translate-1/2" />
      </div>
    </div>
  );
}
