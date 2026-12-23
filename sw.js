// Service worker do Painel: guarda as telas para abrir rápido e sem internet. Dados (Supabase) nunca ficam no cache.
const VERSAO = "painel-2026-12-23-25";
const TELAS = ["./", "index.html", "css/app.css", "css/fontes.css", "js/painel.js", "js/vendor/supabase-2.121.0.js", "img/logo-simbolo.webp", "img/favicon.png", "img/icone-192.png", "manifest.webmanifest", "honorarios.html", "css/honorarios.css", "js/honorarios-pacote.js",
  // v24 (23/12): CSS novos das telas (cadastro por área, tabela da OAB), ícones da entrada e os geradores de PDF (relatório e documentos automáticos)
  "css/cadastro.css", "css/sincronia.css", "css/tabela-oab.css", "img/google-g.svg", "img/apple-touch-icon.png", "js/vendor/relatorios-pdf.js", "js/vendor/documentos-pdf.js",
  // 23/12: tela "Preparar documentos do cliente" (o leitor de documentos em js/vendor/ocr e js/vendor/pdf NÃO entra aqui: ~7 MB, baixado só na primeira leitura)
  "css/preparar-docs.css",
  "css/ligacoes.css", // 23/12: ligações (js/tela-ligacao.js)
  "css/linha-tempo.css", // 23/12: linha do tempo do cliente (js/linha-tempo.js)
  "js/vendor/docx/docx-libs.js"]; // 23/12: Word dos modelos (docxtemplater + pizzip, 295 KB; js/tela-preencher.js)
// Guarda cada tela sem o redirecionamento (o Cloudflare manda /x.html para /x): resposta redirecionada não serve para abrir a página sem internet.
const limpa = (r) => (r.redirected ? new Response(r.body, { status: r.status, statusText: r.statusText, headers: r.headers }) : r);
self.addEventListener("install", (e) => { e.waitUntil(caches.open(VERSAO).then((c) => Promise.all(TELAS.map((t) => fetch(t, { cache: "no-cache" }).then((r) => { if (!r.ok) throw new Error("falhou " + t); return c.put(t, limpa(r)); })))).then(() => self.skipWaiting())); });
self.addEventListener("activate", (e) => { e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== VERSAO).map((k) => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener("fetch", (e) => {
  const u = new URL(e.request.url);
  if (e.request.method !== "GET" || u.origin !== location.origin) return; // Supabase e Google passam direto
  // Portal do cliente: sempre direto da rede, nunca no cache (o link do cliente leva token e a página não pode ficar velha)
  if (/\/portal(\.html)?$|portal-pacote\.js$|portal\.css$/.test(u.pathname)) return;
  // Endereço limpo: o Cloudflare Pages tira o ".html" (308). Navegação não aceita resposta redirecionada vinda do service worker,
  // então o redirecionamento vira um redirect de verdade para o navegador seguir.
  // no-cache: confere com o servidor a cada abertura (o GitHub Pages manda guardar 10 min, e o celular ficava com a versão velha)
  const req = e.request.mode === "navigate" ? new Request(u.href, { cache: "no-cache", credentials: "same-origin" }) : new Request(e.request, { cache: "no-cache" });
  e.respondWith(fetch(req).then((r) => { if (e.request.mode === "navigate" && r.redirected) return Response.redirect(r.url, 302); if (r.ok) { const copia = r.clone(); caches.open(VERSAO).then((c) => c.put(e.request, copia)); } return r; })
    .catch(() => caches.match(e.request).then((r) => r || caches.match("index.html"))));
});
