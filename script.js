/* =========================
   OPEN WEBSITE
========================= */

const openButton = document.getElementById("openButton");
const intro = document.getElementById("intro");
const mainContent = document.getElementById("mainContent");

openButton.addEventListener("click", () => {
    intro.style.transition = "opacity 0.8s ease";
    intro.style.opacity = "0";

    setTimeout(() => {
        intro.classList.add("hidden");
        mainContent.classList.remove("hidden");

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    }, 800);
});

/* =========================
   FLOATING HEARTS
========================= */

const floatingHearts = document.getElementById("floatingHearts");

function createHeart() {
    const heart = document.createElement("span");

    heart.classList.add("floating-heart");

    const hearts = ["♥", "♡", "💕", "💗"];
    heart.innerHTML = hearts[Math.floor(Math.random() * hearts.length)];

    heart.style.left = Math.random() * 100 + "vw";
    heart.style.fontSize = (Math.random() * 20 + 12) + "px";
    heart.style.animationDuration = (Math.random() * 5 + 5) + "s";

    floatingHearts.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 10000);
}

setInterval(createHeart, 500);

/* =========================
   SURPRISE BUTTON
========================= */
/* =========================
   HEART EXPLOSION SURPRISE
========================= */

const surpriseButton = document.getElementById("surpriseButton");
const thankyouOverlay = document.getElementById("thankyouOverlay");
const heartExplosion = document.getElementById("heartExplosion");
const thankyouClose = document.getElementById("thankyouClose");

const heartSymbols = ["💖", "💗", "💕", "💘", "💝", "❤️", "✨", "💓", "🌸"];

surpriseButton.addEventListener("click", () => {

    thankyouOverlay.classList.remove("hidden");

    // Clear previous explosion
    heartExplosion.innerHTML = "";

    // Create exploding hearts
    for (let i = 0; i < 45; i++) {

        const heart = document.createElement("span");

        heart.classList.add("explosion-heart");

        heart.innerHTML =
            heartSymbols[Math.floor(Math.random() * heartSymbols.length)];

        // Random explosion direction
        const angle = Math.random() * Math.PI * 2;
        const distance = 150 + Math.random() * 350;

        const x = Math.cos(angle) * distance;
        const y = Math.sin(angle) * distance;

        const scale = 0.7 + Math.random() * 1.8;
        const rotation = Math.random() * 720 - 360;

        heart.style.setProperty("--x", `${x}px`);
        heart.style.setProperty("--y", `${y}px`);
        heart.style.setProperty("--scale", scale);
        heart.style.setProperty("--rotation", `${rotation}deg`);

        heart.style.fontSize = `${15 + Math.random() * 35}px`;
        heart.style.animationDelay = `${Math.random() * 0.3}s`;

        heartExplosion.appendChild(heart);
    }
});

// Close surprise
thankyouClose.addEventListener("click", () => {
    thankyouOverlay.classList.add("hidden");
    heartExplosion.innerHTML = "";
});

/* =========================
   DO NOT CONTINUE BUTTON
========================= */

const noButton = document.getElementById("noButton");
const exitModal = document.getElementById("exitModal");
const confirmExit = document.getElementById("confirmExit");
const cancelExit = document.getElementById("cancelExit");
const sadScreen = document.getElementById("sadScreen");

// Show confirmation popup
noButton.addEventListener("click", () => {
    exitModal.classList.remove("hidden");
});

// Cancel the exit and return to the intro
cancelExit.addEventListener("click", () => {
    exitModal.classList.add("hidden");
});

// Confirm exit and show the sad ending
confirmExit.addEventListener("click", () => {
    exitModal.classList.add("hidden");

    // Hide the entire website content
    document.body.innerHTML = "";

    // Make the background completely black
    document.body.style.background = "#000";
    document.body.style.margin = "0";
    document.body.style.overflow = "hidden";

    // Display the sad ending screen
    sadScreen.classList.remove("hidden");

    document.body.appendChild(sadScreen);
});

/* =========================
   OPEN LOVE LETTER
========================= */

const envelope = document.getElementById("envelope");
const envelopeWrapper = document.getElementById("envelopeWrapper");

envelope.addEventListener("click", () => {
    const isOpened = envelope.classList.contains("opened");

    if (!isOpened) {
        envelope.classList.add("opened");
        envelopeWrapper.classList.add("opened");
    }
});
