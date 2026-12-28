// ---------- Edite aqui ----------
// Deixe "" no que ainda não tiver: o site avisa em vez de abrir um link quebrado.
const LINKS = {
  linkedin: "",
  github: "https://github.com/paulapaddua",
  instagram: "",
  curriculo: "assets/curriculo-paula-padua.pdf",
  email: "", // recebe as mensagens do formulário; fica visível no código do site
};

const FORMACAO = [
  {
    titulo: {
      pt: "Pós-graduação em Gestão de Políticas Públicas Educacionais e Transformação Digital",
      en: "Postgraduate Program in Educational Public Policy Management and Digital Transformation",
    },
    detalhe: { pt: "Especialização | Em andamento", en: "Specialization | In progress" },
  },
  {
    titulo: {
      pt: "Pós-graduação em Engenharia de Software com Ênfase em Testes e Qualidade de Software",
      en: "Postgraduate Program in Software Engineering with Emphasis on Software Testing and Quality",
    },
    detalhe: { pt: "Especialização | Concluída", en: "Specialization | Completed" },
  },
  {
    titulo: { pt: "Bacharelado em Sistemas de Informação", en: "Bachelor's Degree in Information Systems" },
    detalhe: {
      pt: "Universidade Federal de Alagoas (UFAL) | Concluído em 2025",
      en: "Federal University of Alagoas (UFAL) | Completed in 2025",
    },
  },
];

const EXPERIENCIAS = [
  {
    titulo: { pt: "Inmetrics", en: "Inmetrics" },
    detalhe: {
      pt: "Técnica de Qualidade de Software (QA) | Atual",
      en: "Software Quality Technician (QA) | Current",
    },
    descricao: {
      pt: "Atuação em projetos de tecnologia para a TIM, com foco em testes e validação de agentes de Inteligência Artificial.",
      en: "Working on technology projects for TIM, focused on testing and validating Artificial Intelligence agents.",
    },
    itens: {
      pt: [
        "Execução de testes funcionais em agentes de IA",
        "Validação de fluxos conversacionais e regras de negócio",
        "Análise de respostas e comportamentos dos agentes",
        "Identificação, registro e acompanhamento de bugs",
        "Elaboração e execução de cenários de testes",
        "Validação de funcionalidades e identificação de inconsistências",
        "Colaboração com equipes de desenvolvimento e qualidade",
      ],
      en: [
        "Functional testing of AI agents",
        "Validation of conversational flows and business rules",
        "Analysis of agents' responses and behavior",
        "Bug identification, logging and tracking",
        "Test scenario design and execution",
        "Feature validation and identification of inconsistencies",
        "Collaboration with development and quality teams",
      ],
    },
  },
  {
    titulo: {
      pt: "NEES – Núcleo de Excelência em Tecnologias Sociais",
      en: "NEES – Center of Excellence in Social Technologies",
    },
    detalhe: {
      pt: "Projeto Avaliação e Evidências do PNLD | 1 ano e 8 meses",
      en: "PNLD Assessment and Evidence Project | 1 year and 8 months",
    },
    descricao: {
      pt: "Atuação em atividades relacionadas à qualidade de software e desenvolvimento de soluções digitais para o contexto educacional.",
      en: "Worked on software quality and the development of digital solutions for education.",
    },
    itens: {
      pt: [
        "Análise e validação de requisitos funcionais",
        "Execução de testes funcionais e validação de funcionalidades",
        "Identificação, documentação e acompanhamento de defeitos",
        "Análise de componentes e interfaces desenvolvidos em React",
        "Verificação de usabilidade, estabilidade e comportamento das aplicações",
        "Colaboração com equipes de desenvolvimento na identificação e resolução de problemas",
        "Apoio à melhoria contínua da qualidade das soluções do projeto",
      ],
      en: [
        "Functional requirements analysis and validation",
        "Functional testing and feature validation",
        "Defect identification, documentation and tracking",
        "Analysis of components and interfaces built with React",
        "Verification of application usability, stability and behavior",
        "Collaboration with development teams to identify and solve problems",
        "Support for continuous quality improvement of the project's solutions",
      ],
    },
  },
];

const ESPECIALIDADES = [
  {
    titulo: { pt: "Qualidade de Software (QA)", en: "Software Quality (QA)" },
    itens: {
      pt: [
        "Planejamento e execução de testes funcionais",
        "Elaboração e validação de cenários de teste",
        "Análise e interpretação de requisitos funcionais",
        "Identificação, documentação e acompanhamento de bugs",
        "Testes exploratórios e regressivos",
        "Validação de regras de negócio",
        "Análise de comportamento e estabilidade de aplicações",
        "Garantia da qualidade e experiência do usuário",
      ],
      en: [
        "Functional test planning and execution",
        "Test scenario design and validation",
        "Functional requirements analysis",
        "Bug identification, documentation and tracking",
        "Exploratory and regression testing",
        "Business rule validation",
        "Application behavior and stability analysis",
        "Quality assurance and user experience",
      ],
    },
  },
  {
    titulo: { pt: "Testes de Inteligência Artificial", en: "Artificial Intelligence Testing" },
    itens: {
      pt: [
        "Testes e validação de agentes de Inteligência Artificial",
        "Avaliação de respostas e comportamentos de agentes conversacionais",
        "Validação de fluxos de atendimento automatizados",
        "Identificação de inconsistências e falhas em respostas geradas por IA",
        "Análise de cenários e regras de negócio aplicadas à automação",
      ],
      en: [
        "Testing and validation of AI agents",
        "Evaluation of conversational agents' responses and behavior",
        "Validation of automated customer service flows",
        "Identification of inconsistencies and errors in AI-generated responses",
        "Analysis of scenarios and business rules applied to automation",
      ],
    },
  },
  {
    titulo: { pt: "Desenvolvimento de Software", en: "Software Development" },
    itens: {
      pt: [
        "Desenvolvimento Front-end com React",
        "Conhecimentos em JavaScript, HTML e CSS",
        "Integração e consumo de APIs REST",
        "Conhecimento em arquitetura e componentes de aplicações web",
        "Análise de interfaces, usabilidade e responsividade",
      ],
      en: [
        "Front-end development with React",
        "Knowledge of JavaScript, HTML and CSS",
        "REST API integration and consumption",
        "Knowledge of web application architecture and components",
        "Interface, usability and responsiveness analysis",
      ],
    },
  },
  {
    titulo: { pt: "Metodologias e Ferramentas", en: "Methodologies and Tools" },
    itens: {
      pt: [
        "Metodologias ágeis (Scrum)",
        "Gestão e acompanhamento de demandas",
        "Git e controle de versão",
        "Azure DevOps",
        "Postman e validação de APIs",
        "Documentação técnica e registro de evidências de testes",
      ],
      en: [
        "Agile methodologies (Scrum)",
        "Work item management and tracking",
        "Git and version control",
        "Azure DevOps",
        "Postman and API validation",
        "Technical documentation and test evidence records",
      ],
    },
  },
];

// Enquanto a lista estiver vazia, o bloco "Projetos" não aparece no site.
// tecnologias aceita: "html", "css", "js". Modelo de item:
// {
//   titulo: { pt: "Nome do projeto", en: "Project name" },
//   descricao: { pt: "O que ele faz", en: "What it does" },
//   imagem: "assets/img/projeto-futebol.jpg",
//   tecnologias: ["html", "css", "js"],
//   github: "https://github.com/...",
// },
const PROJETOS = [];

const INGLES = {
  cargo: "Software Quality (QA)",
  bio: "I work with software quality and Artificial Intelligence testing. I validate business rules, conversational agents and APIs, and use my front-end background with React to look after the user experience.",
  baixar: "Download résumé",
  navSobre: "About me",
  navEspecialidades: "Expertise",
  projetos: "Projects",
  navCurriculo: "Résumé",
  navContato: "Contact me",
  ajustes: "Settings",
  mudarIdioma: "Switch to Portuguese",
  tema: "Toggle light theme",
  habilidades: "Knowledge/Skills",
  formacao: "Education",
  experiencia: "Work Experience",
  competencias: "Skills and Competencies",
  funcionais: "Functional testing",
  exploratorios: "Exploratory testing",
  regressivos: "Regression testing",
  testesIa: "AI testing",
  apis: "REST APIs",
  agil: "Agile Management",
  comunicacao: "Communication",
  proatividade: "Proactivity",
  envie: "Send me an e-mail",
  nome: "Name",
  titulo: "Subject",
  mensagem: "Message",
  enviar: "Send",
  phNome: "Enter your name...",
  phTitulo: "Enter the subject...",
  phEmail: "Enter your e-mail...",
};
// ---------------------------------

const $ = (seletor) => document.querySelector(seletor);
const $$ = (seletor) => [...document.querySelectorAll(seletor)];
const menu = $("#menu");
const abas = [...menu.children];
const secoes = $$("main > section");

let idioma = "pt";
const t = (pt, en) => (idioma === "en" ? en : pt);

// O navegador pode bloquear o localStorage; o site funciona sem ele.
function ler(chave) {
  try { return localStorage.getItem(chave); } catch { return null; }
}
function salvar(chave, valor) {
  try { localStorage.setItem(chave, valor); } catch {}
}

let relogioAviso;
function avisar(texto) {
  $("#aviso").textContent = texto;
  clearTimeout(relogioAviso);
  relogioAviso = setTimeout(() => ($("#aviso").textContent = ""), 4000);
}

function configurarLink(link, url) {
  if (url) {
    link.href = url;
    link.target = "_blank";
    link.rel = "noopener";
    return;
  }
  link.addEventListener("click", (evento) => {
    evento.preventDefault();
    avisar(t("Este link estará disponível em breve.", "This link will be available soon."));
  });
}

// Onde o Figma guarda, em miniatura, o conteúdo das outras telas: [x, y, escala].
// ESTACIONADO[tela aberta][conteúdo], relativo ao canto do conteúdo aberto.
// As telas seguintes esperam junto à engrenagem; as anteriores, abaixo do perfil.
const ESTACIONADO = [
  [null, [719, -37, 0.175], [704, -34, 0.198], [797, 0, 0.205]],
  [[-255, 578, 0.327], null, [713, -34, 0.206], [803, 2, 0.168]],
  [[-268, 633, 0.18], [-280, 601, 0.226], null, [788, 0, 0.233]],
  [[-262, 661, 0.18], [-78, 554, 0.114], [-98, 597, 0.136], null],
];
const semMovimento = matchMedia("(prefers-reduced-motion: reduce)");
const telaLarga = matchMedia("(min-width: 1301px)");
let animacoes = [];

function encerrarAnimacoes() {
  animacoes.forEach((animacao) => animacao.cancel());
  animacoes = [];
  secoes.forEach((secao) => secao.classList.remove("saindo"));
}

function animar(elemento, quadros) {
  const easing = getComputedStyle(document.documentElement).getPropertyValue("--suave").trim() || "ease-out";
  const animacao = elemento.animate(quadros, { duration: 383, easing });
  animacoes.push(animacao);
  return animacao;
}

function miniatura(aberta, conteudo) {
  let [x, y, escala] = ESTACIONADO[aberta][conteudo];
  // No layout em coluna, as miniaturas ficam nos cantos acima do conteúdo
  if (!telaLarga.matches) [x, y, escala] = [conteudo > aberta ? $("main").clientWidth * 0.8 : 0, -60, 0.2];
  return { transform: `translate(${x}px, ${y}px) scale(${escala})`, opacity: 0 };
}

function animarTroca(anterior, atual) {
  const normal = { transform: "none", opacity: 1 };
  const saindo = secoes[anterior];
  saindo.style.top = secoes[atual].offsetTop + "px";
  saindo.hidden = false;
  saindo.classList.add("saindo");
  animar(secoes[atual], [miniatura(anterior, atual), normal]);
  animar(saindo, [normal, miniatura(atual, anterior)]).onfinish = () => {
    saindo.hidden = true;
    saindo.classList.remove("saindo");
  };
}

// Como no Figma, a aba atual vai para o início e as outras seguem em ordem circular.
function mostrarSecao(focar) {
  const atual = Math.max(0, secoes.findIndex((s) => "#" + s.id === location.hash));
  const anterior = secoes.findIndex((s) => s.id === document.body.dataset.secao);
  const mover = focar && anterior !== atual && !semMovimento.matches;
  const antes = abas.map((aba) => [aba.getBoundingClientRect(), getComputedStyle(aba).borderColor]);
  encerrarAnimacoes();
  secoes.forEach((secao, i) => (secao.hidden = i !== atual));
  abas.forEach((aba, i) => aba.toggleAttribute("aria-current", i === atual));
  abas[atual].setAttribute("aria-current", "page");
  menu.append(...abas.slice(atual), ...abas.slice(0, atual));
  document.body.dataset.secao = secoes[atual].id;
  if (mover) {
    animarTroca(anterior, atual);
    abas.forEach((aba, i) => {
      const [de, borderColor] = antes[i];
      const para = aba.getBoundingClientRect();
      animar(aba, [
        { transform: `translate(${de.x - para.x}px, ${de.y - para.y}px)`, borderColor },
        { transform: "none", borderColor: getComputedStyle(aba).borderColor },
      ]);
    });
  }
  if (focar) secoes[atual].focus({ preventScroll: true });
}

function criarElemento(tag, texto) {
  const elemento = document.createElement(tag);
  elemento.textContent = texto;
  return elemento;
}

// Usado na formação, nas experiências e nas especialidades; só o título é obrigatório
function criarBloco({ titulo, detalhe, descricao, itens }) {
  const bloco = document.createElement("li");
  bloco.append(criarElemento("h3", titulo[idioma]));
  if (detalhe) bloco.append(criarElemento("p", detalhe[idioma]));
  if (descricao) bloco.append(criarElemento("p", descricao[idioma]));
  if (itens) {
    const lista = document.createElement("ul");
    lista.append(...itens[idioma].map((texto) => criarElemento("li", texto)));
    bloco.append(lista);
  }
  return bloco;
}

// Decorativo: apresenta cada especialidade como um caso de teste aprovado
function criarEspecialidade(especialidade, indice) {
  const bloco = criarBloco(especialidade);
  const caso = document.createElement("div");
  caso.className = "caso";
  caso.setAttribute("aria-hidden", "true");
  caso.append(
    criarElemento("span", t("CT-", "TC-") + String(indice + 1).padStart(2, "0")),
    criarElemento("span", t("✓ Aprovado", "✓ Passed"))
  );
  bloco.prepend(caso);
  return bloco;
}

function criarCartao(projeto) {
  const item = document.createElement("li");
  item.className = "cartao";
  item.style.setProperty("--imagem", `url("${projeto.imagem}")`);

  const texto = document.createElement("div");
  texto.className = "cartao-texto";
  const titulo = document.createElement("h3");
  titulo.textContent = projeto.titulo[idioma];
  const descricao = document.createElement("p");
  descricao.textContent = projeto.descricao[idioma];
  texto.append(titulo, descricao);

  const rodape = document.createElement("div");
  rodape.className = "cartao-rodape";
  for (const tecnologia of projeto.tecnologias) {
    const icone = new Image();
    icone.src = `assets/icons/card-${tecnologia}.svg`;
    icone.alt = tecnologia.toUpperCase();
    rodape.append(icone);
  }
  const link = document.createElement("a");
  link.href = "#especialidades";
  const github = new Image();
  github.src = "assets/icons/card-github.svg";
  github.alt = t("Ver no GitHub: ", "View on GitHub: ") + projeto.titulo[idioma];
  link.append(github);
  configurarLink(link, projeto.github);
  rodape.append(link);

  item.append(texto, rodape);
  return item;
}

// O texto em português vem do próprio HTML.
const traduziveis = [
  ["data-i18n", (el) => el.textContent, (el, v) => (el.textContent = v)],
  ["data-i18n-label", (el) => el.ariaLabel, (el, v) => (el.ariaLabel = v)],
  ["data-i18n-placeholder", (el) => el.placeholder, (el, v) => (el.placeholder = v)],
].flatMap(([atributo, obter, definir]) =>
  $$(`[${atributo}]`).map((el) => ({ chave: el.getAttribute(atributo), pt: obter(el), definir: (v) => definir(el, v) }))
);

function aplicarIdioma(novo) {
  idioma = novo;
  document.documentElement.lang = t("pt-BR", "en");
  document.title = "Paula Pádua | " + t("Técnica de Qualidade (QA)", INGLES.cargo);
  for (const { chave, pt, definir } of traduziveis) definir(t(pt, INGLES[chave] ?? pt));
  $("#idioma").textContent = t("En", "Pt");
  $("#lista-especialidades").replaceChildren(...ESPECIALIDADES.map(criarEspecialidade));
  $("#lista-formacao").replaceChildren(...FORMACAO.map(criarBloco));
  $("#lista-experiencias").replaceChildren(...EXPERIENCIAS.map(criarBloco));
  $("#bloco-projetos").hidden = !PROJETOS.length;
  $("#lista-projetos").replaceChildren(...PROJETOS.map(criarCartao));
}

$$("[data-link]").forEach((link) => configurarLink(link, LINKS[link.dataset.link]));

$("#abrir-ajustes").addEventListener("click", (evento) => {
  const botao = evento.currentTarget;
  botao.setAttribute("aria-expanded", botao.getAttribute("aria-expanded") !== "true");
});
$("#idioma").addEventListener("click", () => {
  aplicarIdioma(t("en", "pt"));
  salvar("idioma", idioma);
});
$("#tema").addEventListener("click", () => {
  const tema = document.documentElement.dataset.tema === "claro" ? "escuro" : "claro";
  document.documentElement.dataset.tema = tema;
  salvar("tema", tema);
});

$("#form-contato").addEventListener("submit", (evento) => {
  evento.preventDefault();
  if (!LINKS.email) {
    avisar(t("O envio de mensagens estará disponível em breve.", "Messaging will be available soon."));
    return;
  }
  const dados = new FormData(evento.target);
  const corpo = `${dados.get("mensagem")}\n\n${dados.get("nome")} (${dados.get("email")})`;
  location.href = `mailto:${LINKS.email}?subject=${encodeURIComponent(dados.get("titulo"))}&body=${encodeURIComponent(corpo)}`;
});

// Digita só uma vez: ao terminar de piscar o cursor, o título volta ao normal
$(".ola").addEventListener("animationend", (evento) => {
  if (evento.animationName === "piscar") evento.currentTarget.classList.remove("digitando");
});

window.addEventListener("hashchange", () => mostrarSecao(true));

document.documentElement.dataset.tema = ler("tema") === "claro" ? "claro" : "escuro";
aplicarIdioma(ler("idioma") === "en" ? "en" : "pt");
mostrarSecao(false);
