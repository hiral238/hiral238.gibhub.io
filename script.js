
/* =====================================
   HIRR. — INTERACTIVE PORTFOLIO
   Created by Hiral Baria
===================================== */

console.log("Welcome to HIRR. — A little universe of curiosity! ✨");

// 1. AUTOMATIC FOOTER YEAR
const currentYear = document.getElementById("currentYear");

if (currentYear) {
  currentYear.textContent = new Date().getFullYear();
}

// 2. SCROLL REVEAL ANIMATIONS
const animatedElements = document.querySelectorAll(
  "section, .hero-content, .work-card"
);

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  animatedElements.forEach((element) => {
    element.classList.add("reveal");
    observer.observe(element);
  });
}

// 3. CHARACTER COMPANION
const characterTrigger = document.getElementById("characterTrigger");
const characterBubble = document.getElementById("characterBubble");

const greetingMessages = [
  "Hey! Welcome to HIRR. ✨",
  "Stay curious. There's so much to explore!",
  "Hello, stranger! Have a creative day. ♡",
  "Every idea starts with curiosity. ✳",
  "Thanks for visiting my little universe!",
  "Don't forget to dream a little bigger. 🌷"
];

let messageIndex = 0;

if (characterTrigger && characterBubble) {

  characterTrigger.addEventListener("click", () => {
    const isOpen = characterBubble.hidden === false;

    if (isOpen) {
      characterBubble.hidden = true;
      characterTrigger.setAttribute("aria-expanded", "false");
    } else {
      characterBubble.textContent = greetingMessages[messageIndex];

      characterBubble.hidden = false;
      characterTrigger.setAttribute("aria-expanded", "true");

      messageIndex = (messageIndex + 1) % greetingMessages.length;
    }
  });

  // Close the speech bubble when clicking elsewhere
  document.addEventListener("click", (event) => {
    const clickedInsideCharacter =
      event.target.closest("#characterCompanion");

    if (!clickedInsideCharacter) {
      characterBubble.hidden = true;
      characterTrigger.setAttribute("aria-expanded", "false");
    }
  });

  // Close with Escape key
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      characterBubble.hidden = true;
      characterTrigger.setAttribute("aria-expanded", "false");
    }
  });
}

// 4. ACTIVE NAVIGATION
const navLinks = document.querySelectorAll("nav a");
const pageSections = document.querySelectorAll("main section[id]");

function updateActiveNavigation() {
  let currentSection = "";

  pageSections.forEach((section) => {
    if (window.scrollY >= section.offsetTop - 180) {
      currentSection = section.id;
    }
  });

  navLinks.forEach((link) => {
    const isActive =
      link.getAttribute("href") === `#${currentSection}`;

    link.classList.toggle("active", isActive);
  });
}

window.addEventListener("scroll", updateActiveNavigation);
updateActiveNavigation();

// 5. BUTTON HOVER CONSOLE MESSAGE
document.querySelectorAll(".primary-btn").forEach((button) => {
  button.addEventListener("mouseenter", () => {
    console.log("A curious visitor is exploring HIRR.!");
  });
});
