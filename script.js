const noBtn = document.getElementById("noBtn");
const yesBtn = document.getElementById("yesBtn");
const card = document.getElementById("card");
const actions = document.getElementById("actions");
const successCard = document.getElementById("successCard");
const mainGif = document.getElementById("mainGif");

const messages = [
  "Nej",
  "Er du sikker?",
  "Virkelig?",
  "Please 😢",
  "Kom nuuuu…",
  "Tænk igen 💭",
  "Sidste chance!",
  "Gør det ikke 😭",
  "Du ved, du vil 💕",
  "Tænk på alle de fede ting, du går glip af!💫",
  "Okay, okay, jeg giver mig! 😅",
  "Du komme til at fortryde!",
  "Er det virkelig et nej? 😢",
  "Sikkert? 😔",
  "Sidste advarsel! 😬",
  "Kom nu, det bliver sjovt! 🎉",
];

let index = 0;
let yesScale = 1;
let hasEscaped = false;

function moveWithinCard() {
  // Første gang: skift til absolute positioning
  if (!hasEscaped) {
    hasEscaped = true;
    noBtn.classList.add("escaping");
  }

  // Sikrer at browseren har opdateret størrelse/placering
  const cardRect = card.getBoundingClientRect();
  const btnRect = noBtn.getBoundingClientRect();

  // Knappen kan bevæge sig i hele kortet (undtagen titlen øverst)
  const padding = 12;
  const titleHeight = 60; // Undgå at dække titlen

  const minX = padding;
  const maxX = cardRect.width - btnRect.width - padding;

  // Brug hele kortets højde (fra under titlen til bunden)
  const minY = titleHeight;
  const maxY = cardRect.height - btnRect.height - padding;

  // Hvis området bliver for lille (fx meget små skærme), fallback til hele kortet
  const safeMaxX = Math.max(minX, maxX);
  const safeMaxY = Math.max(minY, maxY);

  const x = minX + Math.random() * (safeMaxX - minX);
  const y = minY + Math.random() * (safeMaxY - minY);

  noBtn.style.left = `${x}px`;
  noBtn.style.top = `${y}px`;

  // Skift tekst
  index = (index + 1) % messages.length;
  noBtn.textContent = messages[index];

  // Gør Yes-knappen større
  yesScale += 0.15;
  yesBtn.style.transform = `scale(${yesScale})`;
}

// Desktop: når man nærmer sig
noBtn.addEventListener("mouseenter", moveWithinCard);

// Mobil: når man prøver at trykke
noBtn.addEventListener("touchstart", (e) => {
  e.preventDefault();
  moveWithinCard();
});

// Ekstra: hvis den får fokus (tab)
noBtn.addEventListener("focus", moveWithinCard);

// Ved resize: hold den indenfor området
window.addEventListener("resize", () => {
  if (hasEscaped) {
    moveWithinCard();
  }
});

// Yes-knappen: vis success-siden
yesBtn.addEventListener("click", () => {
  card.hidden = true;
  successCard.hidden = false;
});

// Nej-knappen: vis trist gif (hvis man faktisk klikker på den)
noBtn.addEventListener("click", () => {
  mainGif.src = "sad.gif";
});
