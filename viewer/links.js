// Direct PDF tabs in macOS Safari can retain a previous site icon.
(() => {
  const ua = navigator.userAgent;
  if (!/Macintosh/.test(ua) || !/Version\/\S+ Safari\//.test(ua) ||
      navigator.maxTouchPoints > 1 || navigator.pdfViewerEnabled === false) return;

  for (const link of document.querySelectorAll('a[target="_blank"][href]:not([download])')) {
    const pdf = new URL(link.href, location.href);
    if (pdf.origin !== location.origin || !/^\/files\/(?:instruments\/)?[^/]+\.pdf$/i.test(pdf.pathname)
        || pdf.search || pdf.hash) continue;
    const viewer = new URL('/viewer/', location.origin);
    viewer.searchParams.set('file', decodeURIComponent(pdf.pathname.slice(7)));
    if (document.documentElement.lang.startsWith('es')) viewer.searchParams.set('lang', 'es');
    link.href = viewer.href;
  }
})();
