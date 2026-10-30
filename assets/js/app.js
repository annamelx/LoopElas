
// LOOPELAS — PROTÓTIPO FRONT-END
// Sem backend, IA real ou banco de dados.

const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => [...document.querySelectorAll(selector)];

/* BASE DE MENTORAS FICTÍCIAS */
const mentoras = [
    {
        id: 1,
        nome: "Luiza Mendes",
        area: "Programação e lógica",
        experiencia: "Desenvolvedora • João Pessoa/PB",
        interesse: "programacao",
        descricao: "Ajuda iniciantes com lógica, Python e programação.",
        temas: ["programacao", "logica", "python"],
        horarios: ["tarde", "noite"],
        etapas: ["ingresso", "graduacao"]
    },
    {
        id: 2,
        nome: "Marina Costa",
        area: "Dados e Power BI",
        experiencia: "Analista de dados • Recife/PE",
        interesse: "dados",
        descricao: "Mentoria em SQL, análise de dados e Power BI.",
        temas: ["dados", "powerbi", "sql", "excel"],
        horarios: ["noite", "fimdesemana"],
        etapas: ["graduacao", "carreira", "transicao"]
    },
    {
        id: 3,
        nome: "Camila Rocha",
        area: "Design e UX",
        experiencia: "Designer de produto • São Paulo/SP",
        interesse: "design",
        descricao: "Ajuda com UX, interfaces, Figma e portfólio.",
        temas: ["design", "ux", "figma", "portfolio"],
        horarios: ["manha", "tarde"],
        etapas: ["ingresso", "graduacao", "transicao"]
    },
    {
        id: 4,
        nome: "Beatriz Almeida",
        area: "Inteligência Artificial e Python",
        experiencia: "Engenheira de ML • Belo Horizonte/MG",
        interesse: "programacao",
        descricao: "Orienta estudos de Python, IA e machine learning.",
        temas: ["ia", "machinelearning", "python", "programacao"],
        horarios: ["noite", "fimdesemana"],
        etapas: ["ingresso", "graduacao", "carreira"]
    },
    {
        id: 5,
        nome: "Júlia Ribeiro",
        area: "Desenvolvimento web e front-end",
        experiencia: "Desenvolvedora front-end • Fortaleza/CE",
        interesse: "programacao",
        descricao: "Ajuda com HTML, CSS, JavaScript e React.",
        temas: [
            "frontend", "javascript", "html",
            "css", "react", "programacao"
        ],
        horarios: ["tarde", "noite"],
        etapas: ["ingresso", "graduacao", "transicao"]
    },
    {
        id: 6,
        nome: "Fernanda Lima",
        area: "Back-end e APIs",
        experiencia: "Engenheira de software • Curitiba/PR",
        interesse: "programacao",
        descricao: "Compartilha experiência com Java, APIs e SQL.",
        temas: ["backend", "java", "sql", "programacao"],
        horarios: ["manha", "fimdesemana"],
        etapas: ["graduacao", "carreira"]
    },
    {
        id: 7,
        nome: "Renata Souza",
        area: "Carreira e inserção profissional",
        experiencia: "Tech recruiter • Salvador/BA",
        interesse: "dados",
        descricao: "Apoia no currículo, entrevistas e estágios.",
        temas: [
            "carreira", "curriculo", "entrevista",
            "estagio", "portfolio"
        ],
        horarios: ["noite"],
        etapas: ["graduacao", "carreira", "transicao"]
    },
    {
        id: 8,
        nome: "Aline Martins",
        area: "Segurança e redes",
        experiencia: "Analista de cibersegurança • Brasília/DF",
        interesse: "programacao",
        descricao: "Mentoria sobre redes e segurança da informação.",
        temas: ["seguranca", "redes", "infraestrutura"],
        horarios: ["fimdesemana", "tarde"],
        etapas: ["graduacao", "carreira"]
    }
];

let mentoraAtual = null;
let estado = "sem";
let interesse = "programacao";

/* TEMA CLARO E ESCURO */
function atualizarTema(tema) {
    document.documentElement.dataset.theme = tema;

    try {
        localStorage.setItem("loopelas-tema", tema);
    } catch (_) {}

    $$(".theme-btn").forEach(btn => {
        btn.classList.toggle(
            "selected",
            btn.dataset.theme === tema
        );
    });

    $("#themeToggle").textContent =
        tema === "dark" ? "☀ Tema claro" : "☾ Tema escuro";
}

let temaSalvo = "dark";

try {
    temaSalvo = localStorage.getItem("loopelas-tema") || "dark";
} catch (_) {}

atualizarTema(temaSalvo);

$$("[data-theme]")
    .filter(el => el.tagName === "BUTTON")
    .forEach(btn => {
        btn.addEventListener("click", () => {
            atualizarTema(btn.dataset.theme);
        });
    });

$("#themeToggle").addEventListener("click", () => {
    atualizarTema(
        document.documentElement.dataset.theme === "dark"
            ? "light"
            : "dark"
    );
});

/* MENU DA PÁGINA INICIAL */
$("#menuBtn").addEventListener("click", () => {
    const painel = $("#menuPanel");
    painel.hidden = !painel.hidden;

    $("#menuBtn").setAttribute(
        "aria-expanded",
        String(!painel.hidden)
    );
});

$$("#menuPanel a").forEach(link => {
    link.addEventListener("click", () => {
        $("#menuPanel").hidden = true;
        $("#menuBtn").setAttribute("aria-expanded", "false");
    });
});

document.addEventListener("click", event => {
    if (!event.target.closest(".menu-wrapper")) {
        $("#menuPanel").hidden = true;
        $("#menuBtn").setAttribute("aria-expanded", "false");
    }
});

/* NAVEGAÇÃO */
function entrar(tipo) {
    $("#site").hidden = true;
    $("#app").hidden = false;

    $("#sidebar").classList.remove("open");

    mostrarTela(
        tipo === "mentor" ? "mentorPanel" : "dashboard"
    );

    window.scrollTo(0, 0);
}

function sair() {
    $("#site").hidden = false;
    $("#app").hidden = true;
    window.scrollTo(0, 0);
}

$$("[data-enter]").forEach(btn => {
    btn.addEventListener("click", () => {
        entrar(btn.dataset.enter);
    });
});

$("#returnBtn").addEventListener("click", sair);

const nomesTelas = {
    dashboard: "Minha jornada",
    loopia: "Minha Loop IA",
    mentors: "Encontrar mentoras",
    connection: "Conexão Contínua",
    mentorPanel: "Área da mentora"
};

function mostrarTela(tela) {
    $$(".app-screen").forEach(sec => {
        sec.hidden = sec.id !== tela;
    });

    $$(".nav-item").forEach(btn => {
        btn.classList.toggle(
            "active",
            btn.dataset.screen === tela
        );
    });

    $("#screenName").textContent = nomesTelas[tela];
    $("#sidebar").classList.remove("open");

    window.scrollTo(0, 0);
}

$$("[data-screen]").forEach(btn => {
    btn.addEventListener("click", () => {
        mostrarTela(btn.dataset.screen);
    });
});

$("#sidebarBtn").addEventListener("click", () => {
    $("#sidebar").classList.toggle("open");
});

/* MENTORAS */
function mentoraRecomendada() {
    return mentoras.find(m => m.interesse === interesse)
        || mentoras[0];
}

function atualizarSugestao() {
    const m = mentoraRecomendada();

    $("#recommendedName").textContent = m.nome;
    $("#recommendedArea").textContent = m.area;
}

$("#interest").addEventListener("change", event => {
    interesse = event.target.value;
    atualizarSugestao();
    mostrarMentoras();
});

$("#recommendBtn").addEventListener("click", () => {
    mostrarTela("mentors");
});

function mostrarMentoras() {
    const ordenadas = [...mentoras].sort((a, b) =>
        Number(b.interesse === interesse) -
        Number(a.interesse === interesse)
    );

    $("#mentorGrid").innerHTML = ordenadas.map(m => `
    <article class="card">
      <div class="avatar">${m.nome[0]}</div>
      <h3>${m.nome}</h3>
      <strong>${m.area}</strong>
      <p>${m.experiencia}</p>
      <p>${m.descricao}</p>

      <button
        class="btn btn-primary"
        data-solicitar="${m.id}"
        ${
        estado === "pendente" || estado === "ativa"
            ? "disabled"
            : ""
    }
      >
        Solicitar mentoria →
      </button>
    </article>
  `).join("");

    $$("[data-solicitar]").forEach(btn => {
        btn.addEventListener("click", () => {
            solicitar(Number(btn.dataset.solicitar));
        });
    });
}

/* SOLICITAR E ACEITAR MENTORIA */
function solicitar(id) {
    mentoraAtual = mentoras.find(m => m.id === id);

    if (!mentoraAtual) return;

    estado = "pendente";

    atualizarTudo();
    mostrarTela("connection");
}

function aceitar() {
    if (estado !== "pendente") return;

    estado = "ativa";
    atualizarTudo();
    mostrarTela("dashboard");
}

function interromper() {
    if (estado !== "ativa") return;

    estado = "interrompida";
    atualizarTudo();
    mostrarTela("connection");
}

function reconectar() {
    estado = "sem";
    mentoraAtual = null;

    atualizarTudo();
    mostrarTela("mentors");
}

/* RESUMO DA MENTORIA */
function atualizarResumo() {
    $("#summaryName").textContent =
        mentoraAtual?.nome || "—";

    $("#summaryArea").textContent =
        mentoraAtual?.area || "—";

    $("#summaryLevel").textContent =
        mentoraAtual?.experiencia || "—";

    const situacoes = {
        sem: "Sem conexão",
        pendente: "Pedido pendente",
        ativa: "Mentoria ativa",
        interrompida: "Mentoria encerrada"
    };

    $("#summaryStatus").textContent = situacoes[estado];
    $("#summaryBadge").textContent = situacoes[estado];

    $("#summaryBtn").textContent =
        estado === "ativa"
            ? "Ver conexão →"
            : "Encontrar mentoras →";
}

$("#summaryBtn").addEventListener("click", () => {
    mostrarTela(
        estado === "ativa" ? "connection" : "mentors"
    );
});

/* CONEXÃO CONTÍNUA */
function atualizarConexao() {
    let titulo;
    let texto;
    let botoes;

    if (estado === "sem") {
        titulo = "Sua rede está disponível";
        texto = "Encontre alguém para começar a sua jornada.";

        botoes = `
      <button class="btn btn-primary" id="findMentor">
        Encontrar mentoras →
      </button>
    `;
    } else if (estado === "pendente") {
        titulo = "Pedido enviado!";

        texto =
            `Você solicitou mentoria com ${mentoraAtual.nome}. ` +
            "Agora veja a simulação na Área da mentora.";

        botoes = `
      <button class="btn btn-primary" id="seeMentorPanel">
        Ir à área da mentora →
      </button>
    `;
    } else if (estado === "ativa") {
        titulo = "Mentoria ativa 💜";

        texto =
            `Sua mentora é ${mentoraAtual.nome}. ` +
            "Você pode simular a perda de contato para demonstrar " +
            "a Conexão Contínua.";

        botoes = `
      <button class="btn btn-outline" id="loseContact">
        Simular interrupção de contato
      </button>
    `;
    } else {
        titulo = "Sua conexão pode continuar";

        texto =
            `A mentoria com ${mentoraAtual.nome} terminou, ` +
            "mas você pode encontrar outra mentora na LoopElas.";

        botoes = `
      <button class="btn btn-primary" id="newConnection">
        Encontrar nova mentora →
      </button>
    `;
    }

    $("#connectionTitle").textContent = titulo;
    $("#connectionText").textContent = texto;
    $("#connectionButtons").innerHTML = botoes;

    $("#findMentor")?.addEventListener("click", () => {
        mostrarTela("mentors");
    });

    $("#seeMentorPanel")?.addEventListener("click", () => {
        mostrarTela("mentorPanel");
    });

    $("#loseContact")?.addEventListener("click", interromper);
    $("#newConnection")?.addEventListener("click", reconectar);
}

/* ÁREA DA MENTORA */
function atualizarPainelMentora() {
    const painel = $("#mentorRequest");

    if (estado === "pendente") {
        painel.innerHTML = `
      <p>
        <strong>Ana Oliveira</strong> gostaria de receber
        mentoria com <strong>${mentoraAtual.nome}</strong>
        em ${mentoraAtual.area}.
      </p>

      <button id="acceptRequest" class="btn btn-primary">
        Aceitar solicitação
      </button>
    `;

        $("#acceptRequest").addEventListener("click", aceitar);
    } else if (estado === "ativa") {
        painel.textContent =
            `Pedido aceito! A mentoria de Ana Oliveira com ` +
            `${mentoraAtual.nome} está ativa.`;
    } else {
        painel.textContent =
            "Nenhuma solicitação pendente no momento.";
    }
}

function atualizarTudo() {
    atualizarSugestao();
    mostrarMentoras();
    atualizarResumo();
    atualizarConexao();
    atualizarPainelMentora();
}

/* CHECK-IN */
$$("[data-checkin]").forEach(btn => {
    btn.addEventListener("click", () => {
        const opcao = btn.dataset.checkin;

        $("#checkinMessage").textContent =
            opcao === "Estou indo bem"
                ? "Que bom! Sua rede continua disponível quando precisar."
                : opcao === "Preciso de apoio nos estudos"
                    ? "Você pode buscar uma mentora com experiência na sua área."
                    : "Você pode solicitar uma nova conexão sempre que desejar.";
    });
});

/* LOOP IA — TEMAS RECONHECIDOS */
const topicosLoopIA = [
    {
        nome: "Python",
        chave: "python",
        termos: ["python", "py"]
    },
    {
        nome: "Inteligência Artificial",
        chave: "ia",
        termos: [
            "inteligencia artificial", "ia",
            "artificial intelligence", "chatbot", "agente de ia"
        ]
    },
    {
        nome: "Machine Learning",
        chave: "machinelearning",
        termos: [
            "machine learning", "aprendizado de maquina",
            "modelo preditivo"
        ]
    },
    {
        nome: "Programação",
        chave: "programacao",
        termos: [
            "programacao", "programar",
            "coding", "algoritmo", "logica"
        ]
    },
    {
        nome: "Dados",
        chave: "dados",
        termos: [
            "dados", "data science", "analise de dados",
            "analista de dados", "business intelligence", "bi"
        ]
    },
    {
        nome: "Power BI",
        chave: "powerbi",
        termos: ["power bi", "powerbi", "dashboard"]
    },
    {
        nome: "SQL",
        chave: "sql",
        termos: ["sql", "banco de dados"]
    },
    {
        nome: "Excel",
        chave: "excel",
        termos: ["excel", "planilha"]
    },
    {
        nome: "Design",
        chave: "design",
        termos: ["design", "designer"]
    },
    {
        nome: "UX",
        chave: "ux",
        termos: [
            "ux", "experiencia do usuario",
            "usabilidade", "interface"
        ]
    },
    {
        nome: "Figma",
        chave: "figma",
        termos: ["figma"]
    },
    {
        nome: "Front-end",
        chave: "frontend",
        termos: [
            "front end", "frontend", "web", "site", "sites"
        ]
    },
    {
        nome: "JavaScript",
        chave: "javascript",
        termos: ["javascript", "java script", "js"]
    },
    {
        nome: "HTML",
        chave: "html",
        termos: ["html"]
    },
    {
        nome: "CSS",
        chave: "css",
        termos: ["css"]
    },
    {
        nome: "React",
        chave: "react",
        termos: ["react"]
    },
    {
        nome: "Back-end",
        chave: "backend",
        termos: ["backend", "back end", "api", "servidor"]
    },
    {
        nome: "Java",
        chave: "java",
        termos: ["java"]
    },
    {
        nome: "Carreira",
        chave: "carreira",
        termos: [
            "carreira", "emprego", "vaga",
            "trabalho", "mercado", "profissional"
        ]
    },
    {
        nome: "Currículo",
        chave: "curriculo",
        termos: ["curriculo", "curriculum", "cv"]
    },
    {
        nome: "Entrevistas",
        chave: "entrevista",
        termos: ["entrevista", "processo seletivo"]
    },
    {
        nome: "Estágio",
        chave: "estagio",
        termos: [
            "estagio", "estagiar", "primeira oportunidade"
        ]
    },
    {
        nome: "Portfólio",
        chave: "portfolio",
        termos: ["portfolio", "github", "projetos"]
    },
    {
        nome: "Segurança",
        chave: "seguranca",
        termos: ["seguranca", "cyber", "ciberseguranca"]
    },
    {
        nome: "Redes",
        chave: "redes",
        termos: ["redes", "network", "infraestrutura"]
    }
];

/* INTERPRETAR TEXTO */
function normalizarLoopIA(texto) {
    return texto
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "");
}

function interpretarLoopIA(texto, etapa, horario) {
    const t = normalizarLoopIA(texto);

    const textoNormalizado =
        " " + t.replace(/[^a-z0-9]+/g, " ") + " ";

    const temas = topicosLoopIA.filter(item =>
        item.termos.some(termo => {
            const termoNormalizado =
                " " +
                normalizarLoopIA(termo)
                    .replace(/[^a-z0-9]+/g, " ") +
                " ";

            return textoNormalizado.includes(termoNormalizado);
        })
    );

    const horarioDetectado =
        /\b(noite|noturno|a noite)\b/.test(t)
            ? "noite"
            : /\b(manha|matutino)\b/.test(t)
                ? "manha"
                : /\b(tarde|vespertino)\b/.test(t)
                    ? "tarde"
                    : /\b(fim de semana|sabado|domingo)\b/.test(t)
                        ? "fimdesemana"
                        : null;

    return {
        temas,
        etapa,
        horario:
            horario === "flexivel" && horarioDetectado
                ? horarioDetectado
                : horario
    };
}

/* CLASSIFICAR AS MENTORAS */
function recomendarLoopIA(perfil) {
    return mentoras
        .map(m => {
            const encontrados = perfil.temas.filter(topico =>
                m.temas.includes(topico.chave)
            );

            const atendeHorario =
                perfil.horario === "flexivel" ||
                m.horarios.includes(perfil.horario);

            const atendeEtapa = m.etapas.includes(perfil.etapa);

            const pontos =
                encontrados.length * 5 +
                (atendeHorario ? 3 : 0) +
                (atendeEtapa ? 2 : 0);

            const motivos = [];

            if (encontrados.length) {
                motivos.push(
                    "Conhecimentos em " +
                    encontrados
                        .map(x => x.nome)
                        .slice(0, 3)
                        .join(", ")
                );
            }

            if (
                atendeHorario &&
                perfil.horario !== "flexivel"
            ) {
                motivos.push("disponibilidade compatível");
            }

            if (atendeEtapa) {
                motivos.push("atende à sua etapa de carreira");
            }

            return {
                ...m,
                pontos,
                motivos,
                atendeHorario,
                temasEmComum: encontrados.length
            };
        })
        .sort((a, b) =>
            b.pontos - a.pontos || a.id - b.id
        )
        .slice(0, 3);
}

/* ADICIONAR MENSAGENS NO CHAT */
function acrescentarMensagemLoopIA(conteudo, tipo) {
    const div = document.createElement("div");

    div.className = "loopia-message " + tipo;
    div.textContent = conteudo;

    $("#loopiaMessages").appendChild(div);

    $("#loopiaMessages").scrollTop =
        $("#loopiaMessages").scrollHeight;
}

/* CARD DE MENTORA DENTRO DA CONVERSA */
function criarRecomendacaoLoopIA(m) {
    const card = document.createElement("article");
    card.className = "loopia-in-chat";

    const titulo = document.createElement("div");
    titulo.className = "loopia-mentor-name";
    titulo.textContent = m.nome;

    const selo = document.createElement("span");
    selo.className = "loopia-mentor-tag";
    selo.textContent =
        m.temasEmComum ? "Afinidade por tema" : "Sugestão geral";

    titulo.appendChild(selo);

    const meta = document.createElement("div");
    meta.className = "loopia-mentor-meta";
    meta.textContent = m.area + " • " + m.experiencia;

    const descricao = document.createElement("p");
    descricao.className = "loopia-mentor-reason";

    descricao.textContent = m.motivos.length
        ? "Por que apareceu? " + m.motivos.join(" • ") + "."
        : "Perfil ilustrativo da rede para você explorar.";

    if (!m.atendeHorario) {
        descricao.textContent +=
            " Atenção: não corresponde ao horário informado.";
    }

    const botao = document.createElement("button");
    botao.className = "btn btn-primary";
    botao.textContent = "Solicitar mentoria →";

    botao.disabled =
        estado === "pendente" || estado === "ativa";

    botao.addEventListener("click", () => {
        solicitar(m.id);
    });

    card.append(titulo, meta, descricao, botao);

    return card;
}

/* PROCESSAR CONVERSA */
function processarLoopIA(texto) {
    if (!texto.trim()) return;

    const conteudo = normalizarLoopIA(texto);

    let etapa = "ingresso";

    if (
        /\b(transicao|migrar|mudar de area|recomecar)\b/
            .test(conteudo)
    ) {
        etapa = "transicao";
    } else if (
        /\b(estagio|emprego|mercado de trabalho|entrevista|carreira|primeira vaga)\b/
            .test(conteudo)
    ) {
        etapa = "carreira";
    } else if (
        /\b(terceiro|quarto|quinto|sexto|setimo|oitavo|nono|decimo)\s+(periodo|semestre)\b/
            .test(conteudo)
    ) {
        etapa = "graduacao";
    }

    const perfil = interpretarLoopIA(
        texto,
        etapa,
        "flexivel"
    );

    acrescentarMensagemLoopIA(texto, "visitor");

    const tags = perfil.temas.map(t => t.nome);

    const nomesHorarios = {
        manha: "manhã",
        tarde: "tarde",
        noite: "noite",
        fimdesemana: "fim de semana",
        flexivel: "horário flexível"
    };

    const resposta = tags.length
        ? "Entendi! Identifiquei interesse em " +
        tags.slice(0, 4).join(", ") +
        ". Vou priorizar esses temas e " +
        nomesHorarios[perfil.horario] +
        " nas sugestões demonstrativas. " +
        "Você decide com quem deseja se conectar. 💜"
        : "Ainda não consegui identificar uma área específica. " +
        "Vou mostrar sugestões gerais; experimente citar " +
        "Python, dados, IA, design ou estágio. 💜";

    acrescentarMensagemLoopIA(resposta, "bot");

    const resultados = recomendarLoopIA(perfil);

    acrescentarMensagemLoopIA(
        "Estas são algumas mentoras fictícias que combinam " +
        "com o que você contou. Escolha uma para simular " +
        "a solicitação de mentoria:",
        "bot"
    );

    const conversa = $("#loopiaMessages");

    resultados.forEach(m => {
        conversa.appendChild(criarRecomendacaoLoopIA(m));
    });

    conversa.scrollTop = conversa.scrollHeight;

    if (
        perfil.temas.some(t =>
            ["powerbi", "sql", "dados", "excel", "carreira"]
                .includes(t.chave)
        )
    ) {
        interesse = "dados";
    } else if (
        perfil.temas.some(t =>
            ["design", "ux", "figma"].includes(t.chave)
        )
    ) {
        interesse = "design";
    } else {
        interesse = "programacao";
    }

    $("#interest").value = interesse;
    atualizarSugestao();
    mostrarMentoras();
}

/* INICIAR CONVERSA PELO PAINEL */
$("#loopiaQuickBtn").addEventListener("click", () => {
    const texto = $("#loopiaQuickText").value.trim();

    mostrarTela("loopia");

    if (texto) {
        $("#loopiaContext").value = texto;
        processarLoopIA(texto);
    } else {
        $("#loopiaContext").focus();
    }
});

/* ENVIAR MENSAGEM */
$("#loopiaForm").addEventListener("submit", event => {
    event.preventDefault();

    const texto = $("#loopiaContext").value.trim();

    if (texto) {
        processarLoopIA(texto);
        $("#loopiaContext").value = "";
    }
});

/* REINICIAR DEMONSTRAÇÃO */
$("#restartBtn").addEventListener("click", () => {
    mentoraAtual = null;
    estado = "sem";
    interesse = "programacao";

    $("#interest").value = interesse;
    $("#loopiaQuickText").value = "";
    $("#loopiaContext").value = "";

    $("#checkinMessage").textContent =
        "Escolha uma opção para ver como a plataforma responderia.";

    $("#loopiaMessages").replaceChildren();

    acrescentarMensagemLoopIA(
        "Oi! 💜 Me conte o que você deseja aprender " +
        "e quando pode receber mentoria.",
        "bot"
    );

    atualizarTudo();
    mostrarTela("dashboard");
});

/* INICIALIZAR */
atualizarTudo();
