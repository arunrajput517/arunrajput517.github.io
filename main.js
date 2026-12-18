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
  "JavaScript Engineer",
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
  const words = ["</>", "{}", "React", "Angular", "Node.js", "WebSocket", "TypeScript", "=>", "async", "useMemo"];
  words.forEach((word, index) => {
    const item = document.createElement("span");
    item.textContent = word;
    item.style.top = `${8 + ((index * 9) % 82)}%`;
    item.style.left = `${4 + ((index * 11) % 90)}%`;
    item.style.animationDelay = `${index * 0.35}s`;
    item.style.animationDuration = `${4.5 + (index % 4)}s`;
    item.style.fontSize = `${0.75 + (index % 3) * 0.12}rem`;
    host.append(item);
  });
}

function chipList(items) {
  return items.map((item) => `<span>${item}</span>`).join("");
}

function renderProjects(filter = "All") {
  const grid = document.querySelector("#project-grid");
  if (!grid) return;

  const cards = projects
    .filter((project) => filter === "All" || project.category === filter)
    .map((project, index) => {
      const card = document.createElement("article");
      card.className = "project-card tilt-card border-chase";
      if (!reduceMotion) {
        card.classList.add("is-entering");
        card.style.animationDelay = `${Math.min(index, 8) * 0.07}s`;
      }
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
    });

  grid.replaceChildren(...cards);
  setupTilt(grid.querySelectorAll(".tilt-card"));
}

function scrambleText(node, finalText) {
  const glyphs = "!<>-_\\/[]{}—=+*^?#________";
  let frame = 0;
  const total = Math.max(12, finalText.length * 2);

  const tick = () => {
    const progress = frame / total;
    const settled = Math.floor(progress * finalText.length);
    let output = "";
    for (let i = 0; i < finalText.length; i += 1) {
      if (i < settled) {
        output += finalText[i];
      } else if (finalText[i] === " ") {
        output += " ";
      } else {
        output += glyphs[Math.floor(Math.random() * glyphs.length)];
      }
    }
    node.textContent = output;
    frame += 1;
    if (frame <= total) {
      window.requestAnimationFrame(tick);
    } else {
      node.textContent = finalText;
    }
  };

  window.requestAnimationFrame(tick);
}

function setupReveal() {
  const nodes = [...document.querySelectorAll(".reveal")];
  if (!nodes.length) return;

  if (reduceMotion) {
    nodes.forEach((node) => node.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        const title = entry.target.querySelector(".decode-title") || (entry.target.classList.contains("decode-title") ? entry.target : null);
        if (title && title.dataset.text && !title.dataset.decoded) {
          title.dataset.decoded = "1";
          scrambleText(title, title.dataset.text);
        }
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
  );

  nodes.forEach((node) => observer.observe(node));
}

function setupBoot() {
  const screen = document.querySelector("#boot-screen");
  const log = document.querySelector("#boot-log");
  const bar = document.querySelector("#boot-bar");
  if (!screen || !log || reduceMotion) {
    document.body.classList.remove("is-booting");
    document.querySelector("#hero")?.classList.add("hero-enter");
    return;
  }

  const lines = [
    "> boot portfolio.exe",
    "> load profile: Arun Thakur",
    "> mount stack: React.js · Angular · Node.js",
    "> sync projects ............ ok",
    "> render interface ......... ready",
  ];

  let index = 0;
  const write = () => {
    if (index < lines.length) {
      log.textContent += `${lines[index]}\n`;
      if (bar) bar.style.width = `${((index + 1) / lines.length) * 100}%`;
      index += 1;
      window.setTimeout(write, 280);
      return;
    }
    window.setTimeout(() => {
      document.body.classList.remove("is-booting");
      document.querySelector("#hero")?.classList.add("hero-enter");
      const title = document.querySelector(".glitch-title");
      if (title) {
        title.classList.add("is-glitching");
        window.setTimeout(() => title.classList.remove("is-glitching"), 1200);
      }
    }, 350);
  };

  write();
}

function setupCursorTrail() {
  if (reduceMotion) return;
  const glow = document.querySelector("#cursor-glow");
  const canvas = document.querySelector("#trail-canvas");
  if (!(canvas instanceof HTMLCanvasElement)) return;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const points = [];
  let width = 0;
  let height = 0;
  let mx = -999;
  let my = -999;

  const resize = () => {
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = width;
    canvas.height = height;
  };

  const draw = () => {
    ctx.clearRect(0, 0, width, height);
    for (let i = 0; i < points.length; i += 1) {
      const point = points[i];
      point.life -= 0.02;
      point.y -= 0.35;
      if (point.life <= 0) {
        points.splice(i, 1);
        i -= 1;
        continue;
      }
      ctx.beginPath();
      ctx.fillStyle = `rgba(93, 206, 122, ${point.life * 0.55})`;
      ctx.arc(point.x, point.y, point.size * point.life, 0, Math.PI * 2);
      ctx.fill();
    }
    window.requestAnimationFrame(draw);
  };

  window.addEventListener(
    "pointermove",
    (event) => {
      mx = event.clientX;
      my = event.clientY;
      if (glow) {
        glow.style.opacity = "1";
        glow.style.transform = `translate(${mx}px, ${my}px)`;
      }
      points.push({
        x: mx + (Math.random() * 10 - 5),
        y: my + (Math.random() * 10 - 5),
        size: 2 + Math.random() * 3.5,
        life: 1,
      });
      if (points.length > 48) points.splice(0, points.length - 48);
    },
    { passive: true }
  );

  window.addEventListener(
    "pointerleave",
    () => {
      if (glow) glow.style.opacity = "0";
    },
    { passive: true }
  );

  resize();
  window.addEventListener("resize", resize);
  draw();
}

function setupTilt(nodes) {
  if (reduceMotion) return;
  const cards = nodes || document.querySelectorAll(".tilt-card");
  cards.forEach((card) => {
    if (card.dataset.tiltBound) return;
    card.dataset.tiltBound = "1";

    card.addEventListener("pointermove", (event) => {
      const rect = card.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width;
      const y = (event.clientY - rect.top) / rect.height;
      const rotateY = (x - 0.5) * 16;
      const rotateX = (0.5 - y) * 12;
      card.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-8px) scale(1.02)`;
    });

    card.addEventListener("pointerleave", () => {
      card.style.transform = "";
    });
  });
}

function setupCounters() {
  const counters = [...document.querySelectorAll("[data-count]")];
  if (!counters.length) return;

  const animate = (node) => {
    const target = Number(node.getAttribute("data-count") || "0");
    const suffix = node.getAttribute("data-suffix") || "";
    if (reduceMotion) {
      node.textContent = `${target}${suffix}`;
      return;
    }
    const duration = 1100;
    const start = performance.now();
    const tick = (now) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - (1 - progress) ** 3;
      node.textContent = `${Math.round(target * eased)}${suffix}`;
      if (progress < 1) window.requestAnimationFrame(tick);
    };
    window.requestAnimationFrame(tick);
  };

  if (reduceMotion) {
    counters.forEach(animate);
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        animate(entry.target);
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.5 }
  );

  counters.forEach((node) => observer.observe(node));
}

function setupMatrixRain() {
  const host = document.querySelector("#matrix-rain");
  if (!host || reduceMotion) return;
  const streams = ["01", "<>", "{}", "λ", "=>", "||", "&&", "fn", "ui", "ws"];
  for (let i = 0; i < 18; i += 1) {
    const item = document.createElement("span");
    item.textContent = Array.from({ length: 8 }, () => streams[i % streams.length]).join(" ");
    item.style.left = `${(i * 5.5 + (i % 3)) % 100}%`;
    item.style.animationDuration = `${7 + (i % 6)}s`;
    item.style.animationDelay = `${(i % 8) * 0.45}s`;
    host.append(item);
  }
}

function setupGlitchLoop() {
  const title = document.querySelector(".glitch-title");
  if (!title || reduceMotion) return;
  window.setInterval(() => {
    title.classList.add("is-glitching");
    window.setTimeout(() => title.classList.remove("is-glitching"), 450);
  }, 6500);
}

function setupRipple() {
  document.addEventListener("click", (event) => {
    const button = event.target.closest(".btn");
    if (!(button instanceof HTMLElement) || reduceMotion) return;
    const rect = button.getBoundingClientRect();
    const ink = document.createElement("span");
    ink.className = "ripple-ink";
    const size = Math.max(rect.width, rect.height);
    ink.style.width = `${size}px`;
    ink.style.height = `${size}px`;
    ink.style.left = `${event.clientX - rect.left - size / 2}px`;
    ink.style.top = `${event.clientY - rect.top - size / 2}px`;
    button.append(ink);
    window.setTimeout(() => ink.remove(), 600);
  });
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

setupBoot();
setupTypewriter();
setupNav();
setupScroll();
setupOrbs();
setupCodeFloat();
setupMatrixRain();
setupCursorTrail();
setupProjects();
setupReveal();
setupTilt();
setupCounters();
setupGlitchLoop();
setupRipple();
setupTabs();
setupCopyEmail();
