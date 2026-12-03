/* ==========================================================================
   Anki EDN — Aperçu interactif (mode verso + Lier les Cartes actif)
   Zero-dependency Shadow DOM viewer compatible mdBook (file:// & https://)
   ========================================================================== */
(function () {
  "use strict";

  function initCardDemo() {
    var root = document.getElementById("anki-edn-card-demo");
    var data = window.ANKI_EDN_DEMO_DATA;
    if (!root || !data || !data.cards || !data.startNid) return;
    if (root.dataset.initialized === "true") return;
    root.dataset.initialized = "true";

    var cards = data.cards;
    var icons = data.icons || {};
    var startNid = String(data.startNid);

    var currentNid = startNid;
    var historyStack = [];
    var isDark = true; // Sombre par défaut (#2f2f31, mode Anki EDN)
    var hidePopoverTimer = null;
    var activeTriggerBtn = null;

    var prefersReducedMotion =
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // --- 1. Toolbar (light DOM, stylée avec les tokens mdBook dans custom.css) ---
    root.innerHTML = "";

    var toolbar = document.createElement("div");
    toolbar.className = "anki-demo-toolbar";
    toolbar.setAttribute("role", "toolbar");
    toolbar.setAttribute("aria-label", "Navigation de l'aperçu interactif Anki EDN");

    var leftGroup = document.createElement("div");
    leftGroup.className = "anki-demo-toolbar-group";

    var backBtn = document.createElement("button");
    backBtn.type = "button";
    backBtn.className = "anki-demo-btn anki-demo-back";
    backBtn.textContent = "← Retour";
    backBtn.disabled = true;
    backBtn.setAttribute("aria-label", "Revenir à la carte précédente (Alt + Flèche gauche)");

    var resetBtn = document.createElement("button");
    resetBtn.type = "button";
    resetBtn.className = "anki-demo-btn anki-demo-reset";
    resetBtn.textContent = "Départ";
    resetBtn.hidden = true;
    resetBtn.setAttribute("aria-label", "Revenir à la carte de départ");

    leftGroup.appendChild(backBtn);
    leftGroup.appendChild(resetBtn);

    var statusEl = document.createElement("div");
    statusEl.className = "anki-demo-status";

    var rightGroup = document.createElement("div");
    rightGroup.className = "anki-demo-toolbar-group";

    var themeBtn = document.createElement("button");
    themeBtn.type = "button";
    themeBtn.className = "anki-demo-btn anki-demo-theme";
    themeBtn.setAttribute("aria-pressed", "true");
    themeBtn.textContent = "Clair";
    themeBtn.setAttribute("aria-label", "Passer la carte en thème clair");

    rightGroup.appendChild(themeBtn);

    toolbar.appendChild(leftGroup);
    toolbar.appendChild(statusEl);
    toolbar.appendChild(rightGroup);

    var liveRegion = document.createElement("div");
    liveRegion.className = "anki-demo-sr-only";
    liveRegion.setAttribute("aria-live", "polite");
    liveRegion.setAttribute("aria-atomic", "true");

    var shadowHost = document.createElement("div");
    shadowHost.className = "anki-demo-host";

    root.appendChild(toolbar);
    root.appendChild(liveRegion);
    root.appendChild(shadowHost);

    // --- 2. Shadow DOM (isolation CSS complète) ---
    var shadow = shadowHost.attachShadow({ mode: "open" });

    var styleEl = document.createElement("style");
    styleEl.textContent = buildShadowCss(icons);
    shadow.appendChild(styleEl);

    var viewport = document.createElement("div");
    viewport.className = "card-viewport nightMode";
    viewport.setAttribute("tabindex", "-1");
    viewport.setAttribute("role", "region");
    viewport.setAttribute("aria-label", "Carte Anki EDN en mode verso");
    shadow.appendChild(viewport);

    var popover = document.createElement("div");
    popover.className = "link-popover";
    popover.setAttribute("role", "tooltip");
    popover.hidden = true;
    viewport.appendChild(popover);

    var cardContainer = document.createElement("div");
    cardContainer.className = "card";
    viewport.appendChild(cardContainer);

    // --- 3. Helpers ---
    function stripHtmlToText(htmlStr) {
      if (!htmlStr) return "";
      var tmp = document.createElement("div");
      tmp.innerHTML = htmlStr;
      return (tmp.textContent || tmp.innerText || "").replace(/\s+/g, " ").trim();
    }

    function buildPreviewSnippet(htmlStr) {
      if (!htmlStr) return "";
      var tmp = document.createElement("div");
      tmp.innerHTML = htmlStr;
      var items = tmp.querySelectorAll("li");
      if (items.length > 0) {
        var ul = document.createElement("ul");
        ul.className = "popover-list";
        var maxItems = Math.min(items.length, 4);
        for (var i = 0; i < maxItems; i++) {
          var li = document.createElement("li");
          li.textContent = (items[i].textContent || "").replace(/\s+/g, " ").trim();
          ul.appendChild(li);
        }
        if (items.length > 4) {
          var more = document.createElement("li");
          more.className = "popover-more";
          more.textContent = "…";
          ul.appendChild(more);
        }
        return ul.outerHTML;
      }
      var txt = (tmp.textContent || "").replace(/\s+/g, " ").trim();
      if (txt.length > 180) txt = txt.slice(0, 177) + "…";
      var p = document.createElement("p");
      p.className = "popover-text";
      p.textContent = txt;
      return p.outerHTML;
    }

    function escapeHtml(str) {
      return String(str)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;");
    }

    function renderTagsHtml(tagsStr) {
      if (!tagsStr) return "";
      var tags = tagsStr.split(/\s+/).filter(Boolean);
      return tags
        .map(function (t) {
          return '<span class="tag-pill">' + escapeHtml(t) + "</span>";
        })
        .join(" ");
    }

    function createSection(opts) {
      var wrapper = document.createElement("div");
      wrapper.className = "section-wrapper";

      var barHider = document.createElement("button");
      barHider.type = "button";
      barHider.className = "barHider " + opts.iconClass + " edn-rang-" + opts.rang;
      barHider.setAttribute("aria-expanded", opts.collapsed ? "false" : "true");
      barHider.setAttribute("aria-label", "Afficher la section " + opts.label);
      barHider.title = "Afficher " + opts.label;

      var section = document.createElement("div");
      section.className = "section";

      var bar = document.createElement("button");
      bar.type = "button";
      bar.className = "bar " + opts.iconClass + " edn-rang-" + opts.rang;
      bar.setAttribute("aria-expanded", opts.collapsed ? "false" : "true");
      bar.setAttribute("aria-label", "Masquer la section " + opts.label);
      bar.title = "Masquer " + opts.label;

      var items = document.createElement("div");
      items.className = "items " + (opts.itemsClass || "");
      items.innerHTML = opts.html;

      if (opts.decorations) {
        if (opts.decorations.tombeCount > 0) {
          var stars = document.createElement("div");
          stars.className = "edn-tombe-stars edn-rang-" + opts.rang;
          stars.textContent = new Array(opts.decorations.tombeCount + 1).join("★");
          stars.title = "Tombé : " + opts.decorations.tombeLabels.join(", ");
          section.appendChild(stars);
          items.classList.add("has-top-badges");
        }
        if (opts.decorations.specialties && opts.decorations.specialties.length > 0) {
          var specDiv = document.createElement("div");
          specDiv.className = "edn-specialty-icons edn-rang-" + opts.rang;
          specDiv.textContent = opts.decorations.specialties.join(" ");
          section.appendChild(specDiv);
          items.classList.add("has-top-badges");
        }
      }

      section.appendChild(bar);
      section.appendChild(items);

      function setCollapsed(collapsed) {
        if (opts.alwaysOpen) return;
        section.hidden = collapsed;
        barHider.hidden = !collapsed;
        bar.setAttribute("aria-expanded", collapsed ? "false" : "true");
        barHider.setAttribute("aria-expanded", collapsed ? "false" : "true");
      }

      if (opts.alwaysOpen) {
        barHider.hidden = true;
        section.hidden = false;
        bar.disabled = true;
        bar.tabIndex = -1;
        bar.removeAttribute("title");
      } else {
        setCollapsed(Boolean(opts.collapsed));
        bar.addEventListener("click", function () {
          setCollapsed(true);
          barHider.focus();
        });
        barHider.addEventListener("click", function () {
          setCollapsed(false);
          bar.focus();
        });
      }

      wrapper.appendChild(barHider);
      wrapper.appendChild(section);
      return wrapper;
    }

    // --- 4. Popover "Lier les Cartes" ---
    function hidePopover() {
      clearTimeout(hidePopoverTimer);
      popover.hidden = true;
      activeTriggerBtn = null;
    }

    function scheduleHidePopover() {
      clearTimeout(hidePopoverTimer);
      hidePopoverTimer = setTimeout(hidePopover, 120);
    }

    function showPopoverForButton(btn) {
      clearTimeout(hidePopoverTimer);
      activeTriggerBtn = btn;
      var targetNid = btn.getAttribute("data-nid");
      var isExternal = btn.getAttribute("data-external") === "true";
      var targetCard = targetNid ? cards[targetNid] : null;

      if (isExternal || !targetCard) {
        popover.innerHTML =
          '<div class="popover-header">' +
          '<span class="popover-badge">Hors aperçu</span>' +
          "</div>" +
          '<p class="popover-text">Carte liée hors aperçu — disponible dans le paquet complet Anki EDN.</p>';
      } else {
        var typeLabel = targetCard.notetype === "syndrome" ? "Syndrome" : "Basique";
        var rangLabel = targetCard.rang && targetCard.rang !== "?" ? "Rang " + targetCard.rang : "";
        var titleHtml =
          targetCard.notetype === "syndrome" ? targetCard.fields.nom : targetCard.fields.recto;
        var bodyHtml =
          targetCard.notetype === "syndrome" ? targetCard.fields.description : targetCard.fields.verso;

        var titleText = stripHtmlToText(titleHtml) || "Carte #" + targetNid;
        var snippetHtml = buildPreviewSnippet(bodyHtml);

        popover.innerHTML =
          '<div class="popover-header">' +
          '<span class="popover-badge">' + escapeHtml(typeLabel) + "</span>" +
          (rangLabel ? '<span class="popover-rang rang-' + escapeHtml(targetCard.rang) + '">' + escapeHtml(rangLabel) + "</span>" : "") +
          "</div>" +
          '<div class="popover-title">' + escapeHtml(titleText) + "</div>" +
          '<div class="popover-body">' + snippetHtml + "</div>" +
          '<div class="popover-hint">Cliquer pour ouvrir cette carte</div>';
      }

      popover.hidden = false;

      // Position smartly inside viewport bounds
      var vpRect = viewport.getBoundingClientRect();
      var btnRect = btn.getBoundingClientRect();
      var popRect = popover.getBoundingClientRect();

      var relLeft = btnRect.left - vpRect.left + viewport.scrollLeft;
      var maxLeft = Math.max(8, viewport.clientWidth - popRect.width - 10);
      var left = Math.min(Math.max(8, relLeft), maxLeft);

      var spaceBelow = vpRect.bottom - btnRect.bottom;
      var top;
      if (spaceBelow >= popRect.height + 12 || btnRect.top - vpRect.top < popRect.height + 12) {
        top = btnRect.bottom - vpRect.top + viewport.scrollTop + 6;
      } else {
        top = btnRect.top - vpRect.top + viewport.scrollTop - popRect.height - 6;
      }

      popover.style.left = left + "px";
      popover.style.top = Math.max(6, top) + "px";
    }

    popover.addEventListener("mouseenter", function () {
      clearTimeout(hidePopoverTimer);
    });
    popover.addEventListener("mouseleave", scheduleHidePopover);

    // --- 5. Rendu d'une carte ---
    function renderCard(nid, options) {
      var card = cards[String(nid)];
      if (!card) return;
      currentNid = String(nid);
      hidePopover();

      cardContainer.innerHTML = "";
      var decorations = {
        tombeCount: (card.tombeStars && card.tombeStars.count) || 0,
        tombeLabels: (card.tombeStars && card.tombeStars.labels) || [],
        specialties: card.specialties || [],
      };

      var rang = card.rang || "?";
      var f = card.fields || {};

      if (card.notetype === "syndrome") {
        if (f.description) {
          cardContainer.appendChild(
            createSection({
              iconClass: "descriptionIcon",
              itemsClass: "description",
              label: "Description",
              html: f.description,
              rang: rang,
              alwaysOpen: true,
              decorations: decorations,
            })
          );
        }
        if (f.nom) {
          cardContainer.appendChild(
            createSection({
              iconClass: "nomIcon",
              itemsClass: "nom",
              label: "Nom du syndrome",
              html: f.nom,
              rang: rang,
              collapsed: false,
            })
          );
        }
      } else {
        if (f.recto) {
          cardContainer.appendChild(
            createSection({
              iconClass: "rectoIcon",
              itemsClass: "recto",
              label: "Recto",
              html: f.recto,
              rang: rang,
              alwaysOpen: true,
              decorations: decorations,
            })
          );
        }
        if (f.verso) {
          cardContainer.appendChild(
            createSection({
              iconClass: "answerIcon",
              itemsClass: "answer",
              label: "Verso",
              html: f.verso,
              rang: rang,
              collapsed: false,
            })
          );
        }
      }

      if (f.infos) {
        cardContainer.appendChild(
          createSection({
            iconClass: "infoSupplementairesIcon",
            itemsClass: "infoSupplementaires",
            label: "Infos supplémentaires",
            html: f.infos,
            rang: rang,
            collapsed: false,
          })
        );
      }

      if (f.cartesLiees) {
        cardContainer.appendChild(
          createSection({
            iconClass: "cartesLieesIcon",
            itemsClass: "cartesLiees",
            label: "Cartes liées",
            html: f.cartesLiees,
            rang: rang,
            collapsed: false,
          })
        );
      }

      if (f.references) {
        cardContainer.appendChild(
          createSection({
            iconClass: "referencesIcon",
            itemsClass: "references",
            label: "Références",
            html: f.references,
            rang: rang,
            collapsed: false,
          })
        );
      }

      if (card.tags) {
        cardContainer.appendChild(
          createSection({
            iconClass: "tagsIcon",
            itemsClass: "tags",
            label: "Tags",
            html: renderTagsHtml(card.tags),
            rang: rang,
            collapsed: true,
          })
        );
      }

      // Wire .clickable_cards buttons
      var linkBtns = cardContainer.querySelectorAll("button.clickable_cards");
      linkBtns.forEach(function (btn) {
        var targetNid = btn.getAttribute("data-nid");
        var isExt = btn.getAttribute("data-external") === "true";
        var targetCard = targetNid ? cards[targetNid] : null;
        var targetTitle = targetCard
          ? stripHtmlToText(targetCard.notetype === "syndrome" ? targetCard.fields.nom : targetCard.fields.recto)
          : "";

        btn.setAttribute(
          "aria-label",
          isExt || !targetCard
            ? btn.textContent + " (carte hors aperçu)"
            : "Ouvrir la carte liée : " + (targetTitle || btn.textContent)
        );

        btn.addEventListener("mouseenter", function () {
          showPopoverForButton(btn);
        });
        btn.addEventListener("mouseleave", scheduleHidePopover);
        btn.addEventListener("focus", function () {
          showPopoverForButton(btn);
        });
        btn.addEventListener("blur", scheduleHidePopover);
        btn.addEventListener("click", function (e) {
          e.preventDefault();
          e.stopPropagation();
          if (isExt || !targetCard) {
            showPopoverForButton(btn);
            return;
          }
          navigateTo(targetNid);
        });
      });

      // Update toolbar state
      backBtn.disabled = historyStack.length === 0;
      resetBtn.hidden = currentNid === startNid && historyStack.length === 0;

      var typeText = card.notetype === "syndrome" ? "Syndrome" : "Basique";
      var rangText = rang !== "?" ? "Rang " + rang : "";
      statusEl.textContent = rangText ? typeText + " · " + rangText : typeText;

      var cardTitle = stripHtmlToText(card.notetype === "syndrome" ? f.nom : f.recto) || "Carte " + currentNid;
      if (options && options.announce) {
        liveRegion.textContent = "Carte affichée : " + cardTitle + " (" + statusEl.textContent + ")";
      }
      if (options && options.focusCard) {
        viewport.focus({ preventScroll: true });
      }
      if (options && options.scrollIntoView) {
        var rect = root.getBoundingClientRect();
        if (rect.top < 0 || rect.top > window.innerHeight * 0.5) {
          root.scrollIntoView({
            behavior: prefersReducedMotion ? "auto" : "smooth",
            block: "nearest",
          });
        }
      }
    }

    function navigateTo(targetNid) {
      if (!cards[String(targetNid)] || String(targetNid) === currentNid) return;
      historyStack.push(currentNid);
      renderCard(targetNid, { announce: true, focusCard: true, scrollIntoView: true });
    }

    function goBack() {
      if (historyStack.length === 0) return;
      var prevNid = historyStack.pop();
      renderCard(prevNid, { announce: true, focusCard: true, scrollIntoView: true });
    }

    function resetToStart() {
      historyStack = [];
      renderCard(startNid, { announce: true, focusCard: true, scrollIntoView: true });
    }

    backBtn.addEventListener("click", goBack);
    resetBtn.addEventListener("click", resetToStart);

    themeBtn.addEventListener("click", function () {
      isDark = !isDark;
      viewport.classList.toggle("nightMode", isDark);
      themeBtn.setAttribute("aria-pressed", String(isDark));
      themeBtn.textContent = isDark ? "Clair" : "Sombre";
      themeBtn.setAttribute(
        "aria-label",
        isDark ? "Passer la carte en thème clair" : "Passer la carte en thème sombre"
      );
    });

    // Keyboard shortcuts inside the demo (Escape closes popover, Alt+ArrowLeft goes back)
    root.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && !popover.hidden) {
        e.stopPropagation();
        var toFocus = activeTriggerBtn;
        hidePopover();
        if (toFocus && typeof toFocus.focus === "function") toFocus.focus();
      } else if (e.altKey && e.key === "ArrowLeft") {
        if (historyStack.length > 0) {
          e.preventDefault();
          e.stopPropagation();
          goBack();
        }
      }
    });

    shadow.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && !popover.hidden) {
        e.stopPropagation();
        var toFocus = activeTriggerBtn;
        hidePopover();
        if (toFocus && typeof toFocus.focus === "function") toFocus.focus();
      } else if (e.altKey && e.key === "ArrowLeft") {
        if (historyStack.length > 0) {
          e.preventDefault();
          e.stopPropagation();
          goBack();
        }
      }
    });

    // Initial render
    renderCard(startNid, { announce: false, focusCard: false, scrollIntoView: false });
  }

  function buildShadowCss(icons) {
    return (
      /* css */ `
      :host {
        display: block;
        font-family: Arial, Helvetica, sans-serif;
      }
      *, *::before, *::after {
        box-sizing: border-box;
      }
      .card-viewport {
        position: relative;
        background-color: #ffffff;
        color: #222222;
        padding: 18px 16px 20px;
        min-height: 300px;
        outline: none;
      }
      .card-viewport.nightMode {
        background-color: #2f2f31;
        color: #ffffff;
      }
      .card {
        font-family: Arial, Helvetica, sans-serif;
        font-size: 16px;
        line-height: 1.45;
        text-align: center;
        max-width: 100%;
        margin: 0 auto;
        display: flex;
        flex-direction: column;
        gap: 10px;
      }
      .section-wrapper {
        display: flex;
        flex-direction: column;
      }
      .section {
        display: flex;
        align-items: stretch;
        position: relative;
        border: 1px solid #d0d1d5;
        border-radius: 5px;
        background: rgba(255, 255, 255, 0.55);
        min-height: 44px;
      }
      .nightMode .section {
        background: rgba(255, 255, 255, 0.04);
        border-color: #4b5563;
      }
      .section[hidden], .barHider[hidden] {
        display: none !important;
      }
      .bar, .barHider {
        flex: 0 0 36px;
        width: 36px;
        min-height: 36px;
        border: none;
        border-right: 2px solid #d0d1d5;
        border-radius: 4px 0 0 4px;
        background-color: #365899;
        background-repeat: no-repeat;
        background-position: center center;
        background-size: 22px 22px;
        cursor: pointer;
        padding: 0;
        transition: filter 0.15s ease;
      }
      .bar:disabled {
        cursor: default;
      }
      .bar:not(:disabled):hover,
      .barHider:hover {
        filter: brightness(1.12);
      }
      .bar:focus-visible,
      .barHider:focus-visible {
        outline: 2px solid #38bdf8;
        outline-offset: 1px;
      }
      .barHider {
        border-radius: 5px;
        border: 1px solid #d0d1d5;
        align-self: flex-start;
      }
      .nightMode .barHider {
        border-color: #4b5563;
      }
      /* Couleurs de rang */
      .edn-rang-A { background-color: #111827 !important; }
      .edn-rang-B { background-color: #3182CE !important; }
      .edn-rang-C { background-color: #38A169 !important; }

      /* Icônes officielles */
      .rectoIcon { background-image: url("${icons.rectoIcon || ""}"); }
      .answerIcon { background-image: url("${icons.answerIcon || ""}"); }
      .descriptionIcon { background-image: url("${icons.descriptionIcon || ""}"); }
      .nomIcon { background-image: url("${icons.nomIcon || ""}"); }
      .infoSupplementairesIcon { background-image: url("${icons.infoSupplementairesIcon || ""}"); }
      .cartesLieesIcon { background-image: url("${icons.cartesLieesIcon || ""}"); }
      .referencesIcon { background-image: url("${icons.referencesIcon || ""}"); }
      .tagsIcon { background-image: url("${icons.tagsIcon || ""}"); }

      .items {
        flex: 1 1 auto;
        min-width: 0;
        padding: 10px 14px;
        text-align: center;
      }
      .items.has-top-badges {
        padding-left: 46px;
        padding-right: 46px;
      }
      .items.recto, .items.nom {
        font-weight: 600;
        font-size: 1.05em;
      }
      .items ul, .items ol {
        text-align: left;
        margin: 4px 0;
        padding-left: 24px;
      }
      .items > ul:first-child,
      .items > ol:first-child {
        margin-top: 0;
      }
      .items > ul:last-child,
      .items > ol:last-child {
        margin-bottom: 0;
      }
      .items li {
        padding-bottom: 4px;
      }
      .items li:last-child {
        padding-bottom: 0;
      }
      .items.cartesLiees {
        text-align: left;
        line-height: 1.75;
        font-size: 0.94em;
      }
      .items.references {
        font-size: 0.85em;
        opacity: 0.88;
      }
      .items.tags {
        text-align: left;
        line-height: 1.8;
      }
      .tag-pill {
        display: inline-block;
        background-color: #f1f5f9;
        color: #1e293b;
        border-radius: 4px;
        padding: 2px 7px;
        margin: 2px 3px 2px 0;
        font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
        font-size: 0.75em;
        font-weight: 500;
      }
      .card b, .card strong { color: CornFlowerBlue; }
      .card u { font-weight: bold; color: Tomato; }
      .card i { color: MediumTurquoise; }

      /* Badges haut de carte : étoiles tombé & spécialités */
      .edn-tombe-stars,
      .edn-specialty-icons {
        position: absolute;
        top: 6px;
        font-size: 0.82em;
        line-height: 1.2;
        padding: 2px 6px;
        border-radius: 4px;
        border: 1px solid #cbd5e1;
        background: rgba(255, 255, 255, 0.88);
        color: #1e293b;
        z-index: 2;
      }
      .nightMode .edn-tombe-stars,
      .nightMode .edn-specialty-icons {
        background: rgba(30, 41, 59, 0.85);
        color: #f8fafc;
      }
      .edn-tombe-stars {
        left: 44px;
        color: #d97706;
      }
      .nightMode .edn-tombe-stars {
        color: #fbbf24;
      }
      .edn-specialty-icons {
        right: 8px;
      }
      .edn-tombe-stars.edn-rang-A, .edn-specialty-icons.edn-rang-A { border-color: #111827; }
      .edn-tombe-stars.edn-rang-B, .edn-specialty-icons.edn-rang-B { border-color: #3182CE; }
      .edn-tombe-stars.edn-rang-C, .edn-specialty-icons.edn-rang-C { border-color: #38A169; }

      /* Badges cliquables Lier les Cartes */
      button.clickable_cards {
        font-family: "Lucida Console", Monaco, ui-monospace, monospace;
        font-weight: 600;
        color: #b45309;
        background-color: #fffbf5;
        border: 1px solid #e5c98e;
        border-radius: 4px;
        display: inline-block;
        font-size: 13px;
        line-height: 16px;
        padding: 2px 7px;
        margin: 1px 3px;
        cursor: pointer;
        vertical-align: baseline;
        transition: background-color 0.15s ease, border-color 0.15s ease, transform 0.1s ease;
      }
      button.clickable_cards:hover,
      button.clickable_cards:focus-visible {
        background-color: #fef3c7;
        border-color: #d97706;
        outline: 2px solid #f59e0b;
        outline-offset: 1px;
      }
      button.clickable_cards[data-external="true"] {
        color: #64748b;
        background-color: #f1f5f9;
        border-color: #cbd5e1;
      }
      .nightMode button.clickable_cards[data-external="true"] {
        color: #cbd5e1;
        background-color: #334155;
        border-color: #475569;
      }

      /* Popover d'aperçu au survol / focus */
      .link-popover {
        position: absolute;
        z-index: 50;
        width: min(330px, calc(100% - 20px));
        background: #ffffff;
        color: #1e293b;
        border: 1px solid #cbd5e1;
        border-top: 3px solid #007398;
        border-radius: 6px;
        box-shadow: 0 8px 22px rgba(0, 0, 0, 0.28);
        padding: 10px 12px;
        text-align: left;
        font-size: 13px;
        line-height: 1.4;
      }
      .nightMode .link-popover {
        background: #1e293b;
        color: #f8fafc;
        border-color: #475569;
        border-top-color: #38bdf8;
      }
      .link-popover[hidden] {
        display: none;
      }
      .popover-header {
        display: flex;
        align-items: center;
        gap: 6px;
        margin-bottom: 5px;
      }
      .popover-badge, .popover-rang {
        font-size: 11px;
        font-weight: 700;
        padding: 1px 6px;
        border-radius: 3px;
        text-transform: uppercase;
        letter-spacing: 0.03em;
      }
      .popover-badge {
        background: #e2e8f0;
        color: #1e293b;
      }
      .nightMode .popover-badge {
        background: #334155;
        color: #e2e8f0;
      }
      .popover-rang {
        color: #ffffff;
        background: #365899;
      }
      .popover-rang.rang-A { background: #111827; }
      .popover-rang.rang-B { background: #3182CE; }
      .popover-rang.rang-C { background: #38A169; }
      .popover-title {
        font-weight: 700;
        font-size: 13.5px;
        margin-bottom: 5px;
      }
      .popover-list {
        margin: 0;
        padding-left: 18px;
      }
      .popover-list li {
        margin-bottom: 2px;
      }
      .popover-more {
        list-style: none;
        opacity: 0.7;
      }
      .popover-text {
        margin: 0;
      }
      .popover-hint {
        margin-top: 7px;
        padding-top: 5px;
        border-top: 1px solid rgba(148, 163, 184, 0.35);
        font-size: 11.5px;
        color: #007398;
        font-weight: 600;
      }
      .nightMode .popover-hint {
        color: #38bdf8;
      }

      @media (max-width: 560px) {
        .card-viewport {
          padding: 12px 8px 14px;
        }
        .card {
          font-size: 14.5px;
        }
        .items {
          padding: 8px 10px;
        }
        .items.has-top-badges {
          padding-top: 28px;
          padding-left: 10px;
          padding-right: 10px;
        }
        .edn-tombe-stars {
          left: 42px;
        }
      }
    `
    );
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initCardDemo);
  } else {
    initCardDemo();
  }
})();
