// Mounted once at the app root. SVG filter ids are document-scoped, so every
// .liquid-glass* element references these same three <filter> defs via
// backdrop-filter: url(#id) — never duplicate this markup per element.
export function LiquidGlassFilterDefs() {
  return (
    <svg aria-hidden focusable="false" style={{ position: 'absolute', width: 0, height: 0 }}>
      <defs>
        <filter id="liquid-glass-panel" x="-20%" y="-20%" width="140%" height="140%" colorInterpolationFilters="sRGB">
          <feTurbulence type="fractalNoise" baseFrequency="0.010 0.014" numOctaves={2} seed={7} result="noise">
            <animate attributeName="baseFrequency" values="0.010 0.014;0.013 0.011;0.010 0.014" dur="22s" repeatCount="indefinite" />
          </feTurbulence>
          <feGaussianBlur in="noise" stdDeviation={4} result="softNoise" />
          <feDisplacementMap in="SourceGraphic" in2="softNoise" scale={45} xChannelSelector="R" yChannelSelector="G" result="warped" />
          <feSpecularLighting in="softNoise" surfaceScale={6} specularConstant={0.75} specularExponent={18} lightingColor="#ffffff" result="spec">
            <fePointLight x={-80} y={-120} z={180} />
          </feSpecularLighting>
          <feComposite in="spec" in2="SourceAlpha" operator="in" result="specClipped" />
          <feMerge>
            <feMergeNode in="warped" />
            <feMergeNode in="specClipped" />
          </feMerge>
        </filter>

        <filter id="liquid-glass-card" x="-25%" y="-25%" width="150%" height="150%" colorInterpolationFilters="sRGB">
          <feTurbulence type="fractalNoise" baseFrequency="0.012 0.020" numOctaves={2} seed={3} result="noise" />
          <feGaussianBlur in="noise" stdDeviation={5} result="softNoise" />
          <feDisplacementMap in="SourceGraphic" in2="softNoise" scale={65} xChannelSelector="R" yChannelSelector="G" result="warped" />
          <feSpecularLighting in="softNoise" surfaceScale={8} specularConstant={0.9} specularExponent={20} lightingColor="#ffffff" result="spec">
            <fePointLight x={-60} y={-140} z={160} />
          </feSpecularLighting>
          <feComposite in="spec" in2="SourceAlpha" operator="in" result="specClipped" />
          <feMerge>
            <feMergeNode in="warped" />
            <feMergeNode in="specClipped" />
          </feMerge>
        </filter>

        <filter id="liquid-glass-button" x="-30%" y="-30%" width="160%" height="160%" colorInterpolationFilters="sRGB">
          <feTurbulence type="fractalNoise" baseFrequency="0.014 0.022" numOctaves={2} seed={11} result="noise">
            <animate attributeName="baseFrequency" values="0.014 0.022;0.018 0.016;0.014 0.022" dur="16s" repeatCount="indefinite" />
          </feTurbulence>
          <feGaussianBlur in="noise" stdDeviation={6} result="softNoise" />
          <feDisplacementMap in="SourceGraphic" in2="softNoise" scale={90} xChannelSelector="R" yChannelSelector="G" result="warped" />
          <feSpecularLighting in="softNoise" surfaceScale={10} specularConstant={1} specularExponent={22} lightingColor="#ffffff" result="spec">
            <fePointLight x={-50} y={-160} z={150} />
          </feSpecularLighting>
          <feComposite in="spec" in2="SourceAlpha" operator="in" result="specClipped" />
          <feMerge>
            <feMergeNode in="warped" />
            <feMergeNode in="specClipped" />
          </feMerge>
        </filter>
      </defs>
    </svg>
  );
}
