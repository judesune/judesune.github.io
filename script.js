const CONTACT_API_URL =
  window.PORTFOLIO_API_URL ||
  (window.location.hostname === "localhost" ||
  window.location.hostname === "127.0.0.1"
    ? "http://localhost:3001/api/contact"
    : "https://seu-backend.onrender.com/api/contact");

const profile = {
  name: "Juliano",
  role: "Analista de Sistemas e Engenheiro de Software",
  introBullets: [
    {
      label: "Busca por oportunidades:",
      text: "Atuação em desenvolvimento full-stack, foco na construção de soluções de software de ponta a ponta.",
    },
    {
      label: "Metas:",
      text: "Projetar arquiteturas estruturadas, integrando APIs resilientes e de alta performance a interfaces de usuário eficientes e intuitivas.",
    },
    {
      label: "Tecnologias:",
      text: "Back-end robusto com ecossistema Java (Spring Boot, Spring Security) e modelagem em bancos de dados relacionais (MySQL, PostgreSQL), aliado a front-end dinâmico utilizando React e Vite.",
    },
  ],
  photoAlt: "Foto de perfil de Juliano",
  email: "judesune@gmail.com",
};

const skills = [
  {
    title: "Linguagens",
    items: ["Java", "JavaScript", "TypeScript", "C++", "C", "SQL", "HTML", "CSS"],
  },
  {
    title: "Frameworks & Ferramentas",
    items: [
      "Spring Boot",
      "Spring Cloud",
      "Maven",
      "Node.js",
      "Express",
      "React",
      "Vite",
      "PostgreSQL",
      "Docker",
      "Git",
      "GitHub",
      "n8n",
    ],
  },
  {
    title: "Interesses",
    items: [
      "Desenvolvimento Full-Stack",
      "APIs REST",
      "Microsserviços",
      "Automação",
      "Machine Learning",
    ],
  },
];

const projects = [
  {
    category: "java backend academic",
    type: "Java · SQL · AEP UniCesumar",
    title: "EcoLog Alimentos",
    description:
      "Sistema logístico de resgate, transporte e redistribuição de excedentes alimentares alinhado à ODS 2 da ONU. Desenvolvido em equipe no 4º semestre de ADS com controllers, schema SQL e CRUD completo.",
    stack: ["Java", "Maven", "SQL", "CRUD", "POO"],
    links: [
      { label: "GitHub", href: "https://github.com/judesune/EcoLog-Alimentos" },
    ],
  },
  {
    category: "java backend",
    type: "Java · Microsserviços",
    title: "Microsserviços HR — Spring Cloud",
    description:
      "Arquitetura distribuída em Java com Spring Boot e Spring Cloud, integrando API Gateway (Zuul), Eureka Server, Config Server, autenticação OAuth e comunicação entre serviços com Feign.",
    stack: ["Java", "Spring Boot", "Spring Cloud", "Docker", "OAuth2"],
    links: [
      { label: "GitHub", href: "https://github.com/judesune/microservices" },
    ],
  },
  {
    category: "ai web",
    type: "IA · Legal Tech · SaaS",
    title: "Creativus / Contractual",
    description:
      "Serviço para simplificar contratos e documentos jurídicos voltado ao mercado brasileiro, integrando modelos de IA (IBM Granite / Vertex AI) para tornar a linguagem legal mais acessível.",
    stack: ["Node.js", "Express", "JavaScript", "IBM Granite", "Vertex AI"],
    links: [{ label: "GitHub", href: "https://github.com/judesune/Creativus" }],
  },
  {
    category: "java backend academic",
    type: "Java · Back-end · Acadêmico",
    title: "APIs CRUD em Java & Maven",
    description:
      "Conjunto de projetos práticos e avaliações de back-end em Java com Maven, modelagem relacional, operações CRUD e aplicação de princípios SOLID e orientação a objetos.",
    stack: ["Java", "Maven", "SOLID", "CRUD", "POO"],
    links: [
      { label: "provaeliel2", href: "https://github.com/judesune/provaeliel2" },
      { label: "ElielCrud2", href: "https://github.com/judesune/ElielCrud2" },
    ],
  },
  {
    category: "web academic",
    type: "Web · C · Acadêmico",
    title: "Spotter",
    description:
      "Conceito de aplicação para localizar e coordenar o resgate de pessoas em cenários de desastre usando geolocalização. Desenvolvido em grupo com protótipo web e lógica em C.",
    stack: ["HTML", "C", "Geolocalização", "UML"],
    links: [
      { label: "GitHub", href: "https://github.com/judesune/Projeto--SPOTTER" },
    ],
  },
  {
    category: "web backend",
    type: "Web · Full-Stack",
    title: "Este Portfólio",
    description:
      "Portfólio pessoal minimalista em HTML, CSS e JavaScript conectado a um back-end Node.js + Express + PostgreSQL para recebimento e persistência de mensagens de contato.",
    stack: ["HTML", "CSS", "JavaScript", "Node.js", "PostgreSQL"],
    links: [
      {
        label: "GitHub",
        href: "https://github.com/judesune/judesune.github.io",
      },
      { label: "Ao vivo", href: "https://judesune.github.io" },
    ],
  },
];

const contacts = [
  {
    icon: "GH",
    label: "github.com/judesune",
    meta: "Repositórios",
    href: "https://github.com/judesune",
  },
  {
    icon: "@",
    label: "judesune@gmail.com",
    meta: "E-mail direto",
    href: "mailto:judesune@gmail.com?subject=Contato%20via%20Portf%C3%B3lio",
  },
  {
    icon: "WA",
    label: "(44) 99998-6409",
    meta: "WhatsApp",
    href: "https://wa.me/5544999986409?text=Ol%C3%A1%20Juliano%2C%20vim%20pelo%20seu%20portf%C3%B3lio!",
  },
];

const app = document.getElementById("app");

app.innerHTML = `
  <a class="skip-link" href="#conteudo">Pular para o conteúdo</a>
  <header class="nav">
    <div class="container nav-inner">
      <ul class="nav-links" aria-label="Navegação principal">
        <li><a href="#inicio">Início</a></li>
        <li><a href="#sobre">Sobre</a></li>
        <li><a href="#projetos">Projetos</a></li>
        <li><a href="#contato">Contato</a></li>
      </ul>

      <button
        class="menu-btn"
        id="menu-btn"
        type="button"
        aria-label="Abrir menu"
        aria-expanded="false"
        aria-controls="mobile-menu"
      >☰</button>
    </div>

    <div class="container mobile-menu" id="mobile-menu">
      <a href="#inicio">Início</a>
      <a href="#sobre">Sobre</a>
      <a href="#projetos">Projetos</a>
      <a href="#contato">Contato</a>
    </div>
  </header>

  <main id="conteudo">
    <section class="hero" id="inicio">
      <div class="container hero-grid">
        <div class="hero-content">
          <h1>${profile.name}</h1>
          <p class="hero-role">${profile.role}</p>
          <ul class="hero-intro-list">
            ${profile.introBullets
              .map(
                (item) => `
              <li><strong>${item.label}</strong> ${item.text}</li>
            `,
              )
              .join("")}
          </ul>
          <div class="hero-actions">
            <a class="btn btn-primary" href="#projetos">Ver projetos</a>
            <a class="btn btn-secondary" href="#contato">Entrar em contato</a>
          </div>
        </div>

        <figure class="hero-card" aria-label="Foto de perfil">
          <img class="hero-photo" src="assets/juliano.jpg" alt="${profile.photoAlt}" />
        </figure>
      </div>
    </section>

    <section class="section section-alt" id="sobre">
      <div class="container">
        <h2 class="section-title">Sobre mim - Trajetória</h2>

        <div class="about-grid">
          <div class="card about-card">
            <div class="about-text">
              <p>Natural de Maringá, Paraná, minha proximidade com a tecnologia moldou meu interesse pela construção e funcionamento de aplicações desde pequeno. Hoje, concluindo Análise e Desenvolvimento de Sistemas pela UniCesumar, construí uma base sólida no back-end (Java, Spring, Node.js, PostgreSQL) e no front-end moderno (TypeScript, React, Vite).</p>
              <p>A curiosidade e o interesse pelo aprendizado contínuo guiam minha jornada. Além do ensino superior, obtive certificações em formações extracurriculares como Rocketseat e The Odin Project, este último realizado integralmente em inglês, idioma que domino fluentemente.</p>
              <p>Lidar com desafios e tecnologias desconhecidas é apenas uma questão de tempo. Estou sempre disposto a aprender e a integrar rapidamente qualquer requisito técnico necessário para o sucesso da equipe ou do projeto.</p>
            </div>
          </div>

          <div class="card panel">
            ${skills
              .map(
                (group) => `
              <div class="skill-block">
                <p class="skill-heading">${group.title}</p>
                <div class="tag-list">
                  ${group.items.map((item) => `<span class="tag">${item}</span>`).join("")}
                </div>
              </div>
            `,
              )
              .join("")}
          </div>
        </div>
      </div>
    </section>

    <section class="section" id="projetos">
      <div class="container">
        <h2 class="section-title">Projetos - Do que já participei</h2>
        <p class="section-lead">
          Seleção de projetos acadêmicos, back-end e web disponíveis no meu GitHub.
        </p>

        <div class="filter-row" id="filters">
          <button class="filter-btn active" data-filter="all" type="button">Todos</button>
          <button class="filter-btn" data-filter="java" type="button">Java</button>
          <button class="filter-btn" data-filter="backend" type="button">Back-end</button>
          <button class="filter-btn" data-filter="web" type="button">Web</button>
          <button class="filter-btn" data-filter="ai" type="button">IA</button>
          <button class="filter-btn" data-filter="academic" type="button">Acadêmico</button>
        </div>

        <div class="projects-grid" id="projects-grid">
          ${projects
            .map(
              (project) => `
            <article class="card project-card" data-category="${project.category}">
              <div class="project-top">
                <span>${project.type}</span>
              </div>
              <h3>${project.title}</h3>
              <p>${project.description}</p>
              <div class="project-footer">
                <div class="stack">
                  ${project.stack.map((item) => `<span>${item}</span>`).join("")}
                </div>
                <div class="project-links">
                  ${project.links.map((link) => `<a class="project-link" href="${link.href}" target="_blank" rel="noopener">${link.label} ↗</a>`).join("")}
                </div>
              </div>
            </article>
          `,
            )
            .join("")}
        </div>
      </div>
    </section>

    <section class="section section-alt" id="contato">
      <div class="container">
        <h2 class="section-title">Vamos conversar!</h2>
        <p class="section-lead">
          Aberto a oportunidades de estágio, vagas júnior, projetos freelance e colaboração.
        </p>

        <div class="contact-grid">
          <div class="card contact-card">
            <p class="contact-copy">
              Escolha um canal direto abaixo ou envie uma mensagem pelo formulário ao lado.
            </p>

            <div class="social-list">
              ${contacts
                .map(
                  (contact) => `
                <a class="social-link" href="${contact.href}" target="${contact.href.startsWith("http") ? "_blank" : "_self"}" rel="noopener">
                  <span class="social-link-left">
                    <span class="social-icon">${contact.icon}</span>
                    <span>${contact.label}</span>
                  </span>
                  <span class="social-meta">${contact.meta} ↗</span>
                </a>
              `,
                )
                .join("")}
            </div>

            <button class="btn btn-secondary copy-email-btn" id="copy-email-btn" type="button">
              Copiar e-mail (${profile.email})
            </button>
          </div>

          <form class="card contact-card contact-form" id="contact-form" novalidate>
            <div class="field">
              <label class="label" for="nome">Nome</label>
              <input class="input" id="nome" name="nome" type="text" placeholder="Seu nome" required minlength="2" maxlength="100" />
            </div>
            <div class="field">
              <label class="label" for="email">E-mail</label>
              <input class="input" id="email" name="email" type="email" placeholder="seuemail@exemplo.com" required maxlength="150" />
            </div>
            <div class="field">
              <label class="label" for="mensagem">Mensagem</label>
              <textarea class="textarea" id="mensagem" name="mensagem" placeholder="Escreva sua mensagem" required minlength="5" maxlength="2000"></textarea>
            </div>
            <button class="btn btn-primary submit" id="submit-btn" type="submit">Enviar mensagem</button>
            <p class="status" id="status" aria-live="polite"></p>
          </form>
        </div>
      </div>
    </section>
  </main>

  <footer class="footer">
    <div class="container footer-inner">
      <span>© ${new Date().getFullYear()} Juliano — Maringá, PR</span>
      <div class="footer-links">
        <a href="https://github.com/judesune" target="_blank" rel="noopener">GitHub</a>
        <a href="mailto:${profile.email}">E-mail</a>
        <a href="#inicio">Topo ↑</a>
      </div>
    </div>
  </footer>
`;

const menuBtn = document.getElementById("menu-btn");
const mobileMenu = document.getElementById("mobile-menu");

if (menuBtn && mobileMenu) {
  menuBtn.addEventListener("click", () => {
    const isOpen = mobileMenu.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", String(isOpen));
  });

  mobileMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      mobileMenu.classList.remove("open");
      menuBtn.setAttribute("aria-expanded", "false");
    });
  });
}

const filterBtns = Array.from(document.querySelectorAll(".filter-btn"));
const projectCards = Array.from(document.querySelectorAll(".project-card"));

filterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    const filter = btn.dataset.filter;

    filterBtns.forEach((item) => item.classList.remove("active"));
    btn.classList.add("active");

    projectCards.forEach((card) => {
      const categories = (card.dataset.category || "").split(" ");
      const visible = filter === "all" || categories.includes(filter);
      card.classList.toggle("hidden", !visible);
    });
  });
});

const copyEmailBtn = document.getElementById("copy-email-btn");
if (copyEmailBtn) {
  copyEmailBtn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      copyEmailBtn.textContent = "E-mail copiado!";
      setTimeout(() => {
        copyEmailBtn.textContent = `Copiar e-mail (${profile.email})`;
      }, 2000);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  });
}

const form = document.getElementById("contact-form");
const submitBtn = document.getElementById("submit-btn");
const statusEl = document.getElementById("status");

if (form && submitBtn && statusEl) {
  form.addEventListener("submit", async (event) => {
    event.preventDefault();

    const nome = form.nome.value.trim();
    const email = form.email.value.trim();
    const mensagem = form.mensagem.value.trim();

    statusEl.className = "status";

    if (nome.length < 2) {
      statusEl.textContent = "Por favor, informe seu nome.";
      statusEl.classList.add("error");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      statusEl.textContent = "Por favor, informe um e-mail válido.";
      statusEl.classList.add("error");
      return;
    }

    if (mensagem.length < 5) {
      statusEl.textContent = "Escreva uma mensagem com pelo menos 5 caracteres.";
      statusEl.classList.add("error");
      return;
    }

    submitBtn.disabled = true;
    submitBtn.textContent = "Enviando...";
    statusEl.textContent = "Enviando mensagem...";

    try {
      const response = await fetch(CONTACT_API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ nome, email, mensagem }),
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(data.error || "Não foi possível enviar sua mensagem.");
      }

      form.reset();
      statusEl.textContent =
        data.message || "Mensagem enviada com sucesso! Obrigado pelo contato.";
      statusEl.classList.add("success");
    } catch (err) {
      statusEl.textContent =
        err.message === "Failed to fetch"
          ? "Servidor de contato offline. Use o e-mail direto ou WhatsApp ao lado."
          : err.message;
      statusEl.classList.add("error");
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = "Enviar mensagem";
    }
  });
}
