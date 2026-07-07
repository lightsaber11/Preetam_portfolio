// There is no reliable feature-detect for WebKit's specific bug where SVG
// filters referenced inside backdrop-filter silently no-op (WebKit #245510,
// still open). This UA sniff is a deliberate, explicit workaround.
export function supportsSvgBackdropFilter(): boolean {
  const ua = navigator.userAgent;
  const isWebKitOnly = /AppleWebKit/.test(ua) && !/Chrome|Chromium|CriOS|FxiOS|Edg/.test(ua);
  return !isWebKitOnly;
}

export function applyEngineFallbackClass() {
  document.documentElement.classList.toggle('lg-fallback', !supportsSvgBackdropFilter());
}
