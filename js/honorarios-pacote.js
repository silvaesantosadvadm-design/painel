(() => {
  // js/regras.js
  var hojeISO = () => {
    const d = /* @__PURE__ */ new Date();
    return new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate())).toISOString().slice(0, 10);
  };
  var paraData = (iso) => {
    const [a, m, d] = iso.split("-").map(Number);
    return new Date(Date.UTC(a, m - 1, d));
  };
  var paraISO = (dt) => dt.toISOString().slice(0, 10);
  var somarDias = (iso, n) => {
    const d = paraData(iso);
    d.setUTCDate(d.getUTCDate() + n);
    return paraISO(d);
  };
  var diasEntre = (de, ate) => Math.round((paraData(ate) - paraData(de)) / 864e5);
  var dataBR = (iso) => iso ? iso.slice(8, 10) + "/" + iso.slice(5, 7) + "/" + iso.slice(0, 4) : "";
  var isoValida = (s2) => typeof s2 === "string" && /^\d{4}-\d{2}-\d{2}$/.test(s2) && paraISO(paraData(s2)) === s2;
  var AREAS = ["Previdenci\xE1rio", "Consumidor", "Fam\xEDlia", "Empresarial", "Tribut\xE1rio", "Imobili\xE1rio", "Trabalhista", "Criminal", "Administrativo", "Tr\xE2nsito", "C\xEDvel"];
  var BASE = ["Contrato e procura\xE7\xE3o assinados", "RG e CPF", "Comprovante de resid\xEAncia"];
  var DOCUMENTOS = {
    "BPC/LOAS (defici\xEAncia)": [...BASE, "CPF de todos que moram na casa", "Cad\xDAnico atualizado (folha resumo)", "Renda de todos que moram na casa", "Laudos, exames e receitas"],
    "BPC/LOAS (idoso)": [...BASE, "CPF de todos que moram na casa", "Cad\xDAnico atualizado (folha resumo)", "Renda de todos que moram na casa"],
    "Aux\xEDlio por incapacidade": [...BASE, "Carteira de trabalho", "Extrato do CNIS (Meu INSS)", "Atestado com CID e tempo de afastamento", "Laudos e exames", "Receitas"],
    "Aux\xEDlio-acidente": [...BASE, "Extrato do CNIS (Meu INSS)", "CAT, se houver", "Laudos sobre a sequela", "Exames", "Prontu\xE1rio ou registro do acidente"],
    "Sal\xE1rio-maternidade": [...BASE, "Certid\xE3o de nascimento da crian\xE7a", "Extrato do CNIS (Meu INSS)", "Provas da atividade rural, se for segurada especial"],
    "Aposentadoria": [...BASE, "Extrato do CNIS (Meu INSS)", "Carteiras de trabalho", "Carn\xEAs ou guias de contribui\xE7\xE3o", "PPP, se houver atividade especial"],
    "Pens\xE3o por morte": [...BASE, "Certid\xE3o de \xF3bito", "Certid\xE3o de casamento ou prova da uni\xE3o est\xE1vel", "Certid\xE3o de nascimento dos filhos", "Extrato do CNIS de quem faleceu"],
    "Outro": [...BASE]
  };
  var TIPOS_PREV = Object.keys(DOCUMENTOS);
  var CONFIG_PADRAO = {
    dias_sem_noticia: 15,
    dias_sem_andamento: 30,
    divisao: { captou: 30, conduziu: 40, escritorio: 30 },
    feriados_extras: [],
    sair_apos_min: 60
  };
  var moeda = (v) => Number(v || 0).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
  function lerValor(txt) {
    if (typeof txt === "number") return txt;
    let s2 = String(txt || "").replace(/[R$\s]/g, "");
    if (s2.includes(",")) s2 = s2.replace(/\./g, "").replace(",", ".");
    else if (/^\d{1,3}(\.\d{3})+$/.test(s2)) s2 = s2.replace(/\./g, "");
    const n = Number(s2);
    if (!s2 || !Number.isFinite(n) || n < 0) throw new Error("Valor inv\xE1lido. Use o formato 1.200,00.");
    return Math.round(n * 100) / 100;
  }
  function divisaoHonorarios(d, de, ate) {
    const cfg = { ...CONFIG_PADRAO, ...d.config || {} };
    const div = cfg.divisao;
    const porMembro = {};
    let caixa = 0, total = 0, semDono = 0;
    const soma2 = (id2, v) => {
      porMembro[id2] = Math.round(((porMembro[id2] || 0) + v) * 100) / 100;
    };
    for (const h2 of d.honorarios.filter((h3) => h3.pago_em && h3.pago_em >= de && h3.pago_em <= ate)) {
      const caso = d.casos.find((c) => c.id === h2.caso_id) || {};
      const v = Number(h2.valor);
      total += v;
      const pc = v * div.captou / 100, pd = v * div.conduziu / 100, pe = v * div.escritorio / 100;
      caixa += pe;
      if (caso.captado_por) soma2(caso.captado_por, pc);
      else {
        caixa += pc;
        semDono += pc;
      }
      if (caso.responsavel) soma2(caso.responsavel, pd);
      else {
        caixa += pd;
        semDono += pd;
      }
    }
    const r = (x) => Math.round(x * 100) / 100;
    return { total: r(total), caixa: r(caixa), semDono: r(semDono), porMembro };
  }
  function paraCSV(linhas, colunas) {
    const cols = colunas || [...new Set(linhas.flatMap((l) => Object.keys(l)))];
    const esc = (v) => {
      const s2 = v == null ? "" : typeof v === "object" ? JSON.stringify(v) : String(v);
      return /[";\n\r]/.test(s2) ? `"${s2.replace(/"/g, '""')}"` : s2;
    };
    return "\uFEFF" + [cols.join(";"), ...linhas.map((l) => cols.map((c) => esc(l[c])).join(";"))].join("\r\n") + "\r\n";
  }
  var semAcento = (s2) => String(s2 || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
  function combina(termo, ...campos) {
    const t = semAcento(termo);
    const dig = String(termo || "").replace(/\D/g, "");
    if (!t) return false;
    return campos.some((c) => semAcento(c).includes(t) || dig.length >= 3 && String(c || "").replace(/\D/g, "").includes(dig));
  }

  // js/honorarios-regras.js
  var MESES = ["janeiro", "fevereiro", "mar\xE7o", "abril", "maio", "junho", "julho", "agosto", "setembro", "outubro", "novembro", "dezembro"];
  var MESES_CURTOS = ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"];
  var AM = /^\d{4}-(0[1-9]|1[0-2])$/;
  var amValido = (s2) => typeof s2 === "string" && AM.test(s2);
  function somarMesesAM(am, n) {
    const [a, m] = am.split("-").map(Number);
    const t = a * 12 + (m - 1) + n;
    return `${Math.floor(t / 12)}-${String(t % 12 + 1).padStart(2, "0")}`;
  }
  var fimDoMes = (am) => somarDias(somarMesesAM(am, 1) + "-01", -1);
  function somarMeses(iso, n) {
    const am = somarMesesAM(iso.slice(0, 7), n);
    const ult = Number(fimDoMes(am).slice(8, 10));
    return `${am}-${String(Math.min(Number(iso.slice(8, 10)), ult)).padStart(2, "0")}`;
  }
  var nomeMes = (am) => `${MESES[Number(am.slice(5, 7)) - 1]} de ${am.slice(0, 4)}`;
  var TIPOS_PERIODO = { mes: "M\xEAs", trimestre: "Trimestre", ano: "Ano", intervalo: "Intervalo" };
  var periodoPadrao = (hoje) => ({ tipo: "ano", ref: hoje.slice(0, 4) });
  function periodo(p, hoje) {
    const t = p?.tipo, ref = String(p?.ref || "");
    if (t === "mes" && amValido(ref)) return { tipo: t, ref, de: ref + "-01", ate: fimDoMes(ref), rotulo: nomeMes(ref) };
    if (t === "trimestre" && /^\d{4}-[1-4]$/.test(ref)) {
      const [a, q] = ref.split("-").map(Number);
      const ini = `${a}-${String((q - 1) * 3 + 1).padStart(2, "0")}`;
      return { tipo: t, ref, de: ini + "-01", ate: fimDoMes(somarMesesAM(ini, 2)), rotulo: `${q}\xBA trimestre de ${a}` };
    }
    if (t === "ano" && /^\d{4}$/.test(ref)) return { tipo: t, ref, de: ref + "-01-01", ate: ref + "-12-31", rotulo: ref };
    if (t === "intervalo" && isoValida(p?.de) && isoValida(p?.ate)) {
      const [de, ate] = p.de <= p.ate ? [p.de, p.ate] : [p.ate, p.de];
      return { tipo: t, ref: "", de, ate, rotulo: `${dataBR(de)} a ${dataBR(ate)}` };
    }
    return periodo(periodoPadrao(hoje), hoje);
  }
  function moverPeriodo(per, passo, hoje) {
    if (per.tipo === "mes") return periodo({ tipo: "mes", ref: somarMesesAM(per.ref, passo) }, hoje);
    if (per.tipo === "trimestre") {
      const [a, q] = per.ref.split("-").map(Number);
      const t = a * 4 + (q - 1) + passo;
      return periodo({ tipo: "trimestre", ref: `${Math.floor(t / 4)}-${t % 4 + 1}` }, hoje);
    }
    if (per.tipo === "ano") return periodo({ tipo: "ano", ref: String(Number(per.ref) + passo) }, hoje);
    const dias = diasEntre(per.de, per.ate) + 1;
    return periodo({ tipo: "intervalo", de: somarDias(per.de, passo * dias), ate: somarDias(per.ate, passo * dias) }, hoje);
  }
  var trimestreDe = (iso) => `${iso.slice(0, 4)}-${Math.floor((Number(iso.slice(5, 7)) - 1) / 3) + 1}`;
  var SITUACOES = { recebido: "Recebido", areceber: "A receber", atrasado: "Atrasado", exito: "\xCAxito sem data" };
  function situacao(x, hoje) {
    if (x.pago_em) return "recebido";
    if (!x.vencimento) return "exito";
    return x.vencimento < hoje ? "atrasado" : "areceber";
  }
  var r2 = (v) => Math.round(v * 100) / 100;
  var soma = (l) => r2(l.reduce((s2, x) => s2 + (Number(x.valor) || 0), 0));
  function enriquecer(d, hoje) {
    const casos = new Map(d.casos.map((k) => [k.id, k])), clientes = new Map(d.clientes.map((c) => [c.id, c]));
    return d.honorarios.map((x) => {
      const k = casos.get(x.caso_id) || {}, c = clientes.get(k.cliente_id) || {};
      const sit = situacao(x, hoje);
      return {
        ...x,
        valor: Number(x.valor) || 0,
        sit,
        diasAtraso: sit === "atrasado" ? diasEntre(x.vencimento, hoje) : 0,
        cliente_id: k.cliente_id || null,
        cliente: c.nome || "Cliente n\xE3o encontrado",
        area: k.area || "Sem \xE1rea",
        tipo_caso: k.tipo || k.area || "",
        captado_por: k.captado_por || null,
        responsavel: k.responsavel || null,
        caso_status: k.status || ""
      };
    });
  }
  function noPeriodo(l, per, hoje) {
    if (l.pago_em) return l.pago_em >= per.de && l.pago_em <= per.ate;
    if (!l.vencimento) return true;
    if (l.vencimento >= per.de && l.vencimento <= per.ate) return true;
    return l.vencimento < hoje && l.vencimento <= per.ate;
  }
  function filtrar(linhas, f = {}) {
    return linhas.filter((l) => {
      if (f.socio) {
        const capt = l.captado_por === f.socio, cond = l.responsavel === f.socio;
        if (f.papel === "captou" ? !capt : f.papel === "conduz" ? !cond : !(capt || cond)) return false;
      }
      if (f.area && l.area !== f.area) return false;
      if (f.cliente && l.cliente_id !== f.cliente) return false;
      if (f.sit && l.sit !== f.sit) return false;
      if (f.q && !combina(f.q, l.cliente, l.descricao, l.tipo_caso, l.area, l.forma, l.obs)) return false;
      return true;
    });
  }
  function totalGeral(linhas) {
    const rec = linhas.filter((l) => l.sit === "recebido"), aberto = linhas.filter((l) => l.sit === "areceber" || l.sit === "atrasado");
    const datas = rec.map((l) => l.pago_em).sort();
    return {
      recebido: soma(rec),
      n: rec.length,
      clientes: new Set(rec.map((l) => l.cliente_id)).size,
      desde: datas[0] || null,
      ultimo: datas[datas.length - 1] || null,
      emAberto: soma(aberto),
      nAberto: aberto.length
    };
  }
  function numeros(linhasPer) {
    const rec = linhasPer.filter((l) => l.sit === "recebido"), atr = linhasPer.filter((l) => l.sit === "atrasado");
    const are = linhasPer.filter((l) => l.sit === "areceber"), exi = linhasPer.filter((l) => l.sit === "exito");
    const casosPagos = new Set(rec.map((l) => l.caso_id)).size, recebido = soma(rec);
    return {
      recebido,
      nRecebido: rec.length,
      aReceber: soma(are),
      nAReceber: are.length,
      atrasado: soma(atr),
      nAtrasado: atr.length,
      ticket: casosPagos ? r2(recebido / casosPagos) : 0,
      casosPagos,
      exitos: exi.length,
      exitosValor: soma(exi)
    };
  }
  function previsao(linhas, hoje, meses = 3) {
    const ate = somarDias(somarMeses(hoje, meses), -1);
    const l = linhas.filter((x) => !x.pago_em && x.vencimento && x.vencimento >= hoje && x.vencimento <= ate);
    const porMes = [];
    for (let am = hoje.slice(0, 7); am <= ate.slice(0, 7); am = somarMesesAM(am, 1)) porMes.push({ am, valor: soma(l.filter((x) => x.vencimento.startsWith(am))) });
    return { de: hoje, ate, total: soma(l), n: l.length, porMes };
  }
  function serieMensal(linhas, ateAM, n = 12) {
    const out = [];
    for (let i = n - 1; i >= 0; i--) {
      const am = somarMesesAM(ateAM, -i);
      out.push({ am, recebido: soma(linhas.filter((x) => x.pago_em && x.pago_em.startsWith(am))), previsto: soma(linhas.filter((x) => x.vencimento && x.vencimento.startsWith(am))) });
    }
    return out;
  }
  function divisao(linhasPer, casos, config, per, membros) {
    const cfg = { ...CONFIG_PADRAO, ...config || {} };
    const r = divisaoHonorarios({ honorarios: linhasPer.filter((l) => l.sit === "recebido"), casos, config: cfg }, per.de, per.ate);
    const nome = (id2) => membros.find((m) => m.user_id === id2)?.nome || "S\xF3cio removido";
    const itens = Object.entries(r.porMembro).map(([id2, valor]) => ({ chave: id2, rotulo: nome(id2), valor })).sort((a, b) => b.valor - a.valor || a.rotulo.localeCompare(b.rotulo));
    if (r.caixa) itens.push({ chave: "caixa", rotulo: "Caixa do escrit\xF3rio", valor: r.caixa });
    return { itens, total: r.total, caixa: r.caixa, semDono: r.semDono, regra: cfg.divisao };
  }
  function agruparSoma(linhas, chave, rotulo, max, outros) {
    const m = /* @__PURE__ */ new Map();
    for (const l of linhas) {
      const k = chave(l);
      const o = m.get(k) || { chave: k, rotulo: rotulo(l), valor: 0, n: 0 };
      o.valor = r2(o.valor + l.valor);
      o.n++;
      m.set(k, o);
    }
    const lista = [...m.values()].filter((x) => x.valor > 0).sort((a, b) => b.valor - a.valor || a.rotulo.localeCompare(b.rotulo));
    if (!max || lista.length <= max) return lista;
    const resto = lista.slice(max - 1);
    return [...lista.slice(0, max - 1), { chave: "outros", rotulo: outros(resto.length), valor: soma(resto), n: resto.reduce((s2, x) => s2 + x.n, 0), outros: true }];
  }
  var porArea = (linhasPer) => agruparSoma(linhasPer.filter((l) => l.sit === "recebido"), (l) => l.area, (l) => l.area, 7, (n) => `Outras \xE1reas (${n})`);
  var maioresClientes = (linhasPer, max = 8) => agruparSoma(linhasPer.filter((l) => l.sit === "recebido"), (l) => l.cliente_id || "?", (l) => l.cliente, max, (n) => `Outros ${n} clientes`);
  var FAIXAS_ATRASO = [["a30", "At\xE9 30 dias", 1, 30], ["a60", "31 a 60 dias", 31, 60], ["a90", "61 a 90 dias", 61, 90], ["m90", "Mais de 90 dias", 91, Infinity]];
  function aging(linhasPer) {
    return FAIXAS_ATRASO.map(([chave, rotulo, de, ate]) => {
      const l = linhasPer.filter((x) => x.sit === "atrasado" && x.diasAtraso >= de && x.diasAtraso <= ate);
      return { chave, rotulo, valor: soma(l), n: l.length };
    });
  }
  var COLUNAS = { vencimento: "Vencimento", cliente: "Cliente", descricao: "Descri\xE7\xE3o", valor: "Valor", sit: "Situa\xE7\xE3o", pago_em: "Pago em" };
  var ORDEM_SIT = { atrasado: 0, areceber: 1, exito: 2, recebido: 3 };
  function ordenar(linhas, col = "vencimento", dir = "asc") {
    const s2 = dir === "desc" ? -1 : 1;
    const chave = (l) => col === "valor" ? l.valor : col === "sit" ? ORDEM_SIT[l.sit] : col === "cliente" ? (l.cliente || "").toLowerCase() : col === "descricao" ? (l.descricao || "").toLowerCase() : l[col] || null;
    return [...linhas].sort((a, b) => {
      const x = chave(a), y = chave(b);
      if (x == null && y == null) return 0;
      if (x == null) return 1;
      if (y == null) return -1;
      return (x < y ? -1 : x > y ? 1 : 0) * s2 || (a.vencimento || "9").localeCompare(b.vencimento || "9");
    });
  }
  function agrupar(linhas, por) {
    const m = /* @__PURE__ */ new Map();
    for (const l of linhas) {
      const k = por === "caso" ? l.caso_id : l.cliente_id || "?";
      if (!m.has(k)) m.set(k, { chave: k, rotulo: por === "caso" ? `${l.cliente} \xB7 ${l.tipo_caso || l.area}` : l.cliente, linhas: [] });
      m.get(k).linhas.push(l);
    }
    return [...m.values()].map((g) => ({ ...g, total: soma(g.linhas), recebido: soma(g.linhas.filter((l) => l.sit === "recebido")), aberto: soma(g.linhas.filter((l) => l.sit !== "recebido")) })).sort((a, b) => a.rotulo.localeCompare(b.rotulo, "pt-BR"));
  }
  var MODALIDADES = { avista: "\xC0 vista", parcelado: "Parcelado", exito: "\xCAxito (valor ou data a definir)" };
  var FORMAS = ["Pix", "Boleto", "Transfer\xEAncia", "Dinheiro", "Cart\xE3o", "Alvar\xE1 ou RPV", "Outra"];
  function parcelar(o) {
    const desc = String(o.descricao || "").trim();
    if (!o.caso_id) throw new Error("Escolha o caso.");
    if (!desc) throw new Error("Escreva a descri\xE7\xE3o do honor\xE1rio.");
    const mod = MODALIDADES[o.modalidade] ? o.modalidade : "avista";
    const valor = Number(o.valor || 0);
    if (!Number.isFinite(valor) || valor < 0) throw new Error("Valor inv\xE1lido. Use o formato 1.200,00.");
    if (o.vencimento && !isoValida(o.vencimento)) throw new Error("Data de vencimento inv\xE1lida.");
    const base = { caso_id: o.caso_id, forma: o.forma || null, obs: String(o.obs || "").trim() || null };
    if (mod === "exito") return [{ ...base, descricao: desc, valor: r2(valor), vencimento: o.vencimento || null }];
    if (!(valor > 0)) throw new Error("Informe o valor do honor\xE1rio.");
    if (!o.vencimento) throw new Error(mod === "parcelado" ? "Informe o primeiro vencimento." : "Informe o vencimento.");
    const n = mod === "parcelado" ? Number(o.parcelas) : 1;
    if (!Number.isInteger(n) || n < 1 || n > 60) throw new Error("O parcelamento vai de 2 a 60 parcelas.");
    if (mod === "parcelado" && n < 2) throw new Error("Parcelado precisa de pelo menos 2 parcelas. Para uma s\xF3, escolha \xC0 vista.");
    const cada = o.modoValor === "total" ? Math.floor(valor * 100 / n) / 100 : r2(valor);
    const ultima = o.modoValor === "total" ? r2(valor - cada * (n - 1)) : cada;
    if (!(cada > 0)) throw new Error("O valor ficou pequeno demais para tantas parcelas.");
    return Array.from({ length: n }, (_, i) => ({ ...base, descricao: n > 1 ? `${desc} (${i + 1} de ${n})` : desc, valor: i === n - 1 ? ultima : cada, vencimento: somarMeses(o.vencimento, i) }));
  }
  var seguro = (s2) => {
    const t = s2 == null ? "" : String(s2);
    return /^[=+\-@\t\r]/.test(t) ? "'" + t : t;
  };
  var valorBR = (v) => (Number(v) || 0).toFixed(2).replace(".", ",");
  var COLUNAS_CSV = ["Cliente", "Caso", "\xC1rea", "Descri\xE7\xE3o", "Valor (R$)", "Vencimento", "Situa\xE7\xE3o", "Pago em", "Dias de atraso", "Forma", "Quem trouxe", "Quem conduz", "Observa\xE7\xE3o"];
  function linhasCSV(linhas, nomeMembro2 = () => "") {
    return linhas.map((l) => ({
      Cliente: seguro(l.cliente),
      Caso: seguro(l.tipo_caso),
      "\xC1rea": seguro(l.area),
      "Descri\xE7\xE3o": seguro(l.descricao),
      "Valor (R$)": valorBR(l.valor),
      Vencimento: dataBR(l.vencimento),
      "Situa\xE7\xE3o": SITUACOES[l.sit],
      "Pago em": dataBR(l.pago_em),
      "Dias de atraso": l.diasAtraso || "",
      Forma: seguro(l.forma),
      "Quem trouxe": seguro(nomeMembro2(l.captado_por)),
      "Quem conduz": seguro(nomeMembro2(l.responsavel)),
      "Observa\xE7\xE3o": seguro(l.obs)
    }));
  }
  var ID = /^[\w-]{1,64}$/;
  function lerEndereco(hash, hoje) {
    const p = new URLSearchParams(String(hash || "").replace(/^#\/?/, ""));
    const g = (k) => (p.get(k) || "").trim();
    const per = periodo({ tipo: g("p"), ref: g("r"), de: g("de"), ate: g("ate") }, hoje);
    return {
      per,
      socio: ID.test(g("s")) ? g("s") : "",
      papel: ["captou", "conduz"].includes(g("papel")) ? g("papel") : "qualquer",
      area: g("a").slice(0, 80),
      cliente: ID.test(g("c")) ? g("c") : "",
      sit: SITUACOES[g("sit")] ? g("sit") : "",
      q: g("q").slice(0, 80),
      ord: COLUNAS[g("ord")] ? g("ord") : "vencimento",
      dir: g("dir") === "desc" ? "desc" : "asc",
      grupo: ["cliente", "caso"].includes(g("grupo")) ? g("grupo") : ""
    };
  }
  function montarEndereco(e) {
    const p = new URLSearchParams();
    p.set("p", e.per.tipo);
    if (e.per.tipo === "intervalo") {
      p.set("de", e.per.de);
      p.set("ate", e.per.ate);
    } else p.set("r", e.per.ref);
    for (const [k, v] of [
      ["s", e.socio],
      ["papel", e.socio && e.papel !== "qualquer" ? e.papel : ""],
      ["a", e.area],
      ["c", e.cliente],
      ["sit", e.sit],
      ["q", e.q],
      ["ord", e.ord !== "vencimento" ? e.ord : ""],
      ["dir", e.dir === "desc" ? "desc" : ""],
      ["grupo", e.grupo]
    ]) if (v) p.set(k, v);
    return "#" + p.toString();
  }
  function tetoEixo(max) {
    if (!(max > 0)) return 1e3;
    const pot = 10 ** Math.floor(Math.log10(max / 4)), passo = [1, 1.5, 2, 2.5, 3, 4, 5, 7.5, 10].map((m) => m * pot).find((s2) => s2 * 4 >= max);
    return passo * 4;
  }
  var valorCurto = (v) => v >= 1e6 ? `${(v / 1e6).toLocaleString("pt-BR", { maximumFractionDigits: 1 })} mi` : v >= 1e3 ? `${(v / 1e3).toLocaleString("pt-BR", { maximumFractionDigits: 1 })} mil` : String(Math.round(v));

  // js/config.js
  var SUPABASE_URL = "https://jhfkitfrmrarxkfspxmk.supabase.co";
  var SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImpoZmtpdGZybXJhcnhrZnNweG1rIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTc5MzYxMDMsImV4cCI6MjExMzUxMjEwM30.7OJUNhQoDl3HTqDkiY4RzK7Te-VoBLzArlh3rwAr1Nc";

  // js/radar.js
  var AMOSTRA_DEMO = [
    {
      url: "https://processo.stj.jus.br/repetitivos/temas_repetitivos/pesquisa.jsp?novaConsulta=true&tipo_pesquisa=T&cod_tema_inicial=1370&cod_tema_final=1370",
      fonte: "STJ",
      titulo: "STJ fixa prazo \xFAnico de 10 anos para revisar benef\xEDcio",
      identificacao: "Tema 1.370 (repetitivo)",
      publicado_em: "2026-12-03",
      area: "Previdenci\xE1rio",
      situacao: "tese_firmada",
      impacto: "alto",
      confianca: "oficial",
      conhecimento: "O prazo para revisar a concess\xE3o \xE9 de 10 anos, contados do 1\xBA dia do m\xEAs seguinte ao 1\xBA pagamento. Pedido no INSS n\xE3o suspende, n\xE3o interrompe e n\xE3o renova o prazo.",
      captacao: "Quem se aposentou no fim de 2016 ou em 2017 est\xE1 com o prazo acabando: conte\xFAdo de urg\xEAncia e revis\xE3o da carta de concess\xE3o.",
      carteira: "Revisar primeiro quem tem benef\xEDcio com 8 a 10 anos.",
      conteudo: "Aposentou em 2016 ou 2017? O prazo para revisar o seu benef\xEDcio est\xE1 acabando.",
      criterios: { areas: ["Previdenci\xE1rio"], dib_anos: [8, 10] }
    },
    {
      url: "https://portal.stf.jus.br/jurisprudenciaRepercussao/tema.asp?num=1497",
      fonte: "STF",
      titulo: "STF vai decidir o c\xE1lculo da aposentadoria da pessoa com defici\xEAncia ap\xF3s a reforma",
      identificacao: "Tema 1.497 (repercuss\xE3o geral)",
      publicado_em: "2026-12-09",
      area: "Previdenci\xE1rio",
      situacao: "tema_afetado",
      impacto: "medio",
      confianca: "oficial",
      conhecimento: "O STF vai decidir se a m\xE9dia usa todos os sal\xE1rios (EC 103) ou descarta os 20% menores (LC 142). Ainda n\xE3o h\xE1 tese.",
      captacao: "Pessoa com defici\xEAncia aposentada depois de 13/11/2019: lista de interessados, sem prometer resultado.",
      carteira: "Marcar clientes PcD aposentados ap\xF3s a reforma para acompanhar.",
      criterios: { areas: ["Previdenci\xE1rio"], pcd: true }
    },
    {
      url: "https://www.gov.br/receitafederal/pt-br/assuntos/noticias/2026/dezembro/receita-federal-e-comite-gestor-ampliam-prazo-para-pagar-cbs-e-ibs-de-janeiro-a-outubro-de-2027",
      fonte: "Receita Federal",
      titulo: "Prazos novos para pagar CBS e IBS de janeiro a outubro de 2027",
      identificacao: "Ato Conjunto RFB/CGIBS 15/2026",
      publicado_em: "2026-12-16",
      area: "Tribut\xE1rio",
      situacao: "lei_vigor",
      impacto: "alto",
      confianca: "oficial",
      conhecimento: "Regime transit\xF3rio: paga-se um valor estimado no m\xEAs seguinte e o saldo definitivo no 2\xBA m\xEAs seguinte. N\xE3o muda al\xEDquota.",
      captacao: "Pacote de adapta\xE7\xE3o \xE0 reforma em 2027 para empresas do com\xE9rcio local.",
      criterios: { regimes: ["presumido", "real"] }
    }
  ];

  // js/modelos.js
  function semearModelosDemo(radarItens, novoId2) {
    const agora = (/* @__PURE__ */ new Date()).toISOString();
    const modelos = [
      { nome: "Pedido de revis\xE3o de benef\xEDcio (exemplo)", pasta: "MODELOS DE EXEMPLO", tipo_peca: "requerimento administrativo", area: "Previdenci\xE1rio", link: "https://drive.google.com/drive/folders/exemplo-revisao", fundamentos: ["Lei 8.213/1991 art. 103"], tese: "Revis\xE3o da renda mensal inicial dentro do prazo decadencial." },
      { nome: "Requerimento de BPC para pessoa com defici\xEAncia (exemplo)", pasta: "MODELOS DE EXEMPLO", tipo_peca: "requerimento administrativo", area: "Previdenci\xE1rio", link: "https://drive.google.com/drive/folders/exemplo-bpc", fundamentos: ["Lei 8.742/1993 art. 20", "Decreto 6.214/2007"], tese: "" },
      { nome: "Procura\xE7\xE3o (exemplo)", pasta: "PROCURA\xC7\xD5ES DE EXEMPLO", tipo_peca: "procura\xE7\xE3o", area: "Previdenci\xE1rio", link: "https://drive.google.com/drive/folders/exemplo-procuracao", fundamentos: ["Lei 8.906/1994"], tese: "" }
    ].map((m) => ({ id: novoId2(), ativo: true, criado_por: "m-admin", criado_em: agora, ...m }));
    const item = (radarItens || []).find((i) => /1\.370/.test(i.identificacao || "") || /revisar/i.test(i.titulo || ""));
    const ajustes = item ? [{
      id: novoId2(),
      modelo_id: modelos[0].id,
      radar_item_id: item.id,
      estado: "sugerido",
      decidido_por: null,
      decidido_em: null,
      criado_em: agora,
      trecho: "Prazo para pedir a revis\xE3o (Lei 8.213/1991 art. 103)",
      fonte_url: item.url,
      sugestao: "Dizer que o prazo de 10 anos conta do 1\xBA dia do m\xEAs seguinte ao 1\xBA pagamento e que pedido no INSS n\xE3o suspende nem interrompe o prazo (Tema 1.370 do STJ)."
    }] : [];
    return { modelos, ajustes };
  }

  // js/arquivos.js
  var CATEGORIAS = [
    ["contrato", "Contrato", "Contratos"],
    ["procuracao", "Procura\xE7\xE3o", "Procura\xE7\xF5es"],
    ["termo", "Termo assinado", "Termos assinados"],
    ["declaracao", "Declara\xE7\xE3o", "Declara\xE7\xF5es"],
    ["documento_pessoal", "Documento pessoal", "Documentos pessoais"],
    ["laudo", "Laudo ou documento m\xE9dico", "Laudos e documentos m\xE9dicos"],
    ["inss", "INSS", "INSS e CNIS"],
    ["processo", "Processo judicial", "Processo judicial"],
    ["comprovante", "Comprovante", "Comprovantes"],
    ["outro", "Outro", "Outros"]
  ];
  var NOME_CATEGORIA = Object.fromEntries(CATEGORIAS.map(([k, um]) => [k, um]));
  var GRUPO_CATEGORIA = Object.fromEntries(CATEGORIAS.map(([k, , varios]) => [k, varios]));
  var LIMITE = 20 * 1024 * 1024;
  var LIMITE_DEMO = 1.5 * 1024 * 1024;
  var LIMITE_DEMO_TOTAL = 3 * 1024 * 1024;
  var MIMES = { "application/pdf": "pdf", "image/jpeg": "jpg", "image/png": "png", "image/webp": "webp", "image/heic": "heic", "image/heif": "heif" };
  var POR_EXT = { pdf: "application/pdf", jpg: "image/jpeg", jpeg: "image/jpeg", png: "image/png", webp: "image/webp", heic: "image/heic", heif: "image/heif" };
  function tipoDoArquivo(nome, tipo) {
    const t = String(tipo || "").toLowerCase().split(";")[0].trim();
    if (MIMES[t]) return t;
    const ext = String(nome || "").toLowerCase().split(".").pop();
    return POR_EXT[ext] || null;
  }
  function caminhoNovo(clienteId, nome, tipo, aleatorio = Math.random().toString(36).slice(2, 10), agora = /* @__PURE__ */ new Date()) {
    const ext = MIMES[tipoDoArquivo(nome, tipo)] || "pdf";
    const base = semAcento(String(nome || "arquivo").replace(/\.[^.]*$/, "")).replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 60) || "arquivo";
    const dia = agora.toISOString().slice(0, 10).replace(/-/g, "");
    return `${clienteId}/${dia}-${aleatorio.replace(/[^a-z0-9]/gi, "").slice(0, 12)}-${base}.${ext}`;
  }
  var SEXO = [["feminino", "Feminino"], ["masculino", "Masculino"]];
  var ESTADO_CIVIL = { solteiro: ["Solteiro", "Solteira"], casado: ["Casado", "Casada"], uniao_estavel: ["Em uni\xE3o est\xE1vel", "Em uni\xE3o est\xE1vel"], divorciado: ["Divorciado", "Divorciada"], separado: ["Separado", "Separada"], viuvo: ["Vi\xFAvo", "Vi\xFAva"] };
  var CAMPOS_FORM = [
    { k: "nome_mae", l: "Nome da m\xE3e", largo: true },
    { k: "nome_pai", l: "Nome do pai", largo: true },
    { k: "sexo", l: "Sexo", t: "select", op: [["", "N\xE3o informado"], ...SEXO] },
    { k: "estado_civil", l: "Estado civil", t: "select", op: [["", "N\xE3o informado"], ...Object.entries(ESTADO_CIVIL).map(([k, v]) => [k, v[0] === v[1] ? v[0] : `${v[0]} ou ${v[1].toLowerCase()}`])] },
    { k: "nacionalidade", l: "Nacionalidade", ph: "Brasileira" },
    { k: "rg", l: "RG", ph: "N\xFAmero, \xF3rg\xE3o e UF", max: 60 },
    { k: "nit", l: "NIT, PIS ou NIS", max: 30 },
    { k: "endereco", l: "Endere\xE7o", ph: "Rua, n\xFAmero, bairro", largo: true, max: 300 },
    { k: "cep", l: "CEP", ph: "44000-000", max: 9 },
    { k: "uf", l: "UF", ph: "BA", max: 2 }
  ];
  function pdfFicticio(texto) {
    const t = String(texto).replace(/[()\\]/g, "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").slice(0, 80);
    const objs = [
      "<< /Type /Catalog /Pages 2 0 R >>",
      "<< /Type /Pages /Kids [3 0 R] /Count 1 >>",
      "<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Contents 4 0 R /Resources << /Font << /F1 5 0 R >> >> >>",
      null,
      "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>"
    ];
    const conteudo = `BT /F1 18 Tf 60 760 Td (${t}) Tj 0 -30 Td /F1 11 Tf (Documento ficticio da demonstracao do Painel Silva & Santos.) Tj ET`;
    objs[3] = `<< /Length ${conteudo.length} >>
stream
${conteudo}
endstream`;
    let s2 = "%PDF-1.4\n";
    const offs = [];
    objs.forEach((o, i) => {
      offs.push(s2.length);
      s2 += `${i + 1} 0 obj
${o}
endobj
`;
    });
    const xref = s2.length;
    s2 += `xref
0 ${objs.length + 1}
0000000000 65535 f 
` + offs.map((o) => String(o).padStart(10, "0") + " 00000 n \n").join("");
    s2 += `trailer
<< /Size ${objs.length + 1} /Root 1 0 R >>
startxref
${xref}
%%EOF
`;
    return s2;
  }

  // js/dados.js
  var TABELAS = ["clientes", "casos", "prazos", "documentos", "honorarios", "andamentos", "publicacoes", "integracoes", "radar_itens", "radar_acoes", "whatsapp_msgs", "whatsapp_saida", "modelos", "modelos_ajustes", "arquivos"];
  var modo = SUPABASE_URL && SUPABASE_ANON_KEY ? "supabase" : "demo";
  var sb = null;
  if (modo === "supabase") {
    if (!window.supabase) throw new Error("biblioteca do Supabase n\xE3o carregou");
    sb = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY, { auth: { persistSession: true, autoRefreshToken: true } });
  }
  var traduz = (e) => {
    const m = String(e?.message || e || "");
    if (/Invalid login credentials/i.test(m)) return "E-mail ou senha incorretos.";
    if (/Email not confirmed/i.test(m)) return "Confirme o e-mail pelo link que chegou na sua caixa de entrada.";
    if (/row-level security|permission denied/i.test(m)) return "Voc\xEA n\xE3o tem permiss\xE3o para isso. Pe\xE7a a outro s\xF3cio para conferir o seu acesso em Configura\xE7\xE3o.";
    if (/violates foreign key.*casos/i.test(m)) return "Este cliente tem casos. Encerre ou apague os casos antes.";
    if (/Failed to fetch|NetworkError/i.test(m)) return "Sem conex\xE3o com o servidor. Confira a internet e tente de novo.";
    if (/modelos_link_key|duplicate key.*\(link\)/i.test(m)) return "Este link j\xE1 est\xE1 cadastrado em outro modelo.";
    if (/violates foreign key.*arquivos/i.test(m)) return "Este cliente tem documentos anexados. Apague os documentos antes.";
    if (/arquivos_origem_unica|duplicate key.*origem/i.test(m)) return "Este arquivo j\xE1 est\xE1 guardado nos documentos do cliente.";
    if (/resource already exists|Duplicate/i.test(m)) return "J\xE1 existe um arquivo com esse nome. Tente de novo.";
    if (/maximum allowed size|Payload too large|entity too large/i.test(m)) return "O arquivo passa de 20 MB.";
    if (/mime type .* not supported|invalid_mime_type/i.test(m)) return "Tipo de arquivo n\xE3o aceito. Use PDF ou foto (JPG, PNG, WEBP ou HEIC).";
    return m || "Erro desconhecido.";
  };
  var falha = (e) => {
    throw new Error(traduz(e));
  };
  var CHAVE = "painel-ss-demo-v1";
  var MEMBROS_DEMO = [
    { user_id: "m-admin", nome: "S\xF3cio A", email: "a@exemplo", papel: "admin", ativo: true },
    { user_id: "m-b", nome: "S\xF3cio B", email: "b@exemplo", papel: "socio", ativo: true },
    { user_id: "m-c", nome: "S\xF3cio C", email: "c@exemplo", papel: "socio", ativo: true },
    { user_id: "m-d", nome: "S\xF3cio D", email: "d@exemplo", papel: "socio", ativo: false }
  ];
  var novoId = () => crypto.randomUUID ? crypto.randomUUID() : String(Date.now()) + Math.random().toString(16).slice(2);
  function semente() {
    const h2 = hojeISO(), agora = (/* @__PURE__ */ new Date()).toISOString();
    const ts = (dias) => somarDias(h2, dias) + "T12:00:00.000Z";
    const cli = [
      { nome: "Maria Exemplo da Silva", telefone: "75900000001", cidade: "Feira de Santana", ultima_noticia: somarDias(h2, -22), origem: "Instagram" },
      { nome: "Jos\xE9 Exemplo Santos", telefone: "75900000002", cidade: "Feira de Santana", ultima_noticia: somarDias(h2, -3), origem: "Indica\xE7\xE3o" },
      { nome: "Ana Exemplo Souza", telefone: "71900000003", cidade: "Salvador", ultima_noticia: somarDias(h2, -40), origem: "Google" }
    ].map((c, i) => ({ id: novoId(), email: "", cpf: "", obs: "", responsavel: ["m-b", "m-c", "m-admin"][i], criado_em: ts(-60), criado_por: "m-admin", ...c }));
    const caso = (o) => ({ id: novoId(), area: "Previdenci\xE1rio", trilha: "prev", status: "ativo", resultado: "", numero_processo: "", protocolo_inss: "", der: null, orgao: "", fatos: "", proximo_passo: "", proximo_passo_data: null, fase_desde: somarDias(h2, -10), criado_em: ts(-50), criado_por: "m-admin", ...o });
    const casos = [
      caso({ cliente_id: cli[0].id, tipo: "BPC/LOAS (defici\xEAncia)", fase: "documentos", fase_desde: somarDias(h2, -12), responsavel: "m-b", captado_por: "m-admin", proximo_passo: "Cobrar Cad\xDAnico atualizado", proximo_passo_data: somarDias(h2, -2), fatos: "Filho com autismo, renda da casa de um sal\xE1rio m\xEDnimo." }),
      caso({ cliente_id: cli[1].id, tipo: "Aux\xEDlio por incapacidade", fase: "pericia", protocolo_inss: "123456789", der: somarDias(h2, -30), responsavel: "m-c", captado_por: "m-b", proximo_passo: "Orientar para a per\xEDcia", proximo_passo_data: somarDias(h2, 2) }),
      caso({ cliente_id: cli[2].id, tipo: "Sal\xE1rio-maternidade", fase: "judicial", trilha: "prev", responsavel: null, captado_por: "m-c", numero_processo: "" })
    ];
    const docs = DOCUMENTOS[casos[0].tipo].map((nome, i) => ({ id: novoId(), caso_id: casos[0].id, nome, recebido: i < 3, recebido_em: i < 3 ? somarDias(h2, -11) : null, obs: "", ordem: i, criado_em: agora }));
    const prazos = [
      { id: novoId(), caso_id: casos[1].id, titulo: "Per\xEDcia do INSS", tipo: "pericia", inicio: null, dias: null, contagem: "data", calendario: "inss", vencimento: somarDias(h2, 3), hora: "09:30", local: "Ag\xEAncia do INSS de Feira de Santana", feito: false, responsavel: "m-c", obs: "", criado_em: agora },
      { id: novoId(), caso_id: casos[2].id, titulo: "Emenda da inicial", tipo: "prazo", inicio: somarDias(h2, -20), dias: 15, contagem: "uteis", calendario: "jf", vencimento: somarDias(h2, 1), hora: "", local: "", feito: false, responsavel: null, obs: "", criado_em: agora }
    ];
    const hon = [
      { id: novoId(), caso_id: casos[1].id, descricao: "Entrada", valor: 500, vencimento: somarDias(h2, -20), pago_em: somarDias(h2, -19), forma: "Pix", obs: "", criado_em: agora },
      { id: novoId(), caso_id: casos[1].id, descricao: "Parcela 2 de 3", valor: 500, vencimento: somarDias(h2, -5), pago_em: null, forma: "", obs: "", criado_em: agora },
      { id: novoId(), caso_id: casos[0].id, descricao: "\xCAxito: 30% dos atrasados", valor: 0, vencimento: null, pago_em: null, forma: "", obs: "Valor definido quando sair o benef\xEDcio.", criado_em: agora }
    ];
    const and = [
      { id: novoId(), caso_id: casos[1].id, data: somarDias(h2, -30), tipo: "fase", texto: "Pedido protocolado no INSS.", autor: "m-c", criado_em: agora },
      { id: novoId(), caso_id: casos[0].id, data: somarDias(h2, -12), tipo: "nota", texto: "Cliente mandou RG, CPF e comprovante.", autor: "m-b", criado_em: agora }
    ];
    return { membros: MEMBROS_DEMO, clientes: cli, casos, prazos, documentos: docs, honorarios: hon, andamentos: and, publicacoes: [], config: {}, usuario: null };
  }
  function arquivosDemo(db) {
    const c = db.clientes[0];
    if (!c) return;
    const k = db.casos.find((x) => x.cliente_id === c.id), item = db.documentos.find((d) => k && d.caso_id === k.id && /^Contrato e procura/.test(d.nome));
    const hoje = hojeISO(), quando = (d) => somarDias(hoje, d) + "T13:00:00.000Z";
    const novo = (categoria, nome, texto, extra = {}) => {
      const conteudo = pdfFicticio(texto), id2 = novoId(), caminho = caminhoNovo(c.id, nome, "application/pdf", id2.slice(0, 8));
      db.arquivos_conteudo[caminho] = "data:application/pdf;base64," + btoa(conteudo);
      const a = { id: id2, cliente_id: c.id, caso_id: null, documento_id: null, categoria, nome, caminho, mime: "application/pdf", tamanho: conteudo.length, origem: "painel", origem_ref: null, enviado_por: "m-b", criado_em: quando(-11), ...extra };
      db.arquivos.push(a);
      return a;
    };
    const ct = novo("contrato", "Contrato de honor\xE1rios assinado.pdf", "Contrato de honorarios (exemplo)", { caso_id: k?.id || null, documento_id: item?.id || null });
    const pr = novo("procuracao", "Procura\xE7\xE3o assinada.pdf", "Procuracao (exemplo)", { caso_id: k?.id || null, origem: "drive", origem_ref: "demo-drive-1", enviado_por: null, criado_em: quando(-30) });
    const rg = novo("documento_pessoal", "RG da cliente.pdf", "RG (exemplo)", { origem: "drive", origem_ref: "demo-drive-2", enviado_por: null, criado_em: quando(-30) });
    Object.assign(c, {
      nome_mae: "Joana Exemplo da Silva",
      sexo: "feminino",
      nacionalidade: "Brasileira",
      uf: "BA",
      dados_origem: { nome_mae: { arquivo_id: rg.id, fonte: "RG", em: hoje }, sexo: { arquivo_id: pr.id, fonte: "procura\xE7\xE3o", em: hoje }, nacionalidade: { arquivo_id: pr.id, fonte: "procura\xE7\xE3o", em: hoje }, uf: { arquivo_id: ct.id, fonte: "contrato", em: hoje } },
      dados_conflitos: [{ campo: "estado_civil", tipo: "documentos", em: hoje, valores: [{ valor: "casado", arquivo_id: ct.id, fonte: "contrato" }, { valor: "solteiro", arquivo_id: pr.id, fonte: "procura\xE7\xE3o" }] }]
    });
  }
  var radarDemo = () => AMOSTRA_DEMO.map((x, i) => ({ ...x, id: novoId(), estado: "novo", origem: "amostra", criado_em: new Date(Date.now() - i * 6e4).toISOString() }));
  function zapDemo(clis) {
    const c = clis[0], c2 = clis[1], min = (m2) => new Date(Date.now() - m2 * 6e4).toISOString(), out = [];
    const m = (cli, de_mim, tipo, texto, minAtras, extra = {}) => out.push({ id: novoId(), cliente_id: cli.id, wa_id: "demo-" + out.length, de_mim, tipo, texto, enviado_em: min(minAtras), criado_em: min(minAtras), transcrito: tipo === "audio", ...extra });
    m(c, true, "texto", "Bom dia, Maria! Para dar entrada no BPC, preciso do laudo m\xE9dico atualizado e do Cad\xDAnico.", 60 * 26);
    m(c, false, "audio", "Bom dia doutor, o laudo eu pego amanh\xE3 no posto, o Cad\xDAnico t\xE1 atualizado sim, fiz m\xEAs passado.", 60 * 25);
    m(c, false, "documento", null, 95, { arquivo: "demo/laudo.pdf", arquivo_nome: "laudo-medico.pdf", mime: "application/pdf", tamanho: 182e3 });
    m(c, false, "texto", "Pronto doutor, mandei o laudo. Falta mais alguma coisa?", 94);
    m(c2, false, "imagem", "Foto da carta do INSS", 30, { arquivo: "demo/carta.jpg", arquivo_nome: "carta-inss.jpg", mime: "image/jpeg", tamanho: 24e4 });
    return out;
  }
  var robosDemo = () => [
    { nome: "radar", ultima_execucao: new Date((/* @__PURE__ */ new Date()).setHours(6, 2, 0, 0)).toISOString(), ok: true, detalhe: { lidas: 320, candidatos: 9, gravadas: 3, atualizacoes: 1 } },
    { nome: "whatsapp", ultima_execucao: new Date(Date.now() - 6e4).toISOString(), ok: true, detalhe: { clientes: 2 } }
  ];
  var lerDemo = () => {
    let db;
    try {
      db = JSON.parse(localStorage.getItem(CHAVE)) || semente();
    } catch {
      db = semente();
    }
    for (const t of [...TABELAS, "eventos"]) db[t] || (db[t] = []);
    if (!db.radar_itens.length && !db.radar_semeado) {
      db.radar_itens = radarDemo();
      db.radar_semeado = true;
    }
    if (!db.zap_semeado && db.clientes?.length) {
      db.whatsapp_msgs = zapDemo(db.clientes);
      db.zap_semeado = true;
    }
    db.arquivos_conteudo || (db.arquivos_conteudo = {});
    if (!db.arquivos_semeado && db.clientes?.length) {
      arquivosDemo(db);
      db.arquivos_semeado = true;
    }
    if (!db.modelos_semeado) {
      const s2 = semearModelosDemo(db.radar_itens, novoId);
      db.modelos = s2.modelos;
      db.modelos_ajustes = s2.ajustes;
      db.modelos_semeado = true;
    }
    db.robos || (db.robos = robosDemo());
    return db;
  };
  var gravarDemo = (db) => localStorage.setItem(CHAVE, JSON.stringify(db));
  async function sessaoAtual() {
    if (modo === "demo") {
      const db = lerDemo();
      return db.usuario ? { id: db.usuario, email: MEMBROS_DEMO.find((m) => m.user_id === db.usuario)?.email } : null;
    }
    const { data, error } = await sb.auth.getSession();
    if (error) falha(error);
    return data.session ? { id: data.session.user.id, email: data.session.user.email } : null;
  }
  async function sair() {
    if (modo === "demo") {
      const db = lerDemo();
      db.usuario = null;
      gravarDemo(db);
      return;
    }
    const { error } = await sb.auth.signOut({ scope: "local" });
    if (error) falha(error);
  }
  function aoMudarSessao(fn) {
    if (sb) sb.auth.onAuthStateChange((ev) => fn(ev));
  }
  async function lerTudo(tabela) {
    const PAG = 1e3, out = [];
    for (let de = 0; ; de += PAG) {
      const { data, error } = await sb.from(tabela).select("*").order("criado_em", { ascending: true }).order("id", { ascending: true }).range(de, de + PAG - 1);
      if (error) falha(error);
      out.push(...data);
      if (data.length < PAG) return out;
    }
  }
  async function carregarTudo() {
    if (modo === "demo") {
      const db = lerDemo();
      gravarDemo(db);
      return { ...db, config: { ...CONFIG_PADRAO, ...db.config } };
    }
    const out = {};
    const [mem, cfg, rob, ...resto] = await Promise.all([
      sb.from("membros").select("*").order("nome"),
      sb.from("config").select("*"),
      sb.from("robos_status").select("*"),
      ...TABELAS.map((t) => lerTudo(t))
    ]);
    for (const r of [mem, cfg]) if (r.error) falha(r.error);
    out.robos = rob.error ? [] : rob.data;
    out.membros = mem.data;
    out.config = { ...CONFIG_PADRAO, ...Object.fromEntries(cfg.data.map((c) => [c.chave, c.valor])) };
    TABELAS.forEach((t, i) => out[t] = resto[i]);
    return out;
  }
  var LIMPA = (obj) => Object.fromEntries(Object.entries(obj).filter(([k]) => !["id", "criado_em", "criado_por", "atualizado_em", "autor"].includes(k)));
  async function inserir(tabela, obj) {
    if (!TABELAS.includes(tabela)) throw new Error("tabela inv\xE1lida");
    if (modo === "demo") {
      if (tabela === "modelos_ajustes") throw new Error(traduz("row-level security"));
      const db = lerDemo();
      const linha = { ...LIMPA(obj), id: novoId(), criado_em: (/* @__PURE__ */ new Date()).toISOString(), criado_por: db.usuario };
      if (tabela === "andamentos") {
        linha.autor = db.usuario;
        linha.data = linha.data || hojeISO();
      }
      if (tabela === "whatsapp_saida") {
        linha.status = "pendente";
        linha.criado_por = db.usuario;
      }
      db[tabela].push(linha);
      gravarDemo(db);
      return linha;
    }
    const { data, error } = await sb.from(tabela).insert(LIMPA(obj)).select().single();
    if (error) falha(error);
    return data;
  }
  async function inserirVarios(tabela, lista) {
    if (!lista.length) return [];
    if (modo === "demo") {
      const out = [];
      for (const o of lista) out.push(await inserir(tabela, o));
      return out;
    }
    const { data, error } = await sb.from(tabela).insert(lista.map(LIMPA)).select();
    if (error) falha(error);
    return data;
  }
  async function alterar(tabela, id2, patch) {
    if (!TABELAS.includes(tabela)) throw new Error("tabela inv\xE1lida");
    if (modo === "demo") {
      const db = lerDemo();
      const i = db[tabela].findIndex((x) => x.id === id2);
      if (i < 0) throw new Error("registro n\xE3o encontrado");
      if (tabela === "modelos_ajustes") {
        const e = patch.estado;
        if (!["sugerido", "ajustado", "descartado"].includes(e)) throw new Error(traduz("row-level security"));
        patch = { estado: e, decidido_por: e === "sugerido" ? null : db.usuario, decidido_em: e === "sugerido" ? null : (/* @__PURE__ */ new Date()).toISOString() };
      }
      const antes = db[tabela][i];
      if (tabela === "arquivos") patch = Object.fromEntries(Object.entries(patch).filter(([k]) => ["nome", "categoria", "caso_id", "documento_id"].includes(k)));
      db[tabela][i] = { ...antes, ...LIMPA(patch), atualizado_em: (/* @__PURE__ */ new Date()).toISOString() };
      const novo = db[tabela][i];
      if (tabela === "arquivos" && novo.documento_id && novo.documento_id !== antes.documento_id) {
        const d = db.documentos.find((x) => x.id === novo.documento_id);
        if (d) {
          novo.caso_id || (novo.caso_id = d.caso_id);
          if (!d.recebido) {
            d.recebido = true;
            d.recebido_em = hojeISO();
          }
        }
      }
      if (tabela === "clientes") {
        const mudou = (k) => (novo[k] ?? null) !== (antes[k] ?? null);
        if (!("dados_origem" in patch) && antes.dados_origem) novo.dados_origem = Object.fromEntries(Object.entries(antes.dados_origem).filter(([k]) => !mudou(k)));
        if (!("dados_conflitos" in patch) && Array.isArray(antes.dados_conflitos)) novo.dados_conflitos = antes.dados_conflitos.filter((x) => !mudou(x.campo));
      }
      gravarDemo(db);
      return novo;
    }
    const { data, error } = await sb.from(tabela).update(LIMPA(patch)).eq("id", id2).select().single();
    if (error) falha(error);
    return data;
  }
  async function apagar(tabela, id2) {
    if (!TABELAS.includes(tabela)) throw new Error("tabela inv\xE1lida");
    if (modo === "demo") {
      const db = lerDemo();
      const papel = MEMBROS_DEMO.find((m) => m.user_id === db.usuario)?.papel;
      if (papel !== "admin" && !["documentos", "andamentos", "radar_acoes"].includes(tabela)) throw new Error(traduz("row-level security"));
      if (tabela === "clientes" && db.casos.some((c) => c.cliente_id === id2)) throw new Error(traduz("violates foreign key casos"));
      if (tabela === "clientes" && db.arquivos.some((a) => a.cliente_id === id2)) throw new Error(traduz("violates foreign key arquivos"));
      if (tabela === "casos") {
        for (const a of db.arquivos) if (a.caso_id === id2) {
          a.caso_id = null;
          a.documento_id = null;
        }
      }
      if (tabela === "documentos") {
        for (const a of db.arquivos) if (a.documento_id === id2) a.documento_id = null;
      }
      db[tabela] = db[tabela].filter((x) => x.id !== id2);
      if (tabela === "casos") for (const t of ["prazos", "documentos", "honorarios", "andamentos"]) db[t] = db[t].filter((x) => x.caso_id !== id2);
      gravarDemo(db);
      return;
    }
    const { data, error } = await sb.from(tabela).delete().eq("id", id2).select();
    if (error) falha(error);
    if (!data || !data.length) throw new Error(traduz("row-level security"));
  }

  // js/honorarios-dados.js
  var modo2 = modo;
  var sessaoAtual2 = () => sessaoAtual();
  var sair2 = () => sair();
  var aoMudarSessao2 = (fn) => aoMudarSessao(fn);
  var CHAVE2 = "honorarios-ss-demo-v1";
  var MEMBROS = [
    { user_id: "m-admin", nome: "S\xF3cio A", papel: "admin", ativo: true },
    { user_id: "m-b", nome: "S\xF3cio B", papel: "admin", ativo: true },
    { user_id: "m-c", nome: "S\xF3cio C", papel: "admin", ativo: true },
    { user_id: "m-d", nome: "S\xF3cio D", papel: "admin", ativo: true }
  ];
  var NOMES = ["Maria", "Jos\xE9", "Ana", "Jo\xE3o", "Francisca", "Ant\xF4nio", "Luzia", "Pedro", "Raimunda", "Carlos", "Josefa", "Paulo", "Rita", "Marcos", "Sebastiana", "Lucas", "Joana", "Rafael", "Helena", "Severino", "C\xEDcera", "Daniel", "Marta", "Tiago"];
  var SOBRENOMES = ["da Silva", "Santos", "Souza", "Lima", "Oliveira", "Costa", "Pereira", "Almeida", "Ferreira", "Rocha", "Barbosa", "Nascimento"];
  var PREV = ["BPC/LOAS (defici\xEAncia)", "BPC/LOAS (idoso)", "Aposentadoria por idade rural", "Aux\xEDlio por incapacidade", "Sal\xE1rio-maternidade", "Pens\xE3o por morte", "Revis\xE3o de benef\xEDcio"];
  var OUTRAS = [["Fam\xEDlia", "Div\xF3rcio consensual"], ["Fam\xEDlia", "Alimentos"], ["Consumidor", "Cobran\xE7a indevida"], ["Trabalhista", "Verbas rescis\xF3rias"], ["C\xEDvel", "Indeniza\xE7\xE3o"]];
  var id = () => crypto.randomUUID ? crypto.randomUUID() : String(Date.now()) + Math.random().toString(16).slice(2);
  function sorteador(semente2) {
    let a = semente2 >>> 0;
    const rnd = () => {
      a = a + 1831565813 >>> 0;
      let t = a;
      t = Math.imul(t ^ t >>> 15, t | 1);
      t ^= t + Math.imul(t ^ t >>> 7, t | 61);
      return ((t ^ t >>> 14) >>> 0) / 4294967296;
    };
    return { rnd, entre: (x, y) => x + Math.floor(rnd() * (y - x + 1)), um: (l) => l[Math.floor(rnd() * l.length)], chance: (p) => rnd() < p };
  }
  function sementeDemo(hoje = hojeISO()) {
    const S = sorteador(2212), agora = (/* @__PURE__ */ new Date()).toISOString();
    const socios = MEMBROS.map((m) => m.user_id);
    const clientes = [], casos = [], hon = [];
    const lanca = (caso_id, descricao, valor, vencimento, pago_em, forma, obs = null) => hon.push({ id: id(), caso_id, descricao, valor, vencimento, pago_em, forma: pago_em ? forma : null, obs, criado_em: agora });
    const pagou = (venc, atrasoMax) => {
      const p = somarDias(venc, S.entre(-3, atrasoMax));
      return p > hoje ? hoje : p;
    };
    for (let i = 0; i < 26; i++) {
      const cli = { id: id(), nome: `${NOMES[i % NOMES.length]} Exemplo ${SOBRENOMES[i * 5 % SOBRENOMES.length]}`, telefone: "7590000" + String(1e3 + i), cidade: S.um(["Feira de Santana", "Salvador", "Serrinha", "Santo Est\xEAv\xE3o"]), criado_em: agora };
      clientes.push(cli);
      const prev = i < 19, [area, tipo] = prev ? ["Previdenci\xE1rio", S.um(PREV)] : S.um(OUTRAS);
      const k = {
        id: id(),
        cliente_id: cli.id,
        area: AREAS.includes(area) ? area : "C\xEDvel",
        tipo,
        trilha: "prev",
        fase: "analise",
        status: S.chance(0.85) ? "ativo" : "encerrado",
        captado_por: S.um(socios),
        responsavel: S.chance(0.12) ? null : S.um(socios),
        criado_em: agora
      };
      casos.push(k);
      const inicio = somarMeses(hoje, -S.entre(1, 13));
      const dia = String(S.entre(5, 25)).padStart(2, "0");
      const v0 = inicio.slice(0, 8) + dia;
      const forma = S.um(["Pix", "Pix", "Pix", "Boleto", "Transfer\xEAncia", "Dinheiro"]);
      if (prev) {
        lanca(k.id, "Entrada do contrato", S.um([300, 400, 500, 600, 800]), v0, pagou(v0, 2), forma);
        const n = S.entre(4, 12), parcela = S.um([150, 200, 250, 300, 350, 400]), mau = S.chance(0.15);
        for (let p = 1; p <= n; p++) {
          const venc = somarMeses(v0, p);
          const vencido = venc < hoje;
          const pago = vencido && !(mau && p > n / 2) && S.chance(0.94) ? pagou(venc, S.chance(0.3) ? 25 : 6) : null;
          lanca(k.id, `Parcela do contrato (${p} de ${n})`, parcela, venc, pago, forma);
        }
        if (S.chance(0.35)) {
          const ve = somarMeses(hoje, -S.entre(0, 10)).slice(0, 8) + "15";
          const vp = ve <= hoje;
          lanca(k.id, "\xCAxito: 30% dos atrasados (RPV)", S.entre(25, 110) * 100, ve, vp && S.chance(0.9) ? pagou(ve, 20) : null, "Alvar\xE1 ou RPV");
        } else lanca(k.id, "\xCAxito: 30% dos atrasados", 0, null, null, null, "Valor definido quando sair o benef\xEDcio.");
      } else {
        const total = S.um([1500, 2e3, 2500, 3e3, 4e3]);
        if (S.chance(0.5)) lanca(k.id, "Honor\xE1rios \xE0 vista", total, v0, pagou(v0, 3), forma);
        else {
          const n = S.um([3, 4, 5, 6]);
          for (let p = 0; p < n; p++) {
            const venc = somarMeses(v0, p);
            lanca(k.id, `Honor\xE1rios contratuais (${p + 1} de ${n})`, Math.round(total / n), venc, venc < hoje && S.chance(0.85) ? pagou(venc, 10) : null, forma);
          }
        }
      }
    }
    return { membros: MEMBROS, config: { ...CONFIG_PADRAO }, clientes, casos, honorarios: hon, andamentos: [] };
  }
  var lerDemo2 = () => {
    let db;
    try {
      db = JSON.parse(localStorage.getItem(CHAVE2));
    } catch {
      db = null;
    }
    if (!db || !Array.isArray(db.honorarios)) {
      db = sementeDemo();
      gravarDemo2(db);
    }
    return db;
  };
  var gravarDemo2 = (db) => localStorage.setItem(CHAVE2, JSON.stringify(db));
  async function carregar() {
    if (modo2 === "demo") {
      const db = lerDemo2();
      return { ...db, config: { ...CONFIG_PADRAO, ...db.config } };
    }
    const t = await carregarTudo();
    return { membros: t.membros, config: t.config, clientes: t.clientes, casos: t.casos, honorarios: t.honorarios };
  }
  var TAB = ["honorarios", "andamentos"];
  var confere = (tabela) => {
    if (!TAB.includes(tabela)) throw new Error("tabela inv\xE1lida");
  };
  async function inserirVarios2(tabela, lista) {
    confere(tabela);
    if (modo2 !== "demo") return inserirVarios(tabela, lista);
    const db = lerDemo2(), out = lista.map((o) => ({ ...o, id: id(), criado_em: (/* @__PURE__ */ new Date()).toISOString() }));
    db[tabela] = [...db[tabela] || [], ...out];
    gravarDemo2(db);
    return out;
  }
  async function inserir2(tabela, obj) {
    return (await inserirVarios2(tabela, [obj]))[0];
  }
  async function alterar2(tabela, idReg, patch) {
    confere(tabela);
    if (modo2 !== "demo") return alterar(tabela, idReg, patch);
    const db = lerDemo2(), i = db[tabela].findIndex((x) => x.id === idReg);
    if (i < 0) throw new Error("Lan\xE7amento n\xE3o encontrado. Atualize a p\xE1gina.");
    db[tabela][i] = { ...db[tabela][i], ...patch, id: idReg };
    gravarDemo2(db);
    return db[tabela][i];
  }
  async function apagar2(tabela, idReg) {
    confere(tabela);
    if (modo2 !== "demo") return apagar(tabela, idReg);
    const db = lerDemo2();
    db[tabela] = db[tabela].filter((x) => x.id !== idReg);
    gravarDemo2(db);
  }

  // js/honorarios-ui.js
  function h(tag, attrs, ...filhos) {
    const el = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs || {})) {
      if (v == null || v === false) continue;
      if (k === "class") el.className = v;
      else if (k.startsWith("on") && typeof v === "function") el.addEventListener(k.slice(2), v);
      else if (k === "value") el.value = v;
      else if (k === "checked") el.checked = !!v;
      else el.setAttribute(k, v === true ? "" : String(v));
    }
    for (const f of filhos.flat(Infinity)) if (f != null && f !== false) el.append(f instanceof Node ? f : String(f));
    return el;
  }
  var NS = "http://www.w3.org/2000/svg";
  function s(tag, attrs, ...filhos) {
    const el = document.createElementNS(NS, tag);
    for (const [k, v] of Object.entries(attrs || {})) {
      if (v == null || v === false) continue;
      if (k.startsWith("on") && typeof v === "function") el.addEventListener(k.slice(2), v);
      else el.setAttribute(k, String(v));
    }
    for (const f of filhos.flat(Infinity)) if (f != null && f !== false) el.append(f instanceof Node ? f : document.createTextNode(String(f)));
    return el;
  }
  function aviso(txt, ruim = false) {
    document.querySelectorAll(".aviso").forEach((e) => e.remove());
    const a = h("div", { class: "aviso" + (ruim ? " ruim" : ""), role: ruim ? "alert" : "status" }, txt);
    document.body.append(a);
    setTimeout(() => a.remove(), ruim ? 6e3 : 3e3);
  }
  async function tenta(fn, ok) {
    try {
      const r = await fn();
      if (ok) aviso(ok);
      return r;
    } catch (e) {
      aviso(e.message || String(e), true);
      return void 0;
    }
  }
  var confirma = (texto, botao = "Confirmar") => new Promise((ok) => {
    const dlg = h("dialog", { "aria-label": "Confirmar" }, h(
      "form",
      { method: "dialog" },
      h("h2", {}, "Confirmar"),
      h("p", {}, texto),
      h("div", { class: "rodape-form" }, h("button", { class: "bt linha", value: "n" }, "Cancelar"), h("button", { class: "bt perigo", value: "s" }, botao))
    ));
    document.body.append(dlg);
    dlg.addEventListener("close", () => {
      ok(dlg.returnValue === "s");
      dlg.remove();
    });
    dlg.showModal();
  });
  function formulario(titulo, campos, valores, aoSalvar, { botao = "Salvar", aoMudar, antes, extra } = {}) {
    const dlg = h("dialog", { "aria-label": titulo });
    const erro = h("div", { class: "erro", hidden: true, role: "alert" });
    const inputs = {}, caixas = {};
    const grade = h("div", { class: "campos" }, campos.map((c) => {
      const idc = "h-" + c.k + "-" + Math.random().toString(36).slice(2, 7);
      const v = valores?.[c.k];
      let inp;
      if (c.t === "textarea") inp = h("textarea", { id: idc, name: c.k, maxlength: c.max || 2e3 }, v ?? "");
      else if (c.t === "select") inp = h("select", { id: idc, name: c.k, required: c.req }, c.op.map(([ov, ol]) => h("option", { value: ov, selected: String(v ?? "") === String(ov) }, ol)));
      else inp = h("input", {
        id: idc,
        name: c.k,
        type: c.t === "money" ? "text" : c.t || "text",
        inputmode: c.t === "money" ? "decimal" : null,
        value: c.t === "money" && v != null && v !== "" ? String(v).replace(".", ",") : v ?? "",
        min: c.min,
        max: c.max,
        maxlength: [void 0, "text"].includes(c.t) ? c.maxlen || 200 : null,
        placeholder: c.ph,
        autocomplete: "off"
      });
      inputs[c.k] = inp;
      if (aoMudar) for (const ev of ["input", "change"]) inp.addEventListener(ev, () => aoMudar(ler(), inputs, mostrar));
      return caixas[c.k] = h("div", { class: "campo" + (c.largo || c.t === "textarea" ? " largo" : "") }, h("label", { for: idc }, c.l + (c.req ? " *" : "")), inp, c.ajuda ? h("span", { class: "ajuda" }, c.ajuda) : null);
    }));
    const mostrar = (k, sim) => {
      if (caixas[k]) caixas[k].hidden = !sim;
    };
    function ler() {
      const o = {};
      for (const c of campos) {
        if (caixas[c.k].hidden) {
          o[c.k] = null;
          continue;
        }
        const el = inputs[c.k];
        o[c.k] = c.t === "number" ? el.value === "" ? null : Number(el.value) : ["date", "select"].includes(c.t) ? el.value || null : el.value.trim();
      }
      return o;
    }
    const salvar = h("button", { class: "bt ouro", type: "submit" }, botao);
    const form = h(
      "form",
      { method: "dialog" },
      h("h2", {}, titulo),
      antes || null,
      grade,
      extra || null,
      erro,
      h("div", { class: "rodape-form" }, h("button", { class: "bt linha", type: "button", onclick: () => dlg.close() }, "Cancelar"), salvar)
    );
    form.addEventListener("submit", async (ev) => {
      ev.preventDefault();
      erro.hidden = true;
      salvar.disabled = true;
      try {
        const o = ler();
        for (const c of campos) {
          if (c.req && (o[c.k] == null || o[c.k] === "")) throw new Error(`Preencha: ${c.l}.`);
          if (c.t === "money") o[c.k] = o[c.k] == null || o[c.k] === "" ? null : lerValor(o[c.k]);
        }
        await aoSalvar(o);
        dlg.close();
      } catch (e) {
        erro.textContent = e.message || String(e);
        erro.hidden = false;
      } finally {
        salvar.disabled = false;
      }
    });
    dlg.append(form);
    document.body.append(dlg);
    dlg.addEventListener("close", () => dlg.remove());
    dlg.showModal();
    if (aoMudar) aoMudar(ler(), inputs, mostrar);
    return { dlg, inputs };
  }
  var dicaEl = null;
  function dica(alvo, conteudo) {
    const mostrar = (ev) => {
      if (!dicaEl) {
        dicaEl = h("div", { class: "hon-dica", role: "tooltip", id: "hon-dica" });
        document.body.append(dicaEl);
      }
      dicaEl.replaceChildren(...conteudo());
      dicaEl.hidden = false;
      const r = alvo.getBoundingClientRect(), w = dicaEl.offsetWidth, hh = dicaEl.offsetHeight;
      let x = ev && ev.clientX != null && ev.type !== "focus" ? ev.clientX + 14 : r.left + r.width / 2 - w / 2;
      let y = ev && ev.clientY != null && ev.type !== "focus" ? ev.clientY - hh - 12 : r.top - hh - 8;
      x = Math.max(8, Math.min(x, innerWidth - w - 8));
      if (y < 8) y = (ev?.clientY ?? r.bottom) + 16;
      dicaEl.style.left = x + scrollX + "px";
      dicaEl.style.top = y + scrollY + "px";
      alvo.setAttribute("aria-describedby", "hon-dica");
    };
    const esconder = () => {
      if (dicaEl) dicaEl.hidden = true;
      alvo.removeAttribute("aria-describedby");
    };
    alvo.addEventListener("pointermove", mostrar);
    alvo.addEventListener("focus", mostrar);
    alvo.addEventListener("pointerleave", esconder);
    alvo.addEventListener("blur", esconder);
  }
  var esconderDica = () => {
    if (dicaEl) dicaEl.hidden = true;
  };

  // js/honorarios-graficos.js
  var seq = 0;
  var graficoAtual = null;
  var LARGURA_A4 = 660;
  addEventListener("beforeprint", () => graficoAtual?.(LARGURA_A4));
  addEventListener("afterprint", () => graficoAtual?.());
  function cartaoGrafico({ id: id2, titulo, sub, legenda: legenda2, grafico, tabela, classe = "" }) {
    const idT = "tab-" + (id2 || ++seq);
    const t = h("div", { class: "vista-tabela", id: idT, hidden: true }, tabela);
    const bt = h("button", { class: "bt linha pq ver-tabela", type: "button", "aria-expanded": "false", "aria-controls": idT, onclick: () => {
      const abrir = t.hidden;
      t.hidden = !abrir;
      bt.setAttribute("aria-expanded", String(abrir));
      bt.textContent = abrir ? "Ver gr\xE1fico" : "Ver em tabela";
      g.hidden = abrir;
    } }, "Ver em tabela");
    const g = h("div", { class: "area-grafico" }, grafico);
    return h(
      "section",
      { class: "cartao grafico " + classe, id: id2, "aria-label": titulo },
      h("header", {}, h("div", {}, h("h2", {}, titulo), sub ? h("p", { class: "s" }, sub) : null), bt),
      legenda2 || null,
      g,
      t
    );
  }
  function tabelaSimples(colunas, linhas, rodape) {
    return h(
      "table",
      { class: "tab tab-vista" },
      h("thead", {}, h("tr", {}, colunas.map((c, i) => h("th", { scope: "col", class: i ? "n" : null }, c)))),
      h("tbody", {}, linhas.map((l) => h("tr", {}, l.map((v, i) => i ? h("td", { class: "n" }, v) : h("th", { scope: "row" }, v))))),
      rodape ? h("tfoot", {}, h("tr", {}, rodape.map((v, i) => i ? h("td", { class: "n" }, v) : h("th", { scope: "row" }, v)))) : null
    );
  }
  var legenda = (itens) => h("ul", { class: "legenda", "aria-label": "Legenda" }, itens.map(([classe, txt]) => h("li", {}, h("span", { class: "chave " + classe, "aria-hidden": "true" }), txt)));
  function colunasMensais(serie) {
    const caixa = h("div", { class: "colunas", role: "group", "aria-label": "Entradas por m\xEAs: recebido e previsto" });
    let largura = 0;
    const desenhar = (forcar) => {
      const W = forcar || Math.max(280, Math.floor(caixa.clientWidth || 600));
      if (W === largura) return;
      largura = W;
      const top = 24, plotH = 190, base = top + plotH, esq = 50, dir = 6, H = base + 30;
      const teto = tetoEixo(Math.max(...serie.map((m) => Math.max(m.recebido, m.previsto)))), y = (v) => base - v / teto * plotH;
      const banda = (W - esq - dir) / serie.length, bw = Math.max(4, Math.min(24, (banda - 8) / 2)), par = bw * 2 + 2;
      const coluna = (x, v, classe) => {
        const alt = base - y(v);
        if (!(alt > 0.5)) return null;
        const r = Math.min(4, bw / 2, alt), yt = base - alt;
        return s("path", { class: "marca " + classe, d: `M${x},${base}V${yt + r}Q${x},${yt} ${x + r},${yt}H${x + bw - r}Q${x + bw},${yt} ${x + bw},${yt + r}V${base}Z` });
      };
      const passoRot = banda < 30 ? 2 : 1;
      const svg = s(
        "svg",
        { width: W, height: H, viewBox: `0 0 ${W} ${H}`, "aria-hidden": "true", focusable: "false" },
        [0, 1, 2, 3, 4].map((i) => {
          const v = teto / 4 * i, yy = Math.round(y(v)) + 0.5;
          return [i ? s("line", { class: "linha-grade", x1: esq, x2: W - dir, y1: yy, y2: yy }) : null, s("text", { class: "eixo", x: esq - 6, y: yy + 4, "text-anchor": "end" }, v ? valorCurto(v) : "0")];
        }),
        serie.map((m, i) => {
          const x0 = esq + i * banda, xc = x0 + banda / 2, xb = xc - par / 2, mes = Number(m.am.slice(5, 7)) - 1;
          const rot = mes === 0 || i === 0 ? `${MESES_CURTOS[mes]}/${m.am.slice(2, 4)}` : MESES_CURTOS[mes];
          return s(
            "g",
            { class: "mes" },
            s("rect", { class: "realce", x: x0 + 1, y: top - 6, width: Math.max(0, banda - 2), height: plotH + 6, rx: 4 }),
            coluna(xb, m.recebido, "s1"),
            coluna(xb + bw + 2, m.previsto, "s2"),
            (serie.length - 1 - i) % passoRot === 0 ? s("text", { class: "eixo", x: xc, y: base + 18, "text-anchor": "middle" }, rot) : null
          );
        }),
        s("line", { class: "base", x1: esq, x2: W - dir, y1: base + 0.5, y2: base + 0.5 })
      );
      const ult = serie[serie.length - 1];
      if (ult.recebido > 0 && banda >= 44) {
        const xb = esq + (serie.length - 1) * banda + banda / 2 - par / 2;
        svg.append(s("text", { class: "rotulo", x: xb + bw, y: y(ult.recebido) - 6, "text-anchor": "end" }, valorCurto(ult.recebido)));
      }
      const alvos = serie.map((m, i) => {
        const r = h("button", { type: "button", class: "alvo-mes", "aria-label": `${nomeMes(m.am)}: recebido ${moeda(m.recebido)}, previsto ${moeda(m.previsto)}` });
        r.style.left = esq + i * banda + "px";
        r.style.width = banda + "px";
        r.style.top = top - 6 + "px";
        r.style.height = plotH + 6 + "px";
        const g = svg.querySelectorAll("g.mes")[i];
        dica(r, () => [
          h("b", {}, MESES[Number(m.am.slice(5, 7)) - 1] + " de " + m.am.slice(0, 4)),
          h("div", { class: "linha-dica" }, h("span", { class: "traco s1", "aria-hidden": "true" }), h("strong", {}, moeda(m.recebido)), " recebido"),
          h("div", { class: "linha-dica" }, h("span", { class: "traco s2", "aria-hidden": "true" }), h("strong", {}, moeda(m.previsto)), " previsto")
        ]);
        for (const [ev, on] of [["pointerenter", true], ["focus", true], ["pointerleave", false], ["blur", false]]) r.addEventListener(ev, () => g.classList.toggle("ativo", on));
        return r;
      });
      caixa.replaceChildren(svg, ...alvos);
    };
    new ResizeObserver(() => desenhar()).observe(caixa);
    graficoAtual = desenhar;
    requestAnimationFrame(desenhar);
    return caixa;
  }
  function barrasH(itens, { cor = () => "s1", total, detalhe } = {}) {
    const max = Math.max(...itens.map((x) => x.valor), 0);
    if (!(max > 0)) return null;
    const soma2 = total ?? itens.reduce((a, x) => a + x.valor, 0);
    return h("ul", { class: "barras-h" }, itens.map((x, i) => {
      const pct = soma2 ? Math.round(x.valor / soma2 * 1e3) / 10 : 0;
      const barra = h("span", { class: "barra " + cor(x, i) });
      barra.style.width = x.valor > 0 ? Math.max(0.6, x.valor / max * 100) + "%" : "0";
      const li = h(
        "li",
        { tabindex: "0", "aria-label": `${x.rotulo}: ${moeda(x.valor)}, ${pct.toLocaleString("pt-BR")}% do total${detalhe ? ", " + detalhe(x) : ""}` },
        h("span", { class: "nome" }, x.rotulo),
        h("span", { class: "trilho" }, barra),
        h("span", { class: "valor" }, moeda(x.valor))
      );
      dica(li, () => [h("b", {}, x.rotulo), h("div", {}, h("strong", {}, moeda(x.valor)), ` \xB7 ${pct.toLocaleString("pt-BR")}% do total`), detalhe ? h("div", { class: "s" }, detalhe(x)) : null]);
      return li;
    }));
  }

  // js/honorarios.js
  var E = { dados: null, eu: null, membro: null, f: null, ultimaAtividade: Date.now(), carregadoEm: 0 };
  var raiz = () => document.getElementById("app");
  var nomeMembro = (id2) => E.dados?.membros.find((m) => m.user_id === id2)?.nome || "";
  var TEMA_CHAVE = "painel-tema";
  var midiaEscura = window.matchMedia ? window.matchMedia("(prefers-color-scheme: dark)") : null;
  var temaEscolhido = () => {
    try {
      return localStorage.getItem(TEMA_CHAVE) || "claro";
    } catch {
      return "claro";
    }
  };
  var ehEscuro = () => {
    const t = temaEscolhido();
    return t === "escuro" || t === "auto" && !!midiaEscura?.matches;
  };
  function aplicarTema() {
    document.documentElement.dataset.tema = ehEscuro() ? "escuro" : "claro";
    document.querySelectorAll(".bt-tema").forEach((b) => b.setAttribute("aria-pressed", String(ehEscuro())));
  }
  aplicarTema();
  midiaEscura?.addEventListener?.("change", aplicarTema);
  window.addEventListener("storage", (e) => {
    if (e.key === TEMA_CHAVE) aplicarTema();
  });
  function telaPortaria(titulo, texto, extra) {
    raiz().replaceChildren(h("div", { class: "entrada" }, h(
      "div",
      { class: "caixa" },
      h("img", { src: "img/logo-simbolo.webp", alt: "" }),
      h("h1", {}, "SILVA & SANTOS"),
      h("p", { class: "sub" }, "Honor\xE1rios"),
      h("div", { class: "portaria" }, h("h2", {}, titulo), h("p", {}, texto), h("a", { class: "bt ouro", href: "index.html" }, "Entrar pelo Painel"), extra || null)
    )));
  }
  var telaEntrar = (msg) => telaPortaria("Entre pelo Painel", msg || "Os honor\xE1rios usam o mesmo login do Painel. Entre por l\xE1 e volte para esta p\xE1gina.");
  async function recarregar() {
    E.dados = await carregar();
    E.carregadoEm = Date.now();
    E.membro = E.dados.membros.find((m) => m.user_id === E.eu.id) || null;
  }
  function mudar(patch, soTabela = false) {
    E.f = { ...E.f, ...patch };
    history.replaceState(null, "", location.pathname + location.search + montarEndereco(E.f));
    if (soTabela) desenharTabela();
    else tela();
  }
  function filtroAtivo() {
    const f = E.f, partes = [];
    if (f.socio) partes.push(nomeMembro(f.socio) + (f.papel === "captou" ? " (trouxe o caso)" : f.papel === "conduz" ? " (conduz o caso)" : " (trouxe ou conduz)"));
    if (f.area) partes.push(f.area);
    if (f.cliente) partes.push(E.dados.clientes.find((c) => c.id === f.cliente)?.nome || "cliente");
    if (f.sit) partes.push(SITUACOES[f.sit]);
    return partes;
  }
  function controlePeriodo() {
    const per = E.f.per, hoje = hojeISO();
    const tipo = h("select", { "aria-label": "Tipo de per\xEDodo", "data-foco": "tipo", onchange: (e) => {
      const t = e.target.value;
      const novo = t === "mes" ? { tipo: t, ref: per.ate.slice(0, 7) } : t === "trimestre" ? { tipo: t, ref: trimestreDe(per.ate) } : t === "ano" ? { tipo: t, ref: per.ate.slice(0, 4) } : { tipo: t, de: per.de, ate: per.ate };
      mudar({ per: periodo(novo, hoje) });
    } }, Object.entries(TIPOS_PERIODO).map(([v, l]) => h("option", { value: v, selected: per.tipo === v }, l)));
    let ref;
    if (per.tipo === "mes") ref = h("input", { type: "month", value: per.ref, "aria-label": "M\xEAs", "data-foco": "mes", onchange: (e) => {
      if (amValido(e.target.value)) mudar({ per: periodo({ tipo: "mes", ref: e.target.value }, hoje) });
    } });
    else if (per.tipo === "trimestre") {
      const [a, q] = per.ref.split("-");
      ref = [
        h("select", { "aria-label": "Trimestre", "data-foco": "tri", onchange: (e) => mudar({ per: periodo({ tipo: "trimestre", ref: `${a}-${e.target.value}` }, hoje) }) }, [1, 2, 3, 4].map((n) => h("option", { value: n, selected: String(n) === q }, `${n}\xBA trimestre`))),
        h("input", { type: "number", class: "ano", min: 2e3, max: 2100, value: a, "aria-label": "Ano do trimestre", "data-foco": "anotri", onchange: (e) => {
          if (/^\d{4}$/.test(e.target.value)) mudar({ per: periodo({ tipo: "trimestre", ref: `${e.target.value}-${q}` }, hoje) });
        } })
      ];
    } else if (per.tipo === "ano") ref = h("input", { type: "number", class: "ano", min: 2e3, max: 2100, value: per.ref, "aria-label": "Ano", "data-foco": "ano", onchange: (e) => {
      if (/^\d{4}$/.test(e.target.value)) mudar({ per: periodo({ tipo: "ano", ref: e.target.value }, hoje) });
    } });
    else ref = [
      h("input", { type: "date", value: per.de, "aria-label": "De", "data-foco": "de", onchange: (e) => {
        if (isoValida(e.target.value)) mudar({ per: periodo({ tipo: "intervalo", de: e.target.value, ate: per.ate }, hoje) });
      } }),
      h("input", { type: "date", value: per.ate, "aria-label": "At\xE9", "data-foco": "ate", onchange: (e) => {
        if (isoValida(e.target.value)) mudar({ per: periodo({ tipo: "intervalo", de: per.de, ate: e.target.value }, hoje) });
      } })
    ];
    return h(
      "div",
      { class: "periodo", role: "group", "aria-label": "Per\xEDodo" },
      h("button", { class: "bt linha pq seta", type: "button", "aria-label": "Per\xEDodo anterior", title: "Per\xEDodo anterior", "data-foco": "ant", onclick: () => mudar({ per: moverPeriodo(per, -1, hoje) }) }, "\u2039"),
      tipo,
      ref,
      h("button", { class: "bt linha pq seta", type: "button", "aria-label": "Pr\xF3ximo per\xEDodo", title: "Pr\xF3ximo per\xEDodo", "data-foco": "prox", onclick: () => mudar({ per: moverPeriodo(per, 1, hoje) }) }, "\u203A")
    );
  }
  function linhaFiltros() {
    const d = E.dados, f = E.f;
    const comHon = new Set(d.honorarios.map((x) => x.caso_id));
    const casosCom = d.casos.filter((k) => comHon.has(k.id));
    const areas = [...new Set(casosCom.map((k) => k.area || "Sem \xE1rea"))].sort((a, b) => a.localeCompare(b, "pt-BR"));
    const idsCli = new Set(casosCom.map((k) => k.cliente_id));
    const clientes = d.clientes.filter((c) => idsCli.has(c.id)).sort((a, b) => a.nome.localeCompare(b.nome, "pt-BR"));
    const sel = (rot, foco, valor, opcoes, aoMudar, extra = {}) => h("select", { "aria-label": rot, title: rot, "data-foco": foco, onchange: (e) => aoMudar(e.target.value), ...extra }, opcoes.map(([v, l]) => h("option", { value: v, selected: String(valor) === String(v) }, l)));
    const algum = f.socio || f.area || f.cliente || f.sit;
    return h(
      "div",
      { class: "filtros-hon", role: "search", "aria-label": "Filtros dos honor\xE1rios" },
      controlePeriodo(),
      sel("S\xF3cio", "socio", f.socio, [["", "Todos os s\xF3cios"], ...d.membros.filter((m) => m.ativo || m.user_id === f.socio).map((m) => [m.user_id, m.nome])], (v) => mudar({ socio: v })),
      sel("Papel do s\xF3cio no caso", "papel", f.papel, [["qualquer", "Trouxe ou conduz"], ["captou", "S\xF3 quem trouxe"], ["conduz", "S\xF3 quem conduz"]], (v) => mudar({ papel: v }), { disabled: !f.socio }),
      sel("\xC1rea do direito", "area", f.area, [["", "Todas as \xE1reas"], ...areas.map((a) => [a, a])], (v) => mudar({ area: v })),
      sel("Cliente", "cliente", f.cliente, [["", "Todos os clientes"], ...clientes.map((c) => [c.id, c.nome])], (v) => mudar({ cliente: v })),
      sel("Situa\xE7\xE3o", "sit", f.sit, [["", "Todas as situa\xE7\xF5es"], ...Object.entries(SITUACOES)], (v) => mudar({ sit: v })),
      algum ? h("button", { class: "bt linha pq", type: "button", "data-foco": "limpar", onclick: () => mudar({ socio: "", papel: "qualquer", area: "", cliente: "", sit: "" }) }, "Limpar filtros") : null
    );
  }
  var kpi = (rotulo, valor, detalhe, { alerta, hero, id: id2 } = {}) => h("div", { class: "cartao kpi" + (alerta ? " alerta" : "") + (hero ? " hero" : ""), id: id2 }, h("div", { class: "r" }, rotulo), h("div", { class: "v" }, valor), detalhe ? h("div", { class: "d" }, detalhe) : null);
  var pl = (n, um, varios) => `${n} ${n === 1 ? um : varios}`;
  var cache = null;
  function tela() {
    esconderDica();
    const foco = document.activeElement?.dataset?.foco, y = scrollY;
    const d = E.dados, f = E.f, per = f.per, hoje = hojeISO();
    const todas = enriquecer(d, hoje);
    const filtradas = filtrar(todas, { socio: f.socio, papel: f.papel, area: f.area, cliente: f.cliente, sit: f.sit });
    const doPer = filtradas.filter((l) => noPeriodo(l, per, hoje));
    cache = doPer;
    const n = numeros(doPer), prev = previsao(filtradas, hoje), serie = serieMensal(filtradas, per.ate.slice(0, 7));
    const div = divisao(doPer, d.casos, d.config, per, d.membros), areas = porArea(doPer), clientes = maioresClientes(doPer), idade = aging(doPer);
    const filtros = filtroAtivo();
    const topo = h("header", { class: "topo hon-topo" }, h(
      "div",
      { class: "c" },
      h("a", { class: "logo", href: "index.html#/painel", title: "Voltar ao Painel" }, h("img", { src: "img/logo-simbolo.webp", alt: "", width: 30, height: 43 }), h("span", {}, h("b", {}, "Silva & Santos"), h("small", {}, "Honor\xE1rios"))),
      h(
        "div",
        { class: "hon-topo-acoes" },
        h("span", { class: "nome-eu" }, E.membro?.nome || ""),
        h("button", { type: "button", class: "bt-tema", "aria-pressed": String(ehEscuro()), title: "Alternar tema claro e escuro", onclick: () => {
          try {
            localStorage.setItem(TEMA_CHAVE, ehEscuro() ? "claro" : "escuro");
          } catch {
          }
          aplicarTema();
          tela();
        } }, "Tema escuro"),
        h("a", { class: "voltar", href: "index.html#/painel" }, "Voltar ao Painel")
      )
    ));
    const impressao = h(
      "div",
      { class: "so-impressao", "aria-hidden": "true" },
      h("img", { src: "img/logo-simbolo.webp", alt: "" }),
      h("div", {}, h("b", {}, "SILVA & SANTOS"), h("span", {}, "Resumo de honor\xE1rios: " + per.rotulo), h("small", {}, (filtros.length ? "Filtro: " + filtros.join(" \xB7 ") + ". " : "") + `Emitido em ${dataBR(hoje)}${E.membro?.nome ? " por " + E.membro.nome : ""}.`))
    );
    const cab = h(
      "div",
      { class: "cab" },
      h(
        "div",
        {},
        h("div", { class: "pre" }, "Honor\xE1rios do escrit\xF3rio"),
        h("h1", {}, "Honor\xE1rios de ", h("i", {}, per.rotulo)),
        h("p", {}, "Recebido, a receber, atrasado e a divis\xE3o entre os s\xF3cios.")
      ),
      h(
        "div",
        { class: "acoes" },
        h("button", { class: "bt ouro", type: "button", onclick: () => lancar() }, "Lan\xE7ar honor\xE1rio"),
        h("button", { class: "bt linha", type: "button", onclick: exportarCSV }, "Exportar planilha"),
        h("button", { class: "bt linha", type: "button", onclick: () => window.print() }, "Imprimir ou salvar PDF")
      )
    );
    const prevTxt = prev.porMes.filter((m) => m.valor).map((m) => `${MESES_CURTOS[Number(m.am.slice(5, 7)) - 1]} ${moeda(m.valor)}`).join(" \xB7 ");
    const tg = totalGeral(filtradas);
    const totalGeral2 = h(
      "section",
      { class: "cartao total-geral", id: "total-geral", "aria-label": "Total recebido at\xE9 agora" },
      h(
        "div",
        { class: "tg-principal" },
        h("div", { class: "r" }, "Total recebido at\xE9 agora"),
        h("div", { class: "v" }, moeda(tg.recebido)),
        h("div", { class: "d" }, tg.n ? `${pl(tg.n, "pagamento", "pagamentos")} de ${pl(tg.clientes, "cliente", "clientes")}, desde ${dataBR(tg.desde)}` + (filtros.length ? ". Com o filtro aplicado." : ". Soma de tudo, sem depender do per\xEDodo.") : "Nenhum pagamento lan\xE7ado ainda.")
      ),
      h(
        "div",
        { class: "tg-lado" },
        h("div", { class: "r" }, "Em aberto"),
        h("div", { class: "v2" }, moeda(tg.emAberto)),
        h("div", { class: "d" }, tg.nAberto ? pl(tg.nAberto, "lan\xE7amento a receber ou atrasado", "lan\xE7amentos a receber ou atrasados") : "Nada em aberto.")
      )
    );
    const kpis = h(
      "div",
      { class: "kpis", "aria-label": "N\xFAmeros do per\xEDodo" },
      kpi("Recebido no per\xEDodo", moeda(n.recebido), n.nRecebido ? `${pl(n.nRecebido, "pagamento", "pagamentos")} de ${pl(n.casosPagos, "caso", "casos")}` : "Nenhum pagamento no per\xEDodo.", { hero: true, id: "kpi-recebido" }),
      kpi("A receber no per\xEDodo", moeda(n.aReceber), n.nAReceber ? pl(n.nAReceber, "lan\xE7amento em dia", "lan\xE7amentos em dia") : "Nada a vencer no per\xEDodo.", { id: "kpi-areceber" }),
      kpi("Atrasado", moeda(n.atrasado), n.nAtrasado ? `${pl(n.nAtrasado, "lan\xE7amento vencido", "lan\xE7amentos vencidos")} at\xE9 ${dataBR(per.ate < hoje ? per.ate : hoje)}` : "Nenhum atraso.", { alerta: n.nAtrasado > 0, id: "kpi-atrasado" }),
      kpi("Ticket m\xE9dio por caso", moeda(n.ticket), n.casosPagos ? `Recebido dividido por ${pl(n.casosPagos, "caso que pagou", "casos que pagaram")}` : "Sem pagamento para calcular.", { id: "kpi-ticket" }),
      kpi("\xCAxitos sem data", String(n.exitos), n.exitos ? n.exitosValor ? `${moeda(n.exitosValor)} estimados` : "Valor definido quando sair o benef\xEDcio." : "Nenhum \xEAxito pendente.", { id: "kpi-exitos" }),
      kpi("Previs\xE3o dos pr\xF3ximos 3 meses", moeda(prev.total), prev.n ? `${dataBR(prev.de)} a ${dataBR(prev.ate)}${prevTxt ? ": " + prevTxt : ""}` : "Nada a vencer nos pr\xF3ximos 3 meses.", { id: "kpi-previsao" })
    );
    const vazio = (t) => h("p", { class: "vazio" }, t);
    const gMeses = cartaoGrafico({
      id: "g-meses",
      classe: "largo",
      titulo: "Entradas por m\xEAs",
      sub: `Recebido (pela data do pagamento) e previsto (pelo vencimento, pago ou n\xE3o). 12 meses at\xE9 ${nomeMes(per.ate.slice(0, 7))}.`,
      legenda: legenda([["s1", "Recebido"], ["s2", "Previsto"]]),
      grafico: serie.some((m) => m.recebido || m.previsto) ? colunasMensais(serie) : vazio("Nenhum lan\xE7amento nestes 12 meses."),
      tabela: tabelaSimples(
        ["M\xEAs", "Recebido", "Previsto"],
        serie.map((m) => [nomeMes(m.am), moeda(m.recebido), moeda(m.previsto)]),
        ["Total", moeda(serie.reduce((a, m) => a + m.recebido, 0)), moeda(serie.reduce((a, m) => a + m.previsto, 0))]
      )
    });
    const regra = div.regra || {};
    const gDiv = cartaoGrafico({
      id: "g-divisao",
      titulo: "Divis\xE3o entre os s\xF3cios",
      sub: `Regra do Painel: ${regra.captou}% para quem trouxe o caso, ${regra.conduziu}% para quem conduz e ${regra.escritorio}% para o caixa.` + (div.semDono ? ` O caixa inclui ${moeda(div.semDono)} de casos sem s\xF3cio definido.` : ""),
      grafico: barrasH(div.itens, { total: div.total }) || vazio("Nenhum recebimento no per\xEDodo para dividir."),
      tabela: tabelaSimples(["S\xF3cio", "Valor"], div.itens.map((x) => [x.rotulo, moeda(x.valor)]), ["Total recebido", moeda(div.total)])
    });
    const gArea = cartaoGrafico({
      id: "g-area",
      titulo: "Recebido por \xE1rea do direito",
      grafico: barrasH(areas, { detalhe: (x) => pl(x.n, "pagamento", "pagamentos") }) || vazio("Nenhum recebimento no per\xEDodo."),
      tabela: tabelaSimples(["\xC1rea", "Pagamentos", "Recebido"], areas.map((x) => [x.rotulo, String(x.n), moeda(x.valor)]))
    });
    const gCli = cartaoGrafico({
      id: "g-clientes",
      titulo: "Maiores clientes",
      sub: "Pelo que foi recebido no per\xEDodo.",
      grafico: barrasH(clientes, { total: n.recebido, detalhe: (x) => pl(x.n, "pagamento", "pagamentos") }) || vazio("Nenhum recebimento no per\xEDodo."),
      tabela: tabelaSimples(["Cliente", "Pagamentos", "Recebido"], clientes.map((x) => [x.rotulo, String(x.n), moeda(x.valor)]))
    });
    const gIdade = cartaoGrafico({
      id: "g-atraso",
      titulo: "Atrasados por tempo de atraso",
      sub: "Vencidos e n\xE3o pagos, contados at\xE9 hoje.",
      legenda: idade.some((x) => x.n) ? legenda(idade.map((x, i) => ["i" + (i + 1), x.rotulo])) : null,
      grafico: barrasH(idade, { cor: (x, i) => "i" + (i + 1), detalhe: (x) => pl(x.n, "lan\xE7amento", "lan\xE7amentos") }) || vazio("Nenhum honor\xE1rio atrasado."),
      tabela: tabelaSimples(["Tempo de atraso", "Lan\xE7amentos", "Valor"], idade.map((x) => [x.rotulo, String(x.n), moeda(x.valor)]), ["Total", String(n.nAtrasado), moeda(n.atrasado)])
    });
    const secTab = h("section", { class: "cartao lancamentos", id: "lancamentos", "aria-label": "Lan\xE7amentos" });
    raiz().replaceChildren(...[
      modo2 === "demo" ? h("div", { class: "demo" }, "Modo demonstra\xE7\xE3o: dados fict\xEDcios, guardados s\xF3 neste navegador.") : null,
      topo,
      h(
        "main",
        { class: "c hon", id: "conteudo" },
        impressao,
        cab,
        linhaFiltros(),
        h("p", { class: "filtro-ativo", "aria-live": "polite" }, `${pl(doPer.length, "lan\xE7amento", "lan\xE7amentos")} em ${per.rotulo}` + (filtros.length ? ` \xB7 Filtro: ${filtros.join(" \xB7 ")}` : "") + "."),
        totalGeral2,
        kpis,
        h("div", { class: "graficos" }, gMeses, gDiv, gArea, gCli, gIdade),
        secTab
      )
    ].filter(Boolean));
    desenharTabela();
    if (foco) document.querySelector(`[data-foco="${foco}"]`)?.focus();
    scrollTo(0, y);
  }
  var SELO = { recebido: "ok", areceber: "atencao", atrasado: "urgente", exito: "cinza" };
  var ORDENS = [
    ["vencimento:asc", "Vencimento, mais antigo primeiro"],
    ["vencimento:desc", "Vencimento, mais recente primeiro"],
    ["valor:desc", "Maior valor primeiro"],
    ["valor:asc", "Menor valor primeiro"],
    ["cliente:asc", "Cliente, de A a Z"],
    ["sit:asc", "Situa\xE7\xE3o, atrasados primeiro"],
    ["pago_em:desc", "Pagamento mais recente"]
  ];
  function desenharTabela() {
    const sec = document.getElementById("lancamentos");
    if (!sec || !cache) return;
    const f = E.f, hoje = hojeISO();
    const linhas = ordenar(filtrar(cache, { q: f.q }), f.ord, f.dir);
    const tot = linhas.reduce((a, l) => a + l.valor, 0), rec = linhas.filter((l) => l.sit === "recebido").reduce((a, l) => a + l.valor, 0);
    const busca = sec.querySelector("input[type=search]"), pos = busca && document.activeElement === busca ? busca.selectionStart : null;
    const th = (col, rot) => h(
      "th",
      { scope: "col", class: col === "valor" ? "n" : null, "aria-sort": f.ord === col ? f.dir === "asc" ? "ascending" : "descending" : null },
      h("button", { type: "button", class: "ordena", onclick: () => mudar({ ord: col, dir: f.ord === col && f.dir === "asc" ? "desc" : "asc" }, true) }, rot, h("span", { class: "seta-ord", "aria-hidden": "true" }, f.ord === col ? f.dir === "asc" ? " \u25B2" : " \u25BC" : ""))
    );
    const linha = (l) => h(
      "tr",
      { class: "sit-" + l.sit },
      h("td", { "data-rot": "Vencimento" }, l.vencimento ? dataBR(l.vencimento) : "sem data"),
      h("td", { "data-rot": "Cliente" }, h("a", { class: "t", href: "index.html#/caso/" + encodeURIComponent(l.caso_id), title: "Abrir o caso no Painel" }, l.cliente), h("span", { class: "s" }, [l.tipo_caso, l.area !== l.tipo_caso ? l.area : null].filter(Boolean).join(" \xB7 "))),
      h("td", { "data-rot": "Descri\xE7\xE3o" }, h("span", { class: "desc" }, l.descricao), [l.forma, l.obs].some(Boolean) ? h("span", { class: "s" }, [l.forma, l.obs].filter(Boolean).join(" \xB7 ")) : null),
      h("td", { "data-rot": "Valor", class: "n" }, l.valor ? moeda(l.valor) : "a definir"),
      h("td", { "data-rot": "Situa\xE7\xE3o" }, h("span", { class: "selo " + SELO[l.sit] }, SITUACOES[l.sit]), l.sit === "atrasado" ? h("span", { class: "s" }, `h\xE1 ${pl(l.diasAtraso, "dia", "dias")}`) : null),
      h("td", { "data-rot": "Pago em", class: l.pago_em ? null : "sem-valor" }, l.pago_em ? dataBR(l.pago_em) : ""),
      h("td", { class: "acoes-linha" }, h(
        "div",
        { class: "botoes" },
        l.sit !== "recebido" ? h("button", { class: "bt azul pq", type: "button", "aria-label": `Registrar pagamento: ${l.descricao}, ${l.cliente}`, onclick: () => registrarPagamento(l) }, "Recebi") : null,
        h("button", { class: "bt linha pq", type: "button", "aria-label": `Editar: ${l.descricao}, ${l.cliente}`, onclick: () => editar(l) }, "Editar"),
        h("button", { class: "bt perigo pq", type: "button", "aria-label": `Apagar: ${l.descricao}, ${l.cliente}`, onclick: () => apagarLancamento(l) }, "Apagar")
      ))
    );
    const corpo = f.grupo ? agrupar(linhas, f.grupo).map((g) => h(
      "tbody",
      { class: "grupo" },
      h("tr", { class: "cab-grupo" }, h("th", { scope: "rowgroup", colspan: 7 }, h("b", {}, g.rotulo), h("span", { class: "s" }, ` ${pl(g.linhas.length, "lan\xE7amento", "lan\xE7amentos")} \xB7 recebido ${moeda(g.recebido)} \xB7 em aberto ${moeda(g.aberto)}`))),
      g.linhas.map(linha)
    )) : [h("tbody", {}, linhas.map(linha))];
    sec.replaceChildren(
      h("header", {}, h("div", {}, h("h2", {}, "Lan\xE7amentos"), h("p", { class: "s" }, `${pl(linhas.length, "lan\xE7amento", "lan\xE7amentos")} \xB7 total ${moeda(tot)} \xB7 recebido ${moeda(rec)} \xB7 em aberto ${moeda(tot - rec)}`))),
      h(
        "div",
        { class: "ferramentas" },
        h("input", {
          type: "search",
          value: f.q,
          placeholder: "Buscar cliente, descri\xE7\xE3o, forma...",
          "aria-label": "Buscar nos lan\xE7amentos",
          "data-foco": "busca",
          maxlength: 80,
          oninput: (e) => mudar({ q: e.target.value.slice(0, 80) }, true)
        }),
        h(
          "select",
          { "aria-label": "Agrupar lan\xE7amentos", "data-foco": "grupo", onchange: (e) => mudar({ grupo: e.target.value }, true) },
          [["", "Sem agrupar"], ["cliente", "Agrupar por cliente"], ["caso", "Agrupar por caso"]].map(([v, l]) => h("option", { value: v, selected: f.grupo === v }, l))
        ),
        // no celular a tabela vira cartões e o cabeçalho some: a ordem vai por esta lista
        h(
          "select",
          { class: "so-celular", "aria-label": "Ordenar lan\xE7amentos", "data-foco": "ordem", onchange: (e) => {
            const [ord, dir] = e.target.value.split(":");
            mudar({ ord, dir }, true);
          } },
          ORDENS.map(([v, l]) => h("option", { value: v, selected: `${f.ord}:${f.dir}` === v }, l))
        )
      ),
      linhas.length ? h("div", { class: "rolagem-tab" }, h(
        "table",
        { class: "tab tab-hon" + (f.grupo ? " agrupada" : "") },
        h("caption", { class: "oculto" }, `Lan\xE7amentos de ${f.per.rotulo}`),
        h("thead", {}, h("tr", {}, th("vencimento", "Vencimento"), th("cliente", "Cliente e caso"), th("descricao", "Descri\xE7\xE3o"), th("valor", "Valor"), th("sit", "Situa\xE7\xE3o"), th("pago_em", "Pago em"), h("th", { scope: "col", class: "col-acoes" }, "A\xE7\xF5es"))),
        corpo
      )) : h("p", { class: "vazio" }, f.q ? "Nenhum lan\xE7amento encontrado com essa busca." : "Nenhum lan\xE7amento neste per\xEDodo com estes filtros.")
    );
    if (pos != null) {
      const b = sec.querySelector("input[type=search]");
      b.focus();
      b.setSelectionRange(pos, pos);
    }
  }
  var opcoesForma = (atual) => [["", "N\xE3o informada"], ...FORMAS.map((x) => [x, x]), ...atual && !FORMAS.includes(atual) ? [[atual, atual]] : []];
  var valorTxt = (l) => l.valor ? moeda(l.valor) : "sem valor";
  async function depoisDeGravar(msg) {
    await recarregar();
    tela();
    if (msg) aviso(msg);
  }
  async function anotarNoCaso(casoId, valor, descricao) {
    try {
      await inserir2("andamentos", { caso_id: casoId, tipo: "honorario", texto: `Recebido ${moeda(valor)}: ${descricao}.` });
      return true;
    } catch {
      return false;
    }
  }
  function conferePagamento(pago) {
    if (!isoValida(pago)) throw new Error("Informe a data do pagamento.");
    if (pago > hojeISO()) throw new Error("A data do pagamento n\xE3o pode ser depois de hoje.");
  }
  function lancar() {
    const d = E.dados;
    const nomeCli = (k) => d.clientes.find((c) => c.id === k.cliente_id)?.nome || "";
    const casos = [...d.casos].sort((a, b) => (a.status === "encerrado") - (b.status === "encerrado") || nomeCli(a).localeCompare(nomeCli(b), "pt-BR"));
    if (!casos.length) return aviso("Cadastre um caso no Painel primeiro.", true);
    const sugerido = E.f.cliente ? casos.find((k) => k.cliente_id === E.f.cliente)?.id : "";
    const previa = h("p", { class: "previa", "aria-live": "polite" });
    formulario("Lan\xE7ar honor\xE1rio", [
      { k: "caso_id", l: "Caso", t: "select", req: true, largo: true, op: [["", "Escolha o caso"], ...casos.map((k) => [k.id, `${nomeCli(k)} \xB7 ${k.tipo || k.area}${k.status === "encerrado" ? " (encerrado)" : ""}`])] },
      { k: "modalidade", l: "Modalidade", t: "select", op: Object.entries(MODALIDADES) },
      { k: "descricao", l: "Descri\xE7\xE3o", req: true, largo: true, ph: "Ex.: contrato de honor\xE1rios, entrada, \xEAxito", maxlen: 200 },
      { k: "parcelas", l: "N\xFAmero de parcelas", t: "number", min: 2, max: 60, ajuda: "De 2 a 60." },
      { k: "modoValor", l: "O valor informado \xE9", t: "select", op: [["parcela", "O valor de cada parcela"], ["total", "O valor total, dividido nas parcelas"]] },
      { k: "valor", l: "Valor (R$)", t: "money", ph: "1.200,00" },
      { k: "vencimento", l: "Vencimento", t: "date" },
      { k: "forma", l: "Forma de pagamento", t: "select", op: opcoesForma("") },
      { k: "obs", l: "Observa\xE7\xE3o", largo: true, ph: "Ex.: 30% dos atrasados, definido quando sair o benef\xEDcio", maxlen: 500 }
    ], { caso_id: sugerido, modalidade: "avista", parcelas: 10, modoValor: "parcela", vencimento: hojeISO() }, async (o) => {
      const lista = parcelar(o);
      await inserirVarios2("honorarios", lista);
      await depoisDeGravar(lista.length > 1 ? `${lista.length} parcelas lan\xE7adas.` : "Honor\xE1rio lan\xE7ado.");
    }, { botao: "Lan\xE7ar", extra: previa, aoMudar: (o, inp, mostrar) => {
      const parc = o.modalidade === "parcelado", exito = o.modalidade === "exito";
      mostrar("parcelas", parc);
      mostrar("modoValor", parc);
      const rot = (k, t) => {
        const l = inp[k].labels?.[0];
        if (l) l.textContent = t;
      };
      rot("valor", exito ? "Valor estimado (R$), se j\xE1 souber" : parc ? o.modoValor === "total" ? "Valor total (R$) *" : "Valor de cada parcela (R$) *" : "Valor (R$) *");
      rot("vencimento", exito ? "Data prevista, se j\xE1 souber" : parc ? "Primeiro vencimento *" : "Vencimento *");
      try {
        const l = parcelar({ ...o, valor: o.valor ? lerValor(o.valor) : 0, caso_id: o.caso_id || "x", descricao: o.descricao || "x" });
        const total = l.reduce((a, x) => a + x.valor, 0);
        previa.textContent = l.length > 1 ? `${l.length} parcelas de ${moeda(l[0].valor)}${l[l.length - 1].valor !== l[0].valor ? ` (a \xFAltima de ${moeda(l[l.length - 1].valor)})` : ""}, de ${dataBR(l[0].vencimento)} a ${dataBR(l[l.length - 1].vencimento)}. Total: ${moeda(total)}.` : exito ? '\xCAxito: aparece em "\xCAxitos sem data" at\xE9 ter data e valor.' : `Uma cobran\xE7a de ${moeda(total)} com vencimento em ${dataBR(l[0].vencimento)}.`;
      } catch {
        previa.textContent = "";
      }
    } });
  }
  function registrarPagamento(l) {
    formulario("Registrar pagamento", [
      { k: "valor", l: "Valor recebido (R$)", t: "money", req: true },
      { k: "pago_em", l: "Pago em", t: "date", req: true, max: hojeISO() },
      { k: "forma", l: "Forma de pagamento", t: "select", op: opcoesForma(l.forma) },
      { k: "obs", l: "Observa\xE7\xE3o", t: "textarea", max: 500 }
    ], { valor: l.valor || "", pago_em: hojeISO(), forma: l.forma || "Pix", obs: l.obs || "" }, async (o) => {
      if (!(o.valor > 0)) throw new Error("Informe o valor recebido.");
      conferePagamento(o.pago_em);
      await alterar2("honorarios", l.id, { valor: o.valor, pago_em: o.pago_em, forma: o.forma || null, obs: o.obs || null });
      const anotou = await anotarNoCaso(l.caso_id, o.valor, l.descricao);
      await depoisDeGravar(anotou ? "Pagamento registrado e anotado no caso." : "Pagamento registrado. N\xE3o consegui anotar no andamento do caso: anote pelo Painel.");
    }, { botao: "Registrar pagamento", antes: h("p", { class: "contexto" }, h("b", {}, l.cliente), ` \xB7 ${l.descricao}` + (l.vencimento ? ` \xB7 vence em ${dataBR(l.vencimento)}` : "")) });
  }
  function editar(l) {
    formulario("Editar lan\xE7amento", [
      { k: "descricao", l: "Descri\xE7\xE3o", req: true, largo: true, maxlen: 200 },
      { k: "valor", l: "Valor (R$)", t: "money", req: true },
      { k: "vencimento", l: "Vencimento", t: "date", ajuda: "Em branco: \xEAxito sem data." },
      { k: "pago_em", l: "Pago em", t: "date", ajuda: "Em branco: ainda n\xE3o pago.", max: hojeISO() },
      { k: "forma", l: "Forma de pagamento", t: "select", op: opcoesForma(l.forma) },
      { k: "obs", l: "Observa\xE7\xE3o", t: "textarea", max: 500 }
    ], { descricao: l.descricao, valor: l.valor, vencimento: l.vencimento || "", pago_em: l.pago_em || "", forma: l.forma || "", obs: l.obs || "" }, async (o) => {
      if (o.vencimento && !isoValida(o.vencimento)) throw new Error("Data de vencimento inv\xE1lida.");
      if (o.pago_em) conferePagamento(o.pago_em);
      if (o.pago_em && !(o.valor > 0)) throw new Error("Para marcar como pago, informe o valor recebido.");
      await alterar2("honorarios", l.id, { descricao: o.descricao, valor: o.valor ?? 0, vencimento: o.vencimento || null, pago_em: o.pago_em || null, forma: o.forma || null, obs: o.obs || null });
      const anotou = o.pago_em && !l.pago_em ? await anotarNoCaso(l.caso_id, o.valor, o.descricao) : true;
      await depoisDeGravar(anotou ? "Lan\xE7amento salvo." : "Lan\xE7amento salvo. N\xE3o consegui anotar no andamento do caso: anote pelo Painel.");
    }, { antes: h("p", { class: "contexto" }, h("b", {}, l.cliente), " \xB7 " + l.tipo_caso) });
  }
  async function apagarLancamento(l) {
    if (!await confirma(`Apagar o lan\xE7amento "${l.descricao}" de ${l.cliente} (${valorTxt(l)})? N\xE3o d\xE1 para desfazer.`, "Apagar")) return;
    const ok = await tenta(() => apagar2("honorarios", l.id).then(() => true));
    if (ok) await depoisDeGravar("Lan\xE7amento apagado.");
  }
  function exportarCSV() {
    const f = E.f, linhas = ordenar(filtrar(cache || [], { q: f.q }), f.ord, f.dir);
    if (!linhas.length) return aviso("Nada para exportar com estes filtros.", true);
    const csv = paraCSV(linhasCSV(linhas, nomeMembro), COLUNAS_CSV);
    const a = h("a", { href: URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" })), download: `honorarios-silva-santos-${f.per.de}-a-${f.per.ate}.csv` });
    document.body.append(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 1e4);
    aviso(`Planilha baixada com ${pl(linhas.length, "lan\xE7amento", "lan\xE7amentos")}.`);
  }
  async function iniciar() {
    raiz().replaceChildren(h("p", { class: "carregando" }, "Carregando os honor\xE1rios..."));
    try {
      await recarregar();
    } catch (e) {
      return telaPortaria("N\xE3o consegui carregar", (e.message || String(e)) + " Tente de novo em instantes.", h("button", { class: "bt linha", type: "button", onclick: iniciar }, "Tentar de novo"));
    }
    if (!E.membro || !E.membro.ativo) return telaPortaria("Acesso aguardando libera\xE7\xE3o", "Seu acesso ainda n\xE3o foi liberado. Pe\xE7a a um s\xF3cio para liberar em Configura\xE7\xE3o, no Painel.");
    E.f = lerEndereco(location.hash, hojeISO());
    history.replaceState(null, "", location.pathname + location.search + montarEndereco(E.f));
    tela();
  }
  window.addEventListener("hashchange", () => {
    if (!E.dados || !E.f || location.hash === montarEndereco(E.f)) return;
    document.querySelectorAll("dialog[open]").forEach((x) => x.close());
    E.f = lerEndereco(location.hash, hojeISO());
    tela();
  });
  for (const ev of ["click", "keydown", "touchstart"]) window.addEventListener(ev, () => E.ultimaAtividade = Date.now(), { passive: true });
  setInterval(async () => {
    if (!E.dados) return;
    if (Date.now() - E.ultimaAtividade > (E.dados.config.sair_apos_min || 60) * 6e4) {
      E.dados = null;
      document.querySelectorAll("dialog[open]").forEach((x) => x.close());
      try {
        await sair2();
      } catch {
      }
      telaEntrar("Voc\xEA saiu sozinho depois de um tempo sem uso. Entre de novo pelo Painel.");
    }
  }, 3e4);
  document.addEventListener("visibilitychange", async () => {
    if (!E.dados || document.visibilityState !== "visible" || Date.now() - E.carregadoEm < 6e4 || document.querySelector("dialog[open]") || /^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement?.tagName || "")) return;
    try {
      await recarregar();
      tela();
    } catch {
    }
  });
  aoMudarSessao2((ev) => {
    if (ev === "SIGNED_OUT" && E.dados) {
      E.dados = null;
      telaEntrar();
    }
  });
  (async () => {
    try {
      E.eu = await sessaoAtual2();
    } catch {
      E.eu = null;
    }
    if (E.eu) iniciar();
    else telaEntrar();
  })();
})();
