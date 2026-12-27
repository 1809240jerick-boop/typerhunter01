// Makes the game installable. Browsers only allow this on https:// or localhost.
if ("serviceWorker" in navigator && isSecureContext) {
  navigator.serviceWorker.register("sw.js").catch(console.error);
}
