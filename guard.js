// Aphotic Audio pages are never shown inside another site's frame (a trick to make visitors click
// things they can't see). GitHub Pages can't send the header that forbids it, so the page does it:
// hidden at once, then the real page takes over the whole tab.
if (window.top !== window.self) {
  document.documentElement.style.display = "none";
  try { window.top.location = window.self.location.href; } catch { /* stays hidden */ }
}
// The store lives on Gumroad (2026-12-22): the front page and the plug-in pages send visitors there.
// The download, legal, report and checkout pages stay, because Aphotic Hub and old emails open them.
if (window.top === window.self && location.hostname === "theyoungress.github.io") {
  const page = location.pathname.slice(1).replace(/\.html$/, "");
  if (!/^(download-windows|download-mac|legal|report|checkout)$/.test(page)) {
    const onlyInHub = /^(|index|split|coloreq|channel88|westcomp)$/.test(page) || !/^[a-z0-9]+$/.test(page);
    document.documentElement.style.display = "none";
    location.replace("https://aphoticaudio.gumroad.com/" + (onlyInHub ? "" : "l/" + page));
  }
}
