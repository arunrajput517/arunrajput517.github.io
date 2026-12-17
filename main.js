const projects = [
  {
    id: "graviti",
    title: "Graviti Exchange",
    category: "Trading Platform",
    mark: "Gr",
    desc: "Exchange work covering option trading and futures trading, including Zigram, CleverTap, and Signzy integrations.",
    features: ["Option Trading", "Futures Trading", "Zigram", "CleverTap", "Signzy"],
    tech: ["Next.js", "Nest.js", "MySQL", "AWS EKS"],
    demo: "https://graviti.exchange/",
  },
  {
    id: "rapixchange",
    title: "RapiXchange",
    category: "Crypto Exchange",
    mark: "Rx",
    desc: "Advanced crypto trading platform with real-time notifications, P2P trading, and a comprehensive admin dashboard.",
    features: ["Real-time Trading", "P2P Marketplace", "Admin Dashboard", "Mobile Responsive"],
    tech: ["Angular", "Node.js", "React.js", "WebSockets", "MongoDB"],
    demo: "https://web.rapixchange.com/",
  },
  {
    id: "cupchairs",
    title: "Cupchairs",
    category: "Music Platform",
    mark: "Cu",
    desc: "A platform that turns music into content and content into earnings for musicians, photographers, and token holders.",
    features: ["Token Ownership", "Earnings Distribution", "Artist Interviews", "Content Monetization"],
    tech: ["React.js", "Node.js", "MongoDB", "Web3", "Blockchain"],
    demo: "https://cupchairs.com",
  },
  {
    id: "crytominal",
    title: "Crytominal",
    category: "Trading Platform",
    mark: "Cr",
    desc: "Cryptocurrency terminal with trading features, portfolio management, and market analysis tools.",
    features: ["Advanced Trading", "Portfolio Management", "Market Analysis", "Real-time Data"],
    tech: ["React.js", "Node.js", "WebSocket", "Chart.js", "MongoDB"],
  },
  {
    id: "coinchain",
    title: "Coinchain",
    category: "DeFi Platform",
    mark: "Co",
    desc: "Blockchain-based cryptocurrency platform with smart contract integration and decentralized trading.",
    features: ["Smart Contracts", "DeFi Trading", "Decentralized Exchange", "Token Management"],
    tech: ["React.js", "Solidity", "Web3", "Node.js", "IPFS"],
  },
  {
    id: "muda",
    title: "Muda",
    category: "Trading Platform",
    mark: "Mu",
    desc: "Multi-asset trading platform with cross-chain compatibility and an advanced order management system.",
    features: ["Cross-chain Trading", "Multi-asset Support", "Advanced Orders", "Risk Management"],
    tech: ["Angular", "Node.js", "WebSocket", "Blockchain", "Redis"],
  },
  {
    id: "bitzuri",
    title: "Bitzuri",
    category: "Crypto Exchange",
    mark: "Bi",
    desc: "Cryptocurrency exchange focused on security, compliance, and institutional trading features.",
    features: ["Institutional Trading", "Advanced Security", "Compliance Tools", "API Integration"],
    tech: ["React.js", "Node.js", "PostgreSQL", "Redis", "Docker"],
  },
  {
    id: "werecoin",
    title: "Werecoin",
    category: "Social Platform",
    mark: "We",
    desc: "Social cryptocurrency platform with community features, staking rewards, and governance mechanisms.",
    features: ["Social Trading", "Staking Rewards", "Governance", "Community Features"],
    tech: ["React.js", "Node.js", "MongoDB", "Web3", "Solidity"],
  },
  {
    id: "kwexchange",
    title: "KwExchange",
    category: "Crypto Exchange",
    mark: "Kw",
    desc: "High-performance cryptocurrency exchange with an advanced matching engine and institutional features.",
    features: ["High Performance", "Advanced Matching", "Institutional Features", "Low Latency"],
    tech: ["Angular", "C++", "Node.js", "PostgreSQL", "Redis"],
  },
  {
    id: "ausfinex",
    title: "Ausfinex & Bitflex",
    category: "Trading Platform",
    mark: "Au",
    desc: "Full-featured crypto exchange with live charts, secure wallet integration, and multiple order types.",
    features: ["Live Charts", "Secure Wallets", "Order Management", "Real-time Data"],
    tech: ["Angular", "Node.js", "WebSocket", "Chart.js", "Blockchain"],
  },
  {
    id: "bizzcoin",
    title: "Bizzcoin ICO",
    category: "ICO Platform",
    mark: "Bz",
    desc: "Initial Coin Offering platform for token launches and investor management.",
    features: ["Token Launch", "Investor Management", "KYC Integration", "Payment Processing"],
    tech: ["Angular", "Node.js", "Blockchain", "Payment Gateway", "KYC"],
  },
];

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const roles = [
  "Senior JavaScript Engineer",
  "React.js Developer",
  "Crypto Exchange Builder",
  "Angular Developer",
];

function setupTypewriter() {
  const target = document.querySelector("#type-text");
  if (!target || reduceMotion) return;

  let roleIndex = 0;
  let charIndex = roles[0].length;
  let deleting = false;

  const tick = () => {
    const current = roles[roleIndex];
    if (!deleting && charIndex < current.length) {
      charIndex += 1;
    } else if (!deleting && charIndex === current.length) {
      deleting = true;
      window.setTimeout(tick, 1600);
      target.textContent = current.slice(0, charIndex);
      return;
    } else if (deleting && charIndex > 0) {
      charIndex -= 1;
    } else {
      deleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
    }
    target.textContent = roles[roleIndex].slice(0, charIndex);
    window.setTimeout(tick, deleting ? 45 : 90);
  };

  window.setTimeout(tick, 1600);
}

function setupNav() {
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.querySelector("#site-nav");
  if (!toggle || !nav) return;

  toggle.addEventListener("click", () => {
    const open = toggle.getAttribute("aria-expanded") === "true";
    toggle.setAttribute("aria-expanded", String(!open));
    nav.classList.toggle("is-open", !open);
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      toggle.setAttribute("aria-expanded", "false");
      nav.classList.remove("is-open");
    });
  });
}

function setupScroll() {
  const bar = document.querySelector("#scroll-bar");
  const links = [...document.querySelectorAll("#site-nav a")];
  const sections = links
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

  const update = () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    if (bar) bar.style.width = `${max > 0 ? (window.scrollY / max) * 100 : 0}%`;

    let current = sections[0];
    sections.forEach((section) => {
      if (section.getBoundingClientRect().top <= 140) current = section;
    });
    links.forEach((link) => {
      link.classList.toggle("is-current", Boolean(current) && link.getAttribute("href") === `#${current.id}`);
    });
  };

  window.addEventListener("scroll", update, { passive: true });
  update();
}

function setupOrbs() {
  if (reduceMotion) return;
  const orbA = document.querySelector("#orb-a");
  const orbB = document.querySelector("#orb-b");
  window.addEventListener(
    "pointermove",
    (event) => {
      if (orbA) {
        orbA.style.transform = `translate(${event.clientX * 0.04}px, ${event.clientY * 0.04}px)`;
      }
      if (orbB) {
        orbB.style.transform = `translate(${event.clientX * -0.03}px, ${event.clientY * 0.03}px)`;
      }
    },
    { passive: true }
  );
}

function setupCodeFloat() {
  const host = document.querySelector("#code-float");
  if (!host) return;
  const words = ["</>", "{}", "React", "Angular", "Node.js", "WebSocket", "TypeScript"];
  words.forEach((word, index) => {
    const item = document.createElement("span");
    item.textContent = word;
    item.style.top = `${12 + ((index * 11) % 76)}%`;
    item.style.left = `${8 + ((index * 13) % 84)}%`;
    item.style.animationDelay = `${index * 0.4}s`;
    host.append(item);
  });
}

function chipList(items) {
  return items.map((item) => `<span>${item}</span>`).join("");
}

function renderProjects(filter = "All") {
  const grid = document.querySelector("#project-grid");
  if (!grid) return;

  grid.replaceChildren(
    ...projects
      .filter((project) => filter === "All" || project.category === filter)
      .map((project) => {
        const card = document.createElement("article");
        card.className = "project-card";
        card.innerHTML = `
          <div class="project-top">
            <div class="project-icon">${project.mark}</div>
            <div>
              <h3>${project.title}</h3>
              <div class="category">${project.category}</div>
            </div>
          </div>
          <p>${project.desc}</p>
          <h4>Key Features</h4>
          <div class="chips">${chipList(project.features)}</div>
          <h4>Technologies</h4>
          <div class="chips">${chipList(project.tech)}</div>
          <div class="project-actions">
            <button type="button" class="btn btn-grad" data-project="${project.id}">View Details</button>
            ${project.demo ? `<a class="btn btn-ghost" href="${project.demo}" rel="noopener noreferrer" target="_blank">Demo</a>` : ""}
          </div>
        `;
        return card;
      })
  );
}

function openProject(id) {
  const project = projects.find((item) => item.id === id);
  const dialog = document.querySelector("#project-dialog");
  if (!project || !(dialog instanceof HTMLDialogElement)) return;

  document.querySelector("#dialog-category").textContent = project.category;
  document.querySelector("#dialog-title").textContent = project.title;
  document.querySelector("#dialog-desc").textContent = project.desc;
  document.querySelector("#dialog-features").replaceChildren(
    ...project.features.map((feature) => {
      const item = document.createElement("li");
      item.textContent = feature;
      return item;
    })
  );
  document.querySelector("#dialog-tech").innerHTML = chipList(project.tech);

  const demo = document.querySelector("#dialog-demo");
  if (demo instanceof HTMLAnchorElement) {
    if (project.demo) {
      demo.hidden = false;
      demo.href = project.demo;
    } else {
      demo.hidden = true;
      demo.removeAttribute("href");
    }
  }

  dialog.showModal();
}

function setupProjects() {
  renderProjects();

  document.querySelector("#project-grid")?.addEventListener("click", (event) => {
    const button = event.target.closest("[data-project]");
    if (button) openProject(button.getAttribute("data-project"));
  });

  document.querySelectorAll(".filter").forEach((button) => {
    button.addEventListener("click", () => {
      document.querySelectorAll(".filter").forEach((item) => {
        const active = item === button;
        item.classList.toggle("is-active", active);
        item.setAttribute("aria-pressed", String(active));
      });
      renderProjects(button.getAttribute("data-filter") || "All");
    });
  });
}

function setupTabs() {
  const tabs = document.querySelectorAll(".tab");
  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      tabs.forEach((item) => {
        const active = item === tab;
        item.classList.toggle("is-active", active);
        item.setAttribute("aria-selected", String(active));
        const panel = document.getElementById(item.getAttribute("aria-controls"));
        if (panel) panel.hidden = !active;
      });
    });
  });
}

function setupCopyEmail() {
  const button = document.querySelector("#copy-email");
  if (!button) return;
  button.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText("rajput.arun517@gmail.com");
      button.textContent = "Copied";
      window.setTimeout(() => {
        button.textContent = "Copy";
      }, 1600);
    } catch {
      button.textContent = "Use email link";
    }
  });
}

setupTypewriter();
setupNav();
setupScroll();
setupOrbs();
setupCodeFloat();
setupProjects();
setupTabs();
setupCopyEmail();
