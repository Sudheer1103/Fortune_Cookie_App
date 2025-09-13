const fortunes = [
  "✨ The stars align in your favor soon.",
  "🔮 A mystery will be revealed to you shortly.",
  "🌙 Your dreams hold the answers you seek.",
  "🌟 Believe, and fortune will find you.",
  "🪄 Magic is closer than you think.",
  "🍀 Good luck will follow you tomorrow.",
  "💫 A surprising encounter will bring joy.",
  "🔥 Your passion will open new doors.",
  "🌈 Bright changes are coming your way.",
  "🌍 Travel may bring unexpected happiness."
];

const cookie = document.getElementById("cookie");
const fortuneText = document.getElementById("fortune");
const resetBtn = document.getElementById("resetCookie");

// Click cookie to break and reveal fortune
cookie.addEventListener("click", () => {
  if (!cookie.classList.contains("break")) {
    // Add glowing effect before breaking
    cookie.classList.add("glow");

    setTimeout(() => {
      cookie.classList.remove("glow");
      cookie.classList.add("break");

      setTimeout(() => {
        const randomFortune = fortunes[Math.floor(Math.random() * fortunes.length)];
        fortuneText.textContent = randomFortune;
        fortuneText.classList.add("show"); // glowing reveal
        resetBtn.classList.remove("hidden");
      }, 600);
    }, 1500); // glow for 1.5s before breaking
  }
});

// Reset button to start over
resetBtn.addEventListener("click", () => {
  cookie.classList.remove("break");
  fortuneText.textContent = "";
  fortuneText.classList.remove("show");
  resetBtn.classList.add("hidden");
});
