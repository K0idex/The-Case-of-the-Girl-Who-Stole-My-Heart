(function () {
  "use strict";

  const CONFIG = {
    investigatorName: "Gaelle Nasrallah",
    suspectName: "Joseph Khoury",
    caseNumber: "0107-1010",
    birthDate: "1 July",
    incidentDate: "10 July",
    birthdayUnlock: "2026-07-01T11:00:00",
    anniversaryUnlock: "2026-07-10T00:00:00"
  };

  const evidenceItems = [
    {
      id: "first-moment",
      code: "Evidence 01",
      title: "The First Moment",
      image: "assets/evidence/evidence-01.png",
      teaser: "Where the case quietly began.",
      body: "This is where the case began. I did not know it yet, but my life had just quietly changed.",
      detail: "Finding: one ordinary moment became the beginning of my favorite story."
    },
    {
      id: "first-date",
      code: "Evidence 02",
      title: "The First Date",
      image: "assets/evidence/evidence-02.png",
      teaser: "A sunset, you, and me pretending to be normal.",
      body: "Sunset. You. Me trying to act normal while my heart was doing things I could not explain.",
      detail: "Finding: the suspect showed early signs of emotional surrender."
    },
    {
      id: "smile",
      code: "Evidence 03",
      title: "The Smile",
      image: "assets/evidence/evidence-03.png",
      teaser: "Mood destroyed. Heart restored.",
      body: "Evidence shows that one smile from you has the ability to destroy my bad mood completely.",
      detail: "Finding: smile classified as dangerously powerful."
    },
    {
      id: "voice",
      code: "Evidence 04",
      title: "The Voice",
      image: "assets/evidence/evidence-04.png",
      teaser: "The sound that makes the world quieter.",
      body: "I do not think you understand how much peace your voice brings me. Sometimes it feels like the world gets quieter when I hear you.",
      detail: "Finding: voice confirmed as treatment, comfort, and home."
    },
    {
      id: "the-girl",
      code: "Evidence 05",
      title: "The Girl",
      image: "assets/evidence/evidence-05.png",
      teaser: "Not just beautiful. Not just smart. Her.",
      body: "Not just beautiful. Not just smart. Not just the person I love. You are the person who made love feel real to me.",
      detail: "Finding: every clue points to the same conclusion."
    }
  ];

  const timelineOrder = [
    "First conversation",
    "First date",
    "First I love you",
    "Favorite memory",
    "Birthday mission",
    "Anniversary"
  ];

  const timelineScramble = [
    "Favorite memory",
    "First conversation",
    "Anniversary",
    "First date",
    "Birthday mission",
    "First I love you"
  ];

  const bagWords = ["4th", "july", "10am", "with", "me"];
  const decodedAnswer = "There is a surprise waiting for you.";
  const latentSamples = [
    {
      id: "identity",
      code: "Sample A",
      title: "Identity Powder",
      clue: "The name hidden on every file.",
      word: "Gaelle"
    },
    {
      id: "status",
      code: "Sample B",
      title: "Access Stamp",
      clue: "What the case says when it asks you to join the mission.",
      word: "invited"
    },
    {
      id: "calendar",
      code: "Sample C",
      title: "Calendar Trace",
      clue: "The day marked after the week almost gives up.",
      word: "Saturday"
    },
    {
      id: "partnership",
      code: "Sample D",
      title: "Partner Print",
      clue: "How the lead detective and the suspect are meant to solve it.",
      word: "Together"
    },
    {
      id: "duration",
      code: "Sample E",
      title: "Time Reserve",
      clue: "The amount of time sealed for this mission, start to finish.",
      word: "Full Day"
    },
    {
      id: "motive",
      code: "Sample F",
      title: "Motive Report",
      clue: "The official reason this whole operation exists.",
      word: "fun"
    }
  ];
  const latentAnswer = ["Gaelle", "invited", "Saturday", "Together", "Full Day", "fun"];
  const galleryPhotos = [
    {
      id: "photo-01",
      src: "assets/gallery/photo-01.jpg",
      reason: "I love this close-up kind of happiness, where it feels like the whole world is just us.",
      x: 3,
      y: 2,
      w: 29,
      rotate: -8,
      z: 2
    },
    {
      id: "photo-02",
      src: "assets/gallery/photo-02.jpg",
      reason: "I love how proud I feel standing beside you, like everyone should know you are mine to adore.",
      x: 39,
      y: 0,
      w: 24,
      rotate: 6,
      z: 4
    },
    {
      id: "photo-03",
      src: "assets/gallery/photo-03.jpg",
      reason: "I love golden-hour you, smiling beside me like the evening was made for us.",
      x: 68,
      y: 5,
      w: 27,
      rotate: -3,
      z: 3
    },
    {
      id: "photo-04",
      src: "assets/gallery/photo-04.jpg",
      reason: "I love the way we look at each other when we forget the camera exists.",
      x: 9,
      y: 17,
      w: 25,
      rotate: 7,
      z: 5
    },
    {
      id: "photo-05",
      src: "assets/gallery/photo-05.jpg",
      reason: "I love these little night moments, your smile, my favorite view, and nothing else needed.",
      x: 47,
      y: 15,
      w: 30,
      rotate: -6,
      z: 6
    },
    {
      id: "photo-06",
      src: "assets/gallery/photo-06.jpg",
      reason: "I love our quiet conversations, the ones where a simple look says everything.",
      x: 72,
      y: 25,
      w: 23,
      rotate: 9,
      z: 2
    },
    {
      id: "photo-07",
      src: "assets/gallery/photo-07.jpg",
      reason: "I love your laugh when it becomes too big for the picture to hold.",
      x: 4,
      y: 34,
      w: 30,
      rotate: -5,
      z: 7
    },
    {
      id: "photo-08",
      src: "assets/gallery/photo-08.jpg",
      reason: "I love your shy little reactions, especially when I know I caused them.",
      x: 39,
      y: 32,
      w: 24,
      rotate: 4,
      z: 4
    },
    {
      id: "photo-09",
      src: "assets/gallery/photo-09.jpg",
      reason: "I love sitting beside you at sunset and feeling like the day ended exactly right.",
      x: 64,
      y: 40,
      w: 30,
      rotate: -8,
      z: 5
    },
    {
      id: "photo-10",
      src: "assets/gallery/photo-10.jpg",
      reason: "I love making bright little memories with you, the kind I want to keep every season.",
      x: 12,
      y: 51,
      w: 24,
      rotate: 6,
      z: 3
    },
    {
      id: "photo-11",
      src: "assets/gallery/photo-11.jpg",
      reason: "I love how even cold nights feel warmer when your face is next to mine.",
      x: 44,
      y: 50,
      w: 29,
      rotate: -4,
      z: 6
    },
    {
      id: "photo-12",
      src: "assets/gallery/photo-12.jpg",
      reason: "I love this soft red-light smile, because even the background knows we are romantic.",
      x: 73,
      y: 57,
      w: 22,
      rotate: 8,
      z: 4
    },
    {
      id: "photo-13",
      src: "assets/gallery/photo-13.jpg",
      reason: "I love how naturally we fit together, like every seat beside you belongs to me.",
      x: 5,
      y: 68,
      w: 26,
      rotate: -7,
      z: 5
    },
    {
      id: "photo-14",
      src: "assets/gallery/photo-14.jpg",
      reason: "I love kissing you in the cold and still feeling like I found warmth.",
      x: 34,
      y: 67,
      w: 25,
      rotate: 5,
      z: 2
    },
    {
      id: "photo-15",
      src: "assets/gallery/photo-15.jpg",
      reason: "I love adventuring with you, even in the snow, because you make every place feel beautiful.",
      x: 62,
      y: 70,
      w: 31,
      rotate: -5,
      z: 7
    },
    {
      id: "photo-16",
      src: "assets/gallery/photo-16.jpg",
      reason: "I love the way you smile back at me, like I am exactly where I should be.",
      x: 20,
      y: 82,
      w: 27,
      rotate: 8,
      z: 4
    },
    {
      id: "photo-17",
      src: "assets/gallery/photo-17.jpg",
      reason: "I love building memories in colorful places, but somehow you are always the brightest part.",
      x: 58,
      y: 84,
      w: 25,
      rotate: -7,
      z: 6
    }
  ];
  const sectionFiles = [
    { id: "opening", title: "Opening Scene" },
    { id: "evidence", title: "Evidence Board" },
    { id: "lab", title: "Forensic Lab" },
    { id: "interrogation", title: "Interrogation" },
    { id: "confession", title: "Confession" },
    { id: "autopsy", title: "Heart Report" },
    { id: "museum", title: "Memory Museum" },
    { id: "birthday", title: "Birthday Mission" },
    { id: "letter", title: "Birthday Letter" },
    { id: "anniversary", title: "Anniversary File" },
    { id: "final", title: "Final Report" }
  ];
  const interrogationAnswers = {
    firstDate: "Lavender",
    nickname: "Habibe",
    anniversary: "10 July 2025",
    flower: "peonies",
    always: "i love you"
  };
  const romanticAudioSources = [
    "assets/audio/lovers-in-paris.mp3",
    "assets/audio/lovers-in-paris.m4a",
    "assets/audio/lovers-in-paris.ogg",
    "assets/audio/lovers-in-paris.webm"
  ];
  const previewMode = isPreviewMode();
  const birthdayBypassMode = isBirthdayBypassMode();
  const storageKey = previewMode ? "romantic-heart-case-v11-preview" : "romantic-heart-case-v11";

  const state = loadState();
  let currentSectionIndex = normalizeSectionIndex(state.currentSectionIndex);
  let timelineSelected = state.timeline ? timelineOrder.slice() : [];
  let audioContext = null;
  let romanticAudio = null;
  let masterGain = null;
  let musicTimer = null;
  let musicMuted = false;
  let musicStarted = false;
  let musicGestureArmed = false;
  let musicStep = 0;
  let scanTimer = null;
  let scanMeterTimer = null;
  let toastTimer = null;

  const $ = (selector) => document.querySelector(selector);
  const $$ = (selector) => Array.from(document.querySelectorAll(selector));

  hydrateCaseText();
  renderEvidenceBoard();
  renderTimeline();
  renderBags();
  renderLatentLetter();
  renderMemoryGallery();
  showSection(currentSectionIndex, { save: false });
  restoreUiFromState();
  updateProgress();
  updateAnniversary();
  restoreLaunchState();
  updateBirthdayGate();
  window.setInterval(updateAnniversary, 1000);
  window.setInterval(() => {
    updateBirthdayGate();
  }, 1000);

  $("#beginButton").addEventListener("click", beginCase);
  $("#birthdayUnlockButton").addEventListener("click", openBirthdayGate);
  $("#backButton").addEventListener("click", goBack);
  $("#nextButton").addEventListener("click", goNext);
  $("#musicToggle").addEventListener("click", toggleMusic);
  $("#modalClose").addEventListener("click", closeMemoryModal);
  $("#memoryModal").addEventListener("click", (event) => {
    if (event.target.id === "memoryModal") {
      closeMemoryModal();
    }
  });
  $("#galleryClose").addEventListener("click", closeGalleryPhoto);
  $("#galleryModal").addEventListener("click", (event) => {
    if (event.target.id === "galleryModal") {
      closeGalleryPhoto();
    }
  });
  $("#dnaForm").addEventListener("submit", completeDnaMatch);
  $("#decodeForm").addEventListener("submit", decodeMessage);
  $("#interrogationForm").addEventListener("submit", submitInterrogation);
  $("#anniversaryLetterButton").addEventListener("click", openAnniversaryLetter);
  $("#anniversaryLetterClose").addEventListener("click", closeAnniversaryLetter);
  $("#anniversaryLetterModal").addEventListener("click", (event) => {
    if (event.target.id === "anniversaryLetterModal") {
      closeAnniversaryLetter();
    }
  });
  $("#finalButton").addEventListener("click", openFinalSurprise);
  $("#surpriseClose").addEventListener("click", closeFinalSurprise);
  $("#printCertificate").addEventListener("click", () => window.print());
  $("#promiseInput").addEventListener("input", savePromise);

  const fingerprintButton = $("#fingerprintButton");
  fingerprintButton.addEventListener("pointerdown", startFingerprintScan);
  fingerprintButton.addEventListener("pointerup", cancelFingerprintScan);
  fingerprintButton.addEventListener("pointerleave", cancelFingerprintScan);
  fingerprintButton.addEventListener("pointercancel", cancelFingerprintScan);

  $$(".secret-note").forEach((button) => {
    button.addEventListener("click", () => showToast(button.dataset.secret));
  });

  function loadState() {
    const fallback = {
      evidence: [],
      fingerprint: false,
      dna: false,
      decoded: false,
      decoderSolved: false,
      timeline: false,
      bags: [],
      latent: false,
      latentRevealed: [],
      latentSolved: [],
      latentClues: {},
      latentInputs: {},
      latentOrder: [],
      galleryOpened: [],
      interrogation: false,
      final: false,
      promise: "",
      birthdayGateOpened: false,
      started: false,
      currentSectionIndex: 0
    };

    try {
      const saved = JSON.parse(localStorage.getItem(storageKey));
      const merged = Object.assign(fallback, saved || {});
      if (merged.decoded && !merged.decoderSolved) {
        merged.decoded = false;
      }
      if (previewMode) {
        applyPreviewState(merged);
      }
      return merged;
    } catch (error) {
      if (previewMode) {
        applyPreviewState(fallback);
      }
      return fallback;
    }
  }

  function isPreviewMode() {
    const params = new URLSearchParams(window.location.search);
    return params.get("preview") === "1" || window.location.hash.toLowerCase() === "#preview";
  }

  function isBirthdayBypassMode() {
    const params = new URLSearchParams(window.location.search);
    return params.get("skipBirthday") === "1" || window.location.hash.toLowerCase() === "#skipbirthday";
  }

  function applyPreviewState(target) {
    target.started = true;
    target.birthdayGateOpened = true;
    target.evidence = evidenceItems.map((item) => item.id);
    target.fingerprint = true;
    target.dna = true;
    target.decoded = true;
    target.decoderSolved = true;
    target.timeline = true;
    target.bags = bagWords.map((_, index) => index);
    target.latent = true;
    target.latentRevealed = latentSamples.map((sample) => sample.id);
    target.latentSolved = latentSamples.map((sample) => sample.id);
    target.latentOrder = latentAnswer.slice();
    target.interrogation = true;
    target.final = true;
  }

  function saveState() {
    localStorage.setItem(storageKey, JSON.stringify(state));
  }

  function hydrateCaseText() {
    $$("[data-investigator-name]").forEach((node) => {
      node.textContent = CONFIG.investigatorName;
    });
    $("[data-suspect-name]").textContent = CONFIG.suspectName;
    $("[data-case-number]").textContent = CONFIG.caseNumber;
    $("[data-birth-date]").textContent = CONFIG.birthDate;
    $("[data-incident-date]").textContent = CONFIG.incidentDate;
  }

  function beginCase() {
    if (!state.birthdayGateOpened) {
      updateBirthdayGate();
      return;
    }

    state.started = true;
    state.currentSectionIndex = currentSectionIndex;
    saveState();
    const launchScreen = $("#launchScreen");
    launchScreen.classList.add("is-dismissed");
    launchScreen.hidden = true;
    $("#caseNavigation").hidden = false;
    armMusicGestureFallback();
    startMusic();
    showSection(currentSectionIndex);
  }

  function restoreLaunchState() {
    if (!state.birthdayGateOpened) {
      $("#launchScreen").hidden = true;
      $("#caseNavigation").hidden = true;
      updateBirthdayGate();
      return;
    }

    const launchScreen = $("#launchScreen");
    launchScreen.hidden = state.started;
    $("#birthdayGate").hidden = true;
    $("#birthdayGate").classList.add("is-open");
    launchScreen.classList.toggle("is-dismissed", state.started);
    $("#caseNavigation").hidden = !state.started;
    if (state.started) {
      armMusicGestureFallback();
      startMusic();
    }
  }

  function openBirthdayGate() {
    if (!isBirthdayGateUnlocked()) {
      updateBirthdayGate();
      return;
    }

    state.birthdayGateOpened = true;
    saveState();
    $("#birthdayGate").classList.add("is-open");
    $("#birthdayGate").hidden = true;
    restoreLaunchState();
    armMusicGestureFallback();
    startMusic();
  }

  function isBirthdayGateUnlocked() {
    if (previewMode || birthdayBypassMode) {
      return true;
    }

    return Date.now() >= new Date(CONFIG.birthdayUnlock).getTime();
  }

  function updateBirthdayGate() {
    const gate = $("#birthdayGate");
    const button = $("#birthdayUnlockButton");
    const icon = $("#birthdayLockIcon");
    const text = $("#birthdayUnlockText");
    const unlockDate = new Date(CONFIG.birthdayUnlock);
    const diff = unlockDate.getTime() - Date.now();

    if (state.birthdayGateOpened) {
      gate.hidden = true;
      gate.classList.add("is-open");
      return true;
    }

    gate.hidden = false;
    gate.classList.remove("is-open");

    if (isBirthdayGateUnlocked()) {
      $("#birthdayDays").textContent = "00";
      $("#birthdayHours").textContent = "00";
      $("#birthdayMinutes").textContent = "00";
      $("#birthdaySeconds").textContent = "00";
      $("#birthdayGateStatus").textContent = "Your surprise is ready.";
      button.disabled = false;
      button.classList.add("is-ready");
      icon.innerHTML = "&#128275;";
      text.textContent = "Unlock Surprise";
      return true;
    }

    const totalSeconds = Math.floor(diff / 1000);
    const days = Math.floor(totalSeconds / 86400);
    const hours = Math.floor((totalSeconds % 86400) / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    $("#birthdayDays").textContent = pad(days);
    $("#birthdayHours").textContent = pad(hours);
    $("#birthdayMinutes").textContent = pad(minutes);
    $("#birthdaySeconds").textContent = pad(seconds);
    $("#birthdayGateStatus").textContent = "The wait is part of the surprise.";
    button.disabled = true;
    button.classList.remove("is-ready");
    icon.innerHTML = "&#128274;";
    text.textContent = "Locked for now";
    return false;
  }

  function normalizeSectionIndex(index) {
    const parsed = Number(index);
    if (!Number.isInteger(parsed)) {
      return 0;
    }
    return Math.min(Math.max(parsed, 0), sectionFiles.length - 1);
  }

  function showSection(index, options = {}) {
    currentSectionIndex = normalizeSectionIndex(index);
    const activeFile = sectionFiles[currentSectionIndex];

    $$(".chapter").forEach((section) => {
      section.classList.toggle("is-active", section.id === activeFile.id);
      section.setAttribute("aria-hidden", section.id === activeFile.id ? "false" : "true");
      section.scrollTop = 0;
    });

    $("#sectionCounter").textContent = pad(currentSectionIndex + 1) + " / " + pad(sectionFiles.length);
    $("#sectionName").textContent = activeFile.title;
    $("#nextButton").textContent = currentSectionIndex === sectionFiles.length - 1 ? "Final Surprise" : "Continue";
    updateNavigationLock();

    if (options.save !== false) {
      state.currentSectionIndex = currentSectionIndex;
      saveState();
    }
  }

  function goBack() {
    if (currentSectionIndex === 0) {
      state.started = false;
      state.currentSectionIndex = 0;
      saveState();
      $("#caseNavigation").hidden = true;
      $("#launchScreen").hidden = false;
      $("#launchScreen").classList.remove("is-dismissed");
      return;
    }

    showSection(currentSectionIndex - 1);
  }

  function goNext() {
    if (isCurrentSectionLocked()) {
      showToast(getCurrentLockMessage());
      return;
    }

    if (currentSectionIndex === sectionFiles.length - 1) {
      openFinalSurprise();
      return;
    }

    showSection(currentSectionIndex + 1);
  }

  function renderEvidenceBoard() {
    const board = $("#evidenceBoard");
    board.replaceChildren();

    evidenceItems.forEach((item) => {
      const card = document.createElement("button");
      card.type = "button";
      card.className = "evidence-card";
      card.dataset.evidenceId = item.id;
      if (state.evidence.includes(item.id)) {
        card.classList.add("is-opened");
      }

      const thumb = document.createElement("span");
      const thumbImage = document.createElement("img");
      thumb.className = "evidence-thumb";
      thumb.setAttribute("aria-hidden", "true");
      thumbImage.src = item.image;
      thumbImage.alt = "";
      thumbImage.loading = "lazy";
      thumb.appendChild(thumbImage);

      const copy = document.createElement("span");
      const code = document.createElement("small");
      const title = document.createElement("strong");
      const teaser = document.createElement("span");
      const cue = document.createElement("span");
      code.textContent = item.code;
      title.textContent = item.title;
      teaser.textContent = item.teaser;
      cue.className = "evidence-open-cue";
      cue.textContent = state.evidence.includes(item.id) ? "Opened" : "Tap to open";
      copy.append(code, title, teaser, cue);
      card.append(thumb, copy);
      card.addEventListener("click", () => openEvidence(item.id));
      board.appendChild(card);
    });
  }

  function openEvidence(id) {
    const item = evidenceItems.find((entry) => entry.id === id);
    if (!item) {
      return;
    }

    if (!state.evidence.includes(id)) {
      state.evidence.push(id);
      saveState();
      renderEvidenceBoard();
      updateProgress();
      updateNavigationLock();
    }

    $("#modalKicker").textContent = item.code;
    $("#modalTitle").textContent = item.title;
    $("#modalImage").src = item.image;
    $("#modalImage").alt = item.title + " evidence artwork";
    $("#modalBody").textContent = item.body;
    $("#modalDetail").textContent = item.detail;
    $("#memoryModal").hidden = false;
  }

  function closeMemoryModal() {
    $("#memoryModal").hidden = true;
    updateNavigationLock();
  }

  function renderMemoryGallery() {
    const gallery = $("#memoryGallery");
    gallery.replaceChildren();

    galleryPhotos.forEach((photo, index) => {
      const isOpened = state.galleryOpened.includes(photo.id);
      const card = document.createElement("button");
      const image = document.createElement("img");
      const fallback = document.createElement("span");
      const number = document.createElement("span");

      card.type = "button";
      card.className = "gallery-photo-card";
      card.classList.toggle("is-opened", isOpened);
      card.style.setProperty("--x", photo.x + "%");
      card.style.setProperty("--y", photo.y + "%");
      card.style.setProperty("--w", photo.w + "%");
      card.style.setProperty("--rotate", photo.rotate + "deg");
      card.style.setProperty("--z", photo.z);
      card.setAttribute("aria-label", "Open memory photo " + pad(index + 1));
      card.addEventListener("click", () => openGalleryPhoto(photo.id));

      image.alt = "Memory photo " + pad(index + 1);
      image.loading = "lazy";
      setGalleryImage(image, photo, () => {
        card.classList.add("is-placeholder");
        image.hidden = true;
      });

      fallback.className = "gallery-photo-fallback";
      fallback.textContent = "Photo " + pad(index + 1);

      number.className = "gallery-photo-number";
      number.textContent = pad(index + 1);

      card.append(image, fallback, number);
      gallery.appendChild(card);
    });
  }

  function openGalleryPhoto(id) {
    const photo = galleryPhotos.find((item) => item.id === id);
    const index = galleryPhotos.findIndex((item) => item.id === id);
    if (!photo) {
      return;
    }

    if (!state.galleryOpened.includes(id)) {
      state.galleryOpened.push(id);
      saveState();
      renderMemoryGallery();
    }

    const frame = $("#galleryModalFrame");
    const image = $("#galleryModalImage");
    const fallback = $("#galleryModalFallback");

    frame.classList.remove("is-placeholder");
    fallback.textContent = "Photo " + pad(index + 1);
    image.alt = "Memory photo " + pad(index + 1);
    setGalleryImage(image, photo, () => {
      frame.classList.add("is-placeholder");
      image.hidden = true;
    });

    $("#galleryModalReason").textContent = photo.reason;
    $("#galleryModal").hidden = false;
  }

  function setGalleryImage(image, photo, onMissing) {
    const basePath = photo.src.replace(/\.[^.]+$/, "");
    const sources = ["jpg", "jpeg", "png", "webp"].map((extension) => {
      return basePath + "." + extension;
    });
    let sourceIndex = 0;

    image.hidden = false;
    image.onerror = () => {
      sourceIndex += 1;
      if (sourceIndex >= sources.length) {
        image.onerror = null;
        onMissing();
        return;
      }

      image.src = sources[sourceIndex];
    };
    image.src = sources[sourceIndex];
  }

  function closeGalleryPhoto() {
    $("#galleryModal").hidden = true;
  }

  function isCurrentSectionLocked() {
    if (previewMode) {
      return false;
    }

    const activeId = sectionFiles[currentSectionIndex].id;
    return (activeId === "evidence" && state.evidence.length < evidenceItems.length) ||
      (activeId === "lab" && getLabTestsLeft() > 0) ||
      (activeId === "confession" && !state.interrogation);
  }

  function getCurrentLockMessage() {
    const activeId = sectionFiles[currentSectionIndex].id;
    if (activeId === "evidence") {
      return "Open all evidence files before continuing.";
    }
    if (activeId === "lab") {
      return "Finish every lab test before continuing.";
    }
    if (activeId === "confession") {
      return "Unlock the confession in the interrogation room before continuing.";
    }
    return "This case file is still locked.";
  }

  function getLabTestsLeft() {
    const completed = [
      state.fingerprint,
      state.dna,
      state.decoded,
      state.timeline,
      state.bags.length === bagWords.length,
      state.latent
    ].filter(Boolean).length;
    return 6 - completed;
  }

  function updateNavigationLock() {
    const nextButton = $("#nextButton");
    const activeId = sectionFiles[currentSectionIndex].id;
    const locked = isCurrentSectionLocked();
    const remaining = activeId === "lab" ? getLabTestsLeft() : evidenceItems.length - state.evidence.length;

    nextButton.disabled = locked;
    nextButton.setAttribute("aria-disabled", String(locked));
    nextButton.classList.toggle("is-locked", locked);

    if (locked) {
      if (activeId === "confession") {
        nextButton.textContent = "Confession Locked";
        return;
      }

      const label = activeId === "lab" ? "Test" : "File";
      nextButton.textContent = remaining === 1 ? "1 " + label + " Left" : remaining + " " + label + "s Left";
    } else {
      nextButton.textContent = currentSectionIndex === sectionFiles.length - 1 ? "Final Surprise" : "Continue";
    }
  }

  function startMusic() {
    if (romanticAudio) {
      playRomanticAudio();
      return;
    }

    if (audioContext) {
      audioContext.resume();
      return;
    }

    startRomanticAudio(0);
  }

  function startRomanticAudio(sourceIndex) {
    if (sourceIndex >= romanticAudioSources.length) {
      startGeneratedMusic();
      return;
    }

    romanticAudio = new Audio();
    romanticAudio.loop = true;
    romanticAudio.preload = "auto";
    romanticAudio.volume = musicMuted ? 0 : 0.62;
    romanticAudio.addEventListener("error", () => {
      romanticAudio = null;
      startRomanticAudio(sourceIndex + 1);
    }, { once: true });
    romanticAudio.addEventListener("canplay", playRomanticAudio, { once: true });
    romanticAudio.src = romanticAudioSources[sourceIndex];
    playRomanticAudio();
  }

  function playRomanticAudio() {
    if (!romanticAudio || musicMuted) {
      return;
    }

    const playAttempt = romanticAudio.play();
    if (playAttempt && typeof playAttempt.catch === "function") {
      playAttempt
        .then(markMusicStarted)
        .catch(() => {
          armMusicGestureFallback();
        });
    } else {
      markMusicStarted();
    }
  }

  function markMusicStarted() {
    musicStarted = true;
    disarmMusicGestureFallback();
  }

  function armMusicGestureFallback() {
    if (musicGestureArmed) {
      return;
    }

    musicGestureArmed = true;
    ["pointerdown", "touchstart", "keydown", "click"].forEach((eventName) => {
      document.addEventListener(eventName, handleMusicGesture, { capture: true, passive: true });
    });
  }

  function disarmMusicGestureFallback() {
    if (!musicGestureArmed) {
      return;
    }

    musicGestureArmed = false;
    ["pointerdown", "touchstart", "keydown", "click"].forEach((eventName) => {
      document.removeEventListener(eventName, handleMusicGesture, { capture: true });
    });
  }

  function handleMusicGesture() {
    if (!musicMuted && !musicStarted) {
      startMusic();
    }

    if (musicMuted || musicStarted) {
      disarmMusicGestureFallback();
    }
  }

  function startGeneratedMusic() {
    if (audioContext) {
      audioContext.resume();
      return;
    }

    const AudioCtor = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtor) {
      return;
    }

    audioContext = new AudioCtor();
    masterGain = audioContext.createGain();
    masterGain.gain.value = 0.055;
    masterGain.connect(audioContext.destination);

    playMusicStep();
    musicTimer = window.setInterval(playMusicStep, 1450);
    markMusicStarted();
  }

  function toggleMusic() {
    if (!romanticAudio && !audioContext) {
      startMusic();
    }

    if (!musicStarted && !musicMuted) {
      startMusic();
      updateMusicToggle();
      return;
    }

    musicMuted = !musicMuted;
    if (romanticAudio) {
      romanticAudio.volume = musicMuted ? 0 : 0.62;
      if (musicMuted) {
        romanticAudio.pause();
      } else {
        playRomanticAudio();
      }
    }

    if (masterGain) {
      masterGain.gain.setTargetAtTime(musicMuted ? 0 : 0.055, audioContext.currentTime, 0.08);
    }

    updateMusicToggle();
  }

  function updateMusicToggle() {
    const toggle = $("#musicToggle");
    toggle.setAttribute("aria-pressed", String(musicMuted));
    toggle.setAttribute("aria-label", musicMuted ? "Unmute music" : "Mute music");
    toggle.querySelector("span").textContent = musicMuted ? "..." : String.fromCharCode(9834);
  }

  function playMusicStep() {
    if (!audioContext || !masterGain || musicMuted) {
      return;
    }

    const progression = [
      { melody: 392.0, bass: 130.81, chord: [261.63, 329.63, 392.0] },
      { melody: 440.0, bass: 146.83, chord: [293.66, 349.23, 440.0] },
      { melody: 493.88, bass: 164.81, chord: [329.63, 392.0, 493.88] },
      { melody: 440.0, bass: 196.0, chord: [392.0, 493.88, 587.33] },
      { melody: 392.0, bass: 174.61, chord: [349.23, 440.0, 523.25] },
      { melody: 329.63, bass: 130.81, chord: [261.63, 329.63, 392.0] },
      { melody: 349.23, bass: 146.83, chord: [293.66, 349.23, 440.0] },
      { melody: 392.0, bass: 196.0, chord: [246.94, 392.0, 493.88] }
    ];
    const phrase = progression[musicStep % progression.length];
    const now = audioContext.currentTime;

    playPluckedChord(phrase.chord, now, 1.65, 0.18);
    playWarmBass(phrase.bass, now, 1.85, 0.18);
    playViolinLine(phrase.melody, now + 0.16, 1.95, 0.16);

    musicStep += 1;
  }

  function playPluckedChord(frequencies, startTime, duration, volume) {
    frequencies.forEach((frequency, index) => {
      playPluckedString(frequency, startTime + index * 0.045, duration, volume);
    });
  }

  function playPluckedString(frequency, startTime, duration, volume) {
    const oscillator = audioContext.createOscillator();
    const filter = audioContext.createBiquadFilter();
    const gain = audioContext.createGain();

    oscillator.type = "triangle";
    oscillator.frequency.value = frequency;
    filter.type = "lowpass";
    filter.frequency.setValueAtTime(1850, startTime);
    filter.frequency.exponentialRampToValueAtTime(620, startTime + duration);

    gain.gain.setValueAtTime(0, startTime);
    gain.gain.linearRampToValueAtTime(volume, startTime + 0.018);
    gain.gain.exponentialRampToValueAtTime(0.001, startTime + duration);

    oscillator.connect(filter);
    filter.connect(gain);
    gain.connect(masterGain);
    oscillator.start(startTime);
    oscillator.stop(startTime + duration + 0.04);
  }

  function playViolinLine(frequency, startTime, duration, volume) {
    const oscillator = audioContext.createOscillator();
    const filter = audioContext.createBiquadFilter();
    const gain = audioContext.createGain();
    const vibrato = audioContext.createOscillator();
    const vibratoGain = audioContext.createGain();

    oscillator.type = "sawtooth";
    oscillator.frequency.value = frequency;

    vibrato.frequency.value = 5.4;
    vibratoGain.gain.value = 2.6;
    vibrato.connect(vibratoGain);
    vibratoGain.connect(oscillator.frequency);

    filter.type = "lowpass";
    filter.frequency.value = 1250;
    filter.Q.value = 0.45;

    gain.gain.setValueAtTime(0, startTime);
    gain.gain.linearRampToValueAtTime(volume, startTime + 0.34);
    gain.gain.setTargetAtTime(volume * 0.72, startTime + 0.8, 0.5);
    gain.gain.exponentialRampToValueAtTime(0.001, startTime + duration);

    oscillator.connect(filter);
    filter.connect(gain);
    gain.connect(masterGain);

    vibrato.start(startTime);
    oscillator.start(startTime);
    oscillator.stop(startTime + duration + 0.08);
    vibrato.stop(startTime + duration + 0.08);
  }

  function playWarmBass(frequency, startTime, duration, volume) {
    const oscillator = audioContext.createOscillator();
    const gain = audioContext.createGain();

    oscillator.type = "sine";
    oscillator.frequency.value = frequency;
    gain.gain.setValueAtTime(0, startTime);
    gain.gain.linearRampToValueAtTime(volume, startTime + 0.08);
    gain.gain.exponentialRampToValueAtTime(0.001, startTime + duration);

    oscillator.connect(gain);
    gain.connect(masterGain);
    oscillator.start(startTime);
    oscillator.stop(startTime + duration + 0.05);
  }

  function startFingerprintScan(event) {
    event.preventDefault();
    if (state.fingerprint) {
      $("#fingerprintResult").textContent = "Fingerprint already matched. Identity confirmed: the woman I love.";
      return;
    }

    const startedAt = Date.now();
    fingerprintButton.classList.add("is-scanning");
    $("#fingerprintResult").textContent = "Scanning emotional fingerprint...";
    $("#scanMeter").style.width = "0%";

    scanMeterTimer = window.setInterval(() => {
      const progress = Math.min(100, ((Date.now() - startedAt) / 3000) * 100);
      $("#scanMeter").style.width = progress + "%";
    }, 80);

    scanTimer = window.setTimeout(() => {
      unlock("fingerprint");
      clearFingerprintTimers();
      $("#scanMeter").style.width = "100%";
      $("#fingerprintResult").textContent = "Fingerprint matched. Identity confirmed: the woman I love.";
      launchFlowerFireworks(fingerprintButton);
    }, 3000);
  }

  function cancelFingerprintScan() {
    if (state.fingerprint) {
      return;
    }

    clearFingerprintTimers();
    $("#scanMeter").style.width = "0%";
    $("#fingerprintResult").textContent = "Scan interrupted. Hold a little longer.";
  }

  function clearFingerprintTimers() {
    window.clearTimeout(scanTimer);
    window.clearInterval(scanMeterTimer);
    scanTimer = null;
    scanMeterTimer = null;
    fingerprintButton.classList.remove("is-scanning");
  }

  function launchFlowerFireworks(originElement) {
    const rect = originElement.getBoundingClientRect();
    const originX = rect.left + rect.width / 2;
    const originY = rect.top + rect.height / 2;
    const burst = document.createElement("div");

    burst.className = "flower-burst";
    burst.setAttribute("aria-hidden", "true");

    for (let index = 0; index < 44; index += 1) {
      const particle = document.createElement("span");
      const angle = (Math.PI * 2 * index) / 44;
      const distance = 82 + Math.random() * 130;
      const drift = (Math.random() - 0.5) * 54;
      const size = 10 + Math.random() * 12;

      particle.className = "flower-particle";
      particle.style.setProperty("--origin-x", originX + "px");
      particle.style.setProperty("--origin-y", originY + "px");
      particle.style.setProperty("--x", Math.cos(angle) * distance + drift + "px");
      particle.style.setProperty("--y", Math.sin(angle) * distance + Math.random() * 42 + "px");
      particle.style.setProperty("--size", size + "px");
      particle.style.setProperty("--delay", Math.random() * 0.18 + "s");
      particle.style.setProperty("--turn", Math.random() * 360 + "deg");
      burst.appendChild(particle);
    }

    document.body.appendChild(burst);
    window.setTimeout(() => {
      burst.remove();
    }, 1900);
  }

  function completeDnaMatch(event) {
    event.preventDefault();
    const initial = $("#initialInput").value.trim().toUpperCase();
    if (!initial) {
      $("#dnaResult").textContent = "One tiny clue is missing.";
      return;
    }

    if (initial !== "G") {
      $("#dnaResult").textContent = "No match. The formula only completes with Gaelle's initial.";
      return;
    }

    unlock("dna");
    $("#dnaResult").textContent = "Match confirmed. Compatibility: 100%. Emotional attachment level: dangerously high.";
  }

  function decodeMessage(event) {
    event.preventDefault();

    const input = $("#decodeInput");
    const answer = normalizeAnswer(input.value);

    if (!answer) {
      $("#decodeResult").textContent = "Write the decoded sentence first.";
      return;
    }

    if (answer !== normalizeAnswer(decodedAnswer)) {
      $("#decodeResult").textContent = "Not yet. Caesar 5 means each encrypted letter moves five steps back.";
      input.focus();
      return;
    }

    unlock("decoded");
    state.decoderSolved = true;
    saveState();
    input.value = decodedAnswer;
    $("#decodeResult").textContent = decodedAnswer;
  }

  function normalizeAnswer(value) {
    return value
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, " ")
      .trim()
      .replace(/\s+/g, " ");
  }

  function renderTimeline() {
    const picks = $("#timelinePicks");
    const slots = $("#timelineSlots");
    picks.replaceChildren();
    slots.replaceChildren();

    timelineScramble.forEach((label) => {
      const button = document.createElement("button");
      button.type = "button";
      button.textContent = label;
      if (timelineSelected.includes(label)) {
        button.classList.add("is-picked");
      }
      if (state.timeline) {
        button.disabled = true;
      }
      button.addEventListener("click", () => chooseTimeline(label, button));
      picks.appendChild(button);
    });

    timelineOrder.forEach((_, index) => {
      const slot = document.createElement("span");
      slot.textContent = timelineSelected[index] || "Clue " + (index + 1);
      slots.appendChild(slot);
    });

    if (state.timeline) {
      $("#timelineResult").textContent = "Timeline restored. Every moment led me closer to loving you more.";
    }
  }

  function chooseTimeline(label, button) {
    if (state.timeline) {
      return;
    }

    const expected = timelineOrder[timelineSelected.length];
    if (label !== expected) {
      button.classList.add("is-wrong");
      $("#timelineResult").textContent = "That clue belongs somewhere else.";
      window.setTimeout(() => {
        timelineSelected = [];
        renderTimeline();
        $("#timelineResult").textContent = "The timeline is scattered.";
      }, 780);
      return;
    }

    timelineSelected.push(label);
    renderTimeline();

    if (timelineSelected.length === timelineOrder.length) {
      unlock("timeline");
      $("#timelineResult").textContent = "Timeline restored. Every moment led me closer to loving you more.";
      renderTimeline();
    } else {
      $("#timelineResult").textContent = "Good. Keep rebuilding the story.";
    }
  }

  function renderBags() {
    const grid = $("#bagGrid");
    grid.replaceChildren();

    bagWords.forEach((word, index) => {
      const button = document.createElement("button");
      button.type = "button";
      button.textContent = state.bags.includes(index) ? word : "0" + (index + 1);
      button.addEventListener("click", () => openBag(index));
      grid.appendChild(button);
    });

    if (state.bags.length === bagWords.length) {
      $("#bagResult").textContent = bagWords.join(" ");
    }
  }

  function openBag(index) {
    if (!state.bags.includes(index)) {
      state.bags.push(index);
      state.bags.sort((a, b) => a - b);
      saveState();
      renderBags();
      updateProgress();
      updateNavigationLock();
    }

    if (state.bags.length === bagWords.length) {
      $("#bagResult").textContent = bagWords.join(" ");
    } else {
      $("#bagResult").textContent = "Evidence word recovered.";
    }
  }

  function renderLatentLetter() {
    renderLatentSamples();
    renderLatentSlots();

    if (state.latent) {
      $("#latentResult").textContent = "Invitation restored. Case plan verified.";
    }
  }

  function renderLatentSamples() {
    const container = $("#latentSamples");
    container.replaceChildren();

    latentSamples.forEach((sample) => {
      const isRevealed = state.latent || state.latentRevealed.includes(sample.id);
      const isSolved = state.latent || state.latentSolved.includes(sample.id);
      const card = document.createElement("article");
      card.className = "latent-sample";
      card.classList.toggle("is-revealed", isRevealed);
      card.classList.toggle("is-solved", isSolved);

      const code = document.createElement("span");
      const title = document.createElement("strong");
      const clue = document.createElement("p");
      const mask = document.createElement("em");
      const status = document.createElement("small");
      const dustButton = document.createElement("button");
      const form = document.createElement("form");
      const label = document.createElement("label");
      const input = document.createElement("input");
      const submitButton = document.createElement("button");

      code.textContent = sample.code;
      title.textContent = sample.title;
      clue.textContent = sample.clue;
      mask.textContent = isRevealed ? getLatentClue(sample) : "Hidden letters";
      status.textContent = isSolved
        ? "Word verified."
        : isRevealed
          ? "Two letters recovered."
          : "No powder applied.";

      dustButton.type = "button";
      dustButton.textContent = isRevealed ? "Dusted" : "Dust Sample";
      dustButton.disabled = isRevealed;
      dustButton.addEventListener("click", () => revealLatentSample(sample.id));

      form.className = "latent-answer-form";
      form.addEventListener("submit", (event) => verifyLatentSample(event, sample.id));

      label.textContent = "Recovered word";
      label.setAttribute("for", "latent-" + sample.id);

      input.id = "latent-" + sample.id;
      input.type = "text";
      input.autocomplete = "off";
      input.spellcheck = false;
      input.placeholder = isRevealed ? "Type the hidden word" : "Dust first";
      input.value = isSolved ? sample.word : state.latentInputs[sample.id] || "";
      input.disabled = !isRevealed || isSolved;
      input.addEventListener("input", () => {
        state.latentInputs[sample.id] = input.value;
        saveState();
      });

      submitButton.type = "submit";
      submitButton.textContent = isSolved ? "Verified" : "Verify Word";
      submitButton.disabled = !isRevealed || isSolved;

      form.append(label, input, submitButton);
      card.append(code, title, clue, mask, dustButton, form, status);
      container.appendChild(card);
    });
  }

  function revealLatentSample(id) {
    if (!state.latentRevealed.includes(id)) {
      state.latentRevealed.push(id);
      const sample = latentSamples.find((item) => item.id === id);
      if (sample && !state.latentClues[id]) {
        state.latentClues[id] = createLatentMask(sample.word);
      }
      saveState();
    }

    renderLatentLetter();
  }

  function getLatentClue(sample) {
    if (!state.latentClues[sample.id]) {
      state.latentClues[sample.id] = createLatentMask(sample.word);
      saveState();
    }

    return state.latentClues[sample.id];
  }

  function createLatentMask(word) {
    const characters = Array.from(word);
    const letterIndexes = characters
      .map((character, index) => (/^[a-z0-9]$/i.test(character) ? index : -1))
      .filter((index) => index >= 0);
    const selectedIndexes = new Set();
    const revealCount = Math.min(2, letterIndexes.length);

    while (selectedIndexes.size < revealCount) {
      const randomIndex = Math.floor(Math.random() * letterIndexes.length);
      selectedIndexes.add(letterIndexes[randomIndex]);
    }

    return characters
      .map((character, index) => {
        if (character === " ") {
          return "/";
        }

        if (!/^[a-z0-9]$/i.test(character)) {
          return character;
        }

        return selectedIndexes.has(index) ? character : "_";
      })
      .join(" ");
  }

  function renderLatentSlots() {
    const slots = $("#latentSlots");
    slots.replaceChildren();

    latentSamples.forEach((sample, index) => {
      const isSolved = state.latent || state.latentSolved.includes(sample.id);
      const slot = document.createElement("span");
      slot.className = "latent-slot";
      slot.classList.toggle("is-solved", isSolved);
      slot.textContent = isSolved ? sample.word : "Blank " + (index + 1);
      slots.appendChild(slot);
    });
  }

  function verifyLatentSample(event, id) {
    event.preventDefault();
    if (state.latent) {
      return;
    }

    const sample = latentSamples.find((item) => item.id === id);
    const form = event.currentTarget;
    const input = form.querySelector("input");

    if (!sample || !state.latentRevealed.includes(id)) {
      $("#latentResult").textContent = "Dust the sample before typing the recovered word.";
      return;
    }

    if (!input.value.trim()) {
      $("#latentResult").textContent = "Type the recovered word before verifying the sample.";
      input.focus();
      return;
    }

    if (!latentAnswersMatch(input.value, sample.word)) {
      $("#latentResult").textContent = "That word does not match this sample yet.";
      input.focus();
      return;
    }

    if (!state.latentSolved.includes(id)) {
      state.latentSolved.push(id);
    }

    state.latentInputs[id] = sample.word;

    if (state.latentSolved.length === latentSamples.length) {
      state.latentOrder = latentAnswer.slice();
      unlock("latent");
      renderLatentLetter();
      return;
    }

    const remaining = latentSamples.length - state.latentSolved.length;
    saveState();
    renderLatentLetter();
    updateProgress();
    updateNavigationLock();
    $("#latentResult").textContent = remaining === 1
      ? "Word verified. 1 sample still sealed."
      : "Word verified. " + remaining + " samples still sealed.";
  }

  function latentAnswersMatch(value, expected) {
    return normalizeAnswer(value).replace(/\s+/g, "") === normalizeAnswer(expected).replace(/\s+/g, "");
  }

  function submitInterrogation(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const missingFields = [];
    const wrongFields = [];

    Object.entries(interrogationAnswers).forEach(([name, expected]) => {
      const input = form.elements[name];
      const label = input.closest("label");
      const value = input.value.trim();
      const isMissing = value.length === 0;
      const isWrong = !isMissing && !interrogationAnswerMatches(value, expected);

      label.classList.toggle("is-wrong", isMissing || isWrong);

      if (isMissing) {
        missingFields.push(name);
      } else if (isWrong) {
        wrongFields.push(name);
      }
    });

    if (missingFields.length > 0) {
      $("#interrogationResult").textContent = "The suspect needs every answer in the transcript.";
      return;
    }

    if (wrongFields.length > 0) {
      $("#interrogationResult").textContent = "One answer does not match the case file yet.";
      form.elements[wrongFields[0]].focus();
      return;
    }

    unlock("interrogation");
    $("#interrogationResult").textContent = "Suspect confession unlocked.";
    updateLocks();
    window.setTimeout(() => {
      showSection(sectionFiles.findIndex((file) => file.id === "confession"));
    }, 320);
  }

  function interrogationAnswerMatches(value, expected) {
    return normalizeAnswer(value) === normalizeAnswer(expected);
  }

  function openAnniversaryLetter() {
    $("#anniversaryLetterModal").hidden = false;
  }

  function closeAnniversaryLetter() {
    $("#anniversaryLetterModal").hidden = true;
  }

  function openFinalSurprise() {
    unlock("final");
    $("#finalSurprise").hidden = false;
  }

  function closeFinalSurprise() {
    $("#finalSurprise").hidden = true;
  }

  function savePromise(event) {
    state.promise = event.target.value;
    saveState();
  }

  function unlock(key) {
    if (key === "decoded") {
      if (!state.decoded) {
        state.decoded = true;
      }
    } else if (key in state && !state[key]) {
      state[key] = true;
    }

    saveState();
    restoreUiFromState();
    updateProgress();
    updateNavigationLock();
  }

  function restoreUiFromState() {
    if (state.fingerprint) {
      $("#scanMeter").style.width = "100%";
      $("#fingerprintResult").textContent = "Fingerprint matched. Identity confirmed: the woman I love.";
    }

    if (state.dna) {
      $("#dnaResult").textContent = "Match confirmed. Compatibility: 100%. Emotional attachment level: dangerously high.";
    }

    if (state.decoded) {
      $("#decodeInput").value = decodedAnswer;
      $("#decodeResult").textContent = decodedAnswer;
    }

    if (state.bags.length === bagWords.length) {
      $("#bagResult").textContent = bagWords.join(" ");
    }

    if (state.interrogation) {
      restoreInterrogationAnswers();
      $("#interrogationResult").textContent = "Suspect confession unlocked.";
    }

    $("#promiseInput").value = state.promise || "";
    updateLocks();
  }

  function updateLocks() {
    $$("[data-lock='interrogation']").forEach((section) => {
      section.classList.toggle("is-unlocked", previewMode || state.interrogation);
    });
  }

  function restoreInterrogationAnswers() {
    const form = $("#interrogationForm");
    Object.entries(interrogationAnswers).forEach(([name, answer]) => {
      const input = form.elements[name];
      input.value = answer;
      input.disabled = true;
      input.closest("label").classList.remove("is-wrong");
    });

    form.querySelector("button[type='submit']").disabled = true;
  }

  function updateProgress() {
    const total = evidenceItems.length + 6 + 1 + 1;
    const labUnlocked = [
      state.fingerprint,
      state.dna,
      state.decoded,
      state.timeline,
      state.bags.length === bagWords.length,
      state.latent
    ].filter(Boolean).length;
    const count = state.evidence.length + labUnlocked + (state.interrogation ? 1 : 0) + (state.final ? 1 : 0);
    const percent = Math.round((count / total) * 100);
    $("#progressLabel").textContent = percent + "%";
    $("#progressBar").style.width = percent + "%";
  }

  function updateAnniversary() {
    const unlockDate = new Date(CONFIG.anniversaryUnlock);
    const now = new Date();
    const diff = unlockDate.getTime() - now.getTime();
    const sealed = $("#sealedFile");
    const content = $("#anniversaryContent");

    if (diff <= 0 || previewMode) {
      sealed.hidden = true;
      content.hidden = false;
      $("#anniversaryTitle").textContent = "Case File 1010: One Year of Us";
      return;
    }

    sealed.hidden = false;
    content.hidden = true;
    $("#anniversaryTitle").textContent = "Access opens on July 10";
    const totalSeconds = Math.floor(diff / 1000);
    const days = Math.floor(totalSeconds / 86400);
    const hours = Math.floor((totalSeconds % 86400) / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;
    $("#daysLeft").textContent = pad(days);
    $("#hoursLeft").textContent = pad(hours);
    $("#minutesLeft").textContent = pad(minutes);
    $("#secondsLeft").textContent = pad(seconds);
  }

  function pad(number) {
    return String(number).padStart(2, "0");
  }

  function showToast(message) {
    const toast = $("#toast");
    toast.textContent = message;
    toast.classList.add("is-visible");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      toast.classList.remove("is-visible");
    }, 2400);
  }

  window.addEventListener("beforeunload", () => {
    if (musicTimer) {
      window.clearInterval(musicTimer);
    }
  });
})();
