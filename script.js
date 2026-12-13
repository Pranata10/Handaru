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

  venue: "Gria Giri Jati Soetha Sentana",

  address: "Jl. Mawar No. 8 Br. Gunaksa, Cempaga, Bangli",

  mapsUrl:
    "https://maps.app.goo.gl/yCtME4vnahJkatJe7",


  // MUSIK
  musicFile: "assets/music.mp3"

};


// =========================================================
// HELPER
// =========================================================

const $ = (selector) => {
  return document.querySelector(selector);
};


// =========================================================
// APPLY CONFIG
// =========================================================

function applyConfig() {


  // =========================
  // DATA BAYI
  // =========================

  const babyNameCover =
    $("#babyNameCover");

  if (babyNameCover) {
    babyNameCover.textContent =
      CONFIG.babyName;
  }


  const babyDateCover =
    $("#babyDateCover");

  if (babyDateCover) {
    babyDateCover.textContent =
      CONFIG.eventDateText;
  }


  const babyName =
    $("#babyName");

  if (babyName) {
    babyName.textContent =
      CONFIG.babyName;
  }


  const babyParents =
    $("#babyParents");

  if (babyParents && CONFIG.parentsText) {
    babyParents.textContent =
      CONFIG.parentsText;
  }


  const babyBirth =
    $("#babyBirth");

  if (babyBirth) {
    babyBirth.textContent =
      CONFIG.birthDateText;
  }


  const babyNameFooter =
    $("#babyNameFooter");

  if (babyNameFooter) {
    babyNameFooter.textContent =
      CONFIG.babyName;
  }



  // =========================
  // DATA ACARA
  // =========================

  const eventDate =
    $("#eventDate");

  if (eventDate) {
    eventDate.textContent =
      CONFIG.eventDateText;
  }


  const eventTime =
    $("#eventTime");

  if (eventTime) {
    eventTime.textContent =
      CONFIG.eventTime;
  }


  const eventVenue =
    $("#eventVenue");

  if (eventVenue) {
    eventVenue.textContent =
      CONFIG.venue;
  }


  const eventAddress =
    $("#eventAddress");

  if (eventAddress) {
    eventAddress.textContent =
      CONFIG.address;
  }


  const mapsButton =
    $("#mapsButton");

  if (mapsButton) {
    mapsButton.href =
      CONFIG.mapsUrl;
  }



  // =========================
  // MUSIC
  // =========================

  const music =
    $("#bgMusic");

  if (
    CONFIG.musicFile &&
    music
  ) {

    const source =
      music.querySelector("source");

    if (source) {

      source.src =
        CONFIG.musicFile;

      music.load();

    }

  }

}


// =========================================================
// OPEN INVITATION
// =========================================================

const openInvitation =
  $("#openInvitation");

const cover =
  $("#cover");

const invitation =
  $("#invitation");

const bgMusic =
  $("#bgMusic");

const musicToggle =
  $("#musicToggle");


if (openInvitation) {

  openInvitation.addEventListener(
    "click",
    () => {


      // =========================
      // HILANGKAN COVER
      // =========================

      if (cover) {
        cover.style.display = "none";
      }


      // =========================
      // TAMPILKAN UNDANGAN
      // =========================

      if (invitation) {
        invitation.classList.remove(
          "hidden"
        );
      }


      // =========================
      // KEMBALI KE ATAS
      // =========================

      window.scrollTo({
        top: 0,
        behavior: "instant"
      });


      // =========================
      // PLAY MUSIC
      // =========================

      if (bgMusic) {

        bgMusic
          .play()
          .then(() => {

            if (musicToggle) {

              musicToggle.classList.add(
                "playing"
              );

              musicToggle.textContent =
                "❚❚";

            }

          })
          .catch((error) => {

            console.log(
              "Musik gagal diputar:",
              error
            );

          });

      }

    }
  );

}


// =========================================================
// MUSIC TOGGLE
// =========================================================

if (
  musicToggle &&
  bgMusic
) {

  musicToggle.addEventListener(
    "click",
    () => {

      if (bgMusic.paused) {

        bgMusic
          .play()
          .then(() => {

            musicToggle.classList.add(
              "playing"
            );

            musicToggle.textContent =
              "❚❚";

          })
          .catch((error) => {

            console.log(
              "Musik gagal diputar:",
              error
            );

          });

      } else {

        bgMusic.pause();

        musicToggle.classList.remove(
          "playing"
        );

        musicToggle.textContent =
          "♫";

      }

    }
  );

}


// =========================================================
// COUNTDOWN
// =========================================================

function updateCountdown() {


  // =========================
  // AMBIL ELEMEN
  // =========================

  const daysElement =
    $("#days");

  const hoursElement =
    $("#hours");

  const minutesElement =
    $("#minutes");

  const secondsElement =
    $("#seconds");


  // Kalau countdown tidak ada
  if (
    !daysElement ||
    !hoursElement ||
    !minutesElement ||
    !secondsElement
  ) {

    return;

  }


  // =========================
  // TARGET DATE
  // =========================

  const target =
    new Date(
      CONFIG.eventDateTime
    ).getTime();


  const now =
    Date.now();


  const distance =
    target - now;


  // =========================
  // VALIDASI
  // =========================

  if (isNaN(target)) {

    console.error(
      "Format tanggal countdown tidak valid:",
      CONFIG.eventDateTime
    );

    daysElement.textContent =
      "00";

    hoursElement.textContent =
      "00";

    minutesElement.textContent =
      "00";

    secondsElement.textContent =
      "00";

    return;

  }


  // =========================
  // ACARA SUDAH LEWAT
  // =========================

  if (distance <= 0) {

    daysElement.textContent =
      "00";

    hoursElement.textContent =
      "00";

    minutesElement.textContent =
      "00";

    secondsElement.textContent =
      "00";

    return;

  }


  // =========================
  // HITUNG HARI
  // =========================

  const days =
    Math.floor(
      distance /
      (1000 * 60 * 60 * 24)
    );


  // =========================
  // HITUNG JAM
  // =========================

  const hours =
    Math.floor(
      (
        distance /
        (1000 * 60 * 60)
      ) % 24
    );


  // =========================
  // HITUNG MENIT
  // =========================

  const minutes =
    Math.floor(
      (
        distance /
        (1000 * 60)
      ) % 60
    );


  // =========================
  // HITUNG DETIK
  // =========================

  const seconds =
    Math.floor(
      (
        distance /
        1000
      ) % 60
    );


  // =========================
  // TAMPILKAN
  // =========================

  daysElement.textContent =
    String(days).padStart(2, "0");

  hoursElement.textContent =
    String(hours).padStart(2, "0");

  minutesElement.textContent =
    String(minutes).padStart(2, "0");

  secondsElement.textContent =
    String(seconds).padStart(2, "0");

}




// =========================================================
// SCROLL REVEAL ANIMATION
// =========================================================

function initScrollAnimation() {


  // =========================
  // ELEMENT YANG DIANIMASIKAN
  // =========================

  const elements =
    document.querySelectorAll(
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


  // =========================
  // TAMBAHKAN CLASS
  // =========================

  elements.forEach(
    (element, index) => {


      // =========================
      // GALLERY
      // =========================

      if (
        element.classList.contains(
          "gallery-item"
        )
      ) {

        element.classList.add(
          "scroll-zoom"
        );

        return;

      }


      // =========================
      // EVENT CARD
      // =========================

      if (
        element.classList.contains(
          "event-card"
        )
      ) {

        const cards =
          Array.from(
            document.querySelectorAll(
              ".event-card"
            )
          );


        const cardIndex =
          cards.indexOf(element);


        if (
          cardIndex % 2 === 0
        ) {

          element.classList.add(
            "scroll-left"
          );

        } else {

          element.classList.add(
            "scroll-right"
          );

        }


        return;

      }


      // =========================
      // FOTO BAYI
      // =========================

      if (
        element.classList.contains(
          "baby-photo"
        )
      ) {

        element.classList.add(
          "scroll-zoom"
        );

        return;

      }


      // =========================
      // COUNTDOWN
      // =========================

      if (
        element.parentElement &&
        element.parentElement.classList.contains(
          "countdown"
        )
      ) {

        element.classList.add(
          "scroll-reveal"
        );


        element.classList.add(
          `scroll-delay-${(index % 4) + 1}`
        );


        return;

      }


      // =========================
      // DEFAULT
      // =========================

      element.classList.add(
        "scroll-reveal"
      );

    }
  );


  // =========================
  // OBSERVER
  // =========================

  const observer =
    new IntersectionObserver(
      (entries) => {

        entries.forEach(
          (entry) => {

            if (
              entry.isIntersecting
            ) {

              entry.target.classList.add(
                "show"
              );

            } else {

              entry.target.classList.remove(
                "show"
              );

            }

          }
        );

      },
      {
        threshold: 0.15,

        rootMargin:
          "0px 0px -50px 0px"
      }
    );


  // =========================
  // OBSERVE ELEMENT
  // =========================

  elements.forEach(
    (element) => {

      observer.observe(
        element
      );

    }
  );

}


// =========================================================
// INITIALIZE
// =========================================================

applyConfig();


// JALANKAN COUNTDOWN LANGSUNG
updateCountdown();


// ANIMASI SCROLL
initScrollAnimation();


// UPDATE SETIAP 1 DETIK
setInterval(
  updateCountdown,
  1000
);
