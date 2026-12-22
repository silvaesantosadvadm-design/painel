(() => {
  var __defProp = Object.defineProperty;
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };

  // js/dados.js
  var dados_exports = {};
  __export(dados_exports, {
    TABELAS: () => TABELAS,
    alterar: () => alterar,
    alterarMembro: () => alterarMembro,
    aoMudarSessao: () => aoMudarSessao,
    apagar: () => apagar,
    apagarArquivo: () => apagarArquivo,
    calcularVencimento: () => calcularVencimento,
    carregarTudo: () => carregarTudo,
    criarAcesso: () => criarAcesso,
    entrar: () => entrar,
    enviarArquivo: () => enviarArquivo,
    esqueciSenha: () => esqueciSenha,
    guardarDoZap: () => guardarDoZap,
    inserir: () => inserir,
    inserirVarios: () => inserirVarios,
    lerZap: () => lerZap,
    linkArquivo: () => linkArquivo,
    listarEventos: () => listarEventos,
    modo: () => modo,
    sair: () => sair,
    salvarConfig: () => salvarConfig,
    sessaoAtual: () => sessaoAtual,
    testarIntegracao: () => testarIntegracao,
    trocarSenha: () => trocarSenha,
    zerarDemo: () => zerarDemo
  });

  // js/config.js
  var SUPABASE_URL = "https://jhfkitfrmrarxkfspxmk.supabase.co";
  var SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImpoZmtpdGZybXJhcnhrZnNweG1rIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTc5MzYxMDMsImV4cCI6MjExMzUxMjEwM30.7OJUNhQoDl3HTqDkiY4RzK7Te-VoBLzArlh3rwAr1Nc";

  // js/regras.js
  var regras_exports = {};
  __export(regras_exports, {
    AREAS: () => AREAS,
    CALENDARIOS: () => CALENDARIOS,
    CONFIG_PADRAO: () => CONFIG_PADRAO,
    DOCUMENTOS: () => DOCUMENTOS,
    MODELOS_PRAZO: () => MODELOS_PRAZO,
    PASSO_DA_FASE: () => PASSO_DA_FASE,
    TIPOS_PREV: () => TIPOS_PREV,
    TRILHAS: () => TRILHAS,
    acharFalhas: () => acharFalhas,
    calcularVencimento: () => calcularVencimento,
    clientesSemNoticia: () => clientesSemNoticia,
    combina: () => combina,
    dataBR: () => dataBR,
    dataBRDia: () => dataBRDia,
    dataCurta: () => dataCurta,
    dataPlanilha: () => dataPlanilha,
    diaSemana: () => diaSemana,
    diasEntre: () => diasEntre,
    diasUteisAte: () => diasUteisAte,
    divisaoHonorarios: () => divisaoHonorarios,
    ehDiaUtil: () => ehDiaUtil,
    faseDoStatus: () => faseDoStatus,
    feriadosDoAno: () => feriadosDoAno,
    formatarTelefone: () => formatarTelefone,
    gerarICS: () => gerarICS,
    hojeISO: () => hojeISO,
    iniciais: () => iniciais,
    isoValida: () => isoValida,
    lerCSV: () => lerCSV,
    lerLinhaPlanilha: () => lerLinhaPlanilha,
    lerPublicacao: () => lerPublicacao,
    lerValor: () => lerValor,
    limparParaIntegracao: () => limparParaIntegracao,
    linkGmailBuscar: () => linkGmailBuscar,
    linkGmailEscrever: () => linkGmailEscrever,
    linkTelefone: () => linkTelefone,
    linkWhatsApp: () => linkWhatsApp,
    mapearClienteCSV: () => mapearClienteCSV,
    mascararCPF: () => mascararCPF,
    mascararSenha: () => mascararSenha,
    mensagemCliente: () => mensagemCliente,
    moeda: () => moeda,
    noRecesso: () => noRecesso,
    nomeFase: () => nomeFase,
    ordemEscritorio: () => ordemEscritorio,
    paraCSV: () => paraCSV,
    passoDaFase: () => passoDaFase,
    perguntaParaClaude: () => perguntaParaClaude,
    pesoOrdem: () => pesoOrdem,
    podeTrocarPasso: () => podeTrocarPasso,
    proximoDiaUtil: () => proximoDiaUtil,
    semAcento: () => semAcento,
    somarDias: () => somarDias,
    tipoDoBeneficio: () => tipoDoBeneficio
  });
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
  var diaSemana = (iso) => paraData(iso).getUTCDay();
  var dataBR = (iso) => iso ? iso.slice(8, 10) + "/" + iso.slice(5, 7) + "/" + iso.slice(0, 4) : "";
  var NOMES_DIA = ["domingo", "segunda", "ter\xE7a", "quarta", "quinta", "sexta", "s\xE1bado"];
  var dataBRDia = (iso) => iso ? dataBR(iso) + " (" + NOMES_DIA[diaSemana(iso)] + ")" : "";
  var isoValida = (s) => typeof s === "string" && /^\d{4}-\d{2}-\d{2}$/.test(s) && paraISO(paraData(s)) === s;
  function pascoa(ano) {
    const a = ano % 19, b = Math.floor(ano / 100), c = ano % 100, d = Math.floor(b / 4), e = b % 4;
    const f = Math.floor((b + 8) / 25), g = Math.floor((b - f + 1) / 3), h2 = (19 * a + b - d - g + 15) % 30;
    const i = Math.floor(c / 4), k = c % 4, l = (32 + 2 * e + 2 * i - h2 - k) % 7, m = Math.floor((a + 11 * h2 + 22 * l) / 451);
    const mes = Math.floor((h2 + l - 7 * m + 114) / 31), dia = (h2 + l - 7 * m + 114) % 31 + 1;
    return `${ano}-${String(mes).padStart(2, "0")}-${String(dia).padStart(2, "0")}`;
  }
  var NACIONAIS = ["01-01", "04-21", "05-01", "09-07", "10-12", "11-02", "11-15", "11-20", "12-25"];
  var CALENDARIOS = {
    jf: "Justi\xE7a Federal (JEF)",
    estadual: "Justi\xE7a Estadual (BA)",
    inss: "INSS e administrativo"
  };
  function feriadosDoAno(ano, calendario, extras = []) {
    const s = new Set(NACIONAIS.map((md) => `${ano}-${md}`));
    s.add(`${ano}-07-02`);
    const p = pascoa(ano);
    s.add(somarDias(p, -2));
    if (calendario === "jf" || calendario === "estadual") {
      s.add(somarDias(p, -48));
      s.add(somarDias(p, -47));
      s.add(somarDias(p, 60));
    }
    if (calendario === "jf") {
      for (let d = -4; d <= 0; d++) s.add(somarDias(p, d));
      s.add(`${ano}-08-11`);
      s.add(`${ano}-12-08`);
    }
    for (const e of extras) {
      if (/^\d{2}-\d{2}$/.test(e)) s.add(`${ano}-${e}`);
      else if (isoValida(e) && e.startsWith(String(ano))) s.add(e);
    }
    return s;
  }
  var noRecesso = (iso) => {
    const md = iso.slice(5);
    return md >= "12-20" || md <= "01-20";
  };
  function ehDiaUtil(iso, calendario = "jf", extras = []) {
    const ds = diaSemana(iso);
    if (ds === 0 || ds === 6) return false;
    if (feriadosDoAno(Number(iso.slice(0, 4)), calendario, extras).has(iso)) return false;
    if (calendario === "jf" && (iso.slice(5) >= "12-20" || iso.slice(5) <= "01-06")) return false;
    return true;
  }
  var contaParaPrazo = (iso, calendario, extras) => ehDiaUtil(iso, calendario, extras) && !(calendario !== "inss" && noRecesso(iso));
  var proximoDiaUtil = (iso, calendario, extras) => {
    let d = iso;
    while (!ehDiaUtil(d, calendario, extras)) d = somarDias(d, 1);
    return d;
  };
  function calcularVencimento(inicio, dias, contagem = "uteis", calendario = "jf", extras = []) {
    if (!isoValida(inicio)) throw new Error("data de in\xEDcio inv\xE1lida");
    const n = Math.floor(Number(dias));
    if (!Number.isFinite(n) || n < 1 || n > 3650) throw new Error("quantidade de dias inv\xE1lida");
    if (contagem === "corridos") return proximoDiaUtil(somarDias(inicio, n), calendario, extras);
    let d = inicio, contados = 0, guarda = 0;
    while (contados < n) {
      d = somarDias(d, 1);
      if (contaParaPrazo(d, calendario, extras)) contados++;
      if (++guarda > 5e3) throw new Error("prazo longo demais");
    }
    return d;
  }
  function diasUteisAte(de, ate, calendario = "jf", extras = []) {
    if (ate <= de) return ate === de ? 0 : -diasUteisAte(ate, de, calendario, extras);
    let d = de, n = 0;
    while (d < ate) {
      d = somarDias(d, 1);
      if (ehDiaUtil(d, calendario, extras)) n++;
    }
    return n;
  }
  var MODELOS_PRAZO = [
    { id: "exigencia", titulo: "Cumprir exig\xEAncia do INSS", dias: 30, contagem: "corridos", calendario: "inss" },
    { id: "recurso_adm", titulo: "Recurso administrativo (CRPS)", dias: 30, contagem: "corridos", calendario: "inss" },
    { id: "processual15", titulo: "Prazo processual", dias: 15, contagem: "uteis", calendario: "jf" },
    { id: "recurso_jef", titulo: "Recurso inominado (JEF)", dias: 10, contagem: "uteis", calendario: "jf" },
    { id: "embargos", titulo: "Embargos de declara\xE7\xE3o", dias: 5, contagem: "uteis", calendario: "jf" },
    { id: "laudo", titulo: "Manifesta\xE7\xE3o sobre o laudo", dias: 15, contagem: "uteis", calendario: "jf" }
  ];
  var TRILHAS = {
    prev: {
      nome: "Previdenci\xE1rio (INSS e Justi\xE7a)",
      fases: [
        ["analise", "An\xE1lise do caso"],
        ["contrato", "Contrato assinado"],
        ["documentos", "Aguardando documentos"],
        ["pronto", "Pronto p/ protocolar"],
        ["protocolado", "Requerido no INSS"],
        ["exigencia", "Exig\xEAncia do INSS"],
        ["pericia", "Per\xEDcia do INSS"],
        ["decisao", "Indeferido pelo INSS"],
        ["deferido", "Deferido"],
        ["recurso", "Recurso administrativo"],
        ["judicial", "A\xE7\xE3o na Justi\xE7a"],
        ["pericia_judicial", "Per\xEDcia judicial"],
        ["sentenca", "Senten\xE7a"],
        ["implantado", "Benef\xEDcio implantado"],
        ["pagamento", "RPV ou atrasados"],
        ["desistencia", "Desist\xEAncia"],
        ["encerrado", "Encerrado"]
      ]
    },
    judicial: {
      nome: "Processo judicial",
      fases: [
        ["analise", "An\xE1lise do caso"],
        ["contrato", "Contrato assinado"],
        ["documentos", "Aguardando documentos"],
        ["judicial", "A\xE7\xE3o na Justi\xE7a"],
        ["audiencia", "Audi\xEAncia"],
        ["sentenca", "Senten\xE7a"],
        ["recurso_judicial", "Recurso"],
        ["execucao", "Execu\xE7\xE3o ou cumprimento"],
        ["pagamento", "Pagamento"],
        ["encerrado", "Encerrado"]
      ]
    },
    consultivo: {
      nome: "Consultivo ou extrajudicial",
      fases: [
        ["analise", "An\xE1lise do caso"],
        ["contrato", "Contrato assinado"],
        ["documentos", "Aguardando documentos"],
        ["execucao_servico", "Em execu\xE7\xE3o"],
        ["entregue", "Entregue ao cliente"],
        ["encerrado", "Encerrado"]
      ]
    }
  };
  var nomeFase = (trilha, fase) => (TRILHAS[trilha]?.fases.find((f) => f[0] === fase) || [fase, fase || "sem fase"])[1];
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
  function acharFalhas(d, hoje = hojeISO()) {
    const cfg = { ...CONFIG_PADRAO, ...d.config || {} };
    const out = [];
    const add = (nivel, tipo, texto, ref) => out.push({ nivel, tipo, texto, ...ref });
    const cliente2 = (id) => d.clientes.find((c) => c.id === id);
    const ativos = d.casos.filter((c) => c.status !== "encerrado");
    for (const p of d.prazos.filter((p2) => !p2.feito)) {
      const caso2 = d.casos.find((c) => c.id === p.caso_id);
      if (caso2 && caso2.status === "encerrado") continue;
      const nome = caso2 ? " \xB7 " + (cliente2(caso2.cliente_id)?.nome || "") : "";
      const falta = diasEntre(hoje, p.vencimento);
      if (falta < 0) add("critico", "prazo", `Prazo vencido h\xE1 ${-falta === 1 ? "1 dia" : -falta + " dias"}: ${p.titulo}${nome}`, { caso_id: p.caso_id, prazo_id: p.id });
      else if (falta <= 3) add("critico", "prazo", `${falta === 0 ? "Vence hoje" : falta === 1 ? "Vence amanh\xE3" : `Vence em ${falta} dias`}: ${p.titulo}${nome}`, { caso_id: p.caso_id, prazo_id: p.id });
    }
    for (const c of ativos) {
      const cli = cliente2(c.cliente_id);
      const nome = cli?.nome || "cliente";
      if (!c.responsavel) add("atencao", "responsavel", `Caso sem respons\xE1vel: ${nome}`, { caso_id: c.id });
      if (!c.proximo_passo) add("atencao", "proximo", `Caso sem pr\xF3ximo passo: ${nome}`, { caso_id: c.id });
      else if (c.proximo_passo_data && c.proximo_passo_data < hoje) add("atencao", "proximo", `Pr\xF3ximo passo atrasado desde ${dataBR(c.proximo_passo_data)}: ${nome}`, { caso_id: c.id });
      const ult = d.andamentos.filter((a) => a.caso_id === c.id).map((a) => a.data).sort().pop() || (c.criado_em || "").slice(0, 10);
      if (ult && diasEntre(ult, hoje) >= cfg.dias_sem_andamento) add("atencao", "parado", `Sem andamento h\xE1 ${diasEntre(ult, hoje)} dias: ${nome}`, { caso_id: c.id });
      if (c.fase === "documentos") {
        const pend = d.documentos.filter((x) => x.caso_id === c.id && !x.recebido);
        const desde = c.fase_desde || ult;
        if (pend.length && desde && diasEntre(desde, hoje) > 7) add("atencao", "documentos", `${pend.length === 1 ? "1 documento pendente" : pend.length + " documentos pendentes"} h\xE1 mais de 7 dias: ${nome}`, { caso_id: c.id });
      }
      if (c.fase === "pronto" && c.fase_desde && diasEntre(c.fase_desde, hoje) > 3) add("atencao", "protocolar", `Pronto para protocolar h\xE1 ${diasEntre(c.fase_desde, hoje)} dias: ${nome}`, { caso_id: c.id });
      if (c.trilha === "prev" && ["protocolado", "exigencia", "pericia", "decisao", "recurso"].includes(c.fase) && !c.protocolo_inss) add("atencao", "cadastro", `Falta o n\xFAmero do protocolo do INSS: ${nome}`, { caso_id: c.id });
      if (["judicial", "pericia_judicial", "sentenca", "audiencia", "recurso_judicial", "execucao"].includes(c.fase) && !c.numero_processo) add("atencao", "cadastro", `Falta o n\xFAmero do processo: ${nome}`, { caso_id: c.id });
    }
    const comCasoAtivo = new Set(ativos.map((c) => c.cliente_id));
    for (const cli of d.clientes.filter((c) => comCasoAtivo.has(c.id))) {
      const ref = cli.ultima_noticia || (cli.criado_em || "").slice(0, 10);
      if (ref && diasEntre(ref, hoje) >= cfg.dias_sem_noticia) add("atencao", "noticia", `Cliente sem not\xEDcia h\xE1 ${diasEntre(ref, hoje)} dias: ${cli.nome}`, { cliente_id: cli.id });
    }
    for (const h2 of d.honorarios.filter((h3) => !h3.pago_em && h3.vencimento && h3.vencimento < hoje)) {
      const caso2 = d.casos.find((c) => c.id === h2.caso_id);
      add("critico", "honorario", `Honor\xE1rio atrasado desde ${dataBR(h2.vencimento)} (${moeda(h2.valor)}): ${cliente2(caso2?.cliente_id)?.nome || ""}`, { caso_id: h2.caso_id, honorario_id: h2.id });
    }
    const peso = { critico: 0, atencao: 1 };
    return out.sort((a, b) => peso[a.nivel] - peso[b.nivel]);
  }
  function clientesSemNoticia(d, hoje = hojeISO()) {
    const cfg = { ...CONFIG_PADRAO, ...d.config || {} };
    const ativos = new Set(d.casos.filter((c) => c.status !== "encerrado").map((c) => c.cliente_id));
    return d.clientes.filter((c) => ativos.has(c.id)).map((c) => {
      const ref = c.ultima_noticia || (c.criado_em || "").slice(0, 10) || hoje;
      return { ...c, dias: diasEntre(ref, hoje) };
    }).filter((c) => c.dias >= cfg.dias_sem_noticia).sort((a, b) => b.dias - a.dias);
  }
  var moeda = (v) => Number(v || 0).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
  function lerValor(txt) {
    if (typeof txt === "number") return txt;
    let s = String(txt || "").replace(/[R$\s]/g, "");
    if (s.includes(",")) s = s.replace(/\./g, "").replace(",", ".");
    else if (/^\d{1,3}(\.\d{3})+$/.test(s)) s = s.replace(/\./g, "");
    const n = Number(s);
    if (!s || !Number.isFinite(n) || n < 0) throw new Error("Valor inv\xE1lido. Use o formato 1.200,00.");
    return Math.round(n * 100) / 100;
  }
  function divisaoHonorarios(d, de, ate) {
    const cfg = { ...CONFIG_PADRAO, ...d.config || {} };
    const div = cfg.divisao;
    const porMembro = {};
    let caixa = 0, total = 0, semDono = 0;
    const soma = (id, v) => {
      porMembro[id] = Math.round(((porMembro[id] || 0) + v) * 100) / 100;
    };
    for (const h2 of d.honorarios.filter((h3) => h3.pago_em && h3.pago_em >= de && h3.pago_em <= ate)) {
      const caso2 = d.casos.find((c) => c.id === h2.caso_id) || {};
      const v = Number(h2.valor);
      total += v;
      const pc = v * div.captou / 100, pd = v * div.conduziu / 100, pe = v * div.escritorio / 100;
      caixa += pe;
      if (caso2.captado_por) soma(caso2.captado_por, pc);
      else {
        caixa += pc;
        semDono += pc;
      }
      if (caso2.responsavel) soma(caso2.responsavel, pd);
      else {
        caixa += pd;
        semDono += pd;
      }
    }
    const r = (x) => Math.round(x * 100) / 100;
    return { total: r(total), caixa: r(caixa), semDono: r(semDono), porMembro };
  }
  var primeiro = (nome) => String(nome || "").trim().split(/\s+/)[0] || "";
  function mensagemCliente(caso2, cliente2, extras = {}) {
    const n = primeiro(cliente2?.nome);
    const oi = n ? `Oi, ${n}.` : "Oi.";
    const pend = (extras.pendentes || []).join(", ");
    const prox = extras.proximoEvento;
    const quando = prox ? `${dataBRDia(prox.vencimento)}${prox.hora ? " \xE0s " + prox.hora : ""}${prox.local ? ", em " + prox.local : ""}` : "";
    const fase = nomeFase(caso2.trilha, caso2.fase).toLowerCase();
    const T = {
      analise: `${oi} Estou analisando o seu caso com aten\xE7\xE3o. Assim que terminar, te explico o caminho e o pr\xF3ximo passo.`,
      contrato: `${oi} Tudo certo com o seu contrato. Agora vamos reunir os documentos${pend ? ": " + pend : ""}. Consegue me mandar por aqui?`,
      documentos: pend ? `${oi} Para darmos entrada, ainda falta: ${pend}. Consegue me enviar esta semana?` : `${oi} Recebemos todos os documentos. O pr\xF3ximo passo \xE9 dar entrada no seu pedido, e eu te aviso assim que estiver protocolado.`,
      protocolado: `${oi} Seu pedido foi protocolado no INSS${caso2.der ? " em " + dataBR(caso2.der) : ""}${caso2.protocolo_inss ? ", protocolo " + caso2.protocolo_inss : ""}. Agora \xE9 a an\xE1lise do INSS. Qualquer novidade, eu te aviso por aqui.`,
      exigencia: `${oi} O INSS pediu um complemento no seu pedido${prox ? " e o prazo \xE9 " + dataBR(prox.vencimento) : ""}.${pend ? " Preciso de: " + pend + "." : ""} Consegue me mandar o quanto antes?`,
      pericia: prox ? `${oi} Sua per\xEDcia est\xE1 marcada para ${quando}. Leve documento com foto e todos os laudos, exames e receitas. Antes do dia, quero te passar as orienta\xE7\xF5es. Qual o melhor hor\xE1rio para falarmos?` : `${oi} Estamos aguardando o INSS marcar a sua per\xEDcia. Assim que sair a data, te aviso e passo as orienta\xE7\xF5es.`,
      decisao: `${oi} Saiu a resposta do INSS no seu pedido. Quero te explicar com calma o que ela diz e o pr\xF3ximo passo. Qual o melhor hor\xE1rio para eu te ligar?`,
      pronto: `${oi} Recebemos tudo e o seu pedido est\xE1 pronto para ser protocolado no INSS. Assim que der entrada, te mando o n\xFAmero do protocolo.`,
      deferido: `${oi} Boa not\xEDcia: o INSS deferiu o seu pedido. Quero te explicar como fica o pagamento e os pr\xF3ximos passos. Qual o melhor hor\xE1rio para falarmos?`,
      recurso: `${oi} Entramos com o recurso contra a decis\xE3o do INSS. Agora quem analisa \xE9 o \xF3rg\xE3o de recursos. Sigo acompanhando e te aviso de qualquer novidade.`,
      judicial: `${oi} Sua a\xE7\xE3o foi ajuizada${caso2.numero_processo ? ", processo " + caso2.numero_processo : ""}. Agora a Justi\xE7a analisa e pode marcar per\xEDcia ou audi\xEAncia. Te aviso assim que houver data.`,
      pericia_judicial: prox ? `${oi} A per\xEDcia do seu processo est\xE1 marcada para ${quando}. Leve documento com foto e todos os laudos, exames e receitas. Antes do dia, quero te passar as orienta\xE7\xF5es. Qual o melhor hor\xE1rio para falarmos?` : `${oi} Estamos aguardando a Justi\xE7a marcar a per\xEDcia. Assim que sair a data, te aviso e passo as orienta\xE7\xF5es.`,
      audiencia: prox ? `${oi} Sua audi\xEAncia est\xE1 marcada para ${quando}. Antes do dia, quero conversar com voc\xEA para prepararmos tudo. Qual o melhor hor\xE1rio?` : `${oi} Estamos aguardando a data da audi\xEAncia. Te aviso assim que sair.`,
      sentenca: `${oi} Saiu a senten\xE7a do seu processo. Quero te explicar com calma o que ela diz e o pr\xF3ximo passo. Qual o melhor hor\xE1rio para eu te ligar?`,
      recurso_judicial: `${oi} O processo est\xE1 na fase de recurso. Sigo acompanhando e te aviso de qualquer novidade.`,
      implantado: `${oi} Boa not\xEDcia: o seu benef\xEDcio foi implantado. Quero te explicar como fica o pagamento e os valores atrasados. Qual o melhor hor\xE1rio para falarmos?`,
      execucao: `${oi} Seu processo est\xE1 na fase de cobran\xE7a do valor. Sigo acompanhando e te aviso assim que houver previs\xE3o de pagamento.`,
      pagamento: `${oi} Estamos na fase de pagamento dos valores. Assim que for liberado, te explico como sacar.`,
      execucao_servico: `${oi} Seu servi\xE7o est\xE1 em andamento. Te aviso assim que tiver novidade.`,
      entregue: `${oi} Seu servi\xE7o foi conclu\xEDdo. Se tiver qualquer d\xFAvida, estou \xE0 disposi\xE7\xE3o.`
    };
    return T[caso2.fase] || `${oi} Passando para te atualizar: seu caso segue em ${fase} e, por enquanto, sem novidade. Continuo acompanhando e te aviso assim que mudar.`;
  }
  function linkWhatsApp(telefone, texto) {
    let n = String(telefone || "").replace(/\D/g, "");
    if (!n) return null;
    if (n.length === 10 || n.length === 11) n = "55" + n;
    if (n.length < 12 || n.length > 13) return null;
    return `https://wa.me/${n}?text=${encodeURIComponent(texto)}`;
  }
  var NUM_EXTENSO = { um: 1, dois: 2, cinco: 5, dez: 10, quinze: 15, trinta: 30, vinte: 20 };
  function lerPublicacao(texto) {
    const t = String(texto || "");
    const baixo = t.toLowerCase();
    const sugestoes = [];
    const re = /prazo\s+(?:comum\s+)?de\s+(\d{1,3})\s*(?:\([^)]*\)\s*)?dias(\s+úteis|\s+uteis|\s+corridos)?/gi;
    let m;
    while (m = re.exec(t)) sugestoes.push({ dias: Number(m[1]), contagem: /corridos/i.test(m[2] || "") ? "corridos" : "uteis" });
    const re2 = /prazo\s+de\s+(um|dois|cinco|dez|quinze|vinte|trinta)\s+dias/gi;
    while (m = re2.exec(baixo)) sugestoes.push({ dias: NUM_EXTENSO[m[1]], contagem: "uteis" });
    const temas = [];
    const T = [
      [/julgo\s+(totalmente\s+)?procedente|procedente\s+o\s+pedido/i, "Senten\xE7a favor\xE1vel (procedente)"],
      [/julgo\s+improcedente|improcedente\s+o\s+pedido/i, "Senten\xE7a desfavor\xE1vel (improcedente)"],
      [/parcialmente\s+procedente/i, "Senten\xE7a parcialmente favor\xE1vel"],
      [/per[ií]cia|perito/i, "Per\xEDcia"],
      [/laudo/i, "Laudo"],
      [/audi[êe]ncia/i, "Audi\xEAncia"],
      [/cita[çc][ãa]o|cite-se/i, "Cita\xE7\xE3o"],
      [/contesta[çc][ãa]o/i, "Contesta\xE7\xE3o"],
      [/r[ée]plica|manifest/i, "Pedido de manifesta\xE7\xE3o"],
      [/emend/i, "Emenda da inicial"],
      [/\bRPV\b|requisi[çc][ãa]o de pequeno valor|precat[óo]rio/i, "Pagamento (RPV ou precat\xF3rio)"],
      [/alvar[áa]/i, "Alvar\xE1"],
      [/implant/i, "Implanta\xE7\xE3o do benef\xEDcio"],
      [/tr[âa]nsit/i, "Tr\xE2nsito em julgado"],
      [/arquiv/i, "Arquivamento"],
      [/exig[êe]ncia/i, "Exig\xEAncia"]
    ];
    for (const [r, nome] of T) if (r.test(t)) temas.push(nome);
    const processo = (t.match(/\d{7}-\d{2}\.\d{4}\.\d\.\d{2}\.\d{4}/) || [null])[0];
    return { sugestoes, temas, processo };
  }
  function perguntaParaClaude(texto, caso2, cliente2) {
    const limpo = String(texto || "").replace(/\d{3}\.?\d{3}\.?\d{3}-?\d{2}/g, "[CPF]");
    return [
      "Explique esta publica\xE7\xE3o em linguagem simples, como para um cliente leigo, em at\xE9 5 linhas.",
      "Depois, em linhas separadas: (1) o que o escrit\xF3rio precisa fazer, (2) qual o prazo e como contar, (3) se \xE9 boa ou m\xE1 not\xEDcia para o cliente.",
      caso2 ? `Contexto: ${caso2.area || ""}${caso2.tipo ? ", " + caso2.tipo : ""}, fase atual: ${nomeFase(caso2.trilha, caso2.fase)}.` : "",
      "",
      "Publica\xE7\xE3o:",
      limpo
    ].filter((l) => l !== null).join("\n");
  }
  function gerarICS(eventos) {
    const esc = (s) => String(s || "").replace(/\\/g, "\\\\").replace(/[,;]/g, (c) => "\\" + c).replace(/\r?\n/g, "\\n");
    const L = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Silva e Santos//Painel//PT-BR", "CALSCALE:GREGORIAN"];
    const carimbo = (/* @__PURE__ */ new Date()).toISOString().replace(/[-:]/g, "").slice(0, 15) + "Z";
    for (const e of eventos) {
      const d = e.data.replace(/-/g, "");
      L.push("BEGIN:VEVENT", `UID:${e.id}@painel-silvaesantos`, `DTSTAMP:${carimbo}`);
      if (e.hora && /^\d{2}:\d{2}$/.test(e.hora)) {
        const h2 = e.hora.replace(":", "") + "00";
        L.push(`DTSTART;TZID=America/Bahia:${d}T${h2}`, "DURATION:PT1H");
      } else {
        L.push(`DTSTART;VALUE=DATE:${d}`, `DTEND;VALUE=DATE:${somarDias(e.data, 1).replace(/-/g, "")}`);
      }
      L.push(`SUMMARY:${esc(e.titulo)}`);
      if (e.local) L.push(`LOCATION:${esc(e.local)}`);
      if (e.descricao) L.push(`DESCRIPTION:${esc(e.descricao)}`);
      L.push("END:VEVENT");
    }
    L.push("END:VCALENDAR");
    return L.join("\r\n") + "\r\n";
  }
  function lerCSV(texto) {
    const t = String(texto || "").replace(/^\uFEFF/, "");
    const sep = (t.split("\n")[0].match(/;/g) || []).length >= (t.split("\n")[0].match(/,/g) || []).length ? ";" : ",";
    const linhas = [];
    let campo = "", linha = [], aspas = false;
    for (let i = 0; i < t.length; i++) {
      const c = t[i];
      if (aspas) {
        if (c === '"' && t[i + 1] === '"') {
          campo += '"';
          i++;
        } else if (c === '"') aspas = false;
        else campo += c;
      } else if (c === '"') aspas = true;
      else if (c === sep) {
        linha.push(campo);
        campo = "";
      } else if (c === "\n") {
        linha.push(campo.replace(/\r$/, ""));
        linhas.push(linha);
        linha = [];
        campo = "";
      } else campo += c;
    }
    if (campo || linha.length) {
      linha.push(campo.replace(/\r$/, ""));
      linhas.push(linha);
    }
    const cab = (linhas.shift() || []).map((c) => c.trim().toLowerCase());
    return linhas.filter((l) => l.some((x) => x.trim())).map((l) => Object.fromEntries(cab.map((c, i) => [c, (l[i] || "").trim()])));
  }
  var sem = (s) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  function mapearClienteCSV(linha) {
    const ach = (...nomes) => {
      for (const [k, v] of Object.entries(linha)) if (nomes.some((n) => sem(k).includes(n))) return v;
      return "";
    };
    return { nome: ach("nome", "cliente"), telefone: ach("telefone", "whats", "celular", "contato", "fone"), email: ach("email", "e-mail"), cpf: ach("cpf"), cidade: ach("cidade"), obs: ach("obs", "observ") };
  }
  var mascararCPF = (cpf) => {
    const n = String(cpf || "").replace(/\D/g, "");
    return n.length === 11 ? `***.${n.slice(3, 6)}.${n.slice(6, 9)}-**` : cpf ? "***" : "";
  };
  function linkGmailEscrever(email, assunto, texto) {
    const e = String(email || "").trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e)) return null;
    return `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(e)}&su=${encodeURIComponent(assunto || "")}&body=${encodeURIComponent(texto || "")}`;
  }
  function linkGmailBuscar(email, nome) {
    const termo = String(email || "").trim() || (nome ? `"${String(nome).trim()}"` : "");
    return termo ? `https://mail.google.com/mail/u/0/#search/${encodeURIComponent(termo)}` : null;
  }
  function paraCSV(linhas, colunas) {
    const cols = colunas || [...new Set(linhas.flatMap((l) => Object.keys(l)))];
    const esc = (v) => {
      const s = v == null ? "" : typeof v === "object" ? JSON.stringify(v) : String(v);
      return /[";\n\r]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
    };
    return "\uFEFF" + [cols.join(";"), ...linhas.map((l) => cols.map((c) => esc(l[c])).join(";"))].join("\r\n") + "\r\n";
  }
  var semAcento = (s) => String(s || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
  var PASSO_DO_STATUS = [
    [/senha incorreta/, "Pedir ao cliente a senha certa do gov.br"],
    [/dois fatores/, "Pedir ao cliente o c\xF3digo de dois fatores do gov.br"],
    [/sem contato|nao responde/, "Retomar contato com o cliente (n\xE3o responde)"],
    [/fazer contato/, "Fazer o primeiro contato com o cliente"],
    [/em contato/, "Em contato com o cliente: fechar a pend\xEAncia"],
    [/pendente correcao|correcao/, "Corrigir o pedido"],
    [/erro no inss/, "Resolver o erro no INSS"],
    [/judicializar/, "Preparar a a\xE7\xE3o judicial"],
    [/fazer inicial/, "Fazer a peti\xE7\xE3o inicial"],
    [/novo pedido administrativo/, "Fazer novo pedido no INSS"],
    [/processo de dispensa/, "Acompanhar o processo de dispensa"],
    [/notificacao.*multa/, "Responder a notifica\xE7\xE3o de multa"]
  ];
  function faseDoStatus(status, aba = "administrativo") {
    const s = semAcento(status);
    const judicial = semAcento(aba).startsWith("judic");
    const base = judicial ? "judicial" : "analise";
    if (!s) return { fase: base };
    if (s.includes("desist")) return { fase: "desistencia", status: "encerrado", resultado: "Desist\xEAncia" };
    if (s.includes("extint")) return { fase: "encerrado", status: "encerrado", resultado: "Extinto" };
    if (s.includes("outro advogado")) return { fase: "encerrado", status: "encerrado", resultado: "Saiu para outro advogado" };
    if (s.includes("indefer")) return { fase: judicial ? "sentenca" : "decisao", resultado: "Indeferido" };
    if (s.includes("deferi") || s.includes("concedid")) return { fase: judicial ? "implantado" : "deferido", resultado: "Deferido" };
    if (s.includes("pronto")) return { fase: "pronto" };
    if (s.includes("aguardando doc")) return { fase: "documentos" };
    if (s.includes("exig")) return { fase: "exigencia" };
    if (s.includes("pericia")) return { fase: judicial ? "pericia_judicial" : "pericia" };
    if (s.includes("recurso")) return { fase: judicial ? "sentenca" : "recurso" };
    const passo = PASSO_DO_STATUS.find(([re]) => re.test(s));
    if (passo) return { fase: /judicializar|fazer inicial/.test(s) || judicial ? "judicial" : s.includes("novo pedido") ? "analise" : base === "analise" && /erro no inss|correcao|dispensa/.test(s) ? "protocolado" : base, passo: passo[1] };
    if (s.includes("judicializad")) return { fase: "judicial" };
    if (s.includes("requerid") || s.includes("protocol")) return { fase: judicial ? "judicial" : "protocolado", novoPedido: s.includes("novo") };
    if (s.includes("sentenc")) return { fase: "sentenca" };
    if (s.includes("implant")) return { fase: "implantado" };
    if (s.includes("rpv") || s.includes("pagamento") || s.includes("alvara")) return { fase: "pagamento" };
    return { fase: base };
  }
  function tipoDoBeneficio(txt) {
    const s = semAcento(txt);
    if (!s) return "";
    if (s.includes("bpc") || s.includes("loas")) return s.includes("idos") ? "BPC/LOAS (idoso)" : "BPC/LOAS (defici\xEAncia)";
    if (s.includes("acidente")) return "Aux\xEDlio-acidente";
    if (s.includes("doenca") || s.includes("incapacidade")) return "Aux\xEDlio por incapacidade";
    if (s.includes("maternidade")) return "Sal\xE1rio-maternidade";
    if (s.includes("pensao")) return "Pens\xE3o por morte";
    if (s.includes("aposent")) return "Aposentadoria";
    return String(txt).trim();
  }
  function dataPlanilha(v) {
    const s = String(v || "").trim();
    let m = s.match(/^(\d{1,2})\/(\d{1,2})\/(\d{2,4})$/);
    if (m) {
      const a = m[3].length === 2 ? "20" + m[3] : m[3];
      const iso = `${a}-${m[2].padStart(2, "0")}-${m[1].padStart(2, "0")}`;
      return isoValida(iso) ? iso : null;
    }
    m = s.match(/^(\d{4}-\d{2}-\d{2})(?:[ T]\d{2}:\d{2}(?::\d{2})?.*)?$/);
    return m && isoValida(m[1]) ? m[1] : null;
  }
  function lerLinhaPlanilha(linha, aba = "administrativo") {
    const ach = (...nomes) => {
      for (const [k, v] of Object.entries(linha)) {
        const kk = semAcento(k);
        if (nomes.some((n) => kk === n || kk.startsWith(n))) return String(v || "").trim();
      }
      return "";
    };
    const nome = ach("nome", "cliente");
    if (!nome || /\bexemplo\b/i.test(nome)) return null;
    const tipoOrig = ach("tipo de beneficio", "tipo", "beneficio", "acao", "assunto");
    const statusOrig = ach("status processual", "status", "situacao");
    const f = faseDoStatus(statusOrig, aba);
    const pend = ach("pendencias", "pendencia");
    const docFalta = ach("documentacao faltante", "documentos faltantes");
    const extras = Object.entries(linha).filter(([k, v]) => v && !/^(nome|cliente|cpf|senha|tipo|beneficio|status|situacao|responsa|der|acao|assunto|pendencia|documentacao faltante|n. do processo|no do processo|numero do processo|processo|data de entrada)/.test(semAcento(k))).map(([k, v]) => (k ? k + ": " : "") + String(v).trim());
    if (docFalta) extras.unshift("Documenta\xE7\xE3o faltante: " + docFalta);
    const entrada2 = dataPlanilha(ach("data de entrada"));
    if (entrada2) extras.push("Entrada na Justi\xE7a: " + dataBR(entrada2));
    return {
      cliente: { nome: nome.replace(/\s+/g, " "), cpf: ach("cpf") || null, senha_gov: ach("senha") || null },
      caso: {
        tipo: tipoDoBeneficio(tipoOrig) || null,
        tipoOriginal: tipoOrig,
        statusOriginal: statusOrig,
        fase: f.fase,
        status: f.status || "ativo",
        resultado: f.resultado || null,
        der: dataPlanilha(ach("der", "data do requerimento")),
        trilha: "prev",
        area: "Previdenci\xE1rio",
        numero_processo: ach("n\xBA do processo", "n\xB0 do processo", "no do processo", "numero do processo", "processo") || null,
        proximo_passo: [f.passo, pend].filter(Boolean).join(" \xB7 ").slice(0, 300) || null
      },
      responsavel: ach("responsavel", "responsa"),
      obs: extras.join(" | ") || null
    };
  }
  var TOPO = /* @__PURE__ */ new Set(["deferido", "implantado", "pagamento"]);
  var pesoOrdem = (caso2) => TOPO.has(caso2.fase) || caso2.resultado === "Deferido" ? 0 : caso2.fase === "desistencia" || caso2.resultado === "Desist\xEAncia" ? 2 : 1;
  function ordemEscritorio(casos, nomeDe) {
    return casos.slice().sort((a, b) => pesoOrdem(a) - pesoOrdem(b) || String(nomeDe(a)).localeCompare(String(nomeDe(b)), "pt-BR"));
  }
  var mascararSenha = (s) => s ? "\u2022\u2022\u2022\u2022\u2022\u2022" : "";
  var PASSO_DA_FASE = {
    contrato: ["Colher a assinatura do contrato e da procura\xE7\xE3o", 3],
    documentos: ["Cobrar os documentos que faltam", 5],
    pronto: ["Protocolar o pedido no INSS", 2],
    protocolado: ["Conferir o andamento no Meu INSS", 30],
    exigencia: ["Cumprir a exig\xEAncia do INSS", 20],
    pericia: ["Confirmar a data da per\xEDcia e orientar o cliente", 3],
    decisao: ["Decidir com o cliente: recurso ou a\xE7\xE3o judicial", 7],
    deferido: ["Conferir a implanta\xE7\xE3o e cobrar os honor\xE1rios", 15],
    recurso: ["Acompanhar o recurso", 30],
    judicial: ["Acompanhar o processo", 30],
    pericia_judicial: ["Preparar o cliente para a per\xEDcia judicial", 5],
    sentenca: ["Avaliar recurso ou cumprimento da senten\xE7a", 10],
    implantado: ["Conferir o pagamento e cobrar os honor\xE1rios", 15],
    pagamento: ["Cobrar os honor\xE1rios do RPV ou alvar\xE1", 10]
  };
  function passoDaFase(fase, hoje) {
    const p = PASSO_DA_FASE[fase];
    return p ? { proximo_passo: p[0], proximo_passo_data: proximoDiaUtil(somarDias(hoje, p[1]), "jf", []) } : null;
  }
  var podeTrocarPasso = (caso2) => !caso2.proximo_passo || Object.values(PASSO_DA_FASE).some((p) => p[0] === caso2.proximo_passo);
  var dataCurta = (iso, hoje = hojeISO()) => !iso ? "" : iso.slice(0, 4) === hoje.slice(0, 4) ? dataBR(iso).slice(0, 5) : dataBR(iso);
  function linkTelefone(txt) {
    let d = String(txt || "").replace(/\D/g, "");
    if (d.length > 11 && d.startsWith("55")) d = d.slice(2);
    return "tel:+55" + d;
  }
  function formatarTelefone(txt) {
    let n = String(txt || "").replace(/\D/g, "");
    if (n.length >= 12 && n.startsWith("55")) n = n.slice(2);
    if (n.length === 11) return `(${n.slice(0, 2)}) ${n.slice(2, 7)}-${n.slice(7)}`;
    if (n.length === 10) return `(${n.slice(0, 2)}) ${n.slice(2, 6)}-${n.slice(6)}`;
    return String(txt || "").trim();
  }
  var iniciais = (nome) => String(nome || "").trim().split(/\s+/).filter((x) => x.length > 2 || /^[A-ZÁ-Ú]/.test(x)).slice(0, 2).map((x) => x[0].toUpperCase()).join("") || "?";
  function combina(termo, ...campos) {
    const t = semAcento(termo);
    const dig = String(termo || "").replace(/\D/g, "");
    if (!t) return false;
    return campos.some((c) => semAcento(c).includes(t) || dig.length >= 3 && String(c || "").replace(/\D/g, "").includes(dig));
  }
  function limparParaIntegracao(tabela, linha) {
    const o = { ...linha };
    for (const k of ["cpf", "senha_gov", "rg", "nit", "dados_conflitos"]) delete o[k];
    return { evento: tabela, dados: o };
  }

  // js/radar.js
  var radar_exports = {};
  __export(radar_exports, {
    ACOES: () => ACOES,
    AMOSTRA_DEMO: () => AMOSTRA_DEMO,
    AREAS: () => AREAS2,
    IMPACTOS: () => IMPACTOS,
    REGIMES: () => REGIMES,
    SITUACOES: () => SITUACOES,
    encaixe: () => encaixe,
    encaixesDoItem: () => encaixesDoItem,
    itensDoCliente: () => itensDoCliente,
    mesmaArea: () => mesmaArea,
    ordemRadar: () => ordemRadar
  });
  var AREAS2 = ["Previdenci\xE1rio", "Trabalhista", "Tribut\xE1rio", "Empresarial", "Consumidor", "Fam\xEDlia e sucess\xF5es", "Imobili\xE1rio", "Criminal", "Administrativo", "Tr\xE2nsito", "Operacional"];
  var SITUACOES = {
    tese_firmada: "Tese firmada",
    tema_afetado: "Tema afetado, sem tese",
    em_julgamento: "Em julgamento",
    lei_vigor: "Em vigor",
    lei_a_vigorar: "A vigorar",
    prazo: "Prazo correndo",
    noticia: "Not\xEDcia"
  };
  var IMPACTOS = { alto: "Impacto alto", medio: "Impacto m\xE9dio", baixo: "Impacto baixo" };
  var ACOES = { avisado: "Avisado", virou_caso: "Virou caso", nao_se_aplica: "N\xE3o se aplica" };
  var REGIMES = { mei: "MEI", simples: "Simples Nacional", presumido: "Lucro presumido", real: "Lucro real" };
  var norm = (s) => String(s || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
  var anos = (de, ate) => {
    const a = /* @__PURE__ */ new Date(de + "T12:00:00"), b = /* @__PURE__ */ new Date(ate + "T12:00:00");
    let n = b.getFullYear() - a.getFullYear();
    if (b.getMonth() < a.getMonth() || b.getMonth() === a.getMonth() && b.getDate() < a.getDate()) n--;
    return n;
  };
  var dataBR2 = (iso) => iso ? iso.slice(8, 10) + "/" + iso.slice(5, 7) + "/" + iso.slice(0, 4) : "";
  var lista = (v) => Array.isArray(v) ? v.filter((x) => x != null && x !== "") : [];
  var faixa = (v) => Array.isArray(v) && v.length === 2 ? [v[0] ?? 0, v[1] ?? 999] : null;
  var mesmaArea = (a, b) => {
    const x = norm(a), y = norm(b);
    return !!x && !!y && (x === y || x.startsWith(y + " ") || y.startsWith(x + " "));
  };
  function encaixe(item, cli, casos, hoje) {
    const c = item?.criterios || {};
    const motivos = [], falta = [];
    let nao = false, algum = false;
    const ks = (casos || []).filter((k) => k.cliente_id === cli.id);
    const areas = lista(c.areas);
    if (areas.length) {
      algum = true;
      const k = ks.find((k2) => areas.some((a) => mesmaArea(k2.area, a)));
      if (k) motivos.push("tem caso de " + k.area);
      else nao = true;
    }
    const tipos = lista(c.tipos_caso);
    if (tipos.length) {
      algum = true;
      const k = ks.find((k2) => tipos.some((t) => norm(k2.tipo).includes(norm(t))));
      if (k) motivos.push("caso de " + k.tipo);
      else if (ks.length && ks.every((k2) => !k2.tipo)) falta.push("tipo do caso");
      else nao = true;
    }
    const dib = faixa(c.dib_anos);
    if (dib) {
      algum = true;
      const com = ks.filter((k) => k.dib);
      if (!com.length) falta.push("data de in\xEDcio do benef\xEDcio (DIB)");
      else {
        const k = com.find((k2) => {
          const n = anos(k2.dib, hoje);
          return n >= dib[0] && n <= dib[1];
        });
        if (k) motivos.push("benef\xEDcio iniciado em " + dataBR2(k.dib));
        else nao = true;
      }
    }
    const idade = faixa(c.idade);
    if (idade) {
      algum = true;
      if (!cli.nascimento) falta.push("data de nascimento");
      else {
        const n = anos(cli.nascimento, hoje);
        if (n >= idade[0] && n <= idade[1]) motivos.push(n + " anos");
        else nao = true;
      }
    }
    if (c.pcd === true) {
      algum = true;
      if (cli.pcd === true) motivos.push("pessoa com defici\xEAncia");
      else if (cli.pcd == null) falta.push("se \xE9 pessoa com defici\xEAncia");
      else nao = true;
    }
    const prof = lista(c.profissoes);
    if (prof.length) {
      algum = true;
      if (!cli.profissao) falta.push("profiss\xE3o");
      else if (prof.some((p) => norm(cli.profissao).includes(norm(p)))) motivos.push("profiss\xE3o: " + cli.profissao);
      else nao = true;
    }
    const regimes = lista(c.regimes);
    if (regimes.length) {
      algum = true;
      if (!cli.regime_tributario) falta.push("regime tribut\xE1rio");
      else if (regimes.includes(cli.regime_tributario)) motivos.push(REGIMES[cli.regime_tributario] || cli.regime_tributario);
      else nao = true;
    }
    const cidades = lista(c.cidades);
    if (cidades.length) {
      algum = true;
      if (!cli.cidade) falta.push("cidade");
      else if (cidades.some((x) => norm(cli.cidade) === norm(x))) motivos.push(cli.cidade);
      else nao = true;
    }
    if (!algum || nao) return { grau: "nao", motivos: [], falta: [] };
    if (!falta.length) return { grau: "encaixa", motivos, falta };
    return motivos.length ? { grau: "talvez", motivos, falta } : { grau: "nao", motivos: [], falta: [] };
  }
  function encaixesDoItem(item, clientes, casos, acoes, hoje) {
    const out = [];
    for (const cli of clientes) {
      const acao = (acoes || []).find((a) => a.item_id === item.id && a.cliente_id === cli.id);
      if (acao?.situacao === "nao_se_aplica") continue;
      const e = encaixe(item, cli, casos, hoje);
      if (e.grau !== "nao") out.push({ cliente: cli, ...e, acao: acao || null });
    }
    return out.sort((a, b) => a.grau === b.grau ? a.cliente.nome.localeCompare(b.cliente.nome) : a.grau === "encaixa" ? -1 : 1);
  }
  function itensDoCliente(cli, itens, casos, acoes, hoje) {
    return itens.filter((i) => i.estado !== "descartado").map((i) => {
      const acao = (acoes || []).find((a) => a.item_id === i.id && a.cliente_id === cli.id);
      return { item: i, acao, ...encaixe(i, cli, casos, hoje) };
    }).filter((x) => x.grau !== "nao" && x.acao?.situacao !== "nao_se_aplica");
  }
  var ordemRadar = (a, b) => String(b.publicado_em || b.criado_em || "").localeCompare(String(a.publicado_em || a.criado_em || "")) || { alto: 0, medio: 1, baixo: 2 }[a.impacto] - { alto: 0, medio: 1, baixo: 2 }[b.impacto];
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
  var ESTADOS_AJUSTE = { sugerido: "Sugerido", ajustado: "Ajustado", descartado: "Descartado" };
  var ano4 = (a) => {
    const n = Number(a);
    return n >= 100 ? n : n >= 30 ? 1900 + n : 2e3 + n;
  };
  var milhar = (n) => {
    const d = String(n).replace(/\./g, "");
    return /^\d{4,}$/.test(d) ? Number(d).toLocaleString("pt-BR") : d.replace(/^0+(?=\d)/, "");
  };
  var ROTULOS = [
    [/^instru[cç][aã]o normativa( pres\/inss)?/i, "IN PRES/INSS"],
    [/^in (pres\/)?inss/i, "IN PRES/INSS"],
    [/^lei complementar/i, "LC"],
    [/^lc\b/i, "LC"],
    [/^lei\b/i, "Lei"],
    [/^decreto/i, "Decreto"],
    [/^portaria conjunta/i, "Portaria Conjunta"],
    [/^portaria inss/i, "Portaria INSS"],
    [/^portaria/i, "Portaria"],
    [/^emenda constitucional/i, "EC"],
    [/^ec\b/i, "EC"],
    [/^tema/i, "Tema"],
    [/^s[uú]mula/i, "S\xFAmula"],
    [/^adi\b/i, "ADI"]
  ];
  function normalizarFundamento(s) {
    let t = String(s ?? "").replace(/\s+/g, " ").trim().replace(/\bn\.?\s*[º°]\.?\s*/gi, "").replace(/\s*,\s*(art)/i, " $1");
    if (!t) return "";
    for (const [re, rot] of ROTULOS) {
      const m = t.match(re);
      if (!m) continue;
      const resto = t.slice(m[0].length).trim();
      const n = resto.match(/^([\d.]+)(?:\/(\d{2,4}))?(.*)$/);
      if (!n) return (rot + " " + resto).trim();
      return (rot + " " + milhar(n[1]) + (n[2] ? "/" + ano4(n[2]) : "") + n[3]).replace(/\s+/g, " ").trim();
    }
    return t;
  }
  function lerFundamentos(texto) {
    const out = [];
    for (const p of String(texto ?? "").split(/[\n;]+/)) {
      const f = normalizarFundamento(p).slice(0, 200);
      if (f && !out.some((x) => x.toLowerCase() === f.toLowerCase())) out.push(f);
    }
    return out.slice(0, 40);
  }
  var linkModeloValido = (s) => /^https:\/\/(drive|docs)\.google\.com\/\S+$/.test(String(s ?? "").trim()) && String(s).trim().length <= 600;
  function agruparModelos(modelos, { inativos = false } = {}) {
    const grupos = /* @__PURE__ */ new Map();
    const lista2 = (modelos || []).filter((m) => inativos || m.ativo !== false).slice().sort((a, b) => String(a.pasta || "").localeCompare(String(b.pasta || ""), "pt-BR") || String(a.tipo_peca || "").localeCompare(String(b.tipo_peca || ""), "pt-BR") || String(a.nome).localeCompare(String(b.nome), "pt-BR"));
    for (const m of lista2) {
      const p = m.pasta || "Sem pasta";
      if (!grupos.has(p)) grupos.set(p, []);
      grupos.get(p).push(m);
    }
    return [...grupos.entries()].map(([pasta, itens]) => ({ pasta, itens }));
  }
  var contarSugeridos = (ajustes, modeloId) => (ajustes || []).filter((a) => a.estado === "sugerido" && (!modeloId || a.modelo_id === modeloId)).length;
  var juntar = (a, modelos, itens) => {
    const modelo = (modelos || []).find((m) => m.id === a.modelo_id);
    return modelo ? { ...a, modelo, item: (itens || []).find((i) => i.id === a.radar_item_id) || null } : null;
  };
  var recente = (a, b) => String(b.decidido_em || b.criado_em || "").localeCompare(String(a.decidido_em || a.criado_em || ""));
  function ajustesPendentes(ajustes, modelos, itens) {
    return (ajustes || []).filter((a) => a.estado === "sugerido").map((a) => juntar(a, modelos, itens)).filter(Boolean).sort(recente);
  }
  function ajustesDecididos(ajustes, modelos, itens) {
    return (ajustes || []).filter((a) => a.estado !== "sugerido").map((a) => juntar(a, modelos, itens)).filter(Boolean).sort(recente);
  }
  function ajustesDoItem(itemId, ajustes, modelos) {
    return (ajustes || []).filter((a) => a.radar_item_id === itemId).map((a) => juntar(a, modelos, [])).filter(Boolean).sort((a, b) => (a.estado === "sugerido" ? 0 : 1) - (b.estado === "sugerido" ? 0 : 1) || String(a.modelo.nome).localeCompare(String(b.modelo.nome), "pt-BR"));
  }
  function textoDecisao(a, nomeDe, hojeISO2) {
    if (!a || a.estado === "sugerido") return "";
    const d = a.decidido_em ? new Date(a.decidido_em).toLocaleDateString("sv-SE") : "";
    const quando = d ? " em " + d.slice(8, 10) + "/" + d.slice(5, 7) + (hojeISO2 && d.slice(0, 4) !== String(hojeISO2).slice(0, 4) ? "/" + d.slice(0, 4) : "") : "";
    const quem = a.decidido_por ? nomeDe(a.decidido_por) : "";
    return ESTADOS_AJUSTE[a.estado] + quando + (quem ? " por " + quem : "");
  }
  function semearModelosDemo(radarItens2, novoId2) {
    const agora = (/* @__PURE__ */ new Date()).toISOString();
    const modelos = [
      { nome: "Pedido de revis\xE3o de benef\xEDcio (exemplo)", pasta: "MODELOS DE EXEMPLO", tipo_peca: "requerimento administrativo", area: "Previdenci\xE1rio", link: "https://drive.google.com/drive/folders/exemplo-revisao", fundamentos: ["Lei 8.213/1991 art. 103"], tese: "Revis\xE3o da renda mensal inicial dentro do prazo decadencial." },
      { nome: "Requerimento de BPC para pessoa com defici\xEAncia (exemplo)", pasta: "MODELOS DE EXEMPLO", tipo_peca: "requerimento administrativo", area: "Previdenci\xE1rio", link: "https://drive.google.com/drive/folders/exemplo-bpc", fundamentos: ["Lei 8.742/1993 art. 20", "Decreto 6.214/2007"], tese: "" },
      { nome: "Procura\xE7\xE3o (exemplo)", pasta: "PROCURA\xC7\xD5ES DE EXEMPLO", tipo_peca: "procura\xE7\xE3o", area: "Previdenci\xE1rio", link: "https://drive.google.com/drive/folders/exemplo-procuracao", fundamentos: ["Lei 8.906/1994"], tese: "" }
    ].map((m) => ({ id: novoId2(), ativo: true, criado_por: "m-admin", criado_em: agora, ...m }));
    const item = (radarItens2 || []).find((i) => /1\.370/.test(i.identificacao || "") || /revisar/i.test(i.titulo || ""));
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
  var REGRAS = [
    ["contrato", /contrato|honorario/],
    ["procuracao", /procura/],
    ["termo", /\btermo|renuncia|represent/],
    ["declaracao", /declara|hipossufic/],
    ["laudo", /laudo|atestado|receita|exame|medic|prontuario|\bcid\b|ressonancia|tomografia|raio.?x|ultrasson|eletroneuro|ecografia/],
    ["documento_pessoal", /\brg\b|\bcpf\b|\bcnh\b|identidade|certidao|nascimento|casamento|obito|titulo de eleitor|ctps|carteira de trabalho|documentos? pesso|reservista/],
    ["inss", /cnis|inss|indeferi|carta de concess|requerimento|protocolo|\bppp\b|perfil profissiog|beneficio|exigencia|extrato previd|cadunico|cad.?unico|\bnis\b/],
    ["processo", /processo|peticao|inicial|sentenca|despacho|decisao|recurso|acordao|intimacao|contestacao|replica|quesito/],
    ["comprovante", /comprovante|resid|endereco|conta de (luz|agua|energia)|fatura|extrato|holerite|contracheque|recibo|boleto|pix/]
  ];
  function categoriaPeloNome(nome) {
    const n = semAcento(nome).replace(/[_-]/g, " ");
    for (const [cat, rx] of REGRAS) if (rx.test(n)) return cat;
    return "outro";
  }
  var LIMITE = 20 * 1024 * 1024;
  var LIMITE_DEMO = 1.5 * 1024 * 1024;
  var LIMITE_DEMO_TOTAL = 3 * 1024 * 1024;
  var MIMES = { "application/pdf": "pdf", "image/jpeg": "jpg", "image/png": "png", "image/webp": "webp", "image/heic": "heic", "image/heif": "heif" };
  var POR_EXT = { pdf: "application/pdf", jpg: "image/jpeg", jpeg: "image/jpeg", png: "image/png", webp: "image/webp", heic: "image/heic", heif: "image/heif" };
  var ACEITA = ".pdf,.jpg,.jpeg,.png,.webp,.heic,.heif,application/pdf,image/jpeg,image/png,image/webp,image/heic,image/heif";
  function tipoDoArquivo(nome, tipo) {
    const t = String(tipo || "").toLowerCase().split(";")[0].trim();
    if (MIMES[t]) return t;
    const ext = String(nome || "").toLowerCase().split(".").pop();
    return POR_EXT[ext] || null;
  }
  function validarArquivo(nome, tipo, tamanho, limite = LIMITE) {
    if (!tipoDoArquivo(nome, tipo)) return `"${nome}" n\xE3o \xE9 PDF nem foto (JPG, PNG, WEBP ou HEIC).`;
    if (!tamanho) return `"${nome}" est\xE1 vazio.`;
    if (tamanho > limite) return `"${nome}" passa de ${String(Math.round(limite / 104857.6) / 10).replace(".", ",")} MB.`;
    return null;
  }
  function caminhoNovo(clienteId, nome, tipo, aleatorio = Math.random().toString(36).slice(2, 10), agora = /* @__PURE__ */ new Date()) {
    const ext = MIMES[tipoDoArquivo(nome, tipo)] || "pdf";
    const base = semAcento(String(nome || "arquivo").replace(/\.[^.]*$/, "")).replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 60) || "arquivo";
    const dia = agora.toISOString().slice(0, 10).replace(/-/g, "");
    return `${clienteId}/${dia}-${aleatorio.replace(/[^a-z0-9]/gi, "").slice(0, 12)}-${base}.${ext}`;
  }
  var nomeLimpo = (nome) => String(nome || "").split(/[\\/]/).pop().replace(/\s+/g, " ").trim().slice(0, 200) || "Arquivo";
  var tamanhoBR = (n) => !n ? "" : n >= 1048576 ? (n / 1048576).toFixed(1).replace(".", ",") + " MB" : Math.max(1, Math.round(n / 1024)) + " KB";
  function agrupar(lista2) {
    return CATEGORIAS.map(([k, , rot]) => ({ categoria: k, rotulo: rot, itens: lista2.filter((a) => (NOME_CATEGORIA[a.categoria] ? a.categoria : "outro") === k).sort((a, b) => String(b.criado_em).localeCompare(String(a.criado_em))) })).filter((g) => g.itens.length);
  }
  function filtrar(lista2, termo, rotuloCaso = () => "") {
    if (!String(termo || "").trim()) return lista2;
    return lista2.filter((a) => combina(termo, a.nome, NOME_CATEGORIA[a.categoria], rotuloCaso(a.caso_id)));
  }
  var zapGuardavel = (m) => !!m && !!m.arquivo && ["documento", "imagem"].includes(m.tipo) && !!tipoDoArquivo(m.arquivo_nome || m.arquivo, m.mime);
  var SEXO = [["feminino", "Feminino"], ["masculino", "Masculino"]];
  var ESTADO_CIVIL = { solteiro: ["Solteiro", "Solteira"], casado: ["Casado", "Casada"], uniao_estavel: ["Em uni\xE3o est\xE1vel", "Em uni\xE3o est\xE1vel"], divorciado: ["Divorciado", "Divorciada"], separado: ["Separado", "Separada"], viuvo: ["Vi\xFAvo", "Vi\xFAva"] };
  var estadoCivilBR = (v, sexo) => ESTADO_CIVIL[v] ? ESTADO_CIVIL[v][sexo === "feminino" ? 1 : 0] : "";
  var ROTULO = { nome_mae: "M\xE3e", nome_pai: "Pai", sexo: "Sexo", estado_civil: "Estado civil", rg: "RG", nit: "NIT, PIS ou NIS", profissao: "Profiss\xE3o", endereco: "Endere\xE7o", cep: "CEP", uf: "UF", nacionalidade: "Nacionalidade", cpf: "CPF", nascimento: "Nascimento", cidade: "Cidade" };
  var SENSIVEIS = ["cpf", "rg", "nit"];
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
  function normalizarPessoais(o) {
    const d = { ...o };
    if (d.cep) {
      const n = String(d.cep).replace(/\D/g, "");
      if (n.length !== 8) throw new Error("O CEP tem 8 n\xFAmeros. Confira o CEP.");
      d.cep = n.slice(0, 5) + "-" + n.slice(5);
    }
    if (d.uf) {
      d.uf = semAcento(d.uf).toUpperCase();
      if (!/^[A-Z]{2}$/.test(d.uf)) throw new Error("Escreva a UF com duas letras, por exemplo BA.");
    }
    if (d.nit) {
      const n = String(d.nit).replace(/\D/g, "");
      if (n.length !== 11) throw new Error("O NIT, PIS ou NIS tem 11 n\xFAmeros. Confira o n\xFAmero.");
    }
    return d;
  }
  var mascararRG = (rg) => rg ? String(rg).replace(/\d(?=(?:\D*\d){2})/g, "\u2022") : "";
  var mascararNIT = (nit) => {
    const n = String(nit || "").replace(/\D/g, "");
    return n.length === 11 ? `***.${n.slice(3, 8)}.**-*` : nit ? "***" : "";
  };
  var formatarNIT = (nit) => {
    const n = String(nit || "").replace(/\D/g, "");
    return n.length === 11 ? `${n.slice(0, 3)}.${n.slice(3, 8)}.${n.slice(8, 10)}-${n.slice(10)}` : String(nit || "");
  };
  function textoOrigem(o) {
    if (!o) return "";
    const em = o.em ? dataBR(String(o.em).slice(0, 10)).slice(0, 5) : "";
    const f = o.fonte && !/^(outro|documento)$/i.test(o.fonte) ? o.fonte : "";
    return `lido ${f ? "de " + artigo(f) + f : "de um documento"}${em ? " em " + em : ""}`.replace("de o ", "do ").replace("de a ", "da ");
  }
  var artigo = (f) => /^(procura|declara|certid|carteira|CNH|ficha)/i.test(f) ? "a " : "o ";
  var conflitosAbertos = (c) => (Array.isArray(c?.dados_conflitos) ? c.dados_conflitos : []).filter((x) => x && !x.descartado && ROTULO[x.campo]);
  function valorMostrado(campo, valor, sexo) {
    if (valor == null || valor === "") return "";
    if (campo === "sexo") return valor === "feminino" ? "Feminino" : valor === "masculino" ? "Masculino" : String(valor);
    if (campo === "estado_civil") return estadoCivilBR(valor, sexo) || String(valor);
    if (campo === "nascimento") return dataBR(String(valor).slice(0, 10));
    return String(valor);
  }
  function mascarado(campo, valor) {
    if (campo === "rg") return mascararRG(valor);
    if (campo === "nit") return mascararNIT(valor);
    if (campo === "cpf") {
      const n = String(valor || "").replace(/\D/g, "");
      return n.length === 11 ? `***.${n.slice(3, 6)}.${n.slice(6, 9)}-**` : "***";
    }
    return valor;
  }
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
    let s = "%PDF-1.4\n";
    const offs = [];
    objs.forEach((o, i) => {
      offs.push(s.length);
      s += `${i + 1} 0 obj
${o}
endobj
`;
    });
    const xref = s.length;
    s += `xref
0 ${objs.length + 1}
0000000000 65535 f 
` + offs.map((o) => String(o).padStart(10, "0") + " 00000 n \n").join("");
    s += `trailer
<< /Size ${objs.length + 1} /Root 1 0 R >>
startxref
${xref}
%%EOF
`;
    return s;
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
    const caso2 = (o) => ({ id: novoId(), area: "Previdenci\xE1rio", trilha: "prev", status: "ativo", resultado: "", numero_processo: "", protocolo_inss: "", der: null, orgao: "", fatos: "", proximo_passo: "", proximo_passo_data: null, fase_desde: somarDias(h2, -10), criado_em: ts(-50), criado_por: "m-admin", ...o });
    const casos = [
      caso2({ cliente_id: cli[0].id, tipo: "BPC/LOAS (defici\xEAncia)", fase: "documentos", fase_desde: somarDias(h2, -12), responsavel: "m-b", captado_por: "m-admin", proximo_passo: "Cobrar Cad\xDAnico atualizado", proximo_passo_data: somarDias(h2, -2), fatos: "Filho com autismo, renda da casa de um sal\xE1rio m\xEDnimo." }),
      caso2({ cliente_id: cli[1].id, tipo: "Aux\xEDlio por incapacidade", fase: "pericia", protocolo_inss: "123456789", der: somarDias(h2, -30), responsavel: "m-c", captado_por: "m-b", proximo_passo: "Orientar para a per\xEDcia", proximo_passo_data: somarDias(h2, 2) }),
      caso2({ cliente_id: cli[2].id, tipo: "Sal\xE1rio-maternidade", fase: "judicial", trilha: "prev", responsavel: null, captado_por: "m-c", numero_processo: "" })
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
      const conteudo = pdfFicticio(texto), id = novoId(), caminho = caminhoNovo(c.id, nome, "application/pdf", id.slice(0, 8));
      db.arquivos_conteudo[caminho] = "data:application/pdf;base64," + btoa(conteudo);
      const a = { id, cliente_id: c.id, caso_id: null, documento_id: null, categoria, nome, caminho, mime: "application/pdf", tamanho: conteudo.length, origem: "painel", origem_ref: null, enviado_por: "m-b", criado_em: quando(-11), ...extra };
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
      const s = semearModelosDemo(db.radar_itens, novoId);
      db.modelos = s.modelos;
      db.modelos_ajustes = s.ajustes;
      db.modelos_semeado = true;
    }
    db.robos || (db.robos = robosDemo());
    return db;
  };
  var gravarDemo = (db) => localStorage.setItem(CHAVE, JSON.stringify(db));
  function zerarDemo() {
    localStorage.removeItem(CHAVE);
  }
  async function sessaoAtual() {
    if (modo === "demo") {
      const db = lerDemo();
      return db.usuario ? { id: db.usuario, email: MEMBROS_DEMO.find((m) => m.user_id === db.usuario)?.email } : null;
    }
    const { data, error } = await sb.auth.getSession();
    if (error) falha(error);
    return data.session ? { id: data.session.user.id, email: data.session.user.email } : null;
  }
  async function entrar(email, senha) {
    if (modo === "demo") {
      const m = MEMBROS_DEMO.find((x) => x.email === String(email).trim().toLowerCase()) || MEMBROS_DEMO[0];
      const db = lerDemo();
      db.usuario = m.user_id;
      gravarDemo(db);
      return { id: m.user_id, email: m.email };
    }
    const { data, error } = await sb.auth.signInWithPassword({ email: String(email).trim(), password: senha });
    if (error) falha(error);
    return { id: data.user.id, email: data.user.email };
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
  async function esqueciSenha(email) {
    if (modo === "demo") return;
    const { error } = await sb.auth.resetPasswordForEmail(String(email).trim(), { redirectTo: location.origin + location.pathname });
    if (error) falha(error);
  }
  async function criarAcesso(nome, email, senha) {
    if (modo === "demo") return { confirmar: false };
    const { data, error } = await sb.auth.signUp({ email: String(email).trim(), password: senha, options: { data: { nome: String(nome).trim().slice(0, 80) }, emailRedirectTo: location.origin + location.pathname } });
    if (error) falha(error);
    return { confirmar: !data.session };
  }
  async function trocarSenha(nova) {
    if (modo === "demo") return;
    const { error } = await sb.auth.updateUser({ password: nova });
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
  async function lerZap(desde) {
    if (modo === "demo") {
      const db = lerDemo();
      return { todas: db.whatsapp_msgs, whatsapp_saida: db.whatsapp_saida, robos: db.robos };
    }
    const ja = desde || "1970-01-01T00:00:00Z";
    const [m, s, r] = await Promise.all([
      sb.from("whatsapp_msgs").select("*").gt("criado_em", ja).order("criado_em").limit(1e3),
      sb.from("whatsapp_saida").select("*").in("status", ["pendente", "enviando", "erro", "incerto"]).order("criado_em"),
      sb.from("robos_status").select("*")
    ]);
    for (const x of [m, s]) if (x.error) falha(x.error);
    return { novas: m.data, whatsapp_saida: s.data, robos: r.error ? [] : r.data };
  }
  async function linkArquivo(caminho, bucket = "whatsapp", baixarComo = null) {
    if (modo === "demo") {
      if (bucket !== "arquivos") return null;
      const url = lerDemo().arquivos_conteudo[caminho];
      if (!url) throw new Error("Arquivo n\xE3o encontrado.");
      const bin = atob(url.split(",")[1]), u8 = new Uint8Array(bin.length);
      for (let i = 0; i < bin.length; i++) u8[i] = bin.charCodeAt(i);
      return URL.createObjectURL(new Blob([u8], { type: url.slice(5, url.indexOf(";")) }));
    }
    const { data, error } = await sb.storage.from(bucket).createSignedUrl(caminho, 600, baixarComo ? { download: baixarComo } : void 0);
    if (error) falha(error);
    return data.signedUrl;
  }
  var lerComoDataURL = (f) => new Promise((ok, erro) => {
    const r = new FileReader();
    r.onload = () => ok(r.result);
    r.onerror = () => erro(new Error("N\xE3o consegui ler o arquivo."));
    r.readAsDataURL(f);
  });
  async function enviarArquivo({ cliente_id, caso_id = null, documento_id = null, categoria, nome, arquivo }, aoProgresso = () => {
  }) {
    const mime = tipoDoArquivo(arquivo.name, arquivo.type);
    if (!mime) throw new Error("Tipo de arquivo n\xE3o aceito. Use PDF ou foto (JPG, PNG, WEBP ou HEIC).");
    const caminho = caminhoNovo(cliente_id, arquivo.name, mime), linha = { cliente_id, caso_id, documento_id, categoria, nome: nomeLimpo(nome || arquivo.name), caminho, mime, tamanho: arquivo.size, origem: "painel" };
    if (modo === "demo") {
      if (arquivo.size > LIMITE_DEMO) throw new Error("Na demonstra\xE7\xE3o o limite \xE9 de 1,5 MB por arquivo (no painel de verdade, 20 MB).");
      const db = lerDemo(), usado = Object.values(db.arquivos_conteudo).reduce((n, u) => n + u.length * 0.75, 0);
      if (usado + arquivo.size > LIMITE_DEMO_TOTAL) throw new Error("A demonstra\xE7\xE3o guarda at\xE9 3 MB neste navegador. Apague um arquivo antes.");
      aoProgresso(0.5);
      const url = await lerComoDataURL(arquivo);
      aoProgresso(1);
      return gravarDemoArquivo(db, linha, "data:" + mime + ";base64," + url.split(",")[1]);
    }
    const { data: ses } = await sb.auth.getSession();
    if (!ses?.session) throw new Error("Sua sess\xE3o terminou. Entre de novo.");
    await new Promise((ok, erro) => {
      const x = new XMLHttpRequest();
      x.open("POST", `${SUPABASE_URL}/storage/v1/object/arquivos/${caminho.split("/").map(encodeURIComponent).join("/")}`);
      x.setRequestHeader("Authorization", "Bearer " + ses.session.access_token);
      x.setRequestHeader("apikey", SUPABASE_ANON_KEY);
      x.setRequestHeader("x-upsert", "false");
      x.setRequestHeader("Content-Type", mime);
      x.setRequestHeader("cache-control", "max-age=3600");
      x.upload.onprogress = (e) => {
        if (e.lengthComputable) aoProgresso(e.loaded / e.total);
      };
      x.onload = () => {
        if (x.status >= 200 && x.status < 300) return ok();
        let m = x.responseText;
        try {
          const j = JSON.parse(m);
          m = j.message || j.error || m;
        } catch {
        }
        erro(new Error(traduz(x.status === 413 ? "Payload too large" : m)));
      };
      x.onerror = () => erro(new Error(traduz("Failed to fetch")));
      x.send(arquivo);
    });
    const { data, error } = await sb.from("arquivos").insert(linha).select().single();
    if (error) {
      await sb.storage.from("arquivos").remove([caminho]);
      falha(error);
    }
    return data;
  }
  function gravarDemoArquivo(db, linha, dataURL) {
    const a = { ...linha, id: novoId(), origem_ref: linha.origem_ref || null, enviado_por: db.usuario, criado_em: (/* @__PURE__ */ new Date()).toISOString() };
    if (a.origem_ref && db.arquivos.some((x) => x.origem === a.origem && x.origem_ref === a.origem_ref)) throw new Error(traduz("arquivos_origem_unica"));
    if (a.documento_id) {
      const d = db.documentos.find((x) => x.id === a.documento_id);
      if (d) {
        a.caso_id || (a.caso_id = d.caso_id);
        if (!d.recebido) {
          d.recebido = true;
          d.recebido_em = hojeISO();
        }
      }
    }
    db.arquivos_conteudo[a.caminho] = dataURL;
    db.arquivos.push(a);
    gravarDemo(db);
    return a;
  }
  async function apagarArquivo(a) {
    if (modo === "demo") {
      const db = lerDemo();
      db.arquivos = db.arquivos.filter((x) => x.id !== a.id);
      delete db.arquivos_conteudo[a.caminho];
      gravarDemo(db);
      return;
    }
    const { data, error } = await sb.from("arquivos").delete().eq("id", a.id).select();
    if (error) falha(error);
    if (!data || !data.length) throw new Error(traduz("row-level security"));
    const r = await sb.storage.from("arquivos").remove([a.caminho]);
    if (r.error) console.warn("arquivo ficou na pasta:", r.error.message);
  }
  async function guardarDoZap(m, categoria, nome) {
    const mime = tipoDoArquivo(m.arquivo_nome || m.arquivo, m.mime);
    if (!mime) throw new Error("Este tipo de arquivo n\xE3o vai para os documentos. S\xF3 PDF e foto.");
    const caminho = caminhoNovo(m.cliente_id, m.arquivo_nome || m.arquivo, mime);
    const linha = { cliente_id: m.cliente_id, categoria, nome: nomeLimpo(nome || m.arquivo_nome || "Arquivo do WhatsApp"), caminho, mime, tamanho: m.tamanho || 1, origem: "whatsapp", origem_ref: m.wa_id };
    if (modo === "demo") {
      const db = lerDemo(), conteudo = pdfFicticio("Arquivo do WhatsApp (exemplo)");
      return gravarDemoArquivo(db, { ...linha, mime: "application/pdf", caminho: caminhoNovo(m.cliente_id, m.arquivo_nome || "arquivo", "application/pdf"), tamanho: conteudo.length }, "data:application/pdf;base64," + btoa(conteudo));
    }
    const { error: ec } = await sb.storage.from("whatsapp").copy(m.arquivo, caminho, { destinationBucket: "arquivos" });
    if (ec) falha(ec);
    const { data, error } = await sb.from("arquivos").insert(linha).select().single();
    if (error) {
      await sb.storage.from("arquivos").remove([caminho]);
      falha(error);
    }
    return data;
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
  async function inserirVarios(tabela, lista2) {
    if (!lista2.length) return [];
    if (modo === "demo") {
      const out = [];
      for (const o of lista2) out.push(await inserir(tabela, o));
      return out;
    }
    const { data, error } = await sb.from(tabela).insert(lista2.map(LIMPA)).select();
    if (error) falha(error);
    return data;
  }
  async function alterar(tabela, id, patch) {
    if (!TABELAS.includes(tabela)) throw new Error("tabela inv\xE1lida");
    if (modo === "demo") {
      const db = lerDemo();
      const i = db[tabela].findIndex((x) => x.id === id);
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
    const { data, error } = await sb.from(tabela).update(LIMPA(patch)).eq("id", id).select().single();
    if (error) falha(error);
    return data;
  }
  async function apagar(tabela, id) {
    if (!TABELAS.includes(tabela)) throw new Error("tabela inv\xE1lida");
    if (modo === "demo") {
      const db = lerDemo();
      const papel = MEMBROS_DEMO.find((m) => m.user_id === db.usuario)?.papel;
      if (papel !== "admin" && !["documentos", "andamentos", "radar_acoes"].includes(tabela)) throw new Error(traduz("row-level security"));
      if (tabela === "clientes" && db.casos.some((c) => c.cliente_id === id)) throw new Error(traduz("violates foreign key casos"));
      if (tabela === "clientes" && db.arquivos.some((a) => a.cliente_id === id)) throw new Error(traduz("violates foreign key arquivos"));
      if (tabela === "casos") {
        for (const a of db.arquivos) if (a.caso_id === id) {
          a.caso_id = null;
          a.documento_id = null;
        }
      }
      if (tabela === "documentos") {
        for (const a of db.arquivos) if (a.documento_id === id) a.documento_id = null;
      }
      db[tabela] = db[tabela].filter((x) => x.id !== id);
      if (tabela === "casos") for (const t of ["prazos", "documentos", "honorarios", "andamentos"]) db[t] = db[t].filter((x) => x.caso_id !== id);
      gravarDemo(db);
      return;
    }
    const { data, error } = await sb.from(tabela).delete().eq("id", id).select();
    if (error) falha(error);
    if (!data || !data.length) throw new Error(traduz("row-level security"));
  }
  async function listarEventos(limite = 30) {
    if (modo === "demo") return lerDemo().eventos.slice(-limite).reverse();
    const { data, error } = await sb.from("eventos").select("id, em, tabela, acao, registro").order("id", { ascending: false }).limit(limite);
    if (error) falha(error);
    return data;
  }
  async function testarIntegracao(id) {
    if (modo === "demo") {
      const db = lerDemo();
      db.eventos.push({ id: db.eventos.length + 1, em: (/* @__PURE__ */ new Date()).toISOString(), tabela: "teste", acao: "TESTE", registro: id });
      gravarDemo(db);
      return;
    }
    const { error } = await sb.rpc("testar_integracao", { alvo: id });
    if (error) falha(error);
  }
  async function salvarConfig(chave, valor) {
    if (modo === "demo") {
      const db = lerDemo();
      db.config[chave] = valor;
      gravarDemo(db);
      return;
    }
    const { error } = await sb.from("config").upsert({ chave, valor });
    if (error) falha(error);
  }
  async function alterarMembro(user_id, patch) {
    const p = {};
    for (const k of ["nome", "papel", "ativo"]) if (k in patch) p[k] = patch[k];
    if (modo === "demo") {
      const m = MEMBROS_DEMO.find((x) => x.user_id === user_id);
      Object.assign(m, p);
      const db = lerDemo();
      db.membros = MEMBROS_DEMO;
      gravarDemo(db);
      return;
    }
    const { data, error } = await sb.from("membros").update(p).eq("user_id", user_id).select();
    if (error) falha(error);
    if (!data.length) throw new Error(traduz("row-level security"));
  }

  // js/tela-modelos.js
  function telaModelos(U) {
    const { h: h2, moldura: moldura2, cabecalho: cabecalho2, formulario: formulario2, confirma: confirma2, tenta: tenta2, recarregar: recarregar2, E: E2, D, R, RD, LINK_EXT: LINK_EXT2, nomeMembro: nomeMembro2, pNaoAchei: pNaoAchei2 } = U;
    const FM = { inativos: false, busca: "" };
    const dados = () => ({ modelos: E2.dados.modelos || [], ajustes: E2.dados.modelos_ajustes || [], itens: E2.dados.radar_itens || [] });
    const sugeridos = () => contarSugeridos(dados().ajustes.filter((a) => dados().modelos.some((m) => m.id === a.modelo_id)));
    const plural = (n, um, varios) => `${n} ${n === 1 ? um : varios}`;
    const linkDrive = (m, rotulo = "Abrir no Drive") => h2("a", { class: "bt linha pq", href: m.link, ...LINK_EXT2, "aria-label": `${rotulo}: ${m.nome}` }, rotulo);
    async function decidir(a, estado) {
      const nome = a.modelo.nome;
      if (estado === "ajustado" && !await confirma2(`Marcar o modelo "${nome}" como ajustado? Fa\xE7a isso s\xF3 depois de mudar o arquivo no Drive: o painel n\xE3o altera o modelo.`, "Marcar como ajustado")) return;
      if (estado === "descartado" && !await confirma2(`Descartar a sugest\xE3o para o modelo "${nome}"? Ela sai da lista e fica no hist\xF3rico, com o seu nome.`, "Descartar")) return;
      await tenta2(() => D.alterar("modelos_ajustes", a.id, { estado }), estado === "ajustado" ? "Marcado como ajustado." : estado === "descartado" ? "Sugest\xE3o descartada." : "Sugest\xE3o de volta para a lista.");
      await recarregar2();
      U.rotear();
    }
    function cartaoAjuste(a) {
      const i = a.item;
      return h2(
        "article",
        { class: "cartao ajuste", "data-id": a.id },
        h2(
          "div",
          { class: "selos" },
          h2("span", { class: "selo atencao" }, "Ajuste sugerido"),
          i ? h2("span", { class: "selo fase" }, RD.SITUACOES[i.situacao] || i.situacao) : null,
          a.modelo.ativo === false ? h2("span", { class: "selo cinza" }, "Modelo desativado") : null,
          h2("span", { class: "s data-item" }, "Sugerido " + R.dataBR(String(a.criado_em).slice(0, 10)))
        ),
        h2("h3", {}, a.modelo.nome),
        h2("p", { class: "s" }, [a.modelo.pasta, a.modelo.tipo_peca].filter(Boolean).join(" \xB7 ")),
        i ? h2("p", { class: "liga-radar" }, "Novidade do radar: ", h2("a", { href: "#/radar/" + i.id }, i.titulo)) : null,
        h2(
          "div",
          { class: "partes duas" },
          h2("div", { class: "parte" }, h2("h4", {}, "Trecho do modelo"), h2("p", {}, a.trecho)),
          h2("div", { class: "parte" }, h2("h4", {}, "O que mudar"), h2("p", {}, a.sugestao))
        ),
        h2(
          "div",
          { class: "acoes" },
          h2("button", { class: "bt ouro pq", type: "button", "aria-label": `Marcar como ajustado: ${a.modelo.nome}`, onclick: () => decidir(a, "ajustado") }, "Marcar como ajustado"),
          h2("button", { class: "bt linha pq", type: "button", "aria-label": `Descartar: ${a.modelo.nome}`, onclick: () => decidir(a, "descartado") }, "Descartar"),
          linkDrive(a.modelo),
          /^https:\/\//.test(a.fonte_url) ? h2("a", { class: "bt linha pq", href: a.fonte_url, ...LINK_EXT2 }, i?.confianca === "secundaria" ? "Abrir fonte" : "Abrir fonte oficial") : null
        )
      );
    }
    function editarModelo(m) {
      const { modelos } = dados();
      formulario2(m ? "Editar modelo" : "Cadastrar modelo", [
        { k: "nome", l: "Nome do modelo", req: true, largo: true, max: 200, ph: "Requerimento de sal\xE1rio-maternidade" },
        { k: "link", l: "Link no Google Drive (come\xE7a com https://drive.google.com ou https://docs.google.com)", t: "url", req: true, largo: true, max: 600 },
        { k: "pasta", l: "Pasta no Drive", max: 200, ph: "MODELOS DOS REQUERIMENTOS ADMINISTRATIVOS" },
        { k: "tipo_peca", l: "Tipo de pe\xE7a", max: 80, ph: "requerimento administrativo" },
        { k: "area", l: "\xC1rea", t: "select", req: true, op: RD.AREAS.map((x) => [x, x]) },
        { k: "fundamentos", l: "Fundamentos que o modelo usa (um por linha)", t: "textarea", max: 4e3, ajuda: "Ex.: Lei 8.213/1991 art. 71. O radar usa esta lista para achar novidades que tocam o modelo." },
        { k: "tese", l: "Tese principal (opcional)", t: "textarea", max: 600 },
        { k: "ativo", l: "Modelo em uso (desmarque para desativar)", t: "check" }
      ], m ? { ...m, fundamentos: (m.fundamentos || []).join("\n") } : { area: "Previdenci\xE1rio", ativo: true }, async (o) => {
        if (!linkModeloValido(o.link)) throw new Error("Cole o link do Drive: ele come\xE7a com https://drive.google.com ou https://docs.google.com.");
        if (modelos.some((x) => x.link === o.link.trim() && x.id !== m?.id)) throw new Error("Este link j\xE1 est\xE1 cadastrado em outro modelo.");
        const reg = { nome: o.nome, link: o.link.trim(), pasta: o.pasta || null, tipo_peca: o.tipo_peca || null, area: o.area, fundamentos: lerFundamentos(o.fundamentos), tese: o.tese || null, ativo: !!o.ativo };
        if (m) await D.alterar("modelos", m.id, reg);
        else await D.inserir("modelos", reg);
        await recarregar2();
        U.rotear();
        U.aviso(m ? reg.ativo || m.ativo === false ? "Modelo salvo." : "Modelo desativado. O radar deixa de conferir este modelo." : "Modelo cadastrado.");
      }, { botao: m ? "Salvar" : "Cadastrar" });
    }
    function catalogo() {
      const { modelos, ajustes } = dados();
      const inativos = modelos.filter((m) => m.ativo === false).length;
      const grupos = agruparModelos(modelos, { inativos: FM.inativos });
      const lis = [];
      const blocos = grupos.map((g) => {
        const itens = g.itens.map((m) => {
          const n = contarSugeridos(ajustes, m.id);
          const li = h2(
            "li",
            {},
            h2(
              "div",
              { class: "cresce" },
              h2("span", { class: "t" }, m.nome),
              h2("div", { class: "s" }, [m.tipo_peca, m.area !== "Previdenci\xE1rio" ? m.area : null].filter(Boolean).join(" \xB7 ") || "Sem tipo"),
              (m.fundamentos || []).length ? h2("div", { class: "fundamentos" }, m.fundamentos.map((f) => h2("span", { class: "fund" }, f))) : h2("div", { class: "s" }, "Sem fundamento numerado: o radar confere s\xF3 pelo assunto.")
            ),
            n ? h2("span", { class: "selo atencao" }, plural(n, "ajuste sugerido", "ajustes sugeridos")) : null,
            m.ativo === false ? h2("span", { class: "selo cinza" }, "Desativado") : null,
            h2("div", { class: "acoes" }, linkDrive(m), h2("button", { class: "bt linha pq", type: "button", "aria-label": "Editar: " + m.nome, onclick: () => editarModelo(m) }, "Editar"))
          );
          li.dataset.busca = [m.nome, m.pasta, m.tipo_peca, ...m.fundamentos || []].join(" ");
          lis.push(li);
          return li;
        });
        const sec2 = h2("div", { class: "grupo-modelos" }, h2("h3", { class: "bloco-tit" }, g.pasta + " (" + g.itens.length + ")"), h2("ul", { class: "lista" }, itens));
        sec2._lis = itens;
        return sec2;
      });
      const vazioBusca = h2("p", { class: "vazio", hidden: true }, "Nenhum modelo com essa busca.");
      const filtrar2 = () => {
        for (const li of lis) li.hidden = !!FM.busca && !R.combina(FM.busca, li.dataset.busca);
        for (const b of blocos) b.hidden = b._lis.every((li) => li.hidden);
        vazioBusca.hidden = !lis.length || lis.some((li) => !li.hidden);
      };
      const busca = h2("input", { type: "search", "aria-label": "Buscar modelo", placeholder: "Buscar por nome, pasta ou lei", value: FM.busca, autocomplete: "off" });
      busca.addEventListener("input", () => {
        FM.busca = busca.value.trim();
        filtrar2();
      });
      const sec = h2(
        "section",
        { class: "cartao bloco", id: "catalogo" },
        h2("header", {}, h2("h2", {}, `Cat\xE1logo (${modelos.filter((m) => m.ativo !== false).length} em uso)`), h2("button", { class: "bt linha pq", type: "button", onclick: () => editarModelo(null) }, "Cadastrar modelo")),
        h2("div", { class: "filtros" }, busca, inativos ? h2("button", { type: "button", class: "chip", "aria-pressed": String(FM.inativos), onclick: () => {
          FM.inativos = !FM.inativos;
          pModelos();
        } }, `Mostrar desativados (${inativos})`) : null),
        grupos.length ? blocos : h2("p", { class: "vazio" }, 'Nenhum modelo cadastrado. Use "Cadastrar modelo" e cole o link do Drive.'),
        vazioBusca
      );
      filtrar2();
      return sec;
    }
    function historico() {
      const { modelos, ajustes, itens } = dados();
      const feitos = ajustesDecididos(ajustes, modelos, itens);
      if (!feitos.length) return null;
      return h2(
        "details",
        { class: "cartao bloco historico" },
        h2("summary", {}, `Hist\xF3rico de decis\xF5es (${feitos.length})`),
        h2("ul", { class: "lista" }, feitos.slice(0, 50).map((a) => h2(
          "li",
          {},
          h2("span", { class: "selo " + (a.estado === "ajustado" ? "ok" : "cinza") }, ESTADOS_AJUSTE[a.estado]),
          h2("div", { class: "cresce" }, h2("span", { class: "t" }, a.modelo.nome), h2("div", { class: "s" }, textoDecisao(a, nomeMembro2, R.hojeISO())), h2("div", { class: "s" }, a.sugestao)),
          h2("button", { class: "bt linha pq", type: "button", "aria-label": "Desfazer: " + a.modelo.nome, onclick: () => decidir(a, "sugerido") }, "Desfazer")
        )))
      );
    }
    function pModelos() {
      const { modelos, ajustes, itens } = dados();
      const pend = ajustesPendentes(ajustes, modelos, itens);
      moldura2(
        "#/radar",
        cabecalho2(
          "Radar jur\xEDdico",
          "Modelos do escrit\xF3rio",
          "Pe\xE7as do Drive e os fundamentos que elas usam. Quando o radar acha tese firmada, lei nova ou novidade de impacto alto que toca um modelo, aparece aqui um ajuste sugerido. O painel nunca altera o arquivo no Drive: um s\xF3cio muda o modelo l\xE1 e marca aqui.",
          h2("a", { class: "bt linha", href: "#/radar" }, "Novidades do radar")
        ),
        h2(
          "section",
          { class: "cartao bloco", id: "ajustes", "aria-live": "polite" },
          h2("header", {}, h2("h2", {}, `Ajustes sugeridos (${pend.length})`)),
          pend.length ? h2("div", { class: "lista-ajustes" }, pend.map(cartaoAjuste)) : h2("p", { class: "vazio" }, "Nenhum ajuste sugerido agora. O radar confere os modelos toda manh\xE3, depois da coleta.")
        ),
        catalogo(),
        historico(),
        h2("p", { class: "s bloco" }, "A sugest\xE3o \xE9 triagem, n\xE3o parecer: confira a fonte antes de mudar o modelo. Tema afetado ou em julgamento ainda n\xE3o \xE9 tese.")
      );
    }
    function modelosAfetados(i) {
      const { modelos, ajustes } = dados();
      const lst = ajustesDoItem(i.id, ajustes, modelos);
      if (!lst.length) return null;
      return h2(
        "section",
        { class: "cartao bloco", id: "modelos-afetados" },
        h2("header", {}, h2("h2", {}, `Modelos afetados (${lst.length})`), h2("a", { class: "bt linha pq", href: "#/modelos" }, "Ver ajustes")),
        h2("ul", { class: "lista" }, lst.map((a) => h2(
          "li",
          {},
          h2("span", { class: "selo " + (a.estado === "sugerido" ? "atencao" : a.estado === "ajustado" ? "ok" : "cinza") }, ESTADOS_AJUSTE[a.estado]),
          h2(
            "div",
            { class: "cresce" },
            h2("span", { class: "t" }, a.modelo.nome),
            h2("div", { class: "s" }, a.trecho + ": " + a.sugestao),
            a.estado !== "sugerido" ? h2("div", { class: "s" }, textoDecisao(a, nomeMembro2, R.hojeISO())) : null
          ),
          linkDrive(a.modelo)
        )))
      );
    }
    const botaoRadar = () => {
      const n = sugeridos();
      return h2("a", { class: "bt linha", href: "#/modelos" }, "Modelos do escrit\xF3rio" + (n ? ` (${n})` : ""));
    };
    const rotuloMais = () => {
      const n = sugeridos();
      return "Modelos do escrit\xF3rio" + (n ? ` (${plural(n, "ajuste", "ajustes")})` : "");
    };
    return { pModelos, modelosAfetados, botaoRadar, rotuloMais, sugeridos, pNaoAchei: pNaoAchei2 };
  }

  // js/tela-arquivos.js
  function telaArquivos(U) {
    const { h: h2, formulario: formulario2, confirma: confirma2, tenta: tenta2, aviso: aviso2, recarregar: recarregar2, E: E2, D, R, nomeMembro: nomeMembro2 } = U;
    const lista2 = () => E2.dados.arquivos || [];
    const doCliente = (cid) => lista2().filter((a) => a.cliente_id === cid);
    const casoDe = (id) => E2.dados.casos.find((k) => k.id === id);
    const rotuloCaso = (id) => {
      const k = casoDe(id);
      return k ? k.tipo || k.area || "Caso" : "";
    };
    const plural = (n, um, varios) => `${n} ${n === 1 ? um : varios}`;
    const opCategorias = CATEGORIAS.map(([k, um]) => [k, um]);
    const quem = (a) => a.origem === "drive" ? "Importado do Drive" : a.origem === "whatsapp" ? "Guardado do WhatsApp" + (a.enviado_por ? " por " + nomeMembro2(a.enviado_por) : "") : a.enviado_por ? "Anexado por " + (nomeMembro2(a.enviado_por) || "s\xF3cio") : "Anexado";
    const quando = (a) => R.dataBR(String(a.criado_em || "").slice(0, 10));
    async function abrir(a) {
      const janela = window.open("", "_blank");
      try {
        const url = await D.linkArquivo(a.caminho, "arquivos");
        if (janela) {
          janela.opener = null;
          janela.location.href = url;
        } else location.href = url;
      } catch (e) {
        janela?.close();
        aviso2("N\xE3o consegui abrir o arquivo: " + (e.message || e), true);
      }
    }
    async function baixar(a) {
      try {
        const url = await D.linkArquivo(a.caminho, "arquivos", a.nome);
        const el = h2("a", { href: url, download: a.nome, class: "oculto" });
        document.body.append(el);
        el.click();
        el.remove();
      } catch (e) {
        aviso2("N\xE3o consegui baixar o arquivo: " + (e.message || e), true);
      }
    }
    const porId = (id) => lista2().find((a) => a.id === id);
    function anexar({ cliente: cliente2, caso_id = "", documento_id = "", arquivos = [] }) {
      const casos = E2.dados.casos.filter((k) => k.cliente_id === cliente2.id);
      const escolhidos = [];
      const dlg = h2("dialog", { "aria-label": "Anexar documentos" });
      const erro = h2("div", { class: "erro", role: "alert", hidden: true });
      const listaEl = h2("ul", { class: "escolhidos", "aria-live": "polite" });
      const barra = h2("progress", { max: 100, value: 0, "aria-label": "Envio dos arquivos", hidden: true });
      const andamento = h2("p", { class: "s", "aria-live": "polite" });
      const selCaso = h2("select", { id: "anx-caso", onchange: () => {
        desenharItens();
      } }, h2("option", { value: "" }, "Nenhum (s\xF3 na ficha do cliente)"), casos.map((k) => h2("option", { value: k.id, selected: k.id === caso_id }, rotuloCaso(k.id) + (k.status === "encerrado" ? " (encerrado)" : ""))));
      const selItem = h2("select", { id: "anx-item", onchange: () => {
        const it = E2.dados.documentos.find((d) => d.id === selItem.value);
        if (it) {
          const c = categoriaPeloNome(it.nome);
          escolhidos.forEach((x) => {
            if (!x.mexido) x.categoria = c;
          });
          desenhar();
        }
      } });
      function desenharItens() {
        const itens = E2.dados.documentos.filter((d) => d.caso_id === selCaso.value).sort((a, b) => a.ordem - b.ordem);
        selItem.replaceChildren(h2("option", { value: "" }, itens.length ? "Nenhum" : "Escolha um caso com checklist"), ...itens.map((d) => h2("option", { value: d.id, selected: d.id === documento_id }, d.nome + (d.recebido ? " (recebido)" : ""))));
        selItem.disabled = !itens.length;
      }
      function acrescentar(files) {
        for (const f of files) {
          if (escolhidos.length >= 20) {
            aviso2("Anexe at\xE9 20 arquivos de cada vez.", true);
            break;
          }
          const it = E2.dados.documentos.find((d) => d.id === selItem.value);
          escolhidos.push({ arquivo: f, categoria: it ? categoriaPeloNome(it.nome) : categoriaPeloNome(f.name), erro: validarArquivo(f.name, f.type, f.size, D.modo === "demo" ? LIMITE_DEMO : LIMITE) });
        }
        desenhar();
      }
      function desenhar() {
        listaEl.replaceChildren(...escolhidos.map((x, i) => h2(
          "li",
          { class: x.erro ? "com-erro" : "" },
          h2("div", { class: "cresce" }, h2("div", { class: "t" }, nomeLimpo(x.arquivo.name)), h2("div", { class: "s" }, x.erro || tamanhoBR(x.arquivo.size))),
          x.erro ? null : h2("select", { "aria-label": "Categoria de " + nomeLimpo(x.arquivo.name), onchange: (e) => {
            x.categoria = e.target.value;
            x.mexido = true;
          } }, opCategorias.map(([k, l]) => h2("option", { value: k, selected: k === x.categoria }, l))),
          h2("button", { class: "bt linha pq", type: "button", "aria-label": "Tirar da lista: " + nomeLimpo(x.arquivo.name), onclick: () => {
            escolhidos.splice(i, 1);
            desenhar();
          } }, "Tirar")
        )));
        const validos = escolhidos.filter((x) => !x.erro).length;
        enviar.disabled = !validos;
        enviar.textContent = validos > 1 ? `Anexar ${validos} arquivos` : "Anexar";
      }
      const entrada2 = h2("input", { type: "file", multiple: true, accept: ACEITA, class: "oculto", id: "anx-arquivos", onchange: (e) => {
        acrescentar([...e.target.files]);
        e.target.value = "";
      } });
      const zona = h2("label", { class: "zona-soltar", for: "anx-arquivos" }, entrada2, h2("b", {}, "Escolher arquivos"), h2("span", {}, "ou arraste os PDFs e fotos para c\xE1"), h2("span", { class: "s" }, `PDF, JPG, PNG, WEBP ou HEIC, at\xE9 ${D.modo === "demo" ? "1,5 MB na demonstra\xE7\xE3o" : "20 MB cada"}.`));
      zona.addEventListener("dragover", (e) => {
        e.preventDefault();
        zona.classList.add("sobre");
      });
      zona.addEventListener("dragleave", () => zona.classList.remove("sobre"));
      zona.addEventListener("drop", (e) => {
        e.preventDefault();
        zona.classList.remove("sobre");
        acrescentar([...e.dataTransfer?.files || []]);
      });
      const enviar = h2("button", { class: "bt ouro", type: "submit", disabled: true }, "Anexar");
      const cancelar = h2("button", { class: "bt linha", type: "button", onclick: () => dlg.close() }, "Cancelar");
      const form = h2(
        "form",
        { method: "dialog" },
        h2("h2", {}, "Anexar documentos"),
        h2("p", { class: "s" }, cliente2.nome),
        zona,
        listaEl,
        h2(
          "div",
          { class: "campos" },
          h2("div", { class: "campo" }, h2("label", { for: "anx-caso" }, "Caso"), selCaso),
          h2("div", { class: "campo" }, h2("label", { for: "anx-item" }, "Item do checklist"), selItem, h2("span", { class: "ajuda" }, "O item fica marcado como recebido."))
        ),
        barra,
        andamento,
        erro,
        h2("div", { class: "rodape-form" }, cancelar, enviar)
      );
      form.addEventListener("submit", async (ev) => {
        ev.preventDefault();
        erro.hidden = true;
        const fila = escolhidos.filter((x) => !x.erro);
        if (!fila.length) return;
        enviar.disabled = true;
        cancelar.disabled = true;
        barra.hidden = false;
        const total = fila.reduce((n, x) => n + x.arquivo.size, 0);
        let feito = 0;
        const falhas = [];
        for (const [i, x] of fila.entries()) {
          andamento.textContent = `Enviando ${i + 1} de ${fila.length}: ${nomeLimpo(x.arquivo.name)}`;
          try {
            await D.enviarArquivo(
              { cliente_id: cliente2.id, caso_id: selCaso.value || null, documento_id: selItem.value || null, categoria: x.categoria, nome: x.arquivo.name, arquivo: x.arquivo },
              (p) => {
                barra.value = Math.round((feito + p * x.arquivo.size) / total * 100);
              }
            );
          } catch (e) {
            falhas.push(`${nomeLimpo(x.arquivo.name)}: ${e.message || e}`);
          }
          feito += x.arquivo.size;
          barra.value = Math.round(feito / total * 100);
        }
        const ok = fila.length - falhas.length;
        await recarregar2();
        U.rotear();
        if (falhas.length) {
          erro.textContent = "N\xE3o foi poss\xEDvel anexar: " + falhas.join(" \xB7 ");
          erro.hidden = false;
          andamento.textContent = ok ? `${plural(ok, "arquivo anexado", "arquivos anexados")}.` : "";
          cancelar.disabled = false;
          cancelar.textContent = "Fechar";
          escolhidos.length = 0;
          desenhar();
          enviar.disabled = true;
          return;
        }
        dlg.close();
        aviso2(ok === 1 ? "Arquivo anexado." : `${ok} arquivos anexados.`);
      });
      dlg.append(form);
      document.body.append(dlg);
      dlg.addEventListener("close", () => dlg.remove());
      desenharItens();
      dlg.showModal();
      if (arquivos.length) acrescentar(arquivos);
      return dlg;
    }
    function editar(a) {
      const casos = E2.dados.casos.filter((k) => k.cliente_id === a.cliente_id);
      formulario2("Dados do arquivo", [
        { k: "nome", l: "Nome", req: true, largo: true, max: 200 },
        { k: "categoria", l: "Categoria", t: "select", op: opCategorias },
        { k: "caso_id", l: "Caso", t: "select", op: [["", "Nenhum (s\xF3 na ficha do cliente)"], ...casos.map((k) => [k.id, rotuloCaso(k.id)])] }
      ], { ...a, caso_id: a.caso_id || "" }, async (o) => {
        const patch = { nome: nomeLimpo(o.nome), categoria: o.categoria, caso_id: o.caso_id || null };
        if (patch.caso_id !== a.caso_id) patch.documento_id = null;
        await D.alterar("arquivos", a.id, patch);
        await recarregar2();
        U.rotear();
        aviso2("Arquivo atualizado.");
      });
    }
    async function apagar2(a) {
      if (!await confirma2(`Apagar o arquivo "${a.nome}"? N\xE3o d\xE1 para desfazer.`, "Apagar")) return;
      try {
        await tenta2(() => D.apagarArquivo(a), "Arquivo apagado.");
      } catch {
        return;
      }
      await recarregar2();
      U.rotear();
    }
    function itemArquivo(a, { comCaso = true } = {}) {
      return h2(
        "li",
        { class: "arq", "data-id": a.id },
        h2("span", { class: "ic-arq " + (a.mime === "application/pdf" ? "pdf" : "foto"), "aria-hidden": "true" }, a.mime === "application/pdf" ? "PDF" : "FOTO"),
        h2(
          "div",
          { class: "cresce" },
          h2("button", { class: "t nome-arq", type: "button", onclick: () => abrir(a), "aria-label": "Abrir " + a.nome }, a.nome),
          h2("div", { class: "s" }, [comCaso && a.caso_id ? rotuloCaso(a.caso_id) : null, quando(a), quem(a), tamanhoBR(a.tamanho)].filter(Boolean).join(" \xB7 "))
        ),
        h2(
          "div",
          { class: "acoes-arq" },
          h2("button", { class: "bt linha pq", type: "button", onclick: () => abrir(a), "aria-label": "Abrir: " + a.nome }, "Abrir"),
          h2("button", { class: "bt linha pq", type: "button", onclick: () => baixar(a), "aria-label": "Baixar: " + a.nome }, "Baixar"),
          h2("button", { class: "bt linha pq", type: "button", onclick: () => editar(a), "aria-label": "Renomear: " + a.nome }, "Renomear"),
          h2("button", { class: "bt perigo pq", type: "button", onclick: () => apagar2(a), "aria-label": "Apagar: " + a.nome }, "Apagar")
        )
      );
    }
    let busca = { cliente: "", termo: "" };
    function secaoCliente(c) {
      const todos = doCliente(c.id);
      if (busca.cliente !== c.id) busca = { cliente: c.id, termo: "" };
      const corpo = h2("div", { class: "grupos-arq" });
      const desenha = () => {
        const vis = filtrar(todos, busca.termo, rotuloCaso);
        corpo.replaceChildren(...vis.length ? agrupar(vis).map((g) => h2("div", { class: "grupo-arq" }, h2("h3", { class: "bloco-tit" }, g.rotulo, h2("span", { class: "s" }, " (" + g.itens.length + ")")), h2("ul", { class: "lista arquivos" }, g.itens.map((a) => itemArquivo(a))))) : [h2("p", { class: "vazio" }, todos.length ? "Nenhum documento com esse nome." : "Nenhum documento anexado. Anexe o contrato, a procura\xE7\xE3o, os termos assinados e os documentos usados no caso.")]);
      };
      const sec = h2(
        "section",
        { class: "cartao bloco", id: "documentos-cliente" },
        h2(
          "header",
          {},
          h2("h2", {}, "Documentos do cliente", todos.length ? h2("span", { class: "selo fase" }, String(todos.length)) : null),
          h2("button", { class: "bt ouro pq", type: "button", onclick: () => anexar({ cliente: c }) }, "Anexar")
        ),
        todos.length > 3 ? h2("div", { class: "filtros" }, h2("input", { type: "search", placeholder: "Buscar nos documentos", "aria-label": "Buscar nos documentos do cliente", value: busca.termo, oninput: (e) => {
          busca.termo = e.target.value;
          desenha();
        } })) : null,
        corpo,
        h2("p", { class: "s dica-soltar" }, "Dica: arraste os arquivos para esta \xE1rea para anexar.")
      );
      sec.addEventListener("dragover", (e) => {
        if ([...e.dataTransfer?.types || []].includes("Files")) {
          e.preventDefault();
          sec.classList.add("sobre");
        }
      });
      sec.addEventListener("dragleave", (e) => {
        if (!sec.contains(e.relatedTarget)) sec.classList.remove("sobre");
      });
      sec.addEventListener("drop", (e) => {
        if (!e.dataTransfer?.files?.length) return;
        e.preventDefault();
        sec.classList.remove("sobre");
        anexar({ cliente: c, arquivos: [...e.dataTransfer.files] });
      });
      desenha();
      return sec;
    }
    function secaoCaso(k) {
      const cli = E2.dados.clientes.find((c) => c.id === k.cliente_id);
      if (!cli) return null;
      const doCaso = lista2().filter((a) => a.caso_id === k.id).sort((a, b) => String(b.criado_em).localeCompare(String(a.criado_em)));
      return h2(
        "section",
        { class: "cartao bloco", id: "arquivos-caso" },
        h2("header", {}, h2("h2", {}, "Arquivos do caso"), h2("div", { class: "acoes" }, h2("a", { class: "bt linha pq", href: "#/cliente/" + cli.id + "/documentos" }, "Todos do cliente"), h2("button", { class: "bt ouro pq", type: "button", onclick: () => anexar({ cliente: cli, caso_id: k.id }) }, "Anexar"))),
        doCaso.length ? h2("ul", { class: "lista arquivos" }, doCaso.map((a) => itemArquivo(a, { comCaso: false }))) : h2("p", { class: "vazio" }, "Nenhum arquivo neste caso. Anexe pelo bot\xE3o ou direto no item do checklist.")
      );
    }
    function botoesItem(k, item) {
      const cli = E2.dados.clientes.find((c) => c.id === k.cliente_id);
      const nele = lista2().filter((a) => a.documento_id === item.id).sort((a, b) => String(b.criado_em).localeCompare(String(a.criado_em)));
      return h2(
        "span",
        { class: "item-arq" },
        nele.length ? h2("button", { class: "bt linha pq", type: "button", "aria-label": "Abrir o arquivo de: " + item.nome, onclick: (e) => {
          e.preventDefault();
          abrir(nele[0]);
        } }, nele.length > 1 ? `Abrir (${nele.length})` : "Abrir") : null,
        cli ? h2("button", { class: "bt linha pq", type: "button", "aria-label": "Anexar em: " + item.nome, onclick: (e) => {
          e.preventDefault();
          anexar({ cliente: cli, caso_id: k.id, documento_id: item.id });
        } }, "Anexar") : null
      );
    }
    function botaoGuardar(m) {
      if (m.de_mim || !zapGuardavel(m)) return null;
      const ja = lista2().find((a) => a.origem === "whatsapp" && a.origem_ref === m.wa_id);
      if (ja) return h2("button", { class: "bt linha pq guardado", type: "button", "aria-label": "Guardado nos documentos: abrir " + ja.nome, onclick: () => abrir(ja) }, "Guardado nos documentos");
      return h2("button", { class: "bt azul pq", type: "button", "aria-label": "Guardar nos documentos: " + (m.arquivo_nome || "arquivo"), onclick: () => formulario2(
        "Guardar nos documentos do cliente",
        [
          { k: "nome", l: "Nome", req: true, largo: true, max: 200 },
          { k: "categoria", l: "Categoria", t: "select", op: opCategorias }
        ],
        { nome: m.arquivo_nome || (m.tipo === "imagem" ? "Foto do WhatsApp" : "Documento do WhatsApp"), categoria: categoriaPeloNome((m.arquivo_nome || "") + " " + (m.texto || "")) },
        async (o) => {
          await D.guardarDoZap(m, o.categoria, o.nome);
          await recarregar2();
          U.rotear();
          aviso2("Guardado nos documentos do cliente.");
        },
        { botao: "Guardar" }
      ) }, "Guardar nos documentos");
    }
    function secaoDados(c, editarCliente2) {
      const origem = c.dados_origem || {};
      const linkOrigem = (campo) => {
        const o = origem[campo];
        if (!o) return null;
        const a = porId(o.arquivo_id);
        return h2("span", { class: "origem-campo" }, textoOrigem(o), a ? [" ", h2("button", { class: "link-pq", type: "button", "aria-label": `Abrir o documento de onde veio: ${ROTULO[campo]}`, onclick: () => abrir(a) }, "abrir")] : null);
      };
      const valorComMascara = (campo, valor) => {
        if (!SENSIVEIS.includes(campo)) return h2("span", {}, valorMostrado(campo, valor, c.sexo));
        let ver = false;
        const sp = h2("span", {}, mascarado(campo, valor));
        return h2("span", {}, sp, " ", h2("button", { class: "bt linha pq", type: "button", "aria-label": "Mostrar " + ROTULO[campo], "aria-pressed": "false", onclick: (e) => {
          ver = !ver;
          sp.textContent = ver ? campo === "nit" ? formatarNIT(valor) : valor : mascarado(campo, valor);
          e.currentTarget.textContent = ver ? "esconder" : "mostrar";
          e.currentTarget.setAttribute("aria-pressed", String(ver));
        } }, "mostrar"));
      };
      const campos = ["nome_mae", "nome_pai", "sexo", "estado_civil", "nacionalidade", "profissao", "rg", "nit", "endereco", "cep", "uf"];
      const conf = conflitosAbertos(c);
      const usar = async (x, v) => {
        if (!await confirma2(`Gravar ${ROTULO[x.campo]}: ${SENSIVEIS.includes(x.campo) ? "o valor escolhido" : valorMostrado(x.campo, v.valor, c.sexo)}?`, "Gravar")) return;
        try {
          await tenta2(() => D.alterar("clientes", c.id, { [x.campo]: x.campo === "nascimento" ? String(v.valor).slice(0, 10) : v.valor }), "Dado gravado.");
        } catch {
          return;
        }
        await recarregar2();
        U.rotear();
      };
      const descartar = async (x) => {
        const lista22 = (c.dados_conflitos || []).map((y) => y === x ? { ...y, descartado: true } : y);
        try {
          await tenta2(() => D.alterar("clientes", c.id, { dados_conflitos: lista22 }), "Aviso descartado.");
        } catch {
          return;
        }
        await recarregar2();
        U.rotear();
      };
      const avisos = conf.length ? h2("div", { class: "conflitos", role: "status" }, conf.map((x) => h2(
        "div",
        { class: "conflito" },
        h2("p", { class: "t" }, x.tipo === "cadastro" ? `${ROTULO[x.campo]}: o documento diz outra coisa do que est\xE1 no cadastro.` : `${ROTULO[x.campo]}: os documentos n\xE3o batem. Confira e escolha.`),
        h2("ul", {}, (x.valores || []).map((v) => {
          const a = porId(v.arquivo_id);
          return h2(
            "li",
            {},
            h2("span", { class: "cresce" }, SENSIVEIS.includes(x.campo) ? mascarado(x.campo, v.valor) : valorMostrado(x.campo, v.valor, c.sexo), h2("span", { class: "s" }, v.fonte && !/^outro$/i.test(v.fonte) ? ` (${v.fonte})` : "")),
            a ? h2("button", { class: "bt linha pq", type: "button", "aria-label": "Abrir o documento: " + (v.fonte || a.nome), onclick: () => abrir(a) }, "Abrir") : null,
            h2("button", { class: "bt linha pq", type: "button", "aria-label": `Usar este valor em ${ROTULO[x.campo]}`, onclick: () => usar(x, v) }, "Usar este")
          );
        })),
        h2("button", { class: "bt linha pq", type: "button", "aria-label": "Descartar o aviso de " + ROTULO[x.campo], onclick: () => descartar(x) }, "Descartar aviso")
      ))) : null;
      const extras = ["cpf", "nascimento", "cidade"].filter((k) => origem[k]);
      const preenchidos = campos.filter((k) => c[k]).length;
      return h2(
        "section",
        { class: "cartao bloco", id: "dados-pessoais" },
        h2("header", {}, h2("h2", {}, "Dados pessoais"), h2("button", { class: "bt linha pq", type: "button", onclick: () => editarCliente2(c) }, "Completar dados")),
        avisos,
        preenchidos ? null : h2("p", { class: "vazio" }, "Nenhum dado pessoal cadastrado. Preencha em Completar dados ou anexe o RG, a procura\xE7\xE3o e o CNIS."),
        h2("dl", { class: "dl pessoais" }, campos.filter((k) => c[k]).map((k) => [h2("dt", {}, ROTULO[k]), h2("dd", {}, valorComMascara(k, c[k]), linkOrigem(k))])),
        extras.length ? h2("p", { class: "s bloco-tit" }, "Tamb\xE9m lidos dos documentos: ", extras.map((k, i) => [i ? " \xB7 " : "", ROTULO[k] + " ", linkOrigem(k)])) : null
      );
    }
    return { secaoCliente, secaoCaso, botoesItem, botaoGuardar, secaoDados, anexar, abrir };
  }

  // js/app.js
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
  var raiz = () => document.getElementById("app");
  function aviso(txt, ruim = false, acao = null) {
    document.querySelectorAll(".aviso").forEach((e) => e.remove());
    const a = h(
      "div",
      { class: "aviso" + (ruim ? " ruim" : ""), role: ruim ? "alert" : "status", "data-em": Date.now() },
      txt,
      acao ? h("button", { class: "bt linha pq desfazer", type: "button", onclick: async () => {
        a.remove();
        await acao.fn();
      } }, acao.rotulo) : null
    );
    document.body.append(a);
    setTimeout(() => a.remove(), acao ? 8e3 : ruim ? 6e3 : 3e3);
  }
  async function copiar(txt, ok) {
    try {
      await navigator.clipboard.writeText(txt);
      if (ok) aviso(ok);
    } catch {
      aviso("N\xE3o consegui copiar. Selecione o texto e copie \xE0 m\xE3o.", true);
    }
  }
  var pl = (n, um, varios) => `${n} ${n === 1 ? um : varios}`;
  async function sairAgora(msg) {
    E.dados = null;
    document.querySelectorAll("dialog[open]").forEach((x) => x.close());
    try {
      await sair();
    } catch (e) {
      aviso("N\xE3o consegui encerrar a sess\xE3o neste aparelho: " + (e.message || e), true);
    }
    entrada(msg);
  }
  async function tenta(fn, ok) {
    try {
      const r = await fn();
      if (ok) aviso(ok);
      return r;
    } catch (e) {
      aviso(e.message || String(e), true);
      if (e && typeof e === "object") e.avisado = true;
      throw e;
    }
  }
  var acharFalhas2 = (d, hoje) => acharFalhas(d, hoje).filter((f) => f.tipo !== "honorario");
  var nomeMembro = (id) => E.dados.membros.find((m) => m.user_id === id)?.nome || "";
  var opcoesMembros = (vazio = "Ningu\xE9m") => [["", vazio], ...E.dados.membros.filter((m) => m.ativo).map((m) => [m.user_id, m.nome])];
  var cliente = (id) => E.dados.clientes.find((c) => c.id === id);
  var caso = (id) => E.dados.casos.find((c) => c.id === id);
  var ehAdmin = () => E.membro?.papel === "admin";
  var ir = (rota) => {
    location.hash = rota;
  };
  function formulario(titulo, campos, valores, aoSalvar, { botao = "Salvar", aoMudar, extra, apagar: apagar2 } = {}) {
    const dlg = h("dialog", { "aria-label": titulo });
    const erro = h("div", { class: "erro", hidden: true });
    const inputs = {};
    const grade = h("div", { class: "campos" }, campos.map((c) => {
      const id = "f-" + c.k + "-" + Math.random().toString(36).slice(2, 7);
      let inp;
      const v = valores?.[c.k];
      if (c.t === "textarea") inp = h("textarea", { id, name: c.k, required: c.req, maxlength: c.max || 5e3 }, v ?? "");
      else if (c.t === "select") inp = h("select", { id, name: c.k, required: c.req }, c.op.map(([ov, ol]) => h("option", { value: ov, selected: String(v ?? "") === String(ov) }, ol)));
      else if (c.t === "check") inp = h("input", { id, name: c.k, type: "checkbox", checked: !!v });
      else inp = h("input", { id, name: c.k, required: c.req, type: c.t === "money" ? "text" : c.t || "text", inputmode: c.t === "money" ? "decimal" : null, value: c.t === "money" && v != null && v !== "" ? String(v).replace(".", ",") : v ?? "", min: c.min, max: c.t === "number" ? c.maxn ?? c.max : null, maxlength: ["text", "tel", "email", void 0].includes(c.t) ? c.max || 200 : null, placeholder: c.ph, autocomplete: c.ac, "data-lpignore": c.ac ? "true" : null });
      inputs[c.k] = inp;
      if (aoMudar) inp.addEventListener("input", () => aoMudar(ler(), inputs));
      if (aoMudar) inp.addEventListener("change", () => aoMudar(ler(), inputs));
      return h(
        "div",
        { class: "campo" + (c.largo || c.t === "textarea" ? " largo" : "") + (c.t === "check" ? " check" : "") },
        c.t === "check" ? [inp, h("label", { for: id }, c.l)] : [h("label", { for: id }, c.l + (c.req ? " *" : "")), inp],
        c.ajuda ? h("span", { class: "ajuda" }, c.ajuda) : null
      );
    }));
    function ler() {
      const o = {};
      for (const c of campos) {
        const el = inputs[c.k];
        if (c.t === "check") o[c.k] = el.checked;
        else if (c.t === "number") o[c.k] = el.value === "" ? null : Number(el.value);
        else if (["date", "select"].includes(c.t)) o[c.k] = el.value === "" ? null : el.value;
        else o[c.k] = el.value.trim();
      }
      return o;
    }
    const salvar = h("button", { class: "bt ouro", type: "submit" }, botao);
    const form = h(
      "form",
      { method: "dialog", novalidate: false },
      h("h2", {}, titulo),
      grade,
      extra || null,
      erro,
      h(
        "div",
        { class: "rodape-form" },
        apagar2 ? h("button", { class: "bt perigo pq apagar-form", type: "button", onclick: async () => {
          dlg.close();
          if (await confirma(apagar2.pergunta)) {
            await tenta(() => apagar2.fn(), apagar2.ok || "Apagado.");
            await recarregar();
            rotear();
          }
        } }, "Apagar") : null,
        h("button", { class: "bt linha", type: "button", onclick: () => dlg.close() }, "Cancelar"),
        salvar
      )
    );
    form.addEventListener("submit", async (ev) => {
      ev.preventDefault();
      erro.hidden = true;
      salvar.disabled = true;
      try {
        const o = ler();
        for (const c of campos) if (c.t === "money" && o[c.k] !== "") o[c.k] = lerValor(o[c.k]);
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
    if (aoMudar) aoMudar(ler(), inputs);
    return { dlg, inputs };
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
  var E = { dados: null, eu: null, membro: null, ultimaAtividade: Date.now() };
  var TEMA_CHAVE = "painel-tema";
  var midiaEscura = window.matchMedia ? window.matchMedia("(prefers-color-scheme: dark)") : null;
  var temaEscolhido = () => {
    try {
      return localStorage.getItem(TEMA_CHAVE) || "claro";
    } catch {
      return "claro";
    }
  };
  function aplicarTema() {
    const t = temaEscolhido();
    document.documentElement.dataset.tema = t === "escuro" || t === "auto" && midiaEscura?.matches ? "escuro" : "claro";
  }
  aplicarTema();
  midiaEscura?.addEventListener?.("change", aplicarTema);
  async function recarregar() {
    E.dados = await carregarTudo();
    E.carregadoEm = Date.now();
    E.membro = E.dados.membros.find((m) => m.user_id === E.eu.id) || null;
  }
  var MENU = [["#/painel", "Painel"], ["#/casos", "Casos"], ["#/clientes", "Clientes"], ["#/conversas", "Conversas"], ["#/agenda", "Agenda"], ["#/radar", "Radar"], ["#/publicacoes", "Publica\xE7\xF5es"], ["#/config", "Configura\xE7\xE3o"]];
  function moldura(rotaAtiva, ...conteudo) {
    const r = raiz();
    r.replaceChildren(...[
      modo === "demo" ? h("div", { class: "demo" }, "Modo demonstra\xE7\xE3o: dados fict\xEDcios, guardados s\xF3 neste navegador.") : null,
      h("header", { class: "topo" }, h(
        "div",
        { class: "c" },
        h("a", { class: "logo", href: "#/painel", "aria-label": "Painel, in\xEDcio" }, h("img", { src: "img/logo-simbolo.webp", alt: "", width: 30, height: 43 }), h("span", {}, h("b", {}, "Silva & Santos"), h("small", {}, "Painel do escrit\xF3rio"))),
        h("nav", { class: "menu", "aria-label": "Se\xE7\xF5es" }, MENU.map(([href, nome]) => {
          const n = contaMenu(href);
          return h("a", { href, "aria-current": rotaAtiva === href ? "page" : null }, nome, n ? h("span", { class: "conta-menu", "aria-label": `${n} novas` }, String(n)) : null);
        })),
        h(
          "div",
          { class: "quem" },
          h("button", { type: "button", class: "bt-busca", onclick: buscaGlobal, "aria-label": "Buscar em tudo", title: "Buscar em tudo (Ctrl+K)" }, icone("busca"), h("kbd", {}, "Ctrl K")),
          h("button", { type: "button", class: "bt-instalar", hidden: !pedidoInstalar, onclick: instalar, title: "Instalar o painel como app" }, "Instalar"),
          h("span", { class: "nome-eu" }, E.membro?.nome || E.eu?.email || ""),
          h("button", { type: "button", class: "sair-topo", onclick: () => sairAgora() }, "Sair")
        )
      )),
      h("main", { class: "c" + (rotaAtiva !== E.ultimaRota ? " entra" : ""), id: "conteudo" }, conteudo),
      h(
        "nav",
        { class: "baixo", "aria-label": "Navega\xE7\xE3o" },
        BAIXO.map(([href, nome, ic]) => h("a", { href, "aria-current": rotaAtiva === href ? "page" : null }, icone(ic), nome)),
        h("button", { type: "button", onclick: menuMais, "aria-current": ["#/radar", "#/conversas", "#/honorarios", "#/publicacoes", "#/config"].includes(rotaAtiva) ? "page" : null }, icone("mais"), "Mais", contaMenu("#/radar") + contaMenu("#/conversas") ? h("span", { class: "conta-menu" }, String(contaMenu("#/radar") + contaMenu("#/conversas"))) : null)
      ),
      h("button", { class: "fab", type: "button", "aria-label": "A\xE7\xE3o r\xE1pida", title: "A\xE7\xE3o r\xE1pida: novo caso, prazo ou cliente", onclick: acaoRapida }, icone("somar"))
    ].filter(Boolean));
    if (rotaAtiva !== E.ultimaRota) window.scrollTo(0, 0);
    E.ultimaRota = rotaAtiva;
  }
  var cabecalho = (pre, titulo, sub, ...acoes) => h("div", { class: "cab" }, h("div", {}, h("p", { class: "pre" }, pre), h("h1", {}, titulo), sub ? h("p", {}, sub) : null), acoes.length ? h("div", { class: "acoes" }, acoes) : null);
  function entrada(msg) {
    const err = h("div", { class: "erro", hidden: !msg }, msg || "");
    const email = h("input", { type: "email", required: true, autocomplete: "username", value: modo === "demo" ? "a@exemplo" : "" });
    const senha = h("input", { type: "password", required: modo !== "demo", autocomplete: "current-password", minlength: modo === "demo" ? null : 8 });
    const bt = h("button", { class: "bt ouro", type: "submit" }, "Entrar");
    const form = h(
      "form",
      {},
      h("label", {}, "E-mail", email),
      h("label", {}, "Senha", senha),
      bt,
      err,
      h("button", { type: "button", class: "link", onclick: async () => {
        if (!email.value) {
          err.textContent = "Digite o seu e-mail acima.";
          err.hidden = false;
          return;
        }
        await tenta(() => esqueciSenha(email.value), "Se o e-mail estiver cadastrado, chega um link para criar uma senha nova.");
      } }, "Esqueci a senha"),
      modo === "demo" ? null : h("button", { type: "button", class: "link", onclick: criarAcesso2 }, "Primeiro acesso: criar meu login")
    );
    form.addEventListener("submit", async (ev) => {
      ev.preventDefault();
      bt.disabled = true;
      err.hidden = true;
      try {
        E.eu = await entrar(email.value, senha.value);
        await iniciarSessao();
      } catch (e) {
        err.textContent = e.message;
        err.hidden = false;
      } finally {
        bt.disabled = false;
      }
    });
    raiz().replaceChildren(h("div", { class: "entrada" }, h(
      "div",
      { class: "caixa" },
      h("img", { src: "img/logo-simbolo.webp", alt: "" }),
      h("h1", {}, "SILVA & SANTOS"),
      h("p", { class: "sub" }, "Painel do escrit\xF3rio"),
      form,
      h("p", { class: "nota" }, modo === "demo" ? "Modo demonstra\xE7\xE3o: clique em Entrar. Os dados s\xE3o fict\xEDcios." : "Acesso restrito aos s\xF3cios. Cada acesso fica registrado.")
    )));
    email.focus();
  }
  function criarAcesso2() {
    formulario("Criar meu login", [
      { k: "nome", l: "Seu nome", req: true },
      { k: "email", l: "Seu e-mail (o Gmail que voc\xEA usa)", t: "email", req: true },
      { k: "s1", l: "Crie uma senha", t: "password", req: true, ajuda: "M\xEDnimo de 10 caracteres." },
      { k: "s2", l: "Repita a senha", t: "password", req: true }
    ], {}, async (o) => {
      if (o.s1.length < 10) throw new Error("Use pelo menos 10 caracteres.");
      if (o.s1 !== o.s2) throw new Error("As senhas n\xE3o s\xE3o iguais.");
      const r = await criarAcesso(o.nome, o.email, o.s1);
      aviso(r.confirmar ? "Pronto. Abra o e-mail que o painel mandou e confirme. Depois um s\xF3cio libera o seu acesso." : "Login criado. Aguarde um s\xF3cio liberar o seu acesso.");
    }, { botao: "Criar login" });
  }
  function aguardando() {
    raiz().replaceChildren(h("div", { class: "entrada" }, h(
      "div",
      { class: "caixa" },
      h("img", { src: "img/logo-simbolo.webp", alt: "" }),
      h("h1", {}, "Acesso aguardando libera\xE7\xE3o"),
      h("p", { class: "nota" }, "Seu cadastro foi criado. Um s\xF3cio do escrit\xF3rio precisa liberar o seu acesso em Configura\xE7\xE3o."),
      h("button", { class: "bt linha", type: "button", onclick: () => sairAgora() }, "Sair")
    )));
  }
  function novaSenha() {
    formulario("Criar senha nova", [{ k: "s1", l: "Senha nova", t: "password", req: true, ajuda: "M\xEDnimo de 10 caracteres." }, { k: "s2", l: "Repita a senha", t: "password", req: true }], {}, async (o) => {
      if (o.s1.length < 10) throw new Error("Use pelo menos 10 caracteres.");
      if (o.s1 !== o.s2) throw new Error("As senhas n\xE3o s\xE3o iguais.");
      await trocarSenha(o.s1);
      aviso("Senha alterada.");
    });
  }
  function pPainel() {
    const d = E.dados, hoje = hojeISO();
    const falhas = acharFalhas2(d, hoje);
    const ativos = d.casos.filter((c) => c.status !== "encerrado");
    const prox = d.prazos.filter((p) => !p.feito && diasEntre(hoje, p.vencimento) <= 14 && casoAtivo(p.caso_id)).sort((a, b) => a.vencimento.localeCompare(b.vencimento));
    const semana = prox.filter((p) => diasEntre(hoje, p.vencimento) >= 0 && diasEntre(hoje, p.vencimento) <= 7);
    const vencidos = prox.filter((p) => diasEntre(hoje, p.vencimento) < 0);
    const semNot = clientesSemNoticia(d, hoje);
    const atrasados = d.honorarios.filter((x) => !x.pago_em && x.vencimento && x.vencimento < hoje);
    const hora = (/* @__PURE__ */ new Date()).getHours();
    const saud = hora < 12 ? "Bom dia" : hora < 18 ? "Boa tarde" : "Boa noite";
    const primeiro2 = modo === "demo" ? "" : (E.membro?.nome || "").split(" ")[0];
    const contagem = [...new Map(Object.values(TRILHAS).flatMap((t) => t.fases)).entries()].map(([v, l]) => [v, l, ativos.filter((k) => k.fase === v).length]).filter((x) => x[2] > 0);
    const maior = Math.max(1, ...contagem.map((x) => x[2]));
    const cardFases = h(
      "section",
      { class: "cartao" },
      h("header", {}, h("h2", {}, "Casos por fase"), h("a", { class: "bt linha pq", href: "#/casos", onclick: () => {
        F.vista = "quadro";
        F.fase = "";
      } }, "Ver no quadro")),
      contagem.length ? h("ul", { class: "barras" }, contagem.map(([v, l, n]) => {
        const barra = h("span", { class: "barra" });
        barra.style.width = Math.max(4, Math.round(n / maior * 100)) + "%";
        return h("li", {}, h("a", { href: "#/casos", title: `${n} caso${n > 1 ? "s" : ""} em ${l}`, onclick: () => {
          F.fase = v;
          F.vista = "lista";
          F.status = "";
        } }, h("span", {}, l), h("span", { class: "trilho" }, barra), h("span", { class: "q" }, String(n))));
      })) : h("p", { class: "vazio" }, "Nenhum caso ativo.")
    );
    moldura(
      "#/painel",
      cabecalho(
        dataBRDia(hoje),
        [saud + (primeiro2 ? ", " : ""), primeiro2 ? h("i", {}, primeiro2) : ""],
        "O que precisa de aten\xE7\xE3o hoje no escrit\xF3rio.",
        h("button", { class: "bt ouro", type: "button", onclick: () => novoCaso() }, "Novo caso")
      ),
      h(
        "div",
        { class: "grade g3" },
        numero(semana.length, vencidos.length ? `Prazos em 7 dias \xB7 ${vencidos.length} vencido${vencidos.length > 1 ? "s" : ""}` : "Prazos em 7 dias", "#/agenda", vencidos.length > 0 || semana.some((p) => diasEntre(hoje, p.vencimento) <= 2)),
        numero(semNot.length, "Clientes sem not\xEDcia", "#/clientes", semNot.length > 0),
        numero(ativos.length, "Casos ativos", "#/casos")
      ),
      h(
        "div",
        { class: "grade g2", style: null },
        h(
          "section",
          { class: "cartao" },
          h("header", {}, h("h2", {}, "O que est\xE1 esquecido"), h("span", { class: "selo " + (falhas.length ? "urgente" : "ok") }, falhas.length ? falhas.length + " pontos" : "Tudo em dia")),
          falhas.length ? h("ul", { class: "lista" }, falhas.slice(0, 14).map((f) => h(
            "li",
            {},
            h("span", { class: "selo " + (f.nivel === "critico" ? "urgente" : "atencao") }, f.nivel === "critico" ? "Urgente" : "Aten\xE7\xE3o"),
            h("a", { class: "t cresce", href: f.caso_id ? "#/caso/" + f.caso_id : "#/cliente/" + f.cliente_id }, f.texto)
          ))) : h("p", { class: "vazio" }, "Nada esquecido. Bom trabalho."),
          falhas.length > 14 ? h("p", { class: "s" }, `E mais ${falhas.length - 14}.`) : null
        ),
        h(
          "section",
          { class: "cartao" },
          h("header", {}, h("h2", {}, "Pr\xF3ximos 14 dias"), h("a", { class: "bt linha pq", href: "#/agenda" }, "Agenda completa")),
          prox.length ? h("ul", { class: "lista" }, prox.map((p) => itemPrazo(p, true))) : h("p", { class: "vazio" }, "Sem prazos nem compromissos nos pr\xF3ximos 14 dias.")
        )
      ),
      h("div", { class: "grade g2" }, cardFases, h(
        "section",
        { class: "cartao" },
        h("header", {}, h("h2", {}, "Clientes esperando not\xEDcia"), h("span", { class: "s" }, `h\xE1 ${d.config.dias_sem_noticia} dias ou mais`)),
        semNot.length ? h("ul", { class: "lista" }, semNot.slice(0, 10).map((c) => {
          const k = d.casos.find((x) => x.cliente_id === c.id && x.status !== "encerrado");
          return h(
            "li",
            {},
            h("span", { class: "data" }, c.dias + " dias"),
            h("div", { class: "cresce" }, h("a", { class: "t", href: "#/cliente/" + c.id }, c.nome), h("div", { class: "s" }, k ? nomeFase(k.trilha, k.fase) : "")),
            k ? h("a", { class: "bt zap pq", href: "#/caso/" + k.id + "/mensagem" }, "Mandar not\xEDcia") : null
          );
        })) : h("p", { class: "vazio" }, "Todos os clientes com caso ativo receberam not\xEDcia recentemente.")
      )),
      cartaoRadar()
    );
    document.querySelectorAll("#conteudo>.grade").forEach((g) => g.classList.add("bloco"));
  }
  var casoAtivo = (id) => {
    const k = caso(id);
    return k && k.status !== "encerrado";
  };
  function numero(v, rotulo, href, alerta) {
    return h("div", { class: "cartao num" + (alerta ? " alerta" : "") }, h("a", { href }, h("div", { class: "v" }, String(v)), h("div", { class: "r" }, rotulo)));
  }
  var TIPO_PRAZO = { prazo: "Prazo", pericia: "Per\xEDcia", audiencia: "Audi\xEAncia", reuniao: "Reuni\xE3o", outro: "Compromisso" };
  function itemPrazo(p, comCliente) {
    const hoje = hojeISO(), falta = diasEntre(hoje, p.vencimento);
    const k = caso(p.caso_id), cli = k ? cliente(k.cliente_id) : null;
    const selo = p.feito ? h("span", { class: "selo ok" }, "Feito") : falta < 0 ? h("span", { class: "selo urgente" }, "Vencido") : falta <= 2 ? h("span", { class: "selo urgente" }, falta === 0 ? "Hoje" : falta === 1 ? "Amanh\xE3" : "2 dias") : h("span", { class: "selo atencao" }, TIPO_PRAZO[p.tipo] || "Prazo");
    const marcar = h("input", { type: "checkbox", checked: p.feito, title: p.feito ? "Reabrir" : "Marcar como feito", "aria-label": (p.feito ? "Reabrir: " : "Marcar como feito: ") + p.titulo, onchange: async (ev) => {
      const feito = ev.target.checked;
      await tenta(() => alterar("prazos", p.id, { feito, feito_em: feito ? hojeISO() : null }));
      const and = feito ? await inserir("andamentos", { caso_id: p.caso_id, tipo: "prazo", texto: "Conclu\xEDdo: " + p.titulo }).catch(() => null) : null;
      await recarregar();
      rotear();
      aviso(feito ? `"${p.titulo}" marcado como feito.` : "Prazo reaberto.", false, feito ? { rotulo: "Desfazer", fn: async () => {
        await tenta(() => alterar("prazos", p.id, { feito: false, feito_em: null }), "Prazo reaberto.");
        if (and?.id) await apagar("andamentos", and.id).catch(() => {
        });
        await recarregar();
        rotear();
      } } : null);
    } });
    return h(
      "li",
      {},
      marcar,
      h("span", { class: "data" }, dataCurta(p.vencimento) + (p.hora ? " " + p.hora : "")),
      h("div", { class: "cresce" }, h("a", { class: "t", href: "#/caso/" + p.caso_id }, p.titulo), h(
        "div",
        { class: "s" },
        [comCliente && cli ? cli.nome : null, p.local, p.responsavel ? nomeMembro(p.responsavel) : null, p.contagem && p.contagem !== "data" ? `${p.dias} dias ${p.contagem === "uteis" ? "\xFAteis" : "corridos"}` : null].filter(Boolean).join(" \xB7 ")
      )),
      selo,
      h("button", { class: "bt linha pq", type: "button", "aria-label": "Editar: " + p.titulo, onclick: () => editarPrazo(p) }, "Editar")
    );
  }
  function editarPrazo(p) {
    formulario("Editar prazo", [
      { k: "titulo", l: "T\xEDtulo", req: true, largo: true },
      { k: "tipo", l: "Tipo", t: "select", op: Object.entries(TIPO_PRAZO) },
      { k: "vencimento", l: "Vence em", t: "date", req: true, ajuda: "Mudou a data? O prazo \xE9 recalculado s\xF3 aqui; confira na intima\xE7\xE3o." },
      { k: "hora", l: "Hora", t: "time" },
      { k: "local", l: "Local", largo: true },
      { k: "responsavel", l: "Respons\xE1vel", t: "select", op: opcoesMembros() }
    ], p, async (o) => {
      await alterar("prazos", p.id, { titulo: o.titulo, tipo: o.tipo || p.tipo, vencimento: o.vencimento, hora: o.hora || null, local: o.local || null, responsavel: o.responsavel });
      if (o.vencimento !== p.vencimento) await inserir("andamentos", { caso_id: p.caso_id, tipo: "prazo", texto: `Prazo "${o.titulo}" mudou de ${dataBR(p.vencimento)} para ${dataBR(o.vencimento)}.` }).catch(() => {
      });
      await recarregar();
      aviso("Prazo atualizado.");
      rotear();
    }, { apagar: ehAdmin() ? { pergunta: `Apagar o prazo "${p.titulo}"? N\xE3o d\xE1 para desfazer.`, fn: () => apagar("prazos", p.id), ok: "Prazo apagado." } : null });
  }
  var F = { busca: "", fase: "", resp: "", status: "", area: "", carteira: "", esfera: "", ordem: "escritorio", meus: false, vista: (() => {
    try {
      return localStorage.getItem("painel-vista") || "lista";
    } catch {
      return "lista";
    }
  })() };
  var FASES_JUDICIAIS = /* @__PURE__ */ new Set(["judicial", "pericia_judicial", "sentenca", "audiencia", "recurso_judicial", "execucao"]);
  var esferaDe = (k) => k.trilha === "judicial" || FASES_JUDICIAIS.has(k.fase) || k.numero_processo ? "judicial" : "administrativo";
  var seloFase = (k) => h("span", { class: "selo " + (pesoOrdem(k) === 0 ? "ok" : k.fase === "desistencia" ? "cinza" : "fase") }, nomeFase(k.trilha, k.fase));
  function pCasos() {
    const d = E.dados;
    const lista2 = () => {
      const b = hojeISO();
      const termo = F.busca.toLowerCase();
      let rows = d.casos.filter((k) => (!F.status || k.status === F.status) && (!F.fase || k.fase === F.fase) && (!F.resp || k.responsavel === F.resp) && (!F.area || k.area === F.area) && (!F.carteira || (k.carteira || "escritorio") === F.carteira) && (!F.esfera || esferaDe(k) === F.esfera)).filter((k) => {
        if (!termo) return true;
        const c = cliente(k.cliente_id);
        return combina(F.busca, c?.nome, k.tipo, k.numero_processo, k.protocolo_inss, c?.telefone, c?.cpf);
      });
      rows = F.ordem === "escritorio" ? ordemEscritorio(rows, (k) => cliente(k.cliente_id)?.nome || "") : rows.sort((a, b2) => (a.proximo_passo_data || "9999").localeCompare(b2.proximo_passo_data || "9999"));
      if (F.meus) rows = rows.filter((k) => k.responsavel === E.eu.id);
      const falhas = acharFalhas2(d, b);
      if (F.vista === "quadro") {
        area.replaceChildren(quadro(rows, falhas));
        return;
      }
      area.replaceChildren(cartaoTabela);
      tabela.replaceChildren(
        h("thead", {}, h("tr", {}, ["Cliente", "Caso", "Fase", "Respons\xE1vel", "Pr\xF3ximo passo", "Alertas"].map((t, i) => h("th", { class: i === 3 || i === 5 ? "some" : null }, t)))),
        h("tbody", {}, rows.length ? rows.map((k) => {
          const n = falhas.filter((f) => f.caso_id === k.id).length;
          return h(
            "tr",
            { class: "clica" + (k.fase === "desistencia" ? " apagada" : ""), tabindex: 0, onclick: () => ir("#/caso/" + k.id), onkeydown: (e) => e.key === "Enter" && ir("#/caso/" + k.id) },
            h("td", {}, h("b", {}, cliente(k.cliente_id)?.nome || ""), k.carteira === "parceria" ? [" ", h("span", { class: "selo atencao" }, "Parceria")] : null),
            h("td", {}, [k.tipo || k.area, k.numero_processo || k.protocolo_inss, k.der ? "DER " + dataBR(k.der) : null].filter(Boolean).join(" \xB7 ")),
            h("td", {}, seloFase(k)),
            h("td", { class: "some" }, nomeMembro(k.responsavel) || h("span", { class: "selo atencao" }, "Sem respons\xE1vel")),
            h("td", {}, k.proximo_passo ? [k.proximo_passo_data ? h("b", {}, dataCurta(k.proximo_passo_data) + " ") : null, k.proximo_passo] : h("span", { class: "s" }, "Sem pr\xF3ximo passo")),
            h("td", { class: "some" }, n ? h("span", { class: "selo urgente" }, String(n)) : h("span", { class: "selo ok" }, "0"))
          );
        }) : h("tr", {}, h("td", { colspan: 6, class: "vazio" }, "Nenhum caso com esses filtros.")))
      );
    };
    const tabela = h("table", { class: "tab" });
    const cartaoTabela = h("div", { class: "cartao rolagem" }, tabela), area = h("div", {});
    const seg = h("div", { class: "seg", role: "group", "aria-label": "Ver como" }, [["lista", "Lista"], ["quadro", "Quadro"]].map(([v, l]) => h("button", { type: "button", "aria-pressed": String(F.vista === v), onclick: () => {
      F.vista = v;
      try {
        localStorage.setItem("painel-vista", v);
      } catch {
      }
      pCasos();
    } }, l)));
    const chipMeus = h("button", { type: "button", class: "chip", "aria-pressed": String(F.meus), onclick: () => {
      F.meus = !F.meus;
      pCasos();
    } }, "S\xF3 os meus casos");
    const fases = [...new Map(Object.values(TRILHAS).flatMap((t) => t.fases)).entries()];
    const sel = (k, op, rot) => h("select", { "aria-label": rot, onchange: (e) => {
      F[k] = e.target.value;
      lista2();
    } }, op.map(([v, l]) => h("option", { value: v, selected: F[k] === v }, l)));
    moldura(
      "#/casos",
      cabecalho(
        "Casos",
        "Casos do escrit\xF3rio",
        `${d.casos.filter((k) => k.status === "ativo").length} ativos. Ordem do escrit\xF3rio: deferidos em cima, desist\xEAncias embaixo, o resto em ordem alfab\xE9tica.`,
        h("button", { class: "bt linha", type: "button", onclick: importarPlanilha }, "Importar planilha"),
        h("button", { class: "bt ouro", type: "button", onclick: () => novoCaso() }, "Novo caso")
      ),
      h(
        "div",
        { class: "filtros" },
        h("input", { type: "search", placeholder: "Buscar por cliente, processo, protocolo ou telefone", "aria-label": "Buscar", value: F.busca, oninput: (e) => {
          F.busca = e.target.value;
          lista2();
        } }),
        sel("ordem", [["escritorio", "Ordem do escrit\xF3rio"], ["prazo", "Por pr\xF3ximo passo"]], "Ordem"),
        sel("esfera", [["", "Administrativo e judicial"], ["administrativo", "Administrativo"], ["judicial", "Judicial"]], "Aba"),
        sel("carteira", [["", "Escrit\xF3rio e parceria"], ["escritorio", "S\xF3 escrit\xF3rio"], ["parceria", "S\xF3 parceria"]], "Carteira"),
        sel("status", [["", "Todos"], ["ativo", "Ativos"], ["encerrado", "Encerrados"]], "Situa\xE7\xE3o"),
        sel("fase", [["", "Todas as fases"], ...fases], "Fase"),
        sel("area", [["", "Todas as \xE1reas"], ...AREAS.map((a) => [a, a])], "\xC1rea"),
        sel("resp", [["", "Todos os respons\xE1veis"], ...opcoesMembros().slice(1)], "Respons\xE1vel")
      ),
      h("div", { class: "filtros vista" }, seg, chipMeus, F.vista === "quadro" ? h("span", { class: "s" }, matchMedia("(pointer: coarse)").matches ? "Toque no cart\xE3o para abrir o caso e mudar a fase." : "Arraste o cart\xE3o para outra coluna para mudar a fase.") : null),
      area
    );
    lista2();
  }
  function novoCaso(clienteId) {
    const d = E.dados;
    const campos = [
      { k: "cliente_id", l: "Cliente", t: "select", op: [["__novo", "+ Cliente novo"], ...d.clientes.slice().sort((a, b) => a.nome.localeCompare(b.nome)).map((c) => [c.id, c.nome])], largo: true },
      { k: "nome", l: "Nome do cliente novo", ph: "Nome completo" },
      { k: "telefone", l: "WhatsApp do cliente", t: "tel", ph: "(75) 99999-9999" },
      { k: "area", l: "\xC1rea", t: "select", op: AREAS.map((a) => [a, a]), req: true },
      { k: "trilha", l: "Tipo de andamento", t: "select", op: Object.entries(TRILHAS).map(([k, t]) => [k, t.nome]) },
      { k: "tipo", l: "Benef\xEDcio ou assunto", t: "select", op: [["", "Escolha"], ...TIPOS_PREV.map((t) => [t, t])], ajuda: "No previdenci\xE1rio, a lista de documentos \xE9 criada sozinha." },
      { k: "tipo_livre", l: "Assunto (outras \xE1reas)", ph: "Ex.: revis\xE3o de contrato banc\xE1rio" },
      { k: "fase", l: "Fase atual", t: "select", op: TRILHAS.prev.fases },
      { k: "responsavel", l: "Quem conduz", t: "select", op: opcoesMembros(), ajuda: "Recebe a parte de quem conduz na divis\xE3o." },
      { k: "captado_por", l: "Quem trouxe o cliente", t: "select", op: opcoesMembros() },
      { k: "carteira", l: "Carteira", t: "select", op: [["escritorio", "Escrit\xF3rio"], ["parceria", "Parceria"]] },
      { k: "proximo_passo", l: "Pr\xF3ximo passo", largo: true, ph: "Ex.: cobrar o laudo atualizado" },
      { k: "proximo_passo_data", l: "At\xE9 quando", t: "date" },
      { k: "fatos", l: "Resumo do caso", t: "textarea" }
    ];
    const { inputs } = formulario("Novo caso", campos, { cliente_id: clienteId || "__novo", area: "Previdenci\xE1rio", trilha: "prev", fase: "analise", responsavel: E.eu.id, captado_por: E.eu.id }, async (o) => {
      let cid = o.cliente_id;
      if (cid === "__novo") {
        if (!o.nome) throw new Error("Digite o nome do cliente novo.");
        const c = await inserir("clientes", { nome: o.nome, telefone: o.telefone ? formatarTelefone(o.telefone) : null, responsavel: o.responsavel, ultima_noticia: hojeISO() });
        cid = c.id;
      }
      const tipo = o.trilha === "prev" ? o.tipo : o.tipo_livre || o.tipo;
      const k = await inserir("casos", { cliente_id: cid, area: o.area, trilha: o.trilha, tipo: tipo || null, fase: o.fase || "analise", fase_desde: hojeISO(), status: "ativo", responsavel: o.responsavel, captado_por: o.captado_por, carteira: o.carteira || "escritorio", proximo_passo: o.proximo_passo || null, proximo_passo_data: o.proximo_passo_data, fatos: o.fatos || null });
      const lista2 = DOCUMENTOS[tipo] || (o.trilha !== "prev" ? DOCUMENTOS.Outro : []);
      await inserirVarios("documentos", lista2.map((nome, i) => ({ caso_id: k.id, nome, recebido: false, ordem: i })));
      await inserir("andamentos", { caso_id: k.id, tipo: "fase", texto: "Caso aberto em " + nomeFase(o.trilha, o.fase || "analise") + "." });
      await recarregar();
      aviso("Caso criado.");
      ir("#/caso/" + k.id);
    }, { aoMudar: (o, inp) => {
      const novo = o.cliente_id === "__novo";
      inp.nome.closest(".campo").hidden = !novo;
      inp.telefone.closest(".campo").hidden = !novo;
      const prev = o.trilha === "prev";
      inp.tipo.closest(".campo").hidden = !prev;
      inp.tipo_livre.closest(".campo").hidden = prev;
      const fases = TRILHAS[o.trilha || "prev"].fases;
      const atual = inp.fase.value;
      if (inp.fase.dataset.trilha !== o.trilha) {
        inp.fase.replaceChildren(...fases.map(([v, l]) => h("option", { value: v, selected: v === atual }, l)));
        inp.fase.dataset.trilha = o.trilha;
      }
    } });
    void inputs;
  }
  function pCaso(id, foco) {
    const d = E.dados, k = caso(id);
    if (!k) return pNaoAchei();
    const cli = cliente(k.cliente_id) || {};
    const hoje = hojeISO();
    const prazos = d.prazos.filter((p) => p.caso_id === id).sort((a, b) => Number(a.feito) - Number(b.feito) || a.vencimento.localeCompare(b.vencimento));
    const docs = d.documentos.filter((x) => x.caso_id === id).sort((a, b) => a.ordem - b.ordem);
    const hon = d.honorarios.filter((x) => x.caso_id === id).sort((a, b) => (a.vencimento || "9999").localeCompare(b.vencimento || "9999"));
    const ands = d.andamentos.filter((x) => x.caso_id === id).sort((a, b) => (b.data + (b.criado_em || "")).localeCompare(a.data + (a.criado_em || "")));
    const falhas = acharFalhas2(d, hoje).filter((f) => f.caso_id === id);
    const fases = TRILHAS[k.trilha]?.fases || [];
    const idxFase = fases.findIndex((f) => f[0] === k.fase);
    const selFase = h("select", { "aria-label": "Mudar a fase", onchange: async (e) => {
      let feitos;
      try {
        feitos = await tenta(() => mudarFase(k, e.target.value));
      } catch {
        e.target.value = k.fase;
        return;
      }
      aviso("Fase atualizada" + (feitos && feitos.length ? ": " + feitos.join(" \xB7 ") : ". Confira a mensagem ao cliente."));
      await recarregar();
      pCaso(id, "mensagem");
    } }, fases.map(([v, l]) => h("option", { value: v, selected: v === k.fase }, l)));
    const pend = docs.filter((x) => !x.recebido).map((x) => x.nome);
    const evento = prazos.find((p) => !p.feito && p.vencimento >= hoje && (["pericia", "audiencia"].includes(p.tipo) || /exig/i.test(p.titulo)));
    const caixa = h("textarea", { class: "msg", "aria-label": "Mensagem ao cliente" }, mensagemCliente(k, cli, { pendentes: pend, proximoEvento: evento }));
    const linkZap = () => linkWhatsApp(cli.telefone, caixa.value);
    const btZap = h("a", { class: "bt zap", target: "_blank", rel: "noopener noreferrer", href: linkZap() || "#", onclick: (e) => {
      const l = linkZap();
      if (!l) {
        e.preventDefault();
        aviso("Cadastre o WhatsApp do cliente.", true);
      } else e.currentTarget.href = l;
    } }, "Abrir no WhatsApp");
    const ultima = cli.ultima_noticia ? `\xDAltima not\xEDcia: ${dataBR(cli.ultima_noticia)} (h\xE1 ${diasEntre(cli.ultima_noticia, hoje)} dias)` : "Nenhuma not\xEDcia registrada.";
    moldura(
      "#/casos",
      h(
        "div",
        { class: "caso-cab" },
        h(
          "div",
          {},
          h("p", { class: "pre" }, [k.area, k.tipo].filter(Boolean).join(" \xB7 ")),
          h("h1", {}, cli.nome || "Cliente"),
          h(
            "div",
            { class: "meta" },
            h("span", {}, "Conduz: ", h("b", {}, nomeMembro(k.responsavel) || "ningu\xE9m")),
            h("span", {}, "Trouxe: ", h("b", {}, nomeMembro(k.captado_por) || "n\xE3o informado")),
            k.numero_processo ? h("span", {}, "Processo: ", h("b", {}, k.numero_processo)) : null,
            k.protocolo_inss ? h("span", {}, "Protocolo: ", h("b", {}, k.protocolo_inss)) : null,
            k.der ? h("span", {}, "DER: ", h("b", {}, dataBR(k.der))) : null,
            k.status === "encerrado" ? h("span", { class: "selo cinza" }, "Encerrado") : null
          )
        ),
        h(
          "div",
          { class: "acoes" },
          selFase,
          h("button", { class: "bt linha pq", type: "button", onclick: () => editarCaso(k) }, "Editar dados"),
          h("a", { class: "bt linha pq", href: "#/cliente/" + cli.id }, "Ficha do cliente")
        )
      ),
      h("div", { class: "trilha", "aria-label": "Fases do caso" }, fases.filter((f) => f[0] !== "encerrado").map(([v, l], i) => h("span", { class: i < idxFase ? "feita" : i === idxFase ? "atual" : "" }, l))),
      falhas.length ? h("section", { class: "cartao bloco" }, h("ul", { class: "lista" }, falhas.map((f) => h("li", {}, h("span", { class: "selo " + (f.nivel === "critico" ? "urgente" : "atencao") }, f.nivel === "critico" ? "Urgente" : "Aten\xE7\xE3o"), h("span", { class: "cresce t" }, f.texto))))) : null,
      h(
        "div",
        { class: "grade g2 bloco" },
        h(
          "section",
          { class: "cartao", id: "mensagem" },
          h("header", {}, h("h2", {}, "Not\xEDcia ao cliente"), h("span", { class: "s" }, ultima)),
          caixa,
          h("p", { class: "s" }, "Texto sugerido pela fase do caso. Ajuste antes de mandar."),
          h(
            "div",
            { class: "acoes" },
            btZap,
            h("button", { class: "bt linha", type: "button", onclick: async () => {
              await copiar(caixa.value, "Copiado.");
            } }, "Copiar"),
            cli.email ? h("a", { class: "bt linha", target: "_blank", rel: "noopener noreferrer", href: "#", onclick: (e) => {
              e.currentTarget.href = linkGmailEscrever(cli.email, "Atualiza\xE7\xE3o do seu caso", caixa.value) || "#";
            } }, "Mandar por e-mail") : null,
            h("button", { class: "bt azul", type: "button", onclick: async () => {
              await tenta(async () => {
                await alterar("clientes", cli.id, { ultima_noticia: hoje });
                await inserir("andamentos", { caso_id: id, tipo: "noticia", texto: "Not\xEDcia ao cliente: " + caixa.value.slice(0, 600) });
              }, "Registrado: cliente avisado hoje.");
              await recarregar();
              pCaso(id);
            } }, "Registrar que avisei")
          )
        ),
        h(
          "section",
          { class: "cartao" },
          h("header", {}, h("h2", {}, "Pr\xF3ximo passo"), h("button", { class: "bt linha pq", type: "button", onclick: () => formulario("Pr\xF3ximo passo", [{ k: "proximo_passo", l: "O que fazer", largo: true, req: true }, { k: "proximo_passo_data", l: "At\xE9 quando", t: "date" }], k, async (o) => {
            await alterar("casos", id, o);
            await recarregar();
            pCaso(id);
            aviso("Pr\xF3ximo passo salvo.");
          }) }, "Mudar")),
          k.proximo_passo ? h("p", { class: "t" }, h("b", {}, k.proximo_passo_data ? dataBRDia(k.proximo_passo_data) + ": " : ""), k.proximo_passo) : h("p", { class: "vazio" }, "Sem pr\xF3ximo passo definido. Todo caso ativo precisa de um."),
          k.fatos ? [h("h3", { class: "bloco-tit" }, "Resumo do caso"), h("p", { class: "pre-wrap" }, k.fatos)] : null
        )
      ),
      h(
        "div",
        { class: "grade g2 bloco" },
        h(
          "section",
          { class: "cartao" },
          h("header", {}, h("h2", {}, "Prazos e compromissos"), h("button", { class: "bt ouro pq", type: "button", onclick: () => novoPrazo(id) }, "Novo")),
          prazos.length ? h("ul", { class: "lista" }, prazos.map((p) => itemPrazo(p, false))) : h("p", { class: "vazio" }, "Nenhum prazo cadastrado.")
        ),
        h(
          "section",
          { class: "cartao" },
          h("header", {}, h("h2", {}, "Documentos"), h("span", { class: "selo " + (pend.length ? "atencao" : "ok") }, pend.length ? pend.length === 1 ? "1 pendente" : `${pend.length} pendentes` : "Completo")),
          h("div", { class: "checklist" }, docs.map((x) => h(
            "label",
            { class: x.recebido ? "ok" : "" },
            h("input", { type: "checkbox", checked: x.recebido, onchange: async (e) => {
              await tenta(() => alterar("documentos", x.id, { recebido: e.target.checked, recebido_em: e.target.checked ? hoje : null }));
              await recarregar();
              pCaso(id);
            } }),
            h("span", { class: "cresce" }, x.nome),
            x.recebido_em ? h("span", { class: "s" }, dataCurta(x.recebido_em)) : null,
            TA.botoesItem(k, x)
          ))),
          h("div", { class: "acoes", style: null }, h("button", { class: "bt linha pq", type: "button", onclick: () => formulario("Novo documento", [{ k: "nome", l: "Documento", req: true, largo: true }], {}, async (o) => {
            await inserir("documentos", { caso_id: id, nome: o.nome, recebido: false, ordem: docs.length });
            await recarregar();
            pCaso(id);
          }) }, "Adicionar documento"))
        )
      ),
      TA.secaoCaso(k),
      h(
        "div",
        { class: "grade g2 bloco" },
        h(
          "section",
          { class: "cartao" },
          h("header", {}, h("h2", {}, "Andamentos"), h("button", { class: "bt linha pq", type: "button", onclick: () => formulario("Novo andamento", [{ k: "texto", l: "O que aconteceu", t: "textarea", req: true }, { k: "data", l: "Data", t: "date" }], { data: hoje }, async (o) => {
            await inserir("andamentos", { caso_id: id, tipo: "nota", texto: o.texto, data: o.data || hoje });
            await recarregar();
            pCaso(id);
          }) }, "Anotar")),
          ands.length ? h("ul", { class: "linha-tempo" }, ands.slice(0, 30).map((a) => h("li", {}, h("div", { class: "quando" }, dataBR(a.data) + (a.autor ? " \xB7 " + nomeMembro(a.autor) : "")), h("div", { class: "pre-wrap" }, a.texto)))) : h("p", { class: "vazio" }, "Sem andamentos.")
        )
      ),
      ehAdmin() ? h("p", { class: "bloco" }, h("button", { class: "bt perigo pq", type: "button", onclick: async () => {
        if (await confirma("Apagar este caso com prazos, checklist, honor\xE1rios e andamentos? Os arquivos anexados ficam na ficha do cliente. N\xE3o d\xE1 para desfazer.", "Apagar")) {
          await tenta(() => apagar("casos", id), "Caso apagado.");
          await recarregar();
          ir("#/casos");
        }
      } }, "Apagar caso")) : null
    );
    if (foco) document.getElementById(foco)?.scrollIntoView({ block: "start" });
  }
  function editarCaso(k) {
    formulario("Dados do caso", [
      { k: "area", l: "\xC1rea", t: "select", op: AREAS.map((a) => [a, a]) },
      { k: "tipo", l: "Benef\xEDcio ou assunto" },
      { k: "responsavel", l: "Quem conduz", t: "select", op: opcoesMembros() },
      { k: "captado_por", l: "Quem trouxe", t: "select", op: opcoesMembros() },
      { k: "numero_processo", l: "N\xFAmero do processo", ph: "0000000-00.0000.0.00.0000" },
      { k: "protocolo_inss", l: "Protocolo do INSS" },
      { k: "der", l: "DER (data do pedido)", t: "date" },
      { k: "dib", l: "In\xEDcio do benef\xEDcio (DIB)", t: "date", ajuda: "Se j\xE1 recebe. O Radar usa para prazos de revis\xE3o." },
      { k: "orgao", l: "Vara, juizado ou ag\xEAncia" },
      { k: "status", l: "Situa\xE7\xE3o", t: "select", op: [["ativo", "Ativo"], ["encerrado", "Encerrado"]] },
      { k: "carteira", l: "Carteira", t: "select", op: [["escritorio", "Escrit\xF3rio"], ["parceria", "Parceria"]] },
      { k: "resultado", l: "Resultado", ph: "Ex.: concedido, acordo, improcedente" },
      { k: "fatos", l: "Resumo do caso", t: "textarea" }
    ], k, async (o) => {
      await alterar("casos", k.id, o);
      await recarregar();
      pCaso(k.id);
      aviso("Caso atualizado.");
    });
  }
  function novoPrazo(casoId, sugestao, depois) {
    const cfg = E.dados.config;
    const calc = h("div", { class: "calculo", "aria-live": "polite" });
    formulario("Novo prazo ou compromisso", [
      { k: "modelo", l: "Modelo", t: "select", op: [["", "Personalizado"], ...MODELOS_PRAZO.map((m) => [m.id, `${m.titulo} (${m.dias} dias ${m.contagem === "uteis" ? "\xFAteis" : "corridos"})`])], largo: true },
      { k: "tipo", l: "Tipo", t: "select", op: Object.entries(TIPO_PRAZO) },
      { k: "titulo", l: "T\xEDtulo", req: true },
      { k: "contagem", l: "Como contar", t: "select", op: [["uteis", "Dias \xFAteis"], ["corridos", "Dias corridos"], ["data", "Data marcada (per\xEDcia, audi\xEAncia)"]] },
      { k: "calendario", l: "Calend\xE1rio", t: "select", op: Object.entries(CALENDARIOS) },
      { k: "inicio", l: "Data da intima\xE7\xE3o ou ci\xEAncia", t: "date", ajuda: "O dia da intima\xE7\xE3o n\xE3o conta." },
      { k: "dias", l: "Quantidade de dias", t: "number", min: 1 },
      { k: "vencimento", l: "Data marcada", t: "date" },
      { k: "hora", l: "Hora", t: "time" },
      { k: "local", l: "Local", largo: true },
      { k: "responsavel", l: "Respons\xE1vel", t: "select", op: opcoesMembros() }
    ], { tipo: "prazo", contagem: "uteis", calendario: "jf", inicio: hojeISO(), responsavel: caso(casoId)?.responsavel || E.eu.id, ...sugestao || {} }, async (o) => {
      let venc = o.vencimento;
      if (o.contagem !== "data") {
        if (!o.inicio || !o.dias) throw new Error("Informe a data de in\xEDcio e a quantidade de dias.");
        venc = calcularVencimento(o.inicio, o.dias, o.contagem, o.calendario, cfg.feriados_extras);
      }
      if (!venc) throw new Error("Informe a data.");
      await inserir("prazos", { caso_id: casoId, titulo: o.titulo, tipo: o.tipo, inicio: o.contagem === "data" ? null : o.inicio, dias: o.contagem === "data" ? null : o.dias, contagem: o.contagem, calendario: o.calendario, vencimento: venc, hora: o.hora || null, local: o.local || null, feito: false, responsavel: o.responsavel });
      await inserir("andamentos", { caso_id: casoId, tipo: "prazo", texto: `Prazo cadastrado: ${o.titulo}, vence ${dataBRDia(venc)}.` });
      await recarregar();
      aviso("Prazo salvo: vence " + dataBRDia(venc));
      if (depois) depois();
      else rotear();
    }, { extra: calc, aoMudar: (o, inp) => {
      if (o.modelo && inp.modelo.dataset.ult !== o.modelo) {
        const m = MODELOS_PRAZO.find((x) => x.id === o.modelo);
        inp.modelo.dataset.ult = o.modelo;
        inp.titulo.value = m.titulo;
        inp.dias.value = m.dias;
        inp.contagem.value = m.contagem;
        inp.calendario.value = m.calendario;
        inp.tipo.value = "prazo";
        o = { ...o, titulo: m.titulo, dias: m.dias, contagem: m.contagem, calendario: m.calendario };
      }
      const data = o.contagem === "data";
      for (const k of ["inicio", "dias", "calendario"]) inp[k].closest(".campo").hidden = data;
      for (const k of ["vencimento", "hora", "local"]) inp[k].closest(".campo").hidden = !data;
      if (data) {
        calc.hidden = true;
        return;
      }
      calc.hidden = false;
      try {
        const v = calcularVencimento(o.inicio, o.dias, o.contagem, o.calendario, cfg.feriados_extras);
        calc.textContent = "Vence em " + dataBRDia(v) + ". C\xE1lculo de apoio: confira suspens\xF5es do tribunal.";
      } catch {
        calc.textContent = "Informe a data de in\xEDcio e a quantidade de dias para calcular.";
      }
    } });
  }
  var buscaCli = "";
  function pClientes() {
    const d = E.dados, hoje = hojeISO();
    const corpo = h("tbody");
    const desenha = () => {
      const t = buscaCli.toLowerCase();
      const rows = d.clientes.filter((c) => !t || combina(buscaCli, c.nome, c.telefone, c.cidade, c.email, c.cpf)).sort((a, b) => a.nome.localeCompare(b.nome));
      corpo.replaceChildren(...rows.length ? rows.map((c) => {
        const ks = d.casos.filter((k) => k.cliente_id === c.id && k.status === "ativo");
        const dias = c.ultima_noticia ? diasEntre(c.ultima_noticia, hoje) : null;
        return h(
          "tr",
          { class: "clica", tabindex: 0, onclick: () => ir("#/cliente/" + c.id), onkeydown: (e) => e.key === "Enter" && ir("#/cliente/" + c.id) },
          h("td", {}, h("b", {}, c.nome)),
          h("td", {}, c.telefone ? h("a", { class: "zap-link", href: linkWhatsApp(c.telefone, ""), target: "_blank", rel: "noopener noreferrer", title: "Abrir no WhatsApp", onclick: (e) => e.stopPropagation() }, c.telefone) : ""),
          h("td", { class: "some" }, c.cidade || ""),
          h("td", { class: "n" }, String(ks.length)),
          h("td", {}, dias == null ? h("span", { class: "selo atencao" }, "Nunca") : h("span", { class: "selo " + (ks.length && dias >= d.config.dias_sem_noticia ? "urgente" : "ok") }, dias === 0 ? "Hoje" : `h\xE1 ${dias} dias`))
        );
      }) : [h("tr", {}, h("td", { colspan: 5, class: "vazio" }, "Nenhum cliente encontrado."))]);
    };
    const arquivo = h("input", { type: "file", accept: ".csv,text/csv", class: "oculto", onchange: (e) => importarCSV(e.target.files[0]) });
    moldura(
      "#/clientes",
      cabecalho(
        "Clientes",
        "Clientes",
        `${d.clientes.length} cadastrados`,
        h("label", { class: "bt linha" }, "Importar planilha (CSV)", arquivo),
        h("button", { class: "bt ouro", type: "button", onclick: () => editarCliente() }, "Novo cliente")
      ),
      h("div", { class: "filtros" }, h("input", { type: "search", placeholder: "Buscar por nome, telefone ou cidade", "aria-label": "Buscar cliente", value: buscaCli, oninput: (e) => {
        buscaCli = e.target.value;
        desenha();
      } })),
      h("div", { class: "cartao rolagem" }, h("table", { class: "tab" }, h("thead", {}, h("tr", {}, h("th", {}, "Nome"), h("th", {}, "WhatsApp"), h("th", { class: "some" }, "Cidade"), h("th", { class: "n" }, "Casos ativos"), h("th", {}, "\xDAltima not\xEDcia"))), corpo))
    );
    desenha();
  }
  async function importarCSV(arq) {
    if (!arq) return;
    if (arq.size > 2e6) return aviso("Arquivo grande demais (m\xE1ximo 2 MB).", true);
    const linhas = lerCSV(await arq.text()).map(mapearClienteCSV).filter((c) => c.nome);
    const existentes = new Set(E.dados.clientes.map((c) => c.nome.trim().toLowerCase()));
    const novos = linhas.filter((c) => !existentes.has(c.nome.trim().toLowerCase()));
    if (!novos.length) return aviso('Nenhum cliente novo na planilha (\xE9 preciso uma coluna "nome").', true);
    if (!await confirma(`Importar ${pl(novos.length, "cliente novo", "clientes novos")}? ${pl(linhas.length - novos.length, "j\xE1 existia e ser\xE1 pulado", "j\xE1 existiam e ser\xE3o pulados")}.`)) return;
    await tenta(() => inserirVarios("clientes", novos.map((c) => ({ ...c, telefone: c.telefone ? formatarTelefone(c.telefone) : null, email: c.email || null, cpf: c.cpf || null, cidade: c.cidade || null, obs: c.obs || null }))), `${novos.length} clientes importados.`);
    await recarregar();
    pClientes();
  }
  function editarCliente(c) {
    formulario(c ? "Dados do cliente" : "Novo cliente", [
      { k: "nome", l: "Nome completo", req: true, largo: true },
      { k: "telefone", l: "WhatsApp", t: "tel", ph: "(75) 99999-9999" },
      { k: "email", l: "E-mail", t: "email" },
      { k: "cpf", l: "CPF" },
      { k: "senha_gov", l: "Senha gov.br", t: "password", ac: "new-password", ajuda: "Fica escondida; s\xF3 aparece no bot\xE3o mostrar." },
      { k: "nascimento", l: "Nascimento", t: "date" },
      { k: "pasta_drive", l: "Pasta no Drive (link)", t: "url", largo: true, ph: "https://drive.google.com/..." },
      { k: "cidade", l: "Cidade" },
      { k: "origem", l: "Como chegou", ph: "Indica\xE7\xE3o, Instagram, Google..." },
      ...CAMPOS_FORM,
      { k: "profissao", l: "Profiss\xE3o ou ramo", ph: "Ex.: balconista de farm\xE1cia, com\xE9rcio", ajuda: "Usado pelo Radar para achar novidades que servem para ele." },
      { k: "pcd", l: "Pessoa com defici\xEAncia?", t: "select", op: [["", "N\xE3o informado"], ["sim", "Sim"], ["nao", "N\xE3o"]] },
      { k: "regime_tributario", l: "Regime tribut\xE1rio (se empresa)", t: "select", op: [["", "N\xE3o se aplica"], ...Object.entries(REGIMES)] },
      { k: "responsavel", l: "Respons\xE1vel pelo contato", t: "select", op: opcoesMembros() },
      { k: "obs", l: "Observa\xE7\xF5es", t: "textarea" }
    ], c ? { ...c, pcd: c.pcd === true ? "sim" : c.pcd === false ? "nao" : "" } : { responsavel: E.eu.id }, async (o) => {
      const dados = Object.fromEntries(Object.entries(o).map(([k, v]) => [k, v === "" ? null : v]));
      dados.pcd = o.pcd === "sim" ? true : o.pcd === "nao" ? false : null;
      if (dados.telefone) dados.telefone = formatarTelefone(dados.telefone);
      Object.assign(dados, normalizarPessoais(dados));
      if (!c && E.dados.clientes.some((x) => combina(dados.nome, x.nome) && combina(x.nome, dados.nome)) && !await confirma(`J\xE1 existe um cliente chamado ${dados.nome}. Cadastrar outro com o mesmo nome?`)) throw new Error("Cadastro cancelado: cliente j\xE1 existe.");
      if (c) {
        await alterar("clientes", c.id, dados);
        await recarregar();
        pCliente(c.id);
      } else {
        const n = await inserir("clientes", { ...dados, ultima_noticia: hojeISO() });
        await recarregar();
        ir("#/cliente/" + n.id);
      }
      aviso("Cliente salvo.");
    });
  }
  function pCliente(id, foco) {
    const d = E.dados, c = cliente(id);
    if (!c) return pNaoAchei();
    const ks = d.casos.filter((k) => k.cliente_id === id);
    let cpfVisivel = false;
    const cpf = h("dd", {}, mascararCPF(c.cpf) || "N\xE3o informado");
    let senhaVisivel = false;
    const senha = h("span", {}, mascararSenha(c.senha_gov));
    moldura(
      "#/clientes",
      cabecalho(
        "Cliente",
        c.nome,
        c.ultima_noticia ? `\xDAltima not\xEDcia em ${dataBR(c.ultima_noticia)}` : "Sem not\xEDcia registrada",
        c.pasta_drive && /^https:\/\//.test(c.pasta_drive) ? h("a", { class: "bt linha", href: c.pasta_drive, target: "_blank", rel: "noopener noreferrer" }, "Pasta no Drive") : null,
        linkGmailBuscar(c.email, c.nome) ? h("a", { class: "bt linha", href: linkGmailBuscar(c.email, c.nome), target: "_blank", rel: "noopener noreferrer" }, "E-mails no Gmail") : null,
        h("button", { class: "bt linha", type: "button", onclick: () => editarCliente(c) }, "Editar"),
        h("button", { class: "bt ouro", type: "button", onclick: () => novoCaso(id) }, "Novo caso")
      ),
      h(
        "div",
        { class: "grade g2" },
        h(
          "section",
          { class: "cartao" },
          h("header", {}, h("h2", {}, "Dados")),
          h(
            "dl",
            { class: "dl" },
            h("dt", {}, "WhatsApp"),
            c.telefone ? h("dd", {}, formatarTelefone(c.telefone), " ", h("a", { class: "bt zap pq", href: linkWhatsApp(c.telefone, ""), target: "_blank", rel: "noopener noreferrer" }, "WhatsApp"), " ", h("a", { class: "bt linha pq", href: linkTelefone(c.telefone), "aria-label": "Ligar para " + c.nome }, "Ligar")) : h("dd", {}, "N\xE3o informado", " ", h("button", { class: "bt linha pq", type: "button", onclick: () => editarCliente(c) }, "Adicionar")),
            h("dt", {}, "E-mail"),
            h("dd", {}, c.email || "N\xE3o informado"),
            h("dt", {}, "CPF"),
            c.cpf ? h("dd", {}, cpf, " ", h("button", { class: "bt linha pq", type: "button", onclick: () => {
              cpfVisivel = !cpfVisivel;
              cpf.textContent = cpfVisivel ? c.cpf : mascararCPF(c.cpf);
            } }, "mostrar")) : h("dd", {}, "N\xE3o informado"),
            h("dt", {}, "Nascimento"),
            h("dd", {}, dataBR(c.nascimento) || "N\xE3o informado"),
            h("dt", {}, "Cidade"),
            h("dd", {}, c.cidade || "N\xE3o informado"),
            h("dt", {}, "Como chegou"),
            h("dd", {}, c.origem || "N\xE3o informado"),
            h("dt", {}, "Senha gov.br"),
            c.senha_gov ? h("dd", {}, senha, " ", h("button", { class: "bt linha pq", type: "button", onclick: () => {
              senhaVisivel = !senhaVisivel;
              senha.textContent = senhaVisivel ? c.senha_gov : mascararSenha(c.senha_gov);
            } }, "mostrar"), " ", h("button", { class: "bt linha pq", type: "button", onclick: async () => {
              await copiar(c.senha_gov, "Senha copiada.");
            } }, "copiar")) : h("dd", {}, "N\xE3o informado"),
            h("dt", {}, "Respons\xE1vel"),
            h("dd", {}, nomeMembro(c.responsavel) || "N\xE3o informado"),
            h("dt", {}, "Observa\xE7\xF5es"),
            h("dd", { class: "pre-wrap" }, c.obs || "N\xE3o informado")
          ),
          ehAdmin() && !ks.length && !(d.arquivos || []).some((a) => a.cliente_id === id) ? h("p", { class: "bloco" }, h("button", { class: "bt perigo pq", type: "button", onclick: async () => {
            if (await confirma(`Apagar o cliente "${c.nome}"? N\xE3o d\xE1 para desfazer.`, "Apagar")) {
              await tenta(() => apagar("clientes", id), "Cliente apagado.");
              await recarregar();
              ir("#/clientes");
            }
          } }, "Apagar cliente")) : null
        ),
        h(
          "section",
          { class: "cartao" },
          h("header", {}, h("h2", {}, "Casos")),
          ks.length ? h("ul", { class: "lista" }, ks.map((k) => h(
            "li",
            {},
            h("div", { class: "cresce" }, h("a", { class: "t", href: "#/caso/" + k.id }, k.tipo || k.area), h("div", { class: "s" }, [k.area, k.numero_processo || k.protocolo_inss].filter(Boolean).join(" \xB7 "))),
            h("span", { class: "selo " + (k.status === "ativo" ? "fase" : "cinza") }, k.status === "ativo" ? nomeFase(k.trilha, k.fase) : "Encerrado")
          ))) : h("p", { class: "vazio" }, "Nenhum caso.")
        )
      ),
      TA.secaoDados(c, editarCliente),
      TA.secaoCliente(c),
      zapDoCliente(c),
      radarDoCliente(c)
    );
    if (foco === "documentos") document.getElementById("documentos-cliente")?.scrollIntoView({ block: "start" });
  }
  var zapMsgs = (cid) => (E.dados.whatsapp_msgs || []).filter((m) => m.cliente_id === cid).sort((a, b) => String(a.enviado_em).localeCompare(String(b.enviado_em)));
  var zapFila = (cid) => (E.dados.whatsapp_saida || []).filter((s) => s.cliente_id === cid && ["pendente", "enviando", "erro", "incerto"].includes(s.status)).sort((a, b) => String(a.criado_em).localeCompare(String(b.criado_em)));
  function novasDoCliente(cid) {
    const v = lerVisto("zap-" + cid) || new Date(Date.now() - 2 * 864e5).toISOString();
    return zapMsgs(cid).filter((m) => !m.de_mim && String(m.criado_em || m.enviado_em) > v).length;
  }
  function clientesComNova() {
    if (!E.dados?.whatsapp_msgs?.length) return [];
    const ids = [...new Set(E.dados.whatsapp_msgs.filter((m) => !m.de_mim).map((m) => m.cliente_id))];
    return ids.filter((id) => novasDoCliente(id) > 0);
  }
  function statusPonte() {
    const r = robo("whatsapp");
    if (!r) return { ligada: false, txt: "A ponte do WhatsApp ainda n\xE3o rodou. As mensagens aparecem aqui quando ela for ligada." };
    const min = Math.round((Date.now() - new Date(r.ultima_execucao).getTime()) / 6e4);
    if (min <= 6 && r.ok) return { ligada: true, txt: `Ponte ligada: sincronizou ${min <= 1 ? "agora h\xE1 pouco" : "h\xE1 " + min + " min"}. Mensagens que voc\xEA mandar saem em at\xE9 2 minutos.` };
    return { ligada: false, txt: `Ponte desligada desde ${quandoBR(r.ultima_execucao)}${r.detalhe?.erro ? " (" + r.detalhe.erro + ")" : ""}: o PC onde a ponte roda est\xE1 desligado ou o WhatsApp est\xE1 fechado. O que voc\xEA mandar fica na fila e sai quando ligar.` };
  }
  var TIPO_ZAP = { audio: "\xC1udio", imagem: "Foto", video: "V\xEDdeo", documento: "Documento", outro: "Mensagem" };
  var tamanhoBR2 = (n) => !n ? "" : n > 1048576 ? (n / 1048576).toFixed(1).replace(".", ",") + " MB" : Math.max(1, Math.round(n / 1024)) + " KB";
  async function abrirArquivo(m) {
    if (modo === "demo") return aviso("Na demonstra\xE7\xE3o os arquivos s\xE3o fict\xEDcios.");
    const janela = window.open("", "_blank");
    try {
      const url = await linkArquivo(m.arquivo);
      if (janela) {
        janela.opener = null;
        janela.location.href = url;
      } else location.href = url;
    } catch (e) {
      janela?.close();
      aviso("N\xE3o consegui abrir o arquivo: " + (e.message || e), true);
    }
  }
  function resumoZap(m) {
    return m.tipo === "texto" ? m.texto : `${TIPO_ZAP[m.tipo] || "Mensagem"}${m.arquivo_nome ? ": " + m.arquivo_nome : ""}${m.texto ? " \xB7 " + m.texto : ""}`;
  }
  var textoZap = (t) => String(t || "").split(/(\*[^*\n]+\*)/).map((x) => /^\*[^*\n]+\*$/.test(x) ? h("b", {}, x.slice(1, -1)) : x);
  function bolha(m, nova) {
    const quando = new Date(m.enviado_em).toLocaleString("pt-BR", { day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit" });
    return h(
      "li",
      { class: "bolha " + (m.de_mim ? "minha" : "dele") + (nova ? " nova" : "") },
      m.tipo !== "texto" ? h("span", { class: "tipo-zap" }, TIPO_ZAP[m.tipo] || "Mensagem", m.tipo === "audio" && m.transcrito ? " (transcrito)" : "") : null,
      m.texto ? h("p", {}, textoZap(m.texto)) : null,
      m.arquivo ? h("button", { class: "bt linha pq", type: "button", onclick: () => abrirArquivo(m) }, m.tipo === "audio" ? "Ouvir" : m.tipo === "imagem" ? "Ver foto" : m.tipo === "video" ? "Ver v\xEDdeo" : "Abrir " + (m.arquivo_nome || "arquivo"), m.tamanho ? " \xB7 " + tamanhoBR2(m.tamanho) : "") : null,
      m.arquivo ? TA.botaoGuardar(m) : null,
      h("span", { class: "hora" }, [m.linha === "brunno" ? "no WhatsApp do Dr. Brunno" : null, m.de_mim && m.enviado_por ? "por " + m.enviado_por : null, quando].filter(Boolean).join(" \xB7 "))
    );
  }
  function zapDoCliente(c) {
    const msgs = zapMsgs(c.id), n = novasDoCliente(c.id);
    return h(
      "section",
      { class: "cartao bloco", id: "zap-cliente" },
      h(
        "header",
        {},
        h("h2", {}, "WhatsApp", n ? h("span", { class: "selo novo" }, `${n} nova${n > 1 ? "s" : ""}`) : null),
        c.telefone ? h("a", { class: "bt ouro pq", href: "#/conversa/" + c.id }, msgs.length ? "Abrir conversa" : "Mandar mensagem") : null
      ),
      !c.telefone ? h("p", { class: "vazio" }, "Cadastre o WhatsApp do cliente (em Editar) para a conversa aparecer aqui.") : msgs.length ? h("ul", { class: "zap-fio curto" }, msgs.slice(-3).map((m) => bolha(m, false))) : h("p", { class: "vazio" }, "Nenhuma mensagem sincronizada ainda com " + c.telefone + ".")
    );
  }
  function pConversas() {
    const d = E.dados, st = statusPonte();
    const linhas = d.clientes.filter((c) => c.telefone).map((c) => {
      const ms = zapMsgs(c.id);
      return { c, ult: ms[ms.length - 1], n: novasDoCliente(c.id), fila: zapFila(c.id).length };
    }).sort((a, b) => (b.n > 0) - (a.n > 0) || String(b.ult?.enviado_em || "").localeCompare(String(a.ult?.enviado_em || "")) || a.c.nome.localeCompare(b.c.nome));
    const sem2 = d.clientes.filter((c) => !c.telefone).length;
    moldura(
      "#/conversas",
      cabecalho("Conversas", "WhatsApp dos clientes", "Mensagens, \xE1udios transcritos e documentos que os clientes mandam, e resposta direto daqui."),
      h("p", { class: "ponte " + (st.ligada ? "ligada" : "desligada"), role: "status" }, st.txt),
      h("section", { class: "cartao" }, linhas.length ? h("ul", { class: "lista" }, linhas.map((x) => h(
        "li",
        { class: x.n ? "tem-nova" : "" },
        h("div", { class: "cresce" }, h("a", { class: "t", href: "#/conversa/" + x.c.id }, x.c.nome), h("div", { class: "s" }, x.ult ? (x.ult.de_mim ? "Voc\xEA: " : "") + String(resumoZap(x.ult) || "").slice(0, 110) : "Sem mensagens sincronizadas")),
        x.fila ? h("span", { class: "selo atencao" }, `${x.fila} na fila`) : null,
        x.n ? h("span", { class: "selo novo" }, `${x.n} nova${x.n > 1 ? "s" : ""}`) : null,
        h("span", { class: "data" }, x.ult ? dataCurta(new Date(x.ult.enviado_em).toLocaleDateString("sv-SE")) : "")
      ))) : h("p", { class: "vazio" }, "Nenhum cliente com WhatsApp cadastrado.")),
      sem2 ? h("p", { class: "s bloco" }, `${sem2} cliente${sem2 > 1 ? "s" : ""} sem WhatsApp no cadastro n\xE3o aparece${sem2 > 1 ? "m" : ""} aqui.`) : null,
      h("p", { class: "s bloco" }, "S\xF3 entram as conversas de n\xFAmeros cadastrados como cliente. Entram as conversas do WhatsApp do escrit\xF3rio e as do Dr. Brunno com clientes; as outras nunca saem do PC.")
    );
  }
  function pConversa(id) {
    const c = cliente(id);
    if (!c) return pNaoAchei();
    const visto = lerVisto("zap-" + id) || new Date(Date.now() - 2 * 864e5).toISOString();
    gravarVisto("zap-" + id, (/* @__PURE__ */ new Date()).toISOString());
    const fio = h("ul", { class: "zap-fio", "aria-live": "polite" });
    const status = h("p", { class: "ponte", role: "status" });
    const sou = E.membro?.nome || "";
    const chaveRasc = "painel-rascunho-zap-" + id;
    const texto = h("textarea", { "aria-label": "Mensagem para " + c.nome, rows: 3, maxlength: 3800, placeholder: "Escreva a mensagem para " + c.nome.split(" ")[0] + "...", oninput: (e) => {
      try {
        sessionStorage.setItem(chaveRasc, e.target.value);
      } catch {
      }
    } });
    try {
      texto.value = sessionStorage.getItem(chaveRasc) || "";
    } catch {
    }
    const assinar = h("input", { type: "checkbox", id: "zap-assinar", checked: true });
    function desenhar() {
      const st = statusPonte();
      status.className = "ponte " + (st.ligada ? "ligada" : "desligada");
      status.textContent = st.txt;
      const ms = zapMsgs(id), fila = zapFila(id);
      gravarVisto("zap-" + id, (/* @__PURE__ */ new Date()).toISOString());
      fio.replaceChildren(
        ...ms.length ? ms.slice(-150).map((m) => bolha(m, !m.de_mim && String(m.criado_em || m.enviado_em) > visto)) : [h("li", { class: "vazio" }, "Nenhuma mensagem sincronizada ainda.")],
        ...fila.map((s) => h(
          "li",
          { class: "bolha minha fila" + (s.status === "erro" || s.status === "incerto" ? " erro" : "") },
          h("p", {}, textoZap(s.texto)),
          h("span", { class: "hora" }, { erro: "N\xE3o saiu: " + (s.erro || "erro"), incerto: s.erro || "Pode ter sa\xEDdo. Confira no WhatsApp antes de mandar de novo.", enviando: "Enviando agora..." }[s.status] || "Na fila, sai em at\xE9 2 minutos"),
          s.status === "enviando" ? null : h("button", { class: "bt linha pq", type: "button", onclick: async () => {
            if (s.status === "pendente" && !await confirma("Tirar esta mensagem da fila? Ela n\xE3o ser\xE1 enviada.", "Tirar da fila")) return;
            await tenta(() => alterar("whatsapp_saida", s.id, { status: "cancelado" }), s.status === "pendente" ? "Mensagem tirada da fila." : "Aviso descartado.");
            await atualizarZap();
          } }, s.status === "pendente" ? "Cancelar" : "Descartar aviso")
        ))
      );
    }
    async function enviar(ev) {
      ev.preventDefault();
      const txt = texto.value.trim();
      if (!txt) {
        aviso("Escreva a mensagem antes de enviar.", true);
        texto.focus();
        return;
      }
      const final = assinar.checked && sou ? `*${sou}:*
${txt}` : txt;
      await tenta(() => inserir("whatsapp_saida", { cliente_id: id, texto: final }), "Mensagem na fila. Sai pelo WhatsApp do escrit\xF3rio em at\xE9 2 minutos.");
      texto.value = "";
      try {
        sessionStorage.removeItem(chaveRasc);
      } catch {
      }
      await atualizarZap();
    }
    E.zapDesenhar = desenhar;
    moldura(
      "#/conversas",
      cabecalho("Conversa", c.nome, c.telefone || "", h("a", { class: "bt linha", href: "#/cliente/" + id }, "Ficha do cliente"), c.telefone ? h("a", { class: "bt zap", href: linkWhatsApp(c.telefone, ""), ...LINK_EXT }, "Abrir no WhatsApp") : null),
      status,
      h(
        "section",
        { class: "cartao conversa" },
        fio,
        h(
          "form",
          { class: "zap-compor", onsubmit: enviar },
          texto,
          h("div", { class: "linha-compor" }, h("label", { class: "check", for: "zap-assinar" }, assinar, " Assinar com meu nome"), h("button", { class: "bt ouro", type: "submit" }, "Enviar pelo WhatsApp")),
          h("p", { class: "s" }, "Sai pelo WhatsApp do escrit\xF3rio (75 9912-9670). Confira antes: mensagem enviada n\xE3o volta.")
        )
      )
    );
    desenhar();
    fio.lastElementChild?.scrollIntoView?.({ block: "end" });
  }
  async function atualizarZap() {
    try {
      const msgs = E.dados.whatsapp_msgs || [];
      const ult = msgs.reduce((mx, m) => String(m.criado_em) > mx ? String(m.criado_em) : mx, "");
      const r = await lerZap(ult || null);
      if (r.todas) E.dados.whatsapp_msgs = r.todas;
      else if (r.novas?.length) {
        const vistos = new Set(msgs.map((m) => m.id));
        E.dados.whatsapp_msgs = msgs.concat(r.novas.filter((m) => !vistos.has(m.id)));
      }
      E.dados.whatsapp_saida = r.whatsapp_saida;
      E.dados.robos = r.robos;
    } catch {
      return;
    }
    if (/^#\/conversa\//.test(location.hash) && E.zapDesenhar) E.zapDesenhar();
    else if (location.hash === "#/conversas" && !document.querySelector("dialog[open]")) pConversas();
  }
  setInterval(() => {
    if (E.dados && document.visibilityState === "visible" && /^#\/conversas?/.test(location.hash)) atualizarZap();
  }, 2e4);
  var chaveVisto = (o) => `painel-visto-${o}-${E.eu?.id || "x"}`;
  var lerVisto = (o) => {
    try {
      return localStorage.getItem(chaveVisto(o)) || "";
    } catch {
      return "";
    }
  };
  var gravarVisto = (o, quando) => {
    try {
      localStorage.setItem(chaveVisto(o), quando);
    } catch {
    }
  };
  var ehNovoRadar = (i) => {
    const v = E.radarVisto ?? lerVisto("radar");
    return !!v && String(i.criado_em) > v;
  };
  function contaMenu(href) {
    if (!E.dados) return 0;
    if (href === "#/radar") {
      const v = lerVisto("radar");
      return v ? (E.dados.radar_itens || []).filter((i) => i.estado === "novo" && String(i.criado_em) > v).length : 0;
    }
    if (href === "#/conversas") return clientesComNova().length;
    return 0;
  }
  var robo = (nome) => (E.dados.robos || []).find((r) => r.nome === nome);
  function quandoBR(iso) {
    if (!iso) return "";
    const d = new Date(iso), hoje = hojeISO(), dia = d.toLocaleDateString("sv-SE"), hora = d.toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" });
    return dia === hoje ? "hoje \xE0s " + hora : dia === somarDias(hoje, -1) ? "ontem \xE0s " + hora : dataCurta(dia) + " \xE0s " + hora;
  }
  function textoColeta() {
    const r = robo("radar");
    if (!r) {
      const todos = E.dados.radar_itens || [];
      return todos.length ? " \xDAltima novidade: " + dataBR(todos.map((i) => String(i.criado_em).slice(0, 10)).sort().pop()) + "." : "";
    }
    const x = r.detalhe || {};
    return ` \xDAltima coleta: ${quandoBR(r.ultima_execucao)}` + (x.lidas != null ? `, ${x.lidas} not\xEDcias lidas, ${x.gravadas || 0} nova${x.gravadas === 1 ? "" : "s"}` : "") + (x.atualizacoes ? `, ${x.atualizacoes} atualizando outra` : "") + (r.ok ? "." : ". A \xFAltima coleta teve falha; ela roda de novo amanh\xE3 cedo.");
  }
  var FR = { aba: "novidades", area: "", situacao: "", alto: false };
  var radarItens = () => (E.dados.radar_itens || []).slice().sort(ordemRadar);
  var LINK_EXT = { target: "_blank", rel: "noopener noreferrer" };
  function seloSituacao(i) {
    return h("span", { class: "selo " + (i.situacao === "tese_firmada" || i.situacao === "lei_vigor" ? "ok" : i.situacao === "prazo" ? "urgente" : "fase") }, SITUACOES[i.situacao] || i.situacao);
  }
  function cartaoRadar() {
    const d = E.dados, hoje = hojeISO();
    const itens = radarItens().filter((i) => i.estado !== "descartado");
    const recentes = itens.filter((i) => diasEntre(String(i.criado_em).slice(0, 10), hoje) <= 7);
    const comEncaixe = itens.filter((i) => encaixesDoItem(i, d.clientes, d.casos, d.radar_acoes, hoje).some((x) => !x.acao));
    const destaque = itens.filter((i) => i.impacto === "alto").slice(0, 3);
    return h(
      "section",
      { class: "cartao bloco radar-cartao" },
      h("header", {}, h("h2", {}, "Radar jur\xEDdico"), h("a", { class: "bt linha pq", href: "#/radar" }, "Abrir o radar")),
      h("p", { class: "s" }, [contaMenu("#/radar") ? `${contaMenu("#/radar")} nova${contaMenu("#/radar") > 1 ? "s" : ""} desde a sua \xFAltima visita` : null, `${recentes.length} nos \xFAltimos 7 dias`, `${comEncaixe.length} com cliente que se encaixa e ainda n\xE3o foi avisado`, TM.sugeridos() ? `${TM.sugeridos()} ajuste${TM.sugeridos() > 1 ? "s" : ""} sugerido${TM.sugeridos() > 1 ? "s" : ""} nos modelos do escrit\xF3rio` : null].filter(Boolean).join(" \xB7 ") + "." + textoColeta()),
      destaque.length ? h("ul", { class: "lista" }, destaque.map((i) => h("li", {}, h("span", { class: "selo fase" }, i.area), h("a", { class: "t cresce", href: "#/radar/" + i.id }, i.titulo), seloSituacao(i)))) : h("p", { class: "vazio" }, "Sem novidades de impacto alto por enquanto.")
    );
  }
  function radarDoCliente(c) {
    const d = E.dados, hoje = hojeISO();
    const lst = itensDoCliente(c, radarItens(), d.casos, d.radar_acoes, hoje);
    const perfilVazio = !c.profissao && c.pcd == null && !c.regime_tributario && !d.casos.some((k) => k.cliente_id === c.id && k.dib);
    return h(
      "section",
      { class: "cartao bloco", id: "radar-cliente" },
      h("header", {}, h("h2", {}, "O que pode servir para este cliente"), h("a", { class: "bt linha pq", href: "#/radar" }, "Radar")),
      lst.length ? h("ul", { class: "lista" }, lst.map((x) => h(
        "li",
        {},
        h("span", { class: "selo " + (x.grau === "encaixa" ? "ok" : "atencao") }, x.grau === "encaixa" ? "Encaixa" : "Talvez"),
        h(
          "div",
          { class: "cresce" },
          h("a", { class: "t", href: "#/radar/" + x.item.id }, x.item.titulo),
          h("div", { class: "s" }, [x.motivos.join(", "), x.falta.length ? "falta: " + x.falta.join(", ") : null].filter(Boolean).join(" \xB7 "))
        ),
        x.acao ? h("span", { class: "selo cinza" }, ACOES[x.acao.situacao]) : null
      ))) : h("p", { class: "vazio" }, "Nenhuma novidade do radar encaixa neste cliente agora."),
      perfilVazio ? h("p", { class: "s" }, "Dica: preencha profiss\xE3o, defici\xEAncia, regime tribut\xE1rio (em Editar) e o in\xEDcio do benef\xEDcio (no caso). Quanto mais completo, mais o radar acha.") : null
    );
  }
  async function marcarItem(i, estado) {
    await tenta(() => alterar("radar_itens", i.id, { estado }), estado === "salvo" ? "Salvo na biblioteca." : estado === "descartado" ? "Descartado." : "Pronto.");
    await recarregar();
    pRadar(location.hash.split("/")[2]);
  }
  async function acaoCliente(i, cli, situacao, atual) {
    if (atual && atual.situacao === situacao) await tenta(() => apagar("radar_acoes", atual.id), "Marca\xE7\xE3o desfeita.");
    else if (atual) await tenta(() => alterar("radar_acoes", atual.id, { situacao }), "Marcado: " + ACOES[situacao] + ".");
    else await tenta(() => inserir("radar_acoes", { item_id: i.id, cliente_id: cli.id, situacao }), "Marcado: " + ACOES[situacao] + ".");
    await recarregar();
    pRadar(location.hash.split("/")[2]);
  }
  function cartaoItem(i) {
    const d = E.dados, hoje = hojeISO();
    const enc = encaixesDoItem(i, d.clientes, d.casos, d.radar_acoes, hoje);
    const parte = (titulo, txt) => txt ? h("div", { class: "parte" }, h("h4", {}, titulo), h("p", {}, txt)) : null;
    return h(
      "article",
      { class: "cartao radar-item", id: "item-" + i.id },
      h(
        "div",
        { class: "selos" },
        h("span", { class: "selo fase" }, i.area),
        seloSituacao(i),
        h("span", { class: "selo " + (i.impacto === "alto" ? "urgente" : i.impacto === "medio" ? "atencao" : "cinza") }, IMPACTOS[i.impacto]),
        h("span", { class: "selo " + (i.confianca === "oficial" ? "ok" : "atencao") }, i.confianca === "oficial" ? "Fonte oficial" : "Fonte secund\xE1ria"),
        i.estado === "salvo" ? h("span", { class: "selo ok" }, "Na biblioteca") : null,
        ehNovoRadar(i) ? h("span", { class: "selo novo" }, "Novo") : null,
        h("span", { class: "s data-item" }, [i.fonte, dataBR(i.publicado_em)].filter(Boolean).join(" \xB7 "))
      ),
      h("h3", {}, h("a", { href: "#/radar/" + i.id }, i.titulo)),
      i.identificacao ? h("p", { class: "s" }, i.identificacao) : null,
      ...ligacoesRadar(i),
      i.conflito ? h("p", { class: "alerta-radar", role: "note" }, h("b", {}, "Aten\xE7\xE3o: "), i.conflito) : null,
      h("div", { class: "partes" }, parte("O que mudou", i.conhecimento), parte("Capta\xE7\xE3o", i.captacao), parte("Com os clientes", i.carteira)),
      enc.length ? h(
        "div",
        { class: "encaixes" },
        h("h4", {}, `Clientes que se encaixam (${enc.length})`),
        h("ul", { class: "lista" }, enc.map((x) => h(
          "li",
          {},
          h("span", { class: "selo " + (x.grau === "encaixa" ? "ok" : "atencao") }, x.grau === "encaixa" ? "Encaixa" : "Talvez"),
          h(
            "div",
            { class: "cresce" },
            h("a", { class: "t", href: "#/cliente/" + x.cliente.id }, x.cliente.nome),
            h("div", { class: "s" }, [x.motivos.join(", "), x.falta.length ? "falta: " + x.falta.join(", ") : null].filter(Boolean).join(" \xB7 "))
          ),
          h("div", { class: "acoes-cli" }, ["avisado", "virou_caso", "nao_se_aplica"].map((sit) => h("button", { type: "button", class: "chip pq", "aria-pressed": String(x.acao?.situacao === sit), onclick: () => acaoCliente(i, x.cliente, sit, x.acao) }, ACOES[sit])))
        )))
      ) : null,
      h(
        "div",
        { class: "acoes" },
        h("a", { class: "bt linha pq", href: i.url, ...LINK_EXT }, i.confianca === "oficial" ? "Abrir fonte oficial" : "Abrir fonte"),
        i.conteudo ? h("button", { class: "bt linha pq", type: "button", onclick: async () => {
          await copiar(i.conteudo, "Ideia de post copiada.");
        } }, "Copiar ideia de post") : null,
        i.estado === "salvo" ? h("button", { class: "bt linha pq", type: "button", onclick: () => marcarItem(i, "novo") }, "Tirar da biblioteca") : h("button", { class: "bt ouro pq", type: "button", onclick: () => marcarItem(i, "salvo") }, "Salvar na biblioteca"),
        i.estado === "descartado" ? h("button", { class: "bt linha pq", type: "button", onclick: () => marcarItem(i, "novo") }, "Restaurar") : h("button", { class: "bt linha pq", type: "button", onclick: () => marcarItem(i, "descartado") }, "Descartar")
      )
    );
  }
  function ligacoesRadar(i) {
    const todos = E.dados.radar_itens || [], out = [];
    const anterior = i.substitui ? todos.find((x) => x.id === i.substitui) : null;
    if (anterior) out.push(h("p", { class: "liga-radar" }, "Atualiza a novidade de ", dataBR(String(anterior.criado_em).slice(0, 10)), ": ", h("a", { href: "#/radar/" + anterior.id }, anterior.titulo)));
    const nova = todos.filter((x) => x.substitui === i.id).sort((a, b) => String(b.criado_em).localeCompare(String(a.criado_em)))[0];
    if (nova) out.push(h("p", { class: "liga-radar superada", role: "note" }, h("b", {}, "Atualizada em " + dataBR(String(nova.criado_em).slice(0, 10)) + ": "), h("a", { href: "#/radar/" + nova.id }, nova.titulo), ". Use a mais recente."));
    return out;
  }
  function pRadar(id) {
    if (!E.radarNaVisita) {
      E.radarVisto = lerVisto("radar") || (/* @__PURE__ */ new Date()).toISOString();
      gravarVisto("radar", (/* @__PURE__ */ new Date()).toISOString());
      E.radarNaVisita = true;
    }
    const d = E.dados, todos = radarItens();
    if (id) {
      const i = todos.find((x) => x.id === id);
      if (!i) return pNaoAchei();
      return moldura("#/radar", cabecalho("Radar jur\xEDdico", i.titulo, null, h("a", { class: "bt linha", href: "#/radar" }, "Todas as novidades")), cartaoItem(i), TM.modelosAfetados(i));
    }
    const conta = { novidades: todos.filter((i) => i.estado !== "descartado" && i.estado !== "salvo").length, biblioteca: todos.filter((i) => i.estado === "salvo").length, descartadas: todos.filter((i) => i.estado === "descartado").length };
    const daAba = (i) => FR.aba === "biblioteca" ? i.estado === "salvo" : FR.aba === "descartadas" ? i.estado === "descartado" : i.estado !== "descartado" && i.estado !== "salvo";
    const rows = todos.filter((i) => daAba(i) && (!FR.area || i.area === FR.area) && (!FR.situacao || i.situacao === FR.situacao) && (!FR.alto || i.impacto === "alto"));
    const novos = todos.filter((i) => daAba(i) && ehNovoRadar(i)).length;
    const selR = (k, op, rot) => h("select", { "aria-label": rot, onchange: (e) => {
      FR[k] = e.target.value;
      pRadar();
    } }, op.map(([v, l]) => h("option", { value: v, selected: FR[k] === v }, l)));
    moldura(
      "#/radar",
      cabecalho("Radar jur\xEDdico", "Novidades que viram oportunidade", `Fontes oficiais (STJ, STF, TST, Receita, INSS, Planalto e outras) com o que mudou, como captar e quais clientes se encaixam.${textoColeta()}${novos ? ` ${novos} nova${novos > 1 ? "s" : ""} desde a sua \xFAltima visita.` : ""}`, TM.botaoRadar()),
      h(
        "div",
        { class: "filtros vista" },
        h("div", { class: "seg", role: "group", "aria-label": "Ver" }, [["novidades", "Novidades"], ["biblioteca", "Biblioteca"], ["descartadas", "Descartadas"]].map(([v, l]) => h("button", { type: "button", "aria-pressed": String(FR.aba === v), onclick: () => {
          FR.aba = v;
          pRadar();
        } }, `${l} (${conta[v]})`))),
        h("button", { type: "button", class: "chip", "aria-pressed": String(FR.alto), onclick: () => {
          FR.alto = !FR.alto;
          pRadar();
        } }, "S\xF3 impacto alto")
      ),
      h(
        "div",
        { class: "filtros" },
        selR("area", [["", "Todas as \xE1reas"], ...AREAS2.map((a) => [a, a])], "\xC1rea"),
        selR("situacao", [["", "Toda situa\xE7\xE3o"], ...Object.entries(SITUACOES)], "Situa\xE7\xE3o")
      ),
      rows.length ? h("div", { class: "radar-lista" }, rows.map(cartaoItem)) : h("div", { class: "cartao" }, h("p", { class: "vazio" }, FR.aba === "biblioteca" ? 'A biblioteca est\xE1 vazia. Use "Salvar na biblioteca" nas novidades que valem guardar.' : "Nenhuma novidade com esses filtros.")),
      h("p", { class: "s bloco" }, "O radar faz triagem, n\xE3o parecer: confira a fonte antes de falar com o cliente ou publicar. Tema afetado ou em julgamento ainda n\xE3o \xE9 tese.")
    );
  }
  var soMeus = false;
  function pAgenda() {
    const d = E.dados, hoje = hojeISO();
    const ps = d.prazos.filter((p) => !p.feito && casoAtivo(p.caso_id) && (!soMeus || p.responsavel === E.eu.id) && diasEntre(hoje, p.vencimento) <= 90).sort((a, b) => a.vencimento.localeCompare(b.vencimento) || String(a.hora || "").localeCompare(String(b.hora || "")));
    const grupos = /* @__PURE__ */ new Map();
    for (const p of ps) {
      const chave = p.vencimento < hoje ? "Vencidos" : dataBRDia(p.vencimento);
      if (!grupos.has(chave)) grupos.set(chave, []);
      grupos.get(chave).push(p);
    }
    const baixar = () => {
      const ev = ps.filter((p) => p.vencimento >= hoje).map((p) => {
        const k = caso(p.caso_id), c = k ? cliente(k.cliente_id) : null;
        return { id: p.id, titulo: `${p.titulo}${c ? " \xB7 " + c.nome.split(" ")[0] : ""}`, data: p.vencimento, hora: p.hora, local: p.local, descricao: "Painel Silva & Santos" };
      });
      const blob = new Blob([gerarICS(ev)], { type: "text/calendar" });
      const a = h("a", { href: URL.createObjectURL(blob), download: "agenda-silva-santos.ics" });
      document.body.append(a);
      a.click();
      a.remove();
      aviso(`${ev.length} compromissos no arquivo. Abra no Google Agenda: Configura\xE7\xF5es > Importar.`);
    };
    moldura(
      "#/agenda",
      cabecalho(
        "Agenda",
        "Prazos e compromissos",
        "Pr\xF3ximos 90 dias e tudo o que venceu sem ser feito.",
        h("label", { class: "bt linha" }, h("input", { type: "checkbox", checked: soMeus, onchange: (e) => {
          soMeus = e.target.checked;
          pAgenda();
        } }), "S\xF3 os meus"),
        h("button", { class: "bt azul", type: "button", onclick: baixar }, "Baixar para o Google Agenda")
      ),
      grupos.size ? [...grupos.entries()].map(([dia, lista2]) => h("section", { class: "cartao bloco" }, h("header", {}, h("h2", {}, dia), h("span", { class: "s" }, lista2.length === 1 ? "1 item" : lista2.length + " itens")), h("ul", { class: "lista" }, lista2.map((p) => itemPrazo(p, true))))) : h("div", { class: "cartao" }, h("p", { class: "vazio" }, "Nada na agenda."))
    );
  }
  var mesHon = hojeISO().slice(0, 7);
  function pPublicacoes() {
    const d = E.dados;
    const texto = h("textarea", { class: "msg", placeholder: "Cole aqui o texto da intima\xE7\xE3o, do despacho ou da decis\xE3o.", "aria-label": "Texto da publica\xE7\xE3o", maxlength: 5e4 });
    const dataInt = h("input", { type: "date", value: hojeISO(), "aria-label": "Data da intima\xE7\xE3o" });
    const selCaso = h("select", { "aria-label": "Caso", onchange: () => {
      if (resultado.childElementCount && texto.value.trim()) analisar();
    } }, h("option", { value: "" }, "Escolha o caso"), d.casos.filter((k) => k.status === "ativo").map((k) => h("option", { value: k.id }, `${cliente(k.cliente_id)?.nome || ""} \xB7 ${k.tipo || k.area}`)));
    const resultado = h("div", { class: "bloco" });
    const analisar = () => {
      const r = lerPublicacao(texto.value);
      if (r.processo && !selCaso.value) {
        const k2 = d.casos.find((x) => (x.numero_processo || "").replace(/\D/g, "") === r.processo.replace(/\D/g, ""));
        if (k2) selCaso.value = k2.id;
      }
      const k = caso(selCaso.value);
      const explic = h("textarea", { class: "msg", placeholder: "Cole aqui a explica\xE7\xE3o, se quiser guardar junto." });
      resultado.replaceChildren(h(
        "section",
        { class: "cartao" },
        h("header", {}, h("h2", {}, "O que a publica\xE7\xE3o traz")),
        h(
          "dl",
          { class: "dl" },
          h("dt", {}, "Assuntos"),
          h("dd", {}, r.temas.length ? r.temas.join(", ") : "Nenhum assunto reconhecido"),
          h("dt", {}, "Processo"),
          h("dd", {}, r.processo ? r.processo + (k ? " \xB7 " + (cliente(k.cliente_id)?.nome || "") : " \xB7 caso n\xE3o encontrado: escolha o caso acima para criar o prazo") : "N\xE3o encontrado no texto"),
          h("dt", {}, "Prazos"),
          h("dd", {}, r.sugestoes.length ? r.sugestoes.map((s) => `${s.dias} dias ${s.contagem === "uteis" ? "\xFAteis" : "corridos"}`).join(", ") : "Nenhum prazo em dias encontrado")
        ),
        h(
          "div",
          { class: "acoes bloco" },
          r.sugestoes.map((s) => h("button", { class: "bt ouro", type: "button", disabled: !k, onclick: () => novoPrazo(k.id, { titulo: r.temas[0] ? "Responder: " + r.temas[0] : "Prazo da publica\xE7\xE3o", dias: s.dias, contagem: s.contagem, inicio: dataInt.value, calendario: "jf" }, () => aviso("Prazo criado. Agora guarde a publica\xE7\xE3o no caso.")) }, `Criar prazo de ${s.dias} dias`)),
          h("button", { class: "bt linha", type: "button", onclick: async () => {
            await copiar(perguntaParaClaude(texto.value, k, k ? cliente(k.cliente_id) : null), "Pergunta copiada. Cole no Claude para receber a explica\xE7\xE3o simples.");
          } }, "Copiar pergunta para o Claude")
        ),
        h("p", { class: "s" }, "A pergunta vai sem CPF. A explica\xE7\xE3o vem do Claude da sua conta, sem custo extra."),
        explic,
        h("div", { class: "acoes" }, h("button", { class: "bt azul", type: "button", onclick: async () => {
          await tenta(async () => {
            await inserir("publicacoes", { caso_id: k?.id || null, data: dataInt.value || hojeISO(), texto: texto.value, explicacao: explic.value || null, lida: true });
            if (k) await inserir("andamentos", { caso_id: k.id, tipo: "publicacao", data: dataInt.value || hojeISO(), texto: "Publica\xE7\xE3o: " + (r.temas.join(", ") || "sem assunto reconhecido") + (explic.value ? "\n" + explic.value.slice(0, 1500) : "") });
          }, "Publica\xE7\xE3o guardada.");
          await recarregar();
          pPublicacoes();
        } }, "Guardar no caso"))
      ));
    };
    const recentes = d.publicacoes.slice().sort((a, b) => b.data.localeCompare(a.data)).slice(0, 15);
    moldura(
      "#/publicacoes",
      cabecalho("Publica\xE7\xF5es", "Publica\xE7\xF5es e intima\xE7\xF5es", "Cole o texto, veja o prazo e guarde no caso."),
      h(
        "section",
        { class: "cartao" },
        h("div", { class: "filtros" }, selCaso, h("label", { class: "s" }, "Intima\xE7\xE3o em ", dataInt)),
        texto,
        h("div", { class: "acoes bloco" }, h("button", { class: "bt ouro", type: "button", onclick: () => {
          if (!texto.value.trim()) return aviso("Cole o texto primeiro.", true);
          analisar();
        } }, "Ler publica\xE7\xE3o"))
      ),
      resultado,
      h(
        "section",
        { class: "cartao bloco" },
        h("header", {}, h("h2", {}, "Guardadas recentemente")),
        recentes.length ? h("ul", { class: "lista" }, recentes.map((p) => {
          const k = caso(p.caso_id);
          return h("li", {}, h("span", { class: "data" }, dataCurta(p.data)), h("div", { class: "cresce" }, k ? h("a", { class: "t", href: "#/caso/" + k.id }, cliente(k.cliente_id)?.nome || "") : h("span", { class: "t" }, "Sem caso"), h("div", { class: "s" }, p.texto.slice(0, 160) + (p.texto.length > 160 ? "..." : ""))));
        })) : h("p", { class: "vazio" }, "Nenhuma publica\xE7\xE3o guardada.")
      )
    );
  }
  function pConfig() {
    const d = E.dados, cfg = d.config, adm = ehAdmin();
    moldura(
      "#/config",
      cabecalho("Configura\xE7\xE3o", "Configura\xE7\xE3o", adm ? "Voc\xEA tem acesso total." : "Seu acesso ainda n\xE3o foi liberado."),
      h(
        "div",
        { class: "grade g2" },
        h(
          "section",
          { class: "cartao" },
          h("header", {}, h("h2", {}, "S\xF3cios e acessos")),
          h("ul", { class: "lista" }, d.membros.map((m) => h(
            "li",
            {},
            h("div", { class: "cresce" }, h("span", { class: "t" }, m.nome), h("div", { class: "s" }, [m.email, m.ativo ? "acesso liberado" : "aguardando libera\xE7\xE3o"].filter(Boolean).join(" \xB7 "))),
            h("span", { class: "selo " + (m.ativo ? "ok" : "atencao") }, m.ativo ? "Ativo" : "Aguardando"),
            adm && !m.ativo ? h("button", { class: "bt ouro pq", type: "button", onclick: async () => {
              if (await confirma(`Liberar ${m.nome} (${m.email || "sem e-mail"}) com acesso total ao painel? Confira se \xE9 mesmo um dos s\xF3cios.`)) {
                await tenta(() => alterarMembro(m.user_id, { ativo: true, papel: "admin" }), m.nome + " liberado.");
                await recarregar();
                pConfig();
              }
            } }, "Liberar") : null,
            adm && m.user_id !== E.eu.id ? h("button", { class: "bt linha pq", type: "button", onclick: () => formulario("Acesso de " + m.nome, [{ k: "nome", l: "Nome", req: true }, { k: "ativo", l: "Acesso liberado (acesso total)", t: "check" }], m, async (o) => {
              if (m.ativo && !o.ativo && !await confirma(`Tirar o acesso de ${m.nome}? A pessoa deixa de ver o painel na hora.`, "Tirar acesso")) return;
              await alterarMembro(m.user_id, { nome: o.nome, ativo: o.ativo });
              await recarregar();
              pConfig();
              aviso("Acesso atualizado.");
            }), "aria-label": "Mudar acesso de " + m.nome }, "Mudar") : null
          ))),
          h("p", { class: "s" }, 'S\xF3cio novo: ele abre o link, toca em "Primeiro acesso: criar meu login" e aparece aqui como Aguardando. Toque em Liberar. Todo s\xF3cio liberado tem acesso total (pode criar, mudar e apagar).')
        ),
        h(
          "section",
          { class: "cartao" },
          h("header", {}, h("h2", {}, "Regras do escrit\xF3rio")),
          h(
            "dl",
            { class: "dl" },
            h("dt", {}, "Cliente sem not\xEDcia"),
            h("dd", {}, `${cfg.dias_sem_noticia} dias`),
            h("dt", {}, "Caso parado"),
            h("dd", {}, `${cfg.dias_sem_andamento} dias sem andamento`),
            h("dt", {}, "Divis\xE3o"),
            h("dd", {}, `${cfg.divisao.captou}% quem trouxe \xB7 ${cfg.divisao.conduziu}% quem conduziu \xB7 ${cfg.divisao.escritorio}% caixa`),
            h("dt", {}, "Feriados extras"),
            h("dd", {}, cfg.feriados_extras.length ? cfg.feriados_extras.join(", ") : "nenhum (inclua os municipais)"),
            h("dt", {}, "Sair sozinho"),
            h("dd", {}, `ap\xF3s ${cfg.sair_apos_min} min sem uso`)
          ),
          adm ? h("div", { class: "acoes bloco" }, h("button", { class: "bt ouro", type: "button", onclick: () => formulario("Regras do escrit\xF3rio", [
            { k: "dias_sem_noticia", l: "Avisar cliente sem not\xEDcia ap\xF3s (dias)", t: "number", min: 1, req: true },
            { k: "dias_sem_andamento", l: "Caso parado ap\xF3s (dias)", t: "number", min: 1, req: true },
            { k: "captou", l: "% de quem trouxe", t: "number", min: 0, req: true },
            { k: "conduziu", l: "% de quem conduziu", t: "number", min: 0, req: true },
            { k: "escritorio", l: "% do caixa", t: "number", min: 0, req: true },
            { k: "feriados", l: "Feriados extras", largo: true, ajuda: "Separados por v\xEDrgula. Todo ano: 09-18. Data \xFAnica: 2027-06-24.", ph: "09-18, 2027-06-24" },
            { k: "sair_apos_min", l: "Sair sozinho ap\xF3s (minutos sem uso)", t: "number", min: 5, req: true }
          ], { ...cfg, ...cfg.divisao, feriados: cfg.feriados_extras.join(", ") }, async (o) => {
            if (o.captou + o.conduziu + o.escritorio !== 100) throw new Error("A divis\xE3o precisa somar 100%.");
            const fer = o.feriados ? o.feriados.split(",").map((s) => s.trim()).filter(Boolean) : [];
            const ruim = fer.filter((f) => !/^\d{2}-\d{2}$/.test(f) && !isoValida(f));
            if (ruim.length) throw new Error("Datas inv\xE1lidas: " + ruim.join(", "));
            await salvarConfig("dias_sem_noticia", o.dias_sem_noticia);
            await salvarConfig("dias_sem_andamento", o.dias_sem_andamento);
            await salvarConfig("divisao", { captou: o.captou, conduziu: o.conduziu, escritorio: o.escritorio });
            await salvarConfig("feriados_extras", fer);
            await salvarConfig("sair_apos_min", o.sair_apos_min);
            await recarregar();
            pConfig();
            aviso("Regras salvas.");
          }) }, "Mudar regras")) : null
        )
      ),
      secaoIntegracoes(),
      h(
        "section",
        { class: "cartao bloco", id: "aparencia" },
        h("header", {}, h("h2", {}, "Apar\xEAncia")),
        h("p", { class: "s" }, "Tema do painel neste aparelho. Autom\xE1tico segue o modo claro ou escuro do celular ou do computador."),
        h("div", { class: "seg", role: "group", "aria-label": "Tema" }, [["claro", "Claro"], ["escuro", "Escuro"], ["auto", "Autom\xE1tico"]].map(([v, l]) => h("button", { type: "button", "aria-pressed": String(temaEscolhido() === v), onclick: () => {
          try {
            localStorage.setItem(TEMA_CHAVE, v);
          } catch {
          }
          aplicarTema();
          pConfig();
          aviso("Tema " + l.toLowerCase() + " aplicado.");
        } }, l)))
      ),
      h(
        "section",
        { class: "cartao bloco" },
        h("header", {}, h("h2", {}, "Minha conta")),
        h(
          "div",
          { class: "acoes" },
          modo === "supabase" ? h("button", { class: "bt linha", type: "button", onclick: novaSenha }, "Trocar minha senha") : null,
          modo === "demo" ? h("button", { class: "bt perigo", type: "button", onclick: async () => {
            if (await confirma("Apagar os dados de demonstra\xE7\xE3o e come\xE7ar de novo?")) {
              zerarDemo();
              location.reload();
            }
          } }, "Zerar demonstra\xE7\xE3o") : null
        ),
        h("p", { class: "s bloco" }, "Os dados ficam num banco com acesso s\xF3 para os s\xF3cios liberados, e cada altera\xE7\xE3o fica registrada com quem fez e quando.")
      )
    );
  }
  function importarPlanilha() {
    const arq = h("input", { type: "file", accept: ".csv,text/csv", required: true, id: "arq-planilha" });
    formulario("Importar planilha do escrit\xF3rio", [
      { k: "aba", l: "Aba da planilha", t: "select", op: [["administrativo", "Administrativo"], ["judicial", "Judicial"]] },
      { k: "carteira", l: "Carteira", t: "select", op: [["escritorio", "Clientes do escrit\xF3rio"], ["parceria", "Clientes da parceria"]] }
    ], {}, async (o) => {
      const f = arq.files[0];
      if (!f) throw new Error("Escolha o arquivo CSV da aba (Google Planilhas: Arquivo > Fazer download > CSV).");
      if (f.size > 3e6) throw new Error("Arquivo grande demais.");
      const r = await importarLinhas(lerCSV(await f.text()), o.aba, o.carteira);
      aviso(`Importado: ${pl(r.clientes, "cliente novo", "clientes novos")}, ${pl(r.casos, "caso novo", "casos novos")}, ${pl(r.iguais, "j\xE1 existia", "j\xE1 existiam")}.`);
      await recarregar();
      ir("#/casos");
      pCasos();
    }, { botao: "Importar", extra: h("div", { class: "campo largo bloco" }, h("label", { for: "arq-planilha" }, "Arquivo CSV da aba *"), arq, h("span", { class: "ajuda" }, "Cliente repetido (mesmo CPF ou nome) n\xE3o \xE9 duplicado. A senha gov.br fica escondida no app.")) });
  }
  async function importarLinhas(linhas, aba, carteira) {
    const d = E.dados;
    const out = { clientes: 0, casos: 0, iguais: 0 };
    const so = (s) => String(s || "").replace(/\D/g, "");
    const chaveNome = (s) => String(s || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/\s+/g, " ").trim();
    const membroPorNome = (n) => {
      const x = chaveNome(n).split(" ")[0];
      return x ? d.membros.find((m) => chaveNome(m.nome).split(" ").includes(x))?.user_id || null : null;
    };
    for (const linha of linhas) {
      const r = lerLinhaPlanilha(linha, aba);
      if (!r) continue;
      let cli = d.clientes.find((c) => r.cliente.cpf && so(c.cpf) && so(c.cpf) === so(r.cliente.cpf) || chaveNome(c.nome) === chaveNome(r.cliente.nome));
      if (!cli) {
        cli = await inserir("clientes", { ...r.cliente, obs: null });
        d.clientes.push(cli);
        out.clientes++;
      } else if (!cli.senha_gov && r.cliente.senha_gov) {
        await alterar("clientes", cli.id, { senha_gov: r.cliente.senha_gov });
      }
      const ja = d.casos.find((k2) => k2.cliente_id === cli.id && chaveNome(k2.tipo) === chaveNome(r.caso.tipo) && (k2.der || "") === (r.caso.der || ""));
      if (ja) {
        out.iguais++;
        continue;
      }
      const resp = membroPorNome(r.responsavel);
      const k = await inserir("casos", { cliente_id: cli.id, area: "Previdenci\xE1rio", trilha: "prev", tipo: r.caso.tipo, fase: r.caso.fase, fase_desde: hojeISO(), status: r.caso.status, resultado: r.caso.resultado, der: r.caso.der, numero_processo: r.caso.numero_processo, proximo_passo: r.caso.proximo_passo, carteira, responsavel: resp, fatos: r.obs });
      d.casos.push(k);
      out.casos++;
      await inserir("andamentos", { caso_id: k.id, tipo: "nota", texto: `Importado da planilha (${aba}): ${r.caso.tipoOriginal || "sem tipo"} \xB7 status "${r.caso.statusOriginal || "sem status"}"${r.responsavel && !resp ? ` \xB7 respons\xE1vel na planilha: ${r.responsavel}` : ""}.` });
      if (["analise", "contrato", "documentos", "pronto"].includes(k.fase) && DOCUMENTOS[k.tipo]) {
        await inserirVarios("documentos", DOCUMENTOS[k.tipo].map((nome, i) => ({ caso_id: k.id, nome, recebido: k.fase === "pronto", ordem: i })));
      }
    }
    return out;
  }
  var pedidoInstalar = null;
  window.addEventListener("beforeinstallprompt", (e) => {
    e.preventDefault();
    pedidoInstalar = e;
    document.querySelectorAll(".bt-instalar").forEach((b) => b.hidden = false);
  });
  async function instalar() {
    if (pedidoInstalar) {
      pedidoInstalar.prompt();
      await pedidoInstalar.userChoice;
      pedidoInstalar = null;
      document.querySelectorAll(".bt-instalar").forEach((b) => b.hidden = true);
    } else ir("#/config");
  }
  var SW_OK = "serviceWorker" in navigator && /^https?:$/.test(location.protocol);
  var tinhaVersao = SW_OK && !!navigator.serviceWorker.controller;
  var versaoNova = false;
  var temTextoDigitado = () => [...document.querySelectorAll("textarea, dialog[open] input")].some((x) => x.value && x.value.trim());
  var podeRecarregar = () => !document.querySelector("dialog[open]") && !/^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement?.tagName || "") && !temTextoDigitado();
  if (SW_OK) {
    window.addEventListener("load", async () => {
      try {
        const reg = await navigator.serviceWorker.register("sw.js", { updateViaCache: "none" });
        const checar = () => reg.update().catch(() => {
        });
        document.addEventListener("visibilitychange", () => {
          if (document.visibilityState === "visible") checar();
        });
        setInterval(checar, 15 * 6e4);
      } catch {
      }
    });
    navigator.serviceWorker.addEventListener("controllerchange", () => {
      if (!tinhaVersao || versaoNova) return;
      versaoNova = true;
      if (podeRecarregar()) location.reload();
      else aviso("Vers\xE3o nova do painel: atualiza quando voc\xEA trocar de tela.");
    });
    window.addEventListener("hashchange", () => {
      if (versaoNova && podeRecarregar()) location.reload();
    });
  }
  function baixarCSV(nome, linhas, colunas) {
    const a = h("a", { href: URL.createObjectURL(new Blob([paraCSV(linhas, colunas)], { type: "text/csv" })), download: nome });
    document.body.append(a);
    a.click();
    a.remove();
  }
  function copiaCompleta() {
    const d = E.dados, tabelas = ["clientes", "casos", "prazos", "honorarios", "andamentos", "documentos", "publicacoes", "radar_itens", "radar_acoes"];
    const out = { gerado_em: (/* @__PURE__ */ new Date()).toISOString(), por: E.membro?.nome || "", tabelas: {} };
    for (const k of tabelas) if (Array.isArray(d[k])) out.tabelas[k] = k === "clientes" ? d[k].map(({ senha_gov, ...c }) => c) : d[k];
    const a = h("a", { href: URL.createObjectURL(new Blob([JSON.stringify(out, null, 1)], { type: "application/json" })), download: `copia-painel-silva-santos-${hojeISO()}.json` });
    document.body.append(a);
    a.click();
    a.remove();
    aviso("C\xF3pia de seguran\xE7a baixada. Guarde em local protegido: tem dados de clientes.");
  }
  function exportarTudo() {
    const d = E.dados;
    const casos = d.casos.map((k) => {
      const c = cliente(k.cliente_id) || {};
      return { cliente: c.nome, cpf: c.cpf, telefone: c.telefone, email: c.email, carteira: k.carteira, area: k.area, tipo: k.tipo, fase: nomeFase(k.trilha, k.fase), situacao: k.status, resultado: k.resultado, der: dataBR(k.der), protocolo: k.protocolo_inss, processo: k.numero_processo, responsavel: nomeMembro(k.responsavel), trouxe: nomeMembro(k.captado_por), proximo_passo: k.proximo_passo, ate: dataBR(k.proximo_passo_data) };
    });
    baixarCSV("casos-silva-santos.csv", ordemEscritorio(casos.map((x, i) => ({ ...x, fase: d.casos[i].fase, _f: x.fase })), (x) => x.cliente).map(({ fase, _f, ...x }) => ({ ...x, fase: _f })));
    baixarCSV("prazos-silva-santos.csv", d.prazos.map((p) => ({ cliente: cliente(caso(p.caso_id)?.cliente_id)?.nome, titulo: p.titulo, vence: dataBR(p.vencimento), hora: p.hora, feito: p.feito ? "sim" : "n\xE3o", responsavel: nomeMembro(p.responsavel) })));
    aviso("2 planilhas baixadas (casos e prazos). Abrem no Excel e no Google Planilhas.");
  }
  function secaoIntegracoes() {
    const links = Array.isArray(E.dados.config.links) ? E.dados.config.links : [];
    const integ = E.dados.integracoes || [];
    const ehIOS = /iphone|ipad/i.test(navigator.userAgent);
    const item = (nome, estado, texto, ...acoes) => h("li", {}, h("div", { class: "cresce" }, h("span", { class: "t" }, nome), h("div", { class: "s" }, texto)), h("span", { class: "selo " + (estado === "ativo" ? "ok" : "atencao") }, estado === "ativo" ? "Ativo" : "Pronto para ligar"), acoes);
    return h(
      "section",
      { class: "cartao bloco", id: "integracoes" },
      h("header", {}, h("h2", {}, "Integra\xE7\xF5es")),
      h(
        "ul",
        { class: "lista" },
        item("WhatsApp", "ativo", "Mensagem pronta ao cliente em cada caso, aberta no WhatsApp de quem est\xE1 usando."),
        item("Gmail", "ativo", "No caso: mandar a not\xEDcia por e-mail. No cliente: ver todos os e-mails dele no Gmail. Usa a conta Google aberta no navegador."),
        item("Google Drive", links.length ? "ativo" : "pronto", links.length ? `${pl(links.length, "pasta do escrit\xF3rio ligada", "pastas do escrit\xF3rio ligadas")} abaixo; cada cliente pode ter o link da pr\xF3pria pasta.` : "Cadastre as pastas do escrit\xF3rio (Clientes, Clientes Parceria, Modelos) para abrir com um clique."),
        item("Google Agenda", "ativo", "Agenda > Baixar para o Google Agenda (prazos, per\xEDcias e audi\xEAncias)."),
        item("Planilhas (Google e Excel)", "ativo", "Importa a planilha do escrit\xF3rio (Casos > Importar planilha) e exporta tudo de volta.", h("button", { class: "bt linha pq", type: "button", onclick: exportarTudo }, "Exportar tudo"), " ", h("button", { class: "bt linha pq", type: "button", onclick: copiaCompleta, title: "Arquivo \xFAnico com tudo, para guardar" }, "C\xF3pia de seguran\xE7a")),
        item("Sistema de controle jur\xEDdico", integ.some((x) => x.ativo) ? "ativo" : "pronto", "Pronto para ligar: cadastre o endere\xE7o dele (webhook) em Conex\xF5es, logo abaixo. O sistema recebe cada mudan\xE7a na hora."),
        item("Automa\xE7\xE3o (n8n, Make, Zapier)", integ.some((x) => x.ativo) ? "ativo" : "pronto", "Mesmo caminho: cole o endere\xE7o do fluxo em Conex\xF5es. Serve para lembrete por e-mail, planilha espelho, aviso no WhatsApp e o que voc\xEAs montarem."),
        item("Andamento dos processos (CNJ)", "pronto", "Pr\xF3xima vers\xE3o: buscar os andamentos sozinho pela base p\xFAblica do CNJ (DataJud), pelo n\xFAmero do processo.")
      ),
      links.length ? h("div", { class: "acoes bloco" }, links.filter((l) => /^https:\/\//.test(l.url)).map((l) => h("a", { class: "bt linha", href: l.url, target: "_blank", rel: "noopener noreferrer" }, l.nome))) : null,
      ehAdmin() ? h("div", { class: "acoes bloco" }, h("button", { class: "bt linha pq", type: "button", onclick: () => formulario("Pastas e links do escrit\xF3rio", [{ k: "txt", l: "Um por linha: nome | link", t: "textarea", ph: "Clientes | https://drive.google.com/drive/folders/...\nClientes Parceria | https://drive.google.com/drive/folders/..." }], { txt: links.map((l) => l.nome + " | " + l.url).join("\n") }, async (o) => {
        const novos = o.txt.split("\n").map((l) => l.split("|").map((s) => s.trim())).filter((p) => p[0] && p[1]).map(([nome, url]) => ({ nome: nome.slice(0, 60), url }));
        const ruim = novos.filter((l) => !/^https:\/\/(drive|docs|mail|calendar)\.google\.com\//.test(l.url));
        if (ruim.length) throw new Error("S\xF3 links do Google (Drive, Docs, Gmail, Agenda): " + ruim.map((l) => l.nome).join(", "));
        await salvarConfig("links", novos);
        await recarregar();
        pConfig();
        aviso("Links salvos.");
      }) }, "Editar pastas e links")) : null,
      ehAdmin() ? secaoConexoes(integ) : null,
      h("h3", { class: "bloco-tit" }, "Instalar no celular"),
      h("p", { class: "s" }, ehIOS ? 'iPhone: abra o link no Safari, toque em Compartilhar e depois em "Adicionar \xE0 Tela de In\xEDcio".' : 'Android: abra o link no Chrome e toque em "Instalar app" (ou no menu \u22EE > Instalar app). Pelo WhatsApp: toque no link, abra no Chrome e instale.'),
      pedidoInstalar ? h("button", { class: "bt ouro", type: "button", onclick: instalar }, "Instalar agora") : null
    );
  }
  var ICONES = {
    painel: "M3 11l9-7 9 7M5 10v10h14V10",
    radar: "M3 12a9 9 0 1 0 18 0a9 9 0 1 0-18 0M7.5 12a4.5 4.5 0 1 0 9 0a4.5 4.5 0 1 0-9 0M12 12l6-6",
    casos: "M3 7h6l2 2h10v10H3z",
    agenda: "M4 6h16v14H4zM4 10h16M9 3v5M15 3v5",
    clientes: "M9 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM3 20c0-3 3-5 6-5s6 2 6 5M16 5a3 3 0 0 1 0 6M21 20c0-2.5-1.5-4.2-4-4.8",
    mais: "M4 7h16M4 12h16M4 17h16",
    busca: "M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM21 21l-5-5",
    somar: "M12 5v14M5 12h14",
    prazo: "M12 7v5l3 2M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z",
    dinheiro: "M3 7h18v10H3zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z",
    papel: "M7 3h7l5 5v13H7zM14 3v5h5M10 13h6M10 17h6",
    engrenagem: "M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM19 12h2M3 12h2M12 3v2M12 19v2M17 7l1.5-1.5M5.5 18.5L7 17M17 17l1.5 1.5M5.5 5.5L7 7",
    sair: "M15 4h4v16h-4M10 8l-4 4 4 4M6 12h11",
    instalar: "M12 3v12M7 10l5 5 5-5M5 21h14",
    cliente: "M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21c0-4 4-6 8-6s8 2 8 6",
    conectar: "M9 15l6-6M10 6l1-1a4 4 0 0 1 6 6l-1 1M14 18l-1 1a4 4 0 0 1-6-6l1-1",
    conversa: "M4 5h16v11H9l-5 4zM8 9h8M8 12h5"
  };
  function icone(nome) {
    const NS = "http://www.w3.org/2000/svg", s = document.createElementNS(NS, "svg"), p = document.createElementNS(NS, "path");
    s.setAttribute("viewBox", "0 0 24 24");
    s.setAttribute("class", "ico");
    s.setAttribute("aria-hidden", "true");
    p.setAttribute("d", ICONES[nome] || "");
    s.append(p);
    return s;
  }
  var BAIXO = [["#/painel", "Painel", "painel"], ["#/casos", "Casos", "casos"], ["#/agenda", "Agenda", "agenda"], ["#/clientes", "Clientes", "clientes"]];
  function folha(titulo, opcoes) {
    const dlg = h("dialog", { class: "folha", "aria-label": titulo });
    const fechar = () => dlg.close();
    const linha = (o) => [icone(o.ic), h("div", {}, h("b", {}, o.t), o.s ? h("span", { class: "s" }, o.s) : null)];
    dlg.append(h(
      "div",
      { class: "opcoes" },
      h("h2", {}, titulo),
      opcoes.filter(Boolean).map((o) => o.href ? h("a", { class: "opcao", href: o.href, onclick: fechar }, linha(o)) : h("button", { class: "opcao", type: "button", onclick: () => {
        fechar();
        o.fn();
      } }, linha(o))),
      h("button", { class: "bt linha", type: "button", onclick: fechar }, "Fechar")
    ));
    dlg.addEventListener("click", (e) => {
      if (e.target === dlg) fechar();
    });
    dlg.addEventListener("close", () => dlg.remove());
    document.body.append(dlg);
    dlg.showModal();
  }
  function menuMais() {
    folha("Mais", [
      { ic: "conversa", t: "Conversas" + (contaMenu("#/conversas") ? ` (${contaMenu("#/conversas")} novas)` : ""), s: "WhatsApp dos clientes: ler, ver documentos e responder", href: "#/conversas" },
      { ic: "radar", t: "Radar jur\xEDdico" + (contaMenu("#/radar") ? ` (${contaMenu("#/radar")} novas)` : ""), s: "Novidades, capta\xE7\xE3o e clientes que se encaixam", href: "#/radar" },
      { ic: "papel", t: TM.rotuloMais(), s: "Pe\xE7as do Drive e ajustes sugeridos pelo radar", href: "#/modelos" },
      { ic: "papel", t: "Publica\xE7\xF5es", s: "Cole a intima\xE7\xE3o e o prazo sai pronto", href: "#/publicacoes" },
      { ic: "dinheiro", t: "Dashboard de honor\xE1rios", s: "Recebido, a receber, atrasados e divis\xE3o entre os s\xF3cios", href: "honorarios.html" },
      { ic: "engrenagem", t: "Configura\xE7\xE3o", s: "S\xF3cios, regras e integra\xE7\xF5es", href: "#/config" },
      pedidoInstalar ? { ic: "instalar", t: "Instalar app", fn: instalar } : null,
      { ic: "sair", t: "Sair", fn: () => sairAgora() }
    ]);
  }
  function escolherCaso(titulo, depois) {
    const ativos = E.dados.casos.filter((k) => k.status === "ativo");
    if (!ativos.length) return aviso("Cadastre um caso primeiro.", true);
    formulario(
      titulo,
      [{ k: "caso", l: "Caso", t: "select", req: true, largo: true, op: ordemEscritorio(ativos, (k) => cliente(k.cliente_id)?.nome || "").map((k) => [k.id, `${cliente(k.cliente_id)?.nome || ""} \xB7 ${k.tipo || k.area}`]) }],
      {},
      async (o) => {
        setTimeout(() => depois(o.caso), 0);
      },
      { botao: "Continuar" }
    );
  }
  function acaoRapida() {
    folha("O que voc\xEA quer fazer?", [
      { ic: "casos", t: "Novo caso", s: "Cliente novo ou que j\xE1 existe", fn: () => novoCaso() },
      { ic: "cliente", t: "Novo cliente", fn: () => editarCliente() },
      { ic: "prazo", t: "Novo prazo ou per\xEDcia", s: "Conta os dias \xFAteis sozinho", fn: () => escolherCaso("Prazo de qual caso?", (id) => novoPrazo(id)) },
      { ic: "papel", t: "Ler publica\xE7\xE3o", s: "Cole o texto da intima\xE7\xE3o", href: "#/publicacoes" },
      { ic: "busca", t: "Buscar", s: "Cliente, CPF, processo ou telefone", fn: buscaGlobal }
    ]);
  }
  function buscaGlobal() {
    if (!E.dados || document.querySelector("dialog.busca")) return;
    const res = h("div", { class: "res" });
    const inp = h("input", { type: "search", placeholder: "Cliente, CPF, processo, telefone...", "aria-label": "Buscar em tudo", autocomplete: "off" });
    const dlg = h("dialog", { class: "busca", "aria-label": "Buscar" }, h("div", { class: "campo-busca" }, icone("busca"), inp), res);
    const item = (href, tipo, titulo, sub) => h("a", { href, onclick: () => dlg.close() }, h("span", { class: "tipo" }, tipo), h("div", { class: "cresce" }, h("b", {}, titulo), sub ? h("div", { class: "s" }, sub) : null));
    const desenha = () => {
      const t = inp.value.trim(), d = E.dados;
      if (t.length < 2) return res.replaceChildren(h("p", { class: "vazio" }, "Digite o nome, parte do CPF, do telefone ou do processo."));
      const cl = d.clientes.filter((c) => combina(t, c.nome, c.telefone, c.cpf, c.email, c.cidade)).slice(0, 6).map((c) => item("#/cliente/" + c.id, "Cliente", c.nome, [c.telefone, c.cpf ? mascararCPF(c.cpf) : null].filter(Boolean).join(" \xB7 ")));
      const ks = d.casos.filter((k) => {
        const c = cliente(k.cliente_id);
        return combina(t, c?.nome, k.tipo, k.numero_processo, k.protocolo_inss, k.proximo_passo);
      }).slice(0, 8).map((k) => item("#/caso/" + k.id, "Caso", cliente(k.cliente_id)?.nome || "", [k.tipo, nomeFase(k.trilha, k.fase), k.numero_processo].filter(Boolean).join(" \xB7 ")));
      res.replaceChildren(...cl.length || ks.length ? [...cl, ...ks] : [h("p", { class: "vazio" }, "Nada encontrado.")]);
    };
    inp.addEventListener("input", desenha);
    inp.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        const a = res.querySelector("a");
        if (a) {
          e.preventDefault();
          dlg.close();
          location.hash = a.getAttribute("href");
        }
      }
    });
    dlg.addEventListener("click", (e) => {
      if (e.target === dlg) dlg.close();
    });
    dlg.addEventListener("close", () => dlg.remove());
    document.body.append(dlg);
    dlg.showModal();
    desenha();
    inp.focus();
  }
  window.addEventListener("keydown", (e) => {
    if (!E.dados || document.querySelector("dialog[open]")) return;
    const digitando = /^(input|textarea|select)$/i.test(document.activeElement?.tagName || "");
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k" || e.key === "/" && !digitando) {
      e.preventDefault();
      buscaGlobal();
    }
  });
  async function mudarFase(k, nova) {
    const hoje = hojeISO(), antes = k.fase, feitos = [];
    if (!nova || nova === antes) return feitos;
    const passo = passoDaFase(nova, hoje), manual = !podeTrocarPasso(k) ? k.proximo_passo : null;
    await alterar("casos", k.id, { fase: nova, fase_desde: hoje, status: ["encerrado", "desistencia"].includes(nova) ? "encerrado" : "ativo", ...passo || {} });
    await inserir("andamentos", { caso_id: k.id, tipo: "fase", texto: `Fase: ${nomeFase(k.trilha, antes)} \u2192 ${nomeFase(k.trilha, nova)}.` + (manual && passo ? ` Passo anterior: ${manual}${k.proximo_passo_data ? " (at\xE9 " + dataBR(k.proximo_passo_data) + ")" : ""}.` : "") });
    if (passo) feitos.push(`pr\xF3ximo passo "${passo.proximo_passo}" at\xE9 ${dataBR(passo.proximo_passo_data)}`);
    if (["analise", "contrato", "documentos", "pronto"].includes(nova) && !E.dados.documentos.some((x) => x.caso_id === k.id) && DOCUMENTOS[k.tipo]) {
      await inserirVarios("documentos", DOCUMENTOS[k.tipo].map((nome, i) => ({ caso_id: k.id, nome, recebido: false, ordem: i })));
      feitos.push("lista de documentos criada");
    }
    return feitos;
  }
  function quadro(rows, falhas) {
    const hoje = hojeISO(), toque = matchMedia("(pointer: coarse)").matches;
    const base = ["analise", "documentos", "pronto", "protocolado", "exigencia", "pericia", "decisao", "deferido"];
    const presentes = new Set(rows.map((k) => k.fase));
    const cols = [...new Map(Object.values(TRILHAS).flatMap((t) => t.fases)).entries()].filter(([v]) => presentes.has(v) || base.includes(v));
    return h("div", { class: "quadro" }, cols.map(([v, l]) => {
      const cards = rows.filter((k) => k.fase === v);
      const col = h(
        "section",
        {
          class: "coluna",
          "aria-label": l,
          "data-fase": v,
          ondragover: (e) => {
            e.preventDefault();
            col.classList.add("alvo");
          },
          ondragleave: () => col.classList.remove("alvo"),
          ondrop: async (e) => {
            e.preventDefault();
            col.classList.remove("alvo");
            const k = caso(e.dataTransfer.getData("text/plain"));
            if (!k || k.fase === v) return;
            const feitos = await tenta(() => mudarFase(k, v));
            aviso(`${cliente(k.cliente_id)?.nome || "Caso"} foi para ${l}` + (feitos && feitos.length ? ". " + feitos[0].replace(/^./, (c) => c.toUpperCase()) : "."));
            await recarregar();
            pCasos();
          }
        },
        h("header", {}, h("span", {}, l), h("span", { class: "q" }, String(cards.length))),
        h("div", { class: "cards" }, cards.length ? cards.map((k) => {
          const n = falhas.filter((f) => f.caso_id === k.id).length, cli = cliente(k.cliente_id);
          const docs = E.dados.documentos.filter((x) => x.caso_id === k.id), rec = docs.filter((x) => x.recebido).length;
          const dias = k.fase_desde ? diasEntre(k.fase_desde, hoje) : null;
          let progresso = null;
          if (docs.length) {
            const b = h("span", { class: "barra" });
            b.style.width = Math.round(rec / docs.length * 100) + "%";
            progresso = h("div", { class: "barras mini", title: `Documentos: ${rec} de ${docs.length}` }, h("span", { class: "s" }, `Documentos ${rec}/${docs.length}`), h("span", { class: "trilho" }, b));
          }
          return h(
            "article",
            {
              class: "card" + (n ? " urg" : pesoOrdem(k) === 0 ? " ok" : "") + (k.status === "encerrado" ? " apagada" : ""),
              draggable: toque ? null : "true",
              tabindex: 0,
              "data-id": k.id,
              ondragstart: (e) => {
                e.dataTransfer.setData("text/plain", k.id);
                e.currentTarget.classList.add("arrastando");
              },
              ondragend: (e) => e.currentTarget.classList.remove("arrastando"),
              onclick: () => ir("#/caso/" + k.id),
              onkeydown: (e) => e.key === "Enter" && ir("#/caso/" + k.id)
            },
            h("span", { class: "t" }, cli?.nome || ""),
            h("span", { class: "s" }, [k.tipo || k.area, k.carteira === "parceria" ? "Parceria" : null].filter(Boolean).join(" \xB7 ")),
            k.proximo_passo ? h("span", { class: "s" }, (k.proximo_passo_data ? dataCurta(k.proximo_passo_data) + " \xB7 " : "") + k.proximo_passo) : null,
            progresso,
            h(
              "div",
              { class: "pe" },
              h("span", { class: "s" }, dias == null ? "" : dias === 0 ? "Entrou hoje" : `${dias} dia${dias === 1 ? "" : "s"} nesta fase`),
              h(
                "span",
                { class: "acoes" },
                n ? h("span", { class: "selo urgente", title: "Pontos de aten\xE7\xE3o" }, String(n)) : null,
                k.responsavel ? h("span", { class: "av", title: nomeMembro(k.responsavel) }, iniciais(nomeMembro(k.responsavel))) : h("span", { class: "av vazio", title: "Sem respons\xE1vel" }, "?")
              )
            )
          );
        }) : h("p", { class: "vazio" }, toque ? "Nenhum caso" : "Arraste um caso para c\xE1"))
      );
      return col;
    }));
  }
  function secaoConexoes(integ) {
    const EV = [["casos", "Casos"], ["prazos", "Prazos"], ["andamentos", "Andamentos"], ["honorarios", "Honor\xE1rios"], ["clientes", "Clientes (sem CPF e senha)"], ["documentos", "Documentos"]];
    const log = h("ul", { class: "lista" }, h("li", { class: "s" }, "Carregando..."));
    listarEventos(8).then((ev) => log.replaceChildren(...ev.length ? ev.map((x) => h("li", {}, h("span", { class: "data" }, new Date(x.em).toLocaleString("pt-BR", { day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit" })), h("span", { class: "cresce s" }, `${x.tabela} \xB7 ${String(x.acao).toLowerCase()}`))) : [h("li", { class: "s" }, "Nenhum evento ainda.")])).catch((e) => log.replaceChildren(h("li", { class: "s" }, e.message)));
    const form = (x) => formulario(x ? "Conex\xE3o: " + x.nome : "Conectar um sistema", [
      { k: "nome", l: "Nome", req: true, ph: "n8n do escrit\xF3rio, Sistema jur\xEDdico..." },
      { k: "url", l: "Endere\xE7o que recebe os avisos (webhook, come\xE7a com https://)", t: "url", req: true, largo: true, max: 500 },
      { k: "segredo", l: "Senha de confer\xEAncia (opcional)", largo: true, ajuda: "Vai no cabe\xE7alho X-Painel-Segredo, para o outro sistema saber que o aviso veio do painel." },
      ...EV.map(([v, l]) => ({ k: "ev_" + v, l: "Avisar mudan\xE7as em " + l, t: "check" })),
      { k: "ativo", l: "Conex\xE3o ligada", t: "check" }
    ], x ? { ...x, ...Object.fromEntries(EV.map(([v]) => ["ev_" + v, x.eventos.includes(v)])) } : { ativo: true, ...Object.fromEntries(EV.map(([v]) => ["ev_" + v, v !== "clientes"])) }, async (o) => {
      if (!/^https:\/\/\S+$/.test(o.url)) throw new Error("O endere\xE7o precisa come\xE7ar com https://");
      const reg = { nome: o.nome, url: o.url, segredo: o.segredo || null, ativo: o.ativo, eventos: EV.map(([v]) => v).filter((v) => o["ev_" + v]) };
      if (!reg.eventos.length) throw new Error("Marque pelo menos um tipo de mudan\xE7a.");
      if (x) await alterar("integracoes", x.id, reg);
      else await inserir("integracoes", reg);
      await recarregar();
      pConfig();
      aviso("Conex\xE3o salva. Use Testar para conferir.");
    });
    return h(
      "div",
      { class: "bloco", id: "conexoes" },
      h("h3", { class: "bloco-tit" }, "Conex\xF5es"),
      h("p", { class: "s" }, "Cole o endere\xE7o do n8n, Make, Zapier ou do sistema jur\xEDdico. A cada mudan\xE7a, o painel avisa esse sistema na hora, sem CPF e sem senha. Sistema externo n\xE3o ganha login no painel, porque todo login liberado tem acesso total. Para um sistema mandar dados para o painel, \xE9 preciso uma integra\xE7\xE3o com chave pr\xF3pria."),
      integ.length ? h("ul", { class: "lista" }, integ.map((x) => h(
        "li",
        {},
        icone("conectar"),
        h("div", { class: "cresce" }, h("span", { class: "t" }, x.nome), h("div", { class: "s" }, x.url.replace(/^https:\/\/([^/]+).*/, "$1") + " \xB7 " + x.eventos.join(", "))),
        h("span", { class: "selo " + (x.ativo ? "ok" : "cinza") }, x.ativo ? "Ligada" : "Pausada"),
        h("button", { class: "bt linha pq", type: "button", onclick: async () => {
          await tenta(() => testarIntegracao(x.id), "Teste enviado. Confira no outro sistema.");
          pConfig();
        } }, "Testar"),
        h("button", { class: "bt linha pq", type: "button", onclick: () => form(x) }, "Mudar"),
        h("button", { class: "bt perigo pq", type: "button", onclick: async () => {
          if (await confirma(`Apagar a conex\xE3o "${x.nome}"?`)) {
            await tenta(() => apagar("integracoes", x.id), "Conex\xE3o apagada.");
            await recarregar();
            pConfig();
          }
        } }, "Apagar")
      ))) : null,
      h("div", { class: "acoes bloco" }, h("button", { class: "bt ouro", type: "button", onclick: () => form(null) }, "Conectar um sistema")),
      h("h3", { class: "bloco-tit" }, "\xDAltimos avisos enviados"),
      log
    );
  }
  function pNaoAchei() {
    moldura("", cabecalho("Ops", "N\xE3o encontrei", "O registro pode ter sido apagado.", h("a", { class: "bt ouro", href: "#/painel" }, "Voltar ao painel")));
  }
  var TM = telaModelos({ h, moldura, cabecalho, formulario, confirma, tenta, aviso, recarregar, rotear: () => rotear(), E, D: dados_exports, R: regras_exports, RD: radar_exports, LINK_EXT, nomeMembro, pNaoAchei });
  var TA = telaArquivos({ h, formulario, confirma, tenta, aviso, recarregar, rotear: () => rotear(), E, D: dados_exports, R: regras_exports, nomeMembro });
  function rotear() {
    if (!E.dados) return;
    const p = (location.hash || "").replace(/^#\/?/, "").split("/");
    E.ultimaAtividade = Date.now();
    switch (p[0]) {
      case "casos":
        return pCasos();
      case "caso":
        return pCaso(p[1], p[2]);
      case "clientes":
        return pClientes();
      case "cliente":
        return pCliente(p[1], p[2]);
      case "agenda":
        return pAgenda();
      case "radar":
        return pRadar(p[1]);
      case "modelos":
        return TM.pModelos();
      case "conversas":
        return pConversas();
      case "conversa":
        return pConversa(p[1]);
      case "honorarios":
        location.href = "honorarios.html";
        return;
      // honorários ficam no dashboard próprio
      case "publicacoes":
        return pPublicacoes();
      case "config":
        return pConfig();
      default:
        return pPainel();
    }
  }
  async function iniciarSessao() {
    raiz().replaceChildren(h("p", { class: "carregando" }, "Carregando o escrit\xF3rio..."));
    try {
      await recarregar();
    } catch (e) {
      return entrada(e.message);
    }
    if (!E.membro || !E.membro.ativo) return aguardando();
    if (!/^#\//.test(location.hash)) history.replaceState(null, "", location.pathname + "#/painel");
    rotear();
  }
  window.addEventListener("hashchange", () => {
    document.querySelectorAll("dialog[open]").forEach((x) => x.close());
    document.querySelectorAll(".aviso").forEach((x) => {
      if (Date.now() - Number(x.dataset.em || 0) > 1500) x.remove();
    });
    if (!/^#\/radar/.test(location.hash)) E.radarNaVisita = false;
    rotear();
  });
  async function atualizarSeParado(minMs) {
    if (!E.dados || document.visibilityState !== "visible" || Date.now() - (E.carregadoEm || 0) < minMs) return;
    if (document.querySelector("dialog[open]") || /^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement?.tagName || "") || /^#\/(publicacoes|conversa\/)/.test(location.hash) || [...document.querySelectorAll("textarea")].some((x) => x.value.trim())) return;
    const y = scrollY;
    try {
      await recarregar();
      rotear();
      scrollTo(0, y);
    } catch {
    }
  }
  document.addEventListener("visibilitychange", () => atualizarSeParado(6e4));
  setInterval(() => atualizarSeParado(5 * 6e4), 6e4);
  for (const ev of ["click", "keydown", "touchstart"]) window.addEventListener(ev, () => E.ultimaAtividade = Date.now(), { passive: true });
  setInterval(async () => {
    if (!E.dados) return;
    const lim = (E.dados.config.sair_apos_min || 60) * 6e4;
    if (Date.now() - E.ultimaAtividade > lim) sairAgora("Voc\xEA saiu sozinho depois de um tempo sem uso. Entre de novo.");
  }, 3e4);
  aoMudarSessao((ev) => {
    if (ev === "PASSWORD_RECOVERY") novaSenha();
    if (ev === "SIGNED_OUT" && E.dados) {
      E.dados = null;
      entrada();
    }
  });
  (async () => {
    try {
      E.eu = await sessaoAtual();
    } catch {
      E.eu = null;
    }
    if (E.eu) iniciarSessao();
    else entrada();
  })();
  window.addEventListener("unhandledrejection", (ev) => {
    if (ev.reason && ev.reason.avisado) {
      ev.preventDefault();
      if (E.dados && !document.querySelector("dialog[open]")) rotear();
    }
  });
})();
