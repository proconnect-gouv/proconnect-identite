const button = document.getElementById("copy-totp-key-button");
const statusMessage = document.getElementById("copy-totp-key-status");
const key = document.getElementById("humanReadableTotpKey");

const RESET_DELAY_MS = 3000;
const STATE_ICONS = [
  "fr-btn--icon-left",
  "fr-icon-check-line",
  "fr-icon-close-line",
];

if (button && statusMessage && key) {
  const defaultLabel = button.textContent.trim();
  let resetTimeout;

  const announce = (text) => {
    statusMessage.textContent = "";
    setTimeout(() => {
      statusMessage.textContent = text;
    }, 100);
  };

  const showState = ({ label, icon, announcement }) => {
    clearTimeout(resetTimeout);
    button.classList.remove(...STATE_ICONS);
    button.classList.add("fr-btn--icon-left", icon);
    button.textContent = label;
    announce(announcement);

    resetTimeout = setTimeout(() => {
      button.classList.remove(...STATE_ICONS);
      button.textContent = defaultLabel;
    }, RESET_DELAY_MS);
  };

  button.addEventListener("click", async () => {
    const value = key.textContent.replace(/\s/g, "");

    try {
      await navigator.clipboard.writeText(value);
      showState({
        label: "Clé copiée",
        icon: "fr-icon-check-line",
        announcement: "Clé copiée dans le presse-papiers",
      });
    } catch {
      showState({
        label: "Copie impossible",
        icon: "fr-icon-close-line",
        announcement:
          "La copie n’a pas fonctionné. Sélectionnez la clé pour la copier.",
      });
    }
  });
}
