import type { Theme } from "../App"

import LineSpiral from "./LineSpiral";


export default function AppBg({ theme } : { theme: Theme }) {
  return (
    <div className="fixed inset-0 z-0 pointer-events-none">
      <LineSpiral
        colors={["#a7f3d0", "#34d399", "#10b981", "#059669", "#facc15", "#ffffff"]}
        lines={5}
        layers={3}
        twist={1}
        speed={1}
        spin={0.2}
        streaks={0.6}
        glow={0.6}
        mouseInteraction
        clickBurst
        colorSpread={1}
        colorSpeed={0.15}
        direction="clockwise"
        thickness={1}
        warp={0.5}
        depth={1}
        blur={0.35}
        brightness={1}
        grain={0}
        fade={0}
        variation={0}
        opacity={1}
        intro
        mouseStrength={1}
        lightMode={theme === "light"}
      />
    </div>
  )
}