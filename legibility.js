// Mantiene todo el texto visible en un mínimo de 19 px sin reducir titulares mayores.
(() => {
  const MIN_FONT_SIZE = 19;
  const changes = new Map();
  const pseudoRules = new Set();
  const style = document.createElement("style");
  style.id = "minimum-readable-text-rules";
  document.head.appendChild(style);

  const hasDirectText = element => [...element.childNodes].some(node =>
    node.nodeType === Node.TEXT_NODE && node.nodeValue.trim()
  );

  function raiseFontSize(element) {
    if (!(element instanceof HTMLElement || element instanceof SVGElement)) return;
    if (["SCRIPT", "STYLE", "NOSCRIPT", "TITLE"].includes(element.tagName)) return;

    const minFontSize = element.closest?.(".co-repair-ending") ? 12 : MIN_FONT_SIZE;

    if (getComputedStyle(element).fontFamily.toLowerCase().includes("fuente unificada")) {
      element.classList.add("fuente-unificada-uppercase");
    }

    const isTextControl = ["BUTTON", "INPUT", "SELECT", "TEXTAREA", "OPTION"].includes(element.tagName);
    if ((hasDirectText(element) || element.hasAttribute("placeholder") || isTextControl) && !changes.has(element)) {
      const computed = getComputedStyle(element);
      const fontSize = parseFloat(computed.fontSize);
      if (fontSize < minFontSize) {
        changes.set(element, {
          fontSize: element.style.getPropertyValue("font-size"),
          fontPriority: element.style.getPropertyPriority("font-size"),
          lineHeight: element.style.getPropertyValue("line-height"),
          linePriority: element.style.getPropertyPriority("line-height"),
        });
        element.style.setProperty("font-size", `${minFontSize}px`, "important");
        const lineHeight = parseFloat(computed.lineHeight);
        if (Number.isFinite(lineHeight) && lineHeight < minFontSize * 1.15) {
          element.style.setProperty("line-height", "1.3", "important");
        }
      }
    }

    ["::before", "::after", "::placeholder"].forEach(pseudo => {
      const hasPlaceholder = pseudo === "::placeholder" && element.hasAttribute("placeholder");
      const content = getComputedStyle(element, pseudo).content;
      if (!hasPlaceholder && (!content || content === "none" || content === "normal")) return;
      if (parseFloat(getComputedStyle(element, pseudo).fontSize) >= MIN_FONT_SIZE) return;
      if (!element.id) element.id = `min-readable-${Math.random().toString(36).slice(2, 10)}`;
      const ruleKey = `${element.id}${pseudo}`;
      if (pseudoRules.has(ruleKey)) return;
      pseudoRules.add(ruleKey);
      style.appendChild(document.createTextNode(`#${element.id}${pseudo}{font-size:${MIN_FONT_SIZE}px!important;line-height:1.3!important}`));
    });
  }

  function scan(root, includeRoot = false) {
    if (includeRoot && root.nodeType === Node.ELEMENT_NODE) raiseFontSize(root);
    root.querySelectorAll?.("*").forEach(raiseFontSize);
  }

  function rescanForViewport() {
    style.textContent = "";
    pseudoRules.clear();
    changes.forEach((original, element) => {
      if (original.fontSize) element.style.setProperty("font-size", original.fontSize, original.fontPriority);
      else element.style.removeProperty("font-size");
      if (original.lineHeight) element.style.setProperty("line-height", original.lineHeight, original.linePriority);
      else element.style.removeProperty("line-height");
    });
    changes.clear();
    scan(document.body, true);
  }

  scan(document.body, true);
  const observer = new MutationObserver(records => {
    records.forEach(record => {
      if (record.type === "characterData") {
        scan(record.target.parentElement, true);
      } else {
        record.addedNodes.forEach(node => {
          if (node.nodeType === Node.ELEMENT_NODE) scan(node, true);
          else if (node.parentElement) scan(node.parentElement, true);
        });
      }
    });
  });
  observer.observe(document.body, { childList: true, characterData: true, subtree: true });
  window.addEventListener("resize", rescanForViewport, { passive: true });
})();
