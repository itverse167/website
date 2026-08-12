/** Barely-there grain texture to keep flat dark backgrounds from looking sterile. */
export default function NoiseOverlay() {
  return <div aria-hidden className="noise-overlay pointer-events-none absolute inset-0" />
}
