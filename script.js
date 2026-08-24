const intro = document.getElementById("intro");
const site = document.getElementById("site");
const beginBtn = document.getElementById("beginBtn");
const musicBtn = document.getElementById("musicBtn");
const music = document.getElementById("birthdayMusic");

function updateMusicButton() {
  const playing = !music.paused;
  musicBtn.innerHTML = playing ? "♫ <span>Playing</span>" : "♫ <span>Music</span>";
}

beginBtn.addEventListener("click", async () => {
  try {
    await music.play();
  } catch (e) {
    // If the audio file is not added yet, the site still works.
  }
  updateMusicButton();
  intro.classList.add("hide");
  site.classList.add("ready");
  setTimeout(() => intro.remove(), 1200);
});

musicBtn.addEventListener("click", async () => {
  if (music.paused) {
    try { await music.play(); } catch (e) {}
  } else {
    music.pause();
  }
  updateMusicButton();
});

music.addEventListener("play", updateMusicButton);
music.addEventListener("pause", updateMusicButton);

// Gentle reveal for sections as they enter the viewport.
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.animate(
        [{opacity:0, transform:"translateY(24px)"},{opacity:1, transform:"translateY(0)"}],
        {duration:900, easing:"cubic-bezier(.2,.75,.2,1)", fill:"forwards"}
      );
      observer.unobserve(entry.target);
    }
  });
}, {threshold:0.12});

document.querySelectorAll(".section").forEach(section => observer.observe(section));

// Subtle desktop-only pointer parallax. Disabled on touch devices.
if (window.matchMedia("(pointer:fine)").matches) {
  const card = document.querySelector(".hero-image-card");
  if (card) {
    card.addEventListener("pointermove", (e) => {
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      card.style.transform = `perspective(900px) rotateY(${x * 3}deg) rotateX(${y * -3}deg) translateY(-4px)`;
    });
    card.addEventListener("pointerleave", () => {
      card.style.transform = "";
    });
  }
}
