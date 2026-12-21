const communities = [
  {
    code: "corazones",
    name: "Corazones",
    color: "#AC365B",
    cheer: "¡{name}, tu presencia puede acompañar a quien lo necesita!",
  },
  {
    code: "conocimiento",
    name: "Conocimiento",
    color: "#345FA9",
    cheer: "¡{name}, lo que sabes puede abrir un camino!",
  },
  {
    code: "bienestar",
    name: "Bienestar",
    color: "#12836D",
    cheer: "¡{name}, cuidar también es una forma de servir!",
  },
  {
    code: "accion",
    name: "Acción",
    color: "#A96810",
    cheer: "¡{name}, tus manos pueden mover el territorio!",
  },
  {
    code: "innovacion",
    name: "Innovación",
    color: "#7950AE",
    cheer: "¡{name}, tus ideas pueden transformar realidades!",
  },
  {
    code: "conexiones",
    name: "Conexiones",
    color: "#187D8E",
    cheer: "¡{name}, puedes acercar a quienes pueden servirse juntos!",
  },
];

const communityCodes = new Set(communities.map((item) => item.code));

function styleName(raw) {
  const cleaned = String(raw || "")
    .replace(/[^\p{L}\p{M}'’\s-]/gu, "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 40);
  if (!cleaned) return "";
  const letters = cleaned.replace(/[^\p{L}]/gu, "");
  const shouting = letters.length > 1 && cleaned === cleaned.toLocaleUpperCase("es");
  const base = shouting ? cleaned.toLocaleLowerCase("es") : cleaned;
  return base.replace(/(^|[\s'’-])(\p{L})/gu, (_, sep, letter) => sep + letter.toLocaleUpperCase("es"));
}

function isValidName(raw) {
  const name = styleName(raw);
  return name.replace(/[^\p{L}]/gu, "").length >= 2;
}

function belongingLine(name) {
  return name ? `¡${name}, aquí hay un lugar para ti!` : "";
}

function identityLine(name, community) {
  return `${name} MUEVE ${community}.`;
}

function communityByCode(code) {
  return communities.find((item) => item.code === code) || null;
}

function communityCheer(name, community) {
  if (!community) return "";
  return community.cheer.replace("{name}", name);
}

function emptyMemory() {
  return { rawName: "", selected: [], principal: null, exploring: null };
}

function applyName(memory, rawName) {
  const next = { ...memory, rawName: String(rawName || "") };
  if (!isValidName(next.rawName)) {
    return { ...emptyMemory(), rawName: next.rawName };
  }
  return next;
}

function toggleCommunity(memory, code) {
  if (!isValidName(memory.rawName) || !communityCodes.has(code)) return memory;
  if (memory.selected.includes(code)) {
    const selected = memory.selected.filter((item) => item !== code);
    const principal = memory.principal === code ? selected[0] || null : memory.principal;
    return {
      ...memory,
      selected,
      principal,
      exploring: principal,
    };
  }
  return {
    ...memory,
    selected: [...memory.selected, code],
    principal: memory.principal || code,
    exploring: code,
  };
}

function preferCommunity(memory, code) {
  if (!memory.selected.includes(code)) return memory;
  return { ...memory, principal: code, exploring: code };
}

const marks = {
  corazones: '<svg viewBox="0 0 32 32" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M16 25.2c-.3 0-7.6-4.4-7.6-9.8 0-2.6 1.9-4.5 4.3-4.5 1.5 0 2.6.8 3.3 2 .7-1.2 1.8-2 3.3-2 2.4 0 4.3 1.9 4.3 4.5 0 5.4-7.3 9.8-7.6 9.8z"/></svg>',
  conocimiento: '<svg viewBox="0 0 32 32" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M6.5 9.5h8.2c1 0 2 .5 2.5 1.3V24c-.6-.7-1.7-1.1-2.8-1.1H6.5V9.5z"/><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M25.5 9.5h-8.2c-1 0-2 .5-2.5 1.3V24c.6-.7 1.7-1.1 2.8-1.1h7.9V9.5z"/></svg>',
  bienestar: '<svg viewBox="0 0 32 32" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M16 26c0-7.2 3.4-12.4 11-14.2-1.2 8.6-5.4 14.2-11 14.2z"/><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M16 26C16 18.8 12.6 13.6 5 11.8 6.2 20.4 10.4 26 16 26z"/><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" d="M16 26V15"/></svg>',
  accion: '<svg viewBox="0 0 32 32" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" d="M5 11h11"/><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M12 7.5 16.5 11 12 14.5"/><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" d="M9 21h11"/><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M16 17.5 20.5 21 16 24.5"/></svg>',
  innovacion: '<svg viewBox="0 0 32 32" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" d="M16 5.5v4.2M16 22.3V26.5M5.5 16h4.2M22.3 16H26.5"/><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" d="M8.8 8.8l3 3M20.2 20.2l3 3M23.2 8.8l-3 3M11.8 20.2l-3 3"/><circle cx="16" cy="16" r="2.4" fill="currentColor"/></svg>',
  conexiones: '<svg viewBox="0 0 32 32" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" d="M12.2 15.2 19.2 11.4M12.2 16.8l7 3.8"/><circle cx="9" cy="16" r="2.3" fill="currentColor"/><circle cx="22.5" cy="10" r="2.3" fill="currentColor"/><circle cx="22.5" cy="22" r="2.3" fill="currentColor"/></svg>',
};

let memory = emptyMemory();

function selectionLabel(community) {
  const on = memory.selected.includes(community.code);
  const principal = memory.principal === community.code;
  if (principal) return "Elegida · comunidad principal";
  if (on) return "Elegida";
  return "Tocar para elegir";
}

function mountExperience() {
  const input = document.querySelector("[data-name]");
  const welcome = document.querySelector("[data-welcome]");
  const discovery = document.querySelector("[data-discovery]");
  const identities = document.querySelector("[data-identities]");
  const title = document.querySelector("[data-identities-title]");
  const reply = document.querySelector("[data-community-reply]");
  const replyCommunity = document.querySelector("[data-reply-community]");
  const replyCheer = document.querySelector("[data-reply-cheer]");
  const summary = document.querySelector("[data-summary]");
  if (!input || !welcome || !discovery || !identities) return;

  identities.innerHTML = communities.map((community) => `
    <div class="identity-wrap">
      <button type="button" class="identity" data-code="${community.code}" aria-pressed="false" style="--tone:${community.color}">
        <span class="identity-state">Tocar para elegir</span>
        <span class="identity-mark">${marks[community.code]}</span>
        <strong class="identity-line"></strong>
      </button>
      <button type="button" class="principal-choice" data-principal="${community.code}" hidden>Dejar MUEVE ${community.name} como principal</button>
    </div>
  `).join("");

  identities.querySelectorAll("[data-code]").forEach((button) => {
    button.addEventListener("click", () => {
      memory = toggleCommunity(memory, button.dataset.code);
      paint();
    });
  });
  identities.querySelectorAll("[data-principal]").forEach((button) => {
    button.addEventListener("click", () => {
      memory = preferCommunity(memory, button.dataset.principal);
      paint();
    });
  });

  function paint() {
    const name = styleName(memory.rawName);
    const ready = isValidName(memory.rawName);
    document.body.classList.toggle("has-name", ready);
    if (input.value !== memory.rawName) input.value = memory.rawName;

    if (!ready) {
      welcome.hidden = true;
      welcome.textContent = "";
      discovery.hidden = true;
      if (reply) reply.hidden = true;
      if (summary) {
        summary.hidden = true;
        summary.replaceChildren();
      }
      return;
    }

    welcome.hidden = false;
    welcome.textContent = belongingLine(name);
    discovery.hidden = false;
    if (title) title.textContent = `${name}, así se vería tu nombre`;

    communities.forEach((community) => {
      const button = identities.querySelector(`[data-code="${community.code}"]`);
      const principalButton = identities.querySelector(`[data-principal="${community.code}"]`);
      if (!button) return;
      const on = memory.selected.includes(community.code);
      const principal = memory.principal === community.code;
      button.setAttribute("aria-pressed", String(on));
      button.classList.toggle("is-principal", principal);
      button.classList.toggle("is-exploring", memory.exploring === community.code);
      const state = button.querySelector(".identity-state");
      const line = button.querySelector(".identity-line");
      if (state) state.textContent = selectionLabel(community);
      if (line) line.textContent = identityLine(name, community.name);
      if (principalButton) {
        principalButton.hidden = !(memory.selected.length > 1 && on && !principal);
      }
    });

    const exploring = communityByCode(memory.exploring);
    if (reply && replyCommunity && replyCheer) {
      if (exploring) {
        reply.hidden = false;
        reply.style.setProperty("--tone", exploring.color);
        replyCommunity.textContent = `MUEVE ${exploring.name}`;
        replyCheer.textContent = communityCheer(name, exploring);
      } else {
        reply.hidden = true;
        replyCommunity.textContent = "";
        replyCheer.textContent = "";
      }
    }

    if (summary) {
      const principal = communityByCode(memory.principal);
      if (principal) {
        const others = memory.selected
          .filter((code) => code !== memory.principal)
          .map((code) => `MUEVE ${communityByCode(code).name}`);
        summary.hidden = false;
        summary.replaceChildren();
        const main = document.createElement("p");
        main.innerHTML = `<strong>Comunidad principal:</strong> MUEVE ${principal.name}`;
        summary.append(main);
        const extra = document.createElement("p");
        extra.textContent = others.length
          ? `También elegidas: ${others.join(", ")}`
          : "Puedes sumar otras comunidades. Toca de nuevo una elegida para quitarla.";
        summary.append(extra);
      } else {
        summary.hidden = true;
        summary.replaceChildren();
      }
    }
  }

  input.addEventListener("input", () => {
    memory = applyName(memory, input.value);
    paint();
  });

  paint();
}

mountExperience();
