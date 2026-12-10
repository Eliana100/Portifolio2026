/* =========================================================
   NAVEGAÇÃO DE SERVIÇOS
   Mantém apenas um detalhe aberto por vez.
   ========================================================= */
const serviceItems = [...document.querySelectorAll(".service-item")];

serviceItems.forEach((item) => {
  item.addEventListener("toggle", () => {
    if (!item.open) return;

    serviceItems.forEach((otherItem) => {
      if (otherItem !== item) otherItem.open = false;
    });
  });
});

/* =========================================================
   PROJETOS: busca, filtros e contador
   ========================================================= */
const projectGrid = document.querySelector("#project-grid");

if (projectGrid) {
  const projectCards = [...projectGrid.querySelectorAll(".project-card")];
  const filterButtons = [...document.querySelectorAll(".filter-button")];
  const searchInput = document.querySelector("#project-search");
  const projectCount = document.querySelector("#project-count");
  const emptyState = document.querySelector("#projects-empty");
  let activeFilter = "all";

  const normalizeText = (value) =>
    value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();

  const updateProjects = () => {
    const searchTerm = normalizeText(searchInput.value);
    const hasFilters = activeFilter !== "all" || searchTerm.length > 0;
    let visibleCount = 0;

    projectGrid.classList.toggle("has-filters", hasFilters);

    projectCards.forEach((card) => {
      const matchesCategory = activeFilter === "all" || card.dataset.category === activeFilter;
      const searchableText = normalizeText(`${card.dataset.search} ${card.textContent}`);
      const matchesSearch = searchableText.includes(searchTerm);
      const isVisible = matchesCategory && matchesSearch;

      card.hidden = !isVisible;
      if (isVisible) visibleCount += 1;
    });

    projectCount.textContent = `${visibleCount} ${visibleCount === 1 ? "projeto" : "projetos"}`;
    emptyState.hidden = visibleCount > 0;
  };

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      activeFilter = button.dataset.filter;

      filterButtons.forEach((filterButton) => {
        const isActive = filterButton === button;
        filterButton.classList.toggle("is-active", isActive);
        filterButton.setAttribute("aria-pressed", String(isActive));
      });

      updateProjects();
    });
  });

  searchInput.addEventListener("input", updateProjects);
  updateProjects();
}

/* =========================================================
   CASES: modal nativo preenchido pelo card selecionado
   ========================================================= */
const caseDialog = document.querySelector("#case-dialog");

if (caseDialog) {
  const caseImage = document.querySelector("#case-dialog-image");
  const caseSlug = document.querySelector("#case-dialog-slug");
  const caseStatus = document.querySelector("#case-dialog-status");
  const caseTitle = document.querySelector("#case-dialog-title");
  const caseSummary = document.querySelector("#case-dialog-summary");
  const caseTags = document.querySelector("#case-dialog-tags");
  const openCaseButtons = document.querySelectorAll(".project-open-case");
  const contactLink = document.querySelector("#case-dialog-contact");

  openCaseButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const card = button.closest(".project-card");
      const projectImage = card.querySelector(".project-image img");
      const projectMeta = card.querySelectorAll(".project-meta > span");

      caseImage.src = projectImage.currentSrc || projectImage.src;
      caseImage.alt = projectImage.alt;
      caseSlug.textContent = projectMeta[0].textContent;
      caseStatus.textContent = projectMeta[1].textContent;
      caseTitle.textContent = card.querySelector("h3").textContent;
      caseSummary.textContent = card.querySelector(".project-body > p").textContent;
      caseTags.replaceChildren();

      card.querySelectorAll(".project-tags span").forEach((tag) => {
        const modalTag = document.createElement("span");
        modalTag.textContent = tag.textContent;
        caseTags.append(modalTag);
      });

      caseDialog.showModal();
    });
  });

  caseDialog.addEventListener("click", (event) => {
    if (event.target === caseDialog) caseDialog.close();
  });

  contactLink.addEventListener("click", () => caseDialog.close());
}

/* =========================================================
   BRIEFING: monta e copia uma mensagem para compartilhar
   ========================================================= */
const briefingForm = document.querySelector("#briefing-form");

if (briefingForm) {
  const feedback = document.querySelector("#briefing-feedback");
  let feedbackTimer;

  const copyText = async (text) => {
    if (navigator.clipboard?.writeText) {
      try {
        await navigator.clipboard.writeText(text);
        return true;
      } catch {
        // Tenta a alternativa compatível com páginas servidas sem HTTPS.
      }
    }

    const temporaryField = document.createElement("textarea");
    temporaryField.value = text;
    temporaryField.setAttribute("readonly", "");
    temporaryField.style.position = "fixed";
    temporaryField.style.opacity = "0";
    document.body.append(temporaryField);
    temporaryField.select();

    let copied = false;
    try {
      copied = document.execCommand("copy");
    } catch {
      copied = false;
    }
    temporaryField.remove();
    return copied;
  };

  briefingForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const name = briefingForm.elements.name.value.trim() || "uma pessoa interessada";
    const projectType = briefingForm.elements.projectType.value;
    const message = briefingForm.elements.message.value.trim() || "Ainda vou detalhar a ideia.";
    const briefing = `Oi, Lili! Meu nome é ${name}.\nTipo de projeto: ${projectType}\nO que eu preciso: ${message}`;
    const copied = await copyText(briefing);

    feedback.textContent = copied
      ? "Briefing copiado. Agora é só colar na sua mensagem."
      : "Não consegui copiar automaticamente. Selecione e copie seus dados.";

    window.clearTimeout(feedbackTimer);
    feedbackTimer = window.setTimeout(() => {
      feedback.textContent = "";
    }, 5000);
  });
}

/* Atualiza o ano do rodapé automaticamente. */
const currentYear = document.querySelector("#current-year");
if (currentYear) currentYear.textContent = new Date().getFullYear();