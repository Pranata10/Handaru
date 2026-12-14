/* =========================================================
   UNDANGAN 1 OTON BALI
   ========================================================= */


// =========================================================
// CONFIG
// =========================================================

const CONFIG = {

  // DATA BAYI
  babyName: "Putu Redagata Handaru Basundara",

  parentsText:
    "Bapak Kadek Yuda Kumala T.D & Ibu Anak Agung Istri Regitha Cahyani",

  birthDateText: "Lahir pada 20 Juni 2026",


  // DATA ACARA
  eventDateText: "Rabu, 16 Desember 2026",

  eventTime: "10.00 WITA – selesai",

  eventDateTime: "2026-12-16T10:00:00+08:00",

  venue: "Tempat Kediaman",

  address: "Jl. Mawar No. 8 Br. Gunaksa, Cempaga, Bangli",

  mapsUrl:
    "https://maps.app.goo.gl/yCtME4vnahJkatJe7",


  // MUSIK
  musicFile: "assets/music.mp3"

};


// =========================================================
// HELPER
// =========================================================

const $ = (selector) => document.querySelector(selector);


// =========================================================
// APPLY CONFIG
// =========================================================

function applyConfig() {

  // =========================
  // DATA BAYI
  // =========================

  const babyNameCover = $("#babyNameCover");
  if (babyNameCover) {
    babyNameCover.textContent = CONFIG.babyName;
  }

  const babyDateCover = $("#babyDateCover");
  if (babyDateCover) {
    babyDateCover.textContent = CONFIG.eventDateText;
  }

  const babyName = $("#babyName");
  if (babyName) {
    babyName.textContent = CONFIG.babyName;
  }

  const babyParents = $("#babyParents");
  if (babyParents && CONFIG.parentsText) {
    babyParents.textContent = CONFIG.parentsText;
  }

  const babyBirth = $("#babyBirth");
  if (babyBirth) {
    babyBirth.textContent = CONFIG.birthDateText;
  }

  const babyNameFooter = $("#babyNameFooter");
  if (babyNameFooter) {
    babyNameFooter.textContent = CONFIG.babyName;
  }


  // =========================
  // DATA ACARA
  // =========================

  const eventDate = $("#eventDate");
  if (eventDate) {
    eventDate.textContent = CONFIG.eventDateText;
  }

  const eventTime = $("#eventTime");
  if (eventTime) {
    eventTime.textContent = CONFIG.eventTime;
  }

  const eventVenue = $("#eventVenue");
  if (eventVenue) {
    eventVenue.textContent = CONFIG.venue;
  }

  const eventAddress = $("#eventAddress");
  if (eventAddress) {
    eventAddress.textContent = CONFIG.address;
  }

  const mapsButton = $("#mapsButton");
  if (mapsButton) {
    mapsButton.href = CONFIG.mapsUrl;
  }


  // =========================
  // MUSIC
  // =========================

  const music = $("#bgMusic");
  if (CONFIG.musicFile && music) {
    const source = music.querySelector("source");
    if (source && source.getAttribute("src") !== CONFIG.musicFile) {
      source.src = CONFIG.musicFile;
      music.load();
    }
  }

}


// =========================================================
// OPEN INVITATION & MUSIC
// =========================================================

function initControls() {

  const openInvitation = $("#openInvitation");
  const cover = $("#cover");
  const invitation = $("#invitation");
  const bgMusic = $("#bgMusic");
  const musicToggle = $("#musicToggle");

  function setMusicPlayingState(isPlaying) {
    if (!musicToggle) return;
    musicToggle.classList.toggle("playing", isPlaying);
    musicToggle.textContent = isPlaying ? "❚❚" : "♫";
  }

  if (openInvitation) {
    openInvitation.addEventListener("click", () => {

      if (cover) {
        cover.style.display = "none";
      }

      if (invitation) {
        invitation.classList.remove("hidden");
      }

      window.scrollTo({
        top: 0,
        behavior: "instant"
      });

      if (bgMusic) {
        bgMusic
          .play()
          .then(() => setMusicPlayingState(true))
          .catch((error) => {
            console.log("Musik gagal diputar:", error);
          });
      }

    });
  }

  if (musicToggle && bgMusic) {
    musicToggle.addEventListener("click", () => {
      if (bgMusic.paused) {
        bgMusic
          .play()
          .then(() => setMusicPlayingState(true))
          .catch((error) => {
            console.log("Musik gagal diputar:", error);
          });
      } else {
        bgMusic.pause();
        setMusicPlayingState(false);
      }
    });
  }

}


// =========================================================
// COUNTDOWN
// =========================================================

function updateCountdown() {

  const daysElement = $("#days");
  const hoursElement = $("#hours");
  const minutesElement = $("#minutes");
  const secondsElement = $("#seconds");

  if (!daysElement || !hoursElement || !minutesElement || !secondsElement) {
    return;
  }

  const target = new Date(CONFIG.eventDateTime).getTime();
  const now = Date.now();
  const distance = target - now;

  if (isNaN(target) || distance <= 0) {
    if (isNaN(target)) {
      console.error("Format tanggal countdown tidak valid:", CONFIG.eventDateTime);
    }
    daysElement.textContent = "00";
    hoursElement.textContent = "00";
    minutesElement.textContent = "00";
    secondsElement.textContent = "00";
    return;
  }

  const days = Math.floor(distance / (1000 * 60 * 60 * 24));
  const hours = Math.floor((distance / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((distance / (1000 * 60)) % 60);
  const seconds = Math.floor((distance / 1000) % 60);

  daysElement.textContent = String(days).padStart(2, "0");
  hoursElement.textContent = String(hours).padStart(2, "0");
  minutesElement.textContent = String(minutes).padStart(2, "0");
  secondsElement.textContent = String(seconds).padStart(2, "0");

}


// =========================================================
// SCROLL REVEAL ANIMATION
// =========================================================

function initScrollAnimation() {

  const elements = document.querySelectorAll(
    `
    .section > *,
    .event-card,
    .baby-card,
    .baby-photo,
    .gallery-item,
    .countdown > div,
    .rsvp-form > *,
    .footer > *,
    .quote-mark,
    blockquote,
    .divider,
    .topbar
    `
  );

  elements.forEach((element, index) => {

    if (element.classList.contains("gallery-item")) {
      element.classList.add("scroll-zoom");
      return;
    }

    if (element.classList.contains("event-card")) {
      const cards = Array.from(document.querySelectorAll(".event-card"));
      const cardIndex = cards.indexOf(element);
      element.classList.add(cardIndex % 2 === 0 ? "scroll-left" : "scroll-right");
      return;
    }

    if (element.classList.contains("baby-photo")) {
      element.classList.add("scroll-zoom");
      return;
    }

    if (element.parentElement && element.parentElement.classList.contains("countdown")) {
      element.classList.add("scroll-reveal", `scroll-delay-${(index % 4) + 1}`);
      return;
    }

    element.classList.add("scroll-reveal");

  });

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        entry.target.classList.toggle("show", entry.isIntersecting);
      });
    },
    {
      threshold: 0.15,
      rootMargin: "0px 0px -50px 0px"
    }
  );

  elements.forEach((element) => observer.observe(element));

}


// =========================================================
// INITIALIZE
// =========================================================

function initApp() {
  applyConfig();
  initControls();
  updateCountdown();
  initScrollAnimation();
  setInterval(updateCountdown, 1000);
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initApp);
} else {
  initApp();
}
