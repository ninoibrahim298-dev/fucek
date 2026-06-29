function openLetter() {
  const message = document.getElementById("message");
  const buttons = document.getElementById("buttons");
  const moreButtons = document.getElementById("moreButtons");

  // Sembunyikan envelope dan tampilkan isi surat
  const closedEls = document.querySelectorAll(".message-closed");
  closedEls.forEach((el) => {
    el.style.display = "none";
  });

  message?.classList.add("show");
  buttons?.classList.add("show");

  if (moreButtons) {
    // cukup pakai class .show (hindari style inline yang redundant)
    moreButtons.classList.add("show");
    moreButtons.style.opacity = "1";
  }

  createFloatingHearts();
}

function createFloatingHearts() {
  const container = document.getElementById("floatingHeartsContainer");
  if (!container) return;

  const hearts = ["❤️", "💕", "💗", "💓"];

  for (let i = 0; i < 15; i++) {
    setTimeout(() => {
      const heart = document.createElement("div");
      heart.className = "floating-heart active";
      heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];

      heart.style.left = Math.random() * 100 + "%";
      heart.style.animationDuration = 4 + Math.random() * 3 + "s";

      container.appendChild(heart);

      setTimeout(() => heart.remove(), 7000);
    }, i * 200);
  }
}

function acceptApology() {
  alert("I love you so much! 💕");
}

function talk() {
  alert(
    "Thank you for being willing to listen. Let's talk whenever you're ready. 💬",
  );
}

function openPage2() {
  window.location.href = "page2.html";
}

function openPage3() {
  window.location.href = "page3.html";
}

// Auto-generate some floating hearts on page load for ambiance
window.addEventListener("load", () => {
  const container = document.getElementById("floatingHeartsContainer");
  if (!container) return;

  const hearts = ["❤️", "💕", "💗"];
  for (let i = 0; i < 3; i++) {
    const heart = document.createElement("div");
    heart.className = "floating-heart active";
    heart.textContent = hearts[i % hearts.length];

    heart.style.left = 20 + i * 30 + "%";
    heart.style.animationDelay = i * 1 + "s";
    heart.style.animationDuration = "8s";

    container.appendChild(heart);
  }
});
