/* AGE GATE EXCLUSIVO DO TW */
(() => {
  "use strict";

  const DESTINATION_URL = "/tw/links/";

  const openButton = document.getElementById("openAgeGate");
  const modal = document.getElementById("ageModal");
  const yesButton = document.getElementById("ageYes");
  const noButton = document.getElementById("ageNo");
  const backButton = document.getElementById("ageBack");
  const actions = document.getElementById("ageActions");
  const restricted = document.getElementById("ageRestricted");

  if (!openButton || !modal || !yesButton || !noButton || !backButton || !actions || !restricted) {
    console.error("[TW AGE GATE] Estrutura HTML incompleta.");
    return;
  }

  let previousFocus = null;

  function openModal() {
    previousFocus = document.activeElement;
    actions.hidden = false;
    restricted.hidden = true;
    modal.hidden = false;
    yesButton.focus();
  }

  function closeModal() {
    modal.hidden = true;
    if (previousFocus && typeof previousFocus.focus === "function") previousFocus.focus();
  }

  openButton.addEventListener("click", openModal);

  yesButton.addEventListener("click", () => {
    window.location.assign(DESTINATION_URL);
  });

  noButton.addEventListener("click", () => {
    actions.hidden = true;
    restricted.hidden = false;
    backButton.focus();
  });

  backButton.addEventListener("click", closeModal);

  modal.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      event.preventDefault();
      return;
    }
    if (event.key !== "Tab") return;

    const visible = [...modal.querySelectorAll("button:not([disabled])")]
      .filter((button) => !button.closest("[hidden]"));
    if (!visible.length) {
      event.preventDefault();
      return;
    }
    const first = visible[0];
    const last = visible[visible.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  });
})();
