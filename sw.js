// Service worker do Painel: guarda as telas para abrir rápido e sem internet. Dados (Supabase) nunca ficam no cache.
const VERSAO = "painel-2026-12-25-304b";
const TELAS = ["./", "index.html", "css/app.css", "css/painel.css", "css/fontes.css", "js/painel.js", "js/vendor/supabase-2.121.0.js", "img/logo-simbolo.webp", "img/logo-simbolo-180.webp", "img/favicon.png", "img/icone-192.png", "manifest.webmanifest", "honorarios.html", "js/honorarios-pacote.js", // v27: honorarios.html só redireciona para Indicadores > Honorários (o CSS do dashboard foi para o painel.css)
  // v24 (23/12): CSS novos das telas (cadastro por área, tabela da OAB), ícones da entrada e os geradores de PDF (relatório e documentos automáticos)
  "img/google-g.svg", "img/apple-touch-icon.png", "img/fundo-conversa.svg", /* v28: papel de parede da conversa (Atendimento) */
  // v26 (Lote U, item 12): o index.html usa um CSS só, css/painel.css (gerado pelo build.mjs a partir de css/painel-fonte.css). Ficam na lista
  // o app.css (o tabela-oab.css e o honorarios.css entram no painel.css desde a v27).
  // v26 (auditoria UX, "Fora do Lote U"): os geradores de PDF e do Word (relatorios-pdf 485 KB, documentos-pdf 450 KB, docx-libs 295 KB) saíram do
  // pré-cache: o fetch abaixo guarda cada um no primeiro uso. Sem internet, só funcionam depois de usados uma vez com internet.
  // O leitor de documentos (js/vendor/ocr e js/vendor/pdf, ~7 MB) também não entra: baixado só na primeira leitura.
];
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

// ---------- Notificações (v28, sql/130 + Edge Function "push") ----------
// O servidor manda só {t, c, u, g}: título, corpo, endereço "#/..." do app e etiqueta (mesma etiqueta substitui a anterior). Nada de
// texto de mensagem, documento ou CPF. Não mexe no cache acima. Tocar na notificação abre (ou traz para frente) o app na tela certa.
const ENDERECO_OK = /^#\/[A-Za-z0-9/_?=&.-]*$/;
const enderecoDe = (d, tag) => {
  if (d && typeof d.u === "string" && ENDERECO_OK.test(d.u)) return d.u;
  const m = /^zap-([0-9a-f-]{36})$/i.exec(String(tag || "")); // aviso da aba aberta (tela-atendimento.js) usa a etiqueta zap-<conversa>
  return m ? "#/atendimento/" + m[1] : "#/painel";
};
self.addEventListener("push", (e) => {
  let d = {};
  try { d = e.data ? e.data.json() : {}; } catch { d = {}; }
  const tag = String(d.g || "painel").slice(0, 64);
  e.waitUntil(self.registration.showNotification(String(d.t || "Silva & Santos").slice(0, 120), {
    body: String(d.c || "").slice(0, 240), tag, renotify: true, lang: "pt-BR",
    icon: "img/icone-192.png", badge: "img/favicon.png", data: { u: enderecoDe(d, tag) },
  }));
});
self.addEventListener("notificationclick", (e) => {
  e.notification.close();
  const u = enderecoDe(e.notification.data, e.notification.tag);
  const base = self.registration.scope; // termina em "/" (raiz do app ou /painel/)
  e.waitUntil(self.clients.matchAll({ type: "window", includeUncontrolled: true }).then((lista) => {
    const aberta = lista.find((c) => c.url.startsWith(base));
    if (aberta) {
      aberta.postMessage({ tipo: "painel-abrir", u }); // js/tela-push.js troca o endereço sem recarregar
      return aberta.focus();
    }
    return self.clients.openWindow(base + u);
  }));
});
