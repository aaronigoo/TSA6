const galleryFilterButtons = document.querySelectorAll(".gallery-filter");
const galleryItems = document.querySelectorAll(".gallery-item");

galleryFilterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;

    galleryFilterButtons.forEach((item) => {
      item.classList.remove("btn-zzz");
      item.classList.add("btn-outline-zzz");
    });
    button.classList.remove("btn-outline-zzz");
    button.classList.add("btn-zzz");

    galleryItems.forEach((item) => {
      item.classList.toggle("hide", filter !== "all" && item.dataset.kind !== filter);
    });
  });
});

const featureStage = document.querySelector(".official-features");

if (featureStage) {
  const features = [
    {
      title: "Surprise Encounters With Various Factions",
      description: "Move through New Eridu and run into different factions, commissions, and unexpected Hollow-related situations.",
      mediaType: "image",
      media: "assets/img/feature-encounters.png",
      alt: "Official Zenless Zone Zero New Eridu feature screenshot"
    },
    {
      title: "Unique Style and Music Immersive Experience",
      description: "Experience bold urban presentation, music-driven energy, and stylish battles with strong visual feedback.",
      mediaType: "image",
      media: "assets/img/feature-music.png",
      alt: "Official Zenless Zone Zero music and style feature screenshot"
    },
    {
      title: "Build Your Squad Fight Fast-Paced Battles",
      description: "Build a squad of Agents and switch through fast battles built around timing, dodges, and attacks.",
      mediaType: "image",
      media: "assets/img/feature-squad.png",
      alt: "Official Zenless Zone Zero squad combat feature screenshot"
    },
    {
      title: "Dual Identities A Singular Adventure",
      description: "Live between everyday city life and dangerous Hollow commissions as a Proxy guiding Agents from behind the scenes.",
      mediaType: "image",
      media: "assets/img/feature-identities.png",
      alt: "Official Zenless Zone Zero dual identities feature screenshot"
    }
  ];

  let activeFeature = 0;
  let autoAdvance;
  let userPausedAuto = false;

  const title = featureStage.querySelector("[data-feature-title]");
  const description = featureStage.querySelector("[data-feature-description]");
  const image = featureStage.querySelector("[data-feature-image]");
  const video = featureStage.querySelector("[data-feature-video]");
  const dotsContainer = featureStage.querySelector("[data-feature-dots]");
  const progressMarks = featureStage.querySelectorAll(".feature-progress span");
  const previous = featureStage.querySelector("[data-feature-prev]");
  const next = featureStage.querySelector("[data-feature-next]");
  const playToggle = document.querySelector("[data-feature-action='play']");

  features.forEach((feature, index) => {
    const dot = document.createElement("button");
    dot.className = "feature-dot";
    dot.type = "button";
    dot.setAttribute("aria-label", `Show feature: ${feature.title}`);
    dot.addEventListener("click", () => {
      pauseAutoAdvance();
      renderFeature(index);
    });
    dotsContainer.appendChild(dot);
  });

  const dots = dotsContainer.querySelectorAll(".feature-dot");

  function renderFeature(index) {
    activeFeature = (index + features.length) % features.length;
    const feature = features[activeFeature];

    title.textContent = feature.title;
    description.textContent = feature.description;
    featureStage.dataset.activeFeature = String(activeFeature + 1);
    featureStage.classList.remove("feature-animate");
    void featureStage.offsetWidth;
    featureStage.classList.add("feature-animate");

    if (feature.mediaType === "video") {
      image.hidden = true;
      video.hidden = false;
      video.src = feature.media;
      video.setAttribute("aria-label", feature.alt);
      video.play().catch(() => {});
    } else {
      video.pause();
      video.hidden = true;
      image.hidden = false;
      image.src = feature.media;
      image.alt = feature.alt;
    }

    dots.forEach((dot, dotIndex) => {
      const isActive = dotIndex === activeFeature;
      dot.classList.toggle("active", isActive);
      dot.setAttribute("aria-current", isActive ? "true" : "false");
    });

    progressMarks.forEach((mark, markIndex) => {
      mark.classList.toggle("active", markIndex === activeFeature);
    });
  }

  function pauseAutoAdvance() {
    userPausedAuto = true;
    playToggle.classList.add("paused");
  }

  previous.addEventListener("click", () => {
    pauseAutoAdvance();
    renderFeature(activeFeature - 1);
  });

  next.addEventListener("click", () => {
    pauseAutoAdvance();
    renderFeature(activeFeature + 1);
  });

  playToggle.addEventListener("click", () => {
    userPausedAuto = !userPausedAuto;
    playToggle.classList.toggle("paused", userPausedAuto);
  });

  document.addEventListener("keydown", (event) => {
    const focusedInside =
      document.activeElement &&
      document.activeElement.closest &&
      document.activeElement.closest(".official-features");

    if (!featureStage.matches(":hover") && !focusedInside) {
      return;
    }

    if (event.key === "ArrowLeft") {
      pauseAutoAdvance();
      renderFeature(activeFeature - 1);
    }

    if (event.key === "ArrowRight") {
      pauseAutoAdvance();
      renderFeature(activeFeature + 1);
    }
  });

  autoAdvance = setInterval(() => {
    if (!userPausedAuto) {
      renderFeature(activeFeature + 1);
    }
  }, 7000);

  renderFeature(0);
}
