const FEEDBACK_DURATION_MS = 5000;
const FEEDBACK_ICON_CLASSES = ["fr-icon-check-line", "fr-icon-close-line"];

const copyButton = document.getElementById("copy-totp-key-button");
const totpKey = document.getElementById("human-readable-totp-key");

if (copyButton && totpKey) {
  const defaultLabel = copyButton.textContent.trim();
  let resetTimeout;

  const resetButton = () => {
    copyButton.classList.remove("fr-btn--icon-left", ...FEEDBACK_ICON_CLASSES);
    copyButton.textContent = defaultLabel;
  };

  const showFeedback = (label, iconClass) => {
    clearTimeout(resetTimeout);
    resetButton();
    copyButton.classList.add("fr-btn--icon-left", iconClass);
    copyButton.textContent = label;
    resetTimeout = setTimeout(resetButton, FEEDBACK_DURATION_MS);
  };

  copyButton.addEventListener("click", async () => {
    const keyWithoutSpaces = totpKey.textContent.replace(/\s/g, "");

    try {
      await navigator.clipboard.writeText(keyWithoutSpaces);
      showFeedback("Clé copiée", "fr-icon-check-line");
    } catch {
      showFeedback("Copie impossible", "fr-icon-close-line");
    }
  });
}
