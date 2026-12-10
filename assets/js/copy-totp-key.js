const button = document.getElementById("copy-totp-key-button");
const key = document.getElementById("humanReadableTotpKey");

const RESET_DELAY_MS = 5000;
const STATE_ICONS = [
  "fr-btn--icon-left",
  "fr-icon-check-line",
  "fr-icon-close-line",
];

if (button && key) {
  const defaultLabel = button.textContent.trim();
  let resetTimeout;

  const showState = ({ label, icon }) => {
    clearTimeout(resetTimeout);
    button.classList.remove(...STATE_ICONS);
    button.classList.add("fr-btn--icon-left", icon);
    button.textContent = label;

    resetTimeout = setTimeout(() => {
      button.classList.remove(...STATE_ICONS);
      button.textContent = defaultLabel;
    }, RESET_DELAY_MS);
  };

  button.addEventListener("click", async () => {
    const value = key.textContent.replace(/\s/g, "");

    try {
      await navigator.clipboard.writeText(value);
      showState({ label: "Clé copiée", icon: "fr-icon-check-line" });
    } catch {
      showState({ label: "Copie impossible", icon: "fr-icon-close-line" });
    }
  });
}
