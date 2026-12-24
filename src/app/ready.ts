declare global {
  // Defined in index.html, so that it works even when no other file arrives.
  function repair(): Promise<boolean>;
}
export function viewReady() {
  if (document.getElementById("root")?.inert)
    window.dispatchEvent(new Event("scene-ready"));
}
