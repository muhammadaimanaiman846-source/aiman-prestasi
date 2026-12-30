"use strict";

const certificateFolder = "assets/sertifikat/";

const works = [
  {
    title: "Juara 2 Tilawatil Qur’an OMADES’Q",
    image: certificateFolder + "juara-2-tilawatil-quran-omadesq.webp",
    description: "Juara 2 cabang Tilawatil Qur’an OMADES’Q Musabaqah Tilawatil Qur’an, Universitas Muhammadiyah Kalimantan Timur. 10 Juni 2026."
  },
  {
    title: "Peserta MTQ Internasional",
    image: certificateFolder + "peserta-mtq-internasional.webp",
    description: "Peserta MTQ Internasional dalam Festival PAI 2026 yang diselenggarakan oleh HMPS Pendidikan Agama Islam."
  },
  {
    title: "Festival Al-Qur’an UMBJM Ke-5",
    image: certificateFolder + "festival-al-quran-umbjm-ke-5.webp",
    description: "Peserta Musabaqah Tartilil Qur’an Putra dalam Festival Al-Qur’an Universitas Muhammadiyah Banjarmasin Ke-5 tingkat nasional. 22 Desember 2026."
  },
  {
    title: "Siswa Tersertifikasi Gemini",
    image: certificateFolder + "siswa-tersertifikasi-gemini.webp",
    description: "Sertifikasi Gemini tingkat universitas dari Google for Education."
  },
  {
    title: "Peserta Tilawatil Qur’an OMADES’Q",
    image: certificateFolder + "peserta-tilawatil-quran-omadesq.webp",
    description: "Peserta cabang Tilawatil Qur’an OMADES’Q Musabaqah Tilawatil Qur’an, Universitas Muhammadiyah Kalimantan Timur. 10 Juni 2026."
  },
  {
    title: "Tilawah di Workshop Career Mapping",
    image: certificateFolder + "tilawah-workshop-career-mapping.webp",
    description: "Mengisi tilawah dalam Workshop Career Mapping, Universitas Muhammadiyah Kalimantan Timur. 16 Desember 2026."
  },
  {
    title: "Peserta MASTA UMKT",
    image: certificateFolder + "peserta-masta-umkt.webp",
    description: "Peserta Masa Ta’aruf Mahasiswa Baru Universitas Muhammadiyah Kalimantan Timur tahun 2025."
  },
  {
    title: "Mentoring Al-Islam",
    image: certificateFolder + "mentoring-al-islam.webp",
    description: "Pembinaan mentoring Al-Islam semester 1 oleh Lembaga AIK dan MKDU UMKT pada tahun ajaran 2025."
  },
  {
    title: "Hafalan Al-Qur’an Juz 30",
    image: certificateFolder + "hafalan-al-quran-juz-30.webp",
    description: "Pembinaan hafalan Al-Qur’an Juz 30 semester 2 oleh Lembaga AIK dan MKDU UMKT dengan nilai A. Tahun ajaran 2025."
  },
  {
    title: "Membaca Al-Qur’an",
    image: certificateFolder + "membaca-al-quran.webp",
    description: "Pembinaan membaca Al-Qur’an semester 2 oleh Lembaga AIK dan MKDU UMKT dengan nilai A. Tahun ajaran 2025."
  }
];

const profiles = {
  github: "",
  linkedin: "",
  instagram: "https://www.instagram.com/aimann1__________/"
};

const get = (id) => document.getElementById(id);
const motion = matchMedia("(prefers-reduced-motion: reduce)");
const phoneLayout = matchMedia("(max-width: 700px)");
const autoplayCardDuration = 7800;
const manualPauseDuration = 2200;
const clamp = (value, min, max) => Math.max(min, Math.min(max, value));
const wrap = (value, total) => ((value % total) + total) % total;
const page = get("portfolio");
const intro = get("intro");
const spiral = get("spiral");
const cardStage = get("cards");
const phoneTitle = get("phone-certificate-title");
const phoneCount = get("phone-certificate-count");
const list = get("project-list");
const listItems = get("list-items");
const listPreview = get("list-preview");
const caption = get("card-caption");
const menu = get("menu");
const menuTrigger = get("menu-trigger");
const project = get("project-dialog");
const mascot = get("mascot");

let entered = false;
let soundOn = false;
let audioContext;
let lastHoverSound = 0;
let introRevealed = false;
let previewedWork = null;
let selectedMode = "spiral";
let activeFrame = 0;
let lastFrame = 0;
let viewportWidth = spiral.clientWidth;
let viewportHeight = spiral.clientHeight;
let position = -.67;
let destination = .025;
let pointerX = 0;
let pointerY = 0;
let parallaxX = 0;
let parallaxY = 0;
let drag = null;
let draggedSincePointerDown = false;
let autoplayResumeAt = 0;
let autoplayResumeTimer = 0;
let phoneActiveIndex = -1;
let projectAnimation = null;

function playEffect(kind = "press") {
  if (!soundOn) return;

  const AudioEngine = window.AudioContext || window.webkitAudioContext;
  if (!AudioEngine) return;

  try {
    audioContext ||= new AudioEngine();
    if (audioContext.state === "suspended") {
      audioContext.resume().catch(() => {});
    }
  } catch {
    return;
  }

  const effects = {
    hover: [420, 310, .07, .022, "sine"],
    press: [545, 330, .115, .052, "triangle"],
    enter: [260, 525, .29, .065, "sine"],
    menu: [270, 155, .16, .042, "triangle"],
    mascot: [515, 865, .22, .047, "sine"]
  };
  const [start, finish, duration, volume, type] = effects[kind];
  const time = audioContext.currentTime;
  const oscillator = audioContext.createOscillator();
  const envelope = audioContext.createGain();

  oscillator.type = type;
  oscillator.frequency.setValueAtTime(start, time);
  oscillator.frequency.exponentialRampToValueAtTime(finish, time + duration);
  envelope.gain.setValueAtTime(.001, time);
  envelope.gain.linearRampToValueAtTime(volume, time + .014);
  envelope.gain.exponentialRampToValueAtTime(.001, time + duration);

  oscillator.connect(envelope);
  envelope.connect(audioContext.destination);
  oscillator.start(time);
  oscillator.stop(time + duration + .014);
  oscillator.onended = () => {
    oscillator.disconnect();
    envelope.disconnect();
  };
}

function setSound(enabled, effect = "press") {
  soundOn = enabled;
  get("sound-toggle").setAttribute("aria-pressed", String(enabled));
  get("sound-label").textContent = enabled ? "sound" : "mute";
  for (const button of document.querySelectorAll("[data-sound]")) {
    button.setAttribute("aria-pressed", String((button.dataset.sound === "on") === enabled));
  }
  if (enabled) playEffect(effect);
}

function playHover() {
  const time = performance.now();
  if (time - lastHoverSound < 110) return;
  lastHoverSound = time;
  playEffect("hover");
}

function startIntro() {
  const number = get("load-number");
  const duration = motion.matches ? 0 : 930;
  const start = performance.now();

  function update(time) {
    if (introRevealed) return;
    const progress = duration ? Math.min(1, Math.max(0, (time - start) / duration)) : 1;
    number.textContent = String(Math.round(progress * 100)).padStart(2, "0");
    if (progress < 1) {
      requestAnimationFrame(update);
    } else {
      window.setTimeout(revealIntro, motion.matches ? 0 : 180);
    }
  }

  requestAnimationFrame(update);
}

function revealIntro() {
  if (introRevealed) return;
  introRevealed = true;
  intro.classList.add("ready");
  get("intro-inner").inert = false;
}

function enter(enabled) {
  if (entered) return;
  entered = true;
  setSound(enabled, "enter");
  intro.classList.add("exiting");
  intro.inert = true;
  page.inert = false;
  if (phoneLayout.matches) destination = Math.round(destination);
  if (motion.matches) position = destination;
  ensureFrame();
  document.querySelector('[data-view="spiral"]').focus({ preventScroll: true });
}

function makeList() {
  works.forEach((work, index) => {
    const item = document.createElement("li");
    const button = document.createElement("button");
    const image = document.createElement("img");
    item.style.setProperty("--index", index);
    button.type = "button";
    button.textContent = work.title;
    button.setAttribute("aria-haspopup", "dialog");
    button.setAttribute("aria-controls", "project-dialog");
    button.addEventListener("pointerenter", (event) => {
      if (event.pointerType === "mouse") {
        showPreview(index);
        playHover();
      }
    });
    button.addEventListener("pointerleave", () => {
      if (!button.matches(":focus-visible")) showPreview(null);
    });
    button.addEventListener("focus", () => {
      if (button.matches(":focus-visible")) showPreview(index);
    });
    button.addEventListener("blur", () => showPreview(null));
    button.addEventListener("click", () => openProject(index, button));
    image.alt = "";
    image.src = work.image;
    image.decoding = "async";
    listPreview.append(image);
    item.append(button);
    listItems.append(item);
  });
}

function showPreview(index) {
  if (previewedWork === index) return;
  previewedWork = index;
  listItems.classList.toggle("has-preview", index !== null);
  Array.from(listPreview.children).forEach((image, position) => {
    image.classList.toggle("is-visible", index === position);
    listItems.children[position].firstElementChild.classList.toggle("is-previewed", index === position);
  });
}

function movePreview(event) {
  const x = 50.8 + (event.clientX / viewportWidth - .5) * 17;
  const y = 50 + (event.clientY / viewportHeight - .5) * 16;
  listPreview.style.setProperty("--preview-x", x + "%");
  listPreview.style.setProperty("--preview-y", y + "%");
}

function setMode(mode) {
  if (selectedMode === mode) return;
  selectedMode = mode;
  page.dataset.mode = mode;
  spiral.inert = mode !== "spiral";
  list.inert = mode !== "list";
  clearCaption();
  showPreview(null);

  for (const button of document.querySelectorAll("[data-view]")) {
    button.setAttribute("aria-pressed", String(button.dataset.view === mode));
  }
  playEffect();
  if (mode === "spiral") ensureFrame();
}

function showCaption(index) {
  if (phoneLayout.matches) return;
  const work = works[index];
  get("caption-image").src = work.image;
  get("caption-label").textContent = work.title;
  caption.classList.add("visible");
}

function clearCaption() {
  caption.classList.remove("visible");
}

function makeCard() {
  const card = document.createElement("button");
  const image = document.createElement("img");
  card.type = "button";
  card.className = "card";
  card.tabIndex = -1;
  card.setAttribute("aria-haspopup", "dialog");
  card.setAttribute("aria-controls", "project-dialog");
  image.alt = "";
  image.draggable = false;
  card.append(image);
  cardStage.append(card);
  const entry = { card, image, index: -1 };

  card.addEventListener("pointerenter", (event) => {
    if (event.pointerType === "mouse" && !drag) {
      showCaption(entry.index);
      playHover();
    }
  });
  card.addEventListener("pointerleave", () => {
    if (!card.matches(":focus-visible")) clearCaption();
  });
  card.addEventListener("focus", () => {
    if (card.matches(":focus-visible")) showCaption(entry.index);
  });
  card.addEventListener("blur", clearCaption);
  card.addEventListener("click", (event) => {
    if (!draggedSincePointerDown || event.detail === 0) openProject(entry.index, card);
  });

  return entry;
}

const cards = Array.from({ length: 13 }, makeCard);

function setCardContent(entry, slot, visible) {
  entry.card.hidden = !visible;
  if (!visible) {
    entry.card.tabIndex = -1;
    return;
  }

  const index = wrap(-slot, works.length);
  if (entry.index !== index) {
    entry.index = index;
    entry.image.src = works[index].image;
    entry.card.setAttribute("aria-label", works[index].title);
  }
}

function updateCard(entry, slot, time, width, height) {
  const phase = slot - position;
  const theta = phase * .825 + .145;
  const depth = Math.cos(theta);
  const near = (depth + 1) / 2;
  const radius = Math.min(viewportWidth * .222, height * .46);
  const wave = motion.matches ? 0 : Math.sin(time / 1750 + phase * .7);
  const side = Math.sin(theta);
  const x = viewportWidth * .525 + radius * side - phase * width * .028 + parallaxX * (6 + near * 11);
  const centeredY = height * .49;
  const projectedDepth = side * Math.max(0, depth + .12) * height * .061;
  const y = centeredY + phase * height * .087 + projectedDepth + wave * 3 + parallaxY * (4 + near * 12);
  const scale = .64 + .36 * near;
  const angleY = Math.atan2(side, Math.abs(depth)) * 180 / Math.PI * -.98;
  const angleX = clamp(-phase * 8.4, -37, 37) + (1 - near) * 8;
  const angleZ = side * 5.5 - clamp(phase * 1.4, -7, 7);
  const skew = (1 - near) * (phase > 0 ? 12 : -13);
  const visible = Math.abs(phase) < 5.6;
  const brightness = .73 + .3 * near;

  const { card, image } = entry;
  setCardContent(entry, slot, visible);
  if (!visible) return;

  card.style.width = width + "px";
  card.style.zIndex = String(Math.round(near * 100));
  card.style.opacity = String(clamp(5.6 - Math.abs(phase), 0, 1));
  card.style.filter = `brightness(${brightness}) blur(${(1 - near) * 2.9}px)`;
  card.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%) perspective(${width * 2.8}px) rotateZ(${angleZ}deg) rotateX(${angleX}deg) rotateY(${angleY}deg) skewX(${skew}deg) scale(${scale})`;
  image.style.transform = depth < 0 ? "scaleX(-1)" : "";
  const keyboardReachable = slot >= Math.round(position) - 1 && slot < Math.round(position) + 3;
  card.tabIndex = keyboardReachable ? 0 : -1;
}

function updatePhoneCard(entry, slot, layout) {
  const phase = slot - position;
  const distance = Math.abs(phase);
  const visible = distance < 5;
  setCardContent(entry, slot, visible);
  if (!visible) return;

  const { card, image } = entry;
  const { width, spacing, centerX, centerY, radius, height } = layout;
  const theta = .36 - phase * .88;
  const side = Math.sin(theta);
  const depth = Math.cos(theta);
  const near = (1 + depth) / 2;
  const focus = clamp(1 - distance / 1.7, 0, 1);
  const offsetX = radius * side;
  const safeOffset = Math.max(0, centerX - width / 2 - 10);
  const centerWeight = clamp((.9 - distance) / .4, 0, 1);
  const x = centerX + offsetX + (clamp(offsetX, -safeOffset, safeOffset) - offsetX) * centerWeight;
  const y = centerY - phase * spacing + side * height * .031;
  const scale = .73 + near * .27;
  const yaw = -46 * side;
  const pitch = clamp(phase * 8, -28, 28);
  const roll = clamp(-side * 6 - phase * 1.4, -12, 12);
  card.style.width = width + "px";
  card.style.zIndex = String(Math.round(near * 20 + focus * 30));
  card.style.opacity = String((.45 + .28 * near + .27 * focus) * clamp(5 - distance, 0, 1));
  card.style.filter = `blur(${(1 - focus) * (1.15 - near * .6)}px)`;
  card.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%) perspective(${width * 3}px) rotateZ(${roll}deg) rotateX(${pitch}deg) rotateY(${yaw}deg) scale(${scale})`;
  image.style.transform = "";
  card.tabIndex = slot === Math.round(position) ? 0 : -1;
}

function renderCards(center, time) {
  const firstSlot = center - Math.floor(cards.length / 2);
  const lastSlot = firstSlot + cards.length;

  if (!phoneLayout.matches) {
    const width = Math.min(viewportWidth * .226, viewportHeight * .476);
    for (let slot = firstSlot; slot < lastSlot; slot++) {
      updateCard(cards[wrap(slot, cards.length)], slot, time, width, viewportHeight);
    }
    return;
  }

  const stageWidth = cardStage.clientWidth;
  const stageHeight = cardStage.clientHeight;
  const layout = {
    height: stageHeight,
    centerX: stageWidth * .5,
    centerY: stageHeight * .49,
    width: Math.min(stageWidth * .62, stageHeight * .66, 365),
    radius: Math.min(stageWidth * .34, stageHeight * .28, 185),
    spacing: stageHeight * .112
  };
  for (let slot = firstSlot; slot < lastSlot; slot++) {
    updatePhoneCard(cards[wrap(slot, cards.length)], slot, layout);
  }

  const index = wrap(-center, works.length);
  if (index !== phoneActiveIndex) {
    phoneActiveIndex = index;
    phoneTitle.textContent = works[index].title;
    phoneCount.textContent = `${index + 1} / ${works.length}`;
  }
}

function render(time) {
  activeFrame = 0;
  if (!entered || selectedMode !== "spiral") return;

  const elapsed = lastFrame ? Math.min(48, time - lastFrame) : 16.7;
  lastFrame = time;
  const advancing = canAutoplay(time);
  if (advancing) destination -= elapsed / autoplayCardDuration;
  const easing = motion.matches || drag?.moved ? 1 : 1 - Math.pow(.87, elapsed / 16.7);
  position += (destination - position) * easing;
  parallaxX += (pointerX - parallaxX) * easing;
  parallaxY += (pointerY - parallaxY) * easing;

  renderCards(Math.round(position), time);

  const moving = Math.abs(destination - position) > .001;
  if (advancing || moving) ensureFrame();
}

function ensureFrame() {
  if (!activeFrame && entered && selectedMode === "spiral") {
    activeFrame = requestAnimationFrame(render);
  }
}

function rotateBy(amount) {
  if (phoneLayout.matches) {
    destination = Math.round(destination) + Math.sign(amount);
  } else if (motion.matches) {
    destination += Math.sign(amount);
  } else {
    destination += amount;
  }
  clearCaption();
  deferAutoplay();
  ensureFrame();
}

function canAutoplay(time) {
  if (motion.matches || time < autoplayResumeAt || document.hidden || drag || menu.open || project.open) return false;
  const focused = document.activeElement;
  return !cardStage.contains(focused) || !focused.matches(":focus-visible");
}

function deferAutoplay() {
  clearTimeout(autoplayResumeTimer);
  autoplayResumeAt = performance.now() + manualPauseDuration;
  autoplayResumeTimer = window.setTimeout(ensureFrame, manualPauseDuration + 20);
}

spiral.addEventListener("wheel", (event) => {
  event.preventDefault();
  const unit = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? viewportHeight : 1;
  const delta = (Math.abs(event.deltaY) >= Math.abs(event.deltaX) ? event.deltaY : event.deltaX) * unit;
  if (delta) rotateBy(phoneLayout.matches ? -Math.sign(delta) : clamp(delta * .0039, -1.2, 1.2));
}, { passive: false });

spiral.addEventListener("pointerdown", (event) => {
  if (!event.isPrimary || event.button !== 0) return;
  draggedSincePointerDown = false;
  destination = position;
  drag = {
    id: event.pointerId,
    x: event.clientX,
    y: event.clientY,
    start: position,
    distance: 0,
    moved: false
  };
});

spiral.addEventListener("pointermove", (event) => {
  if (!phoneLayout.matches && !motion.matches) {
    pointerX = event.clientX / viewportWidth - .5;
    pointerY = event.clientY / viewportHeight - .5;
  }
  if (drag?.id !== event.pointerId) return;
  const dx = event.clientX - drag.x;
  const dy = event.clientY - drag.y;
  if (!drag.moved && Math.hypot(dx, dy) < 7) return;
  if (!drag.moved) {
    drag.moved = true;
    draggedSincePointerDown = true;
    spiral.setPointerCapture(event.pointerId);
    spiral.classList.add("is-dragging");
    clearCaption();
  }
  drag.distance = Math.abs(dy) > Math.abs(dx) ? dy : dx;
  const offset = drag.distance / clamp(viewportHeight * .2, 100, 210);
  destination = drag.start + (phoneLayout.matches ? clamp(offset, -1.12, 1.12) : -offset);
  ensureFrame();
});

spiral.addEventListener("pointerleave", () => {
  pointerX = 0;
  pointerY = 0;
  if (drag && !drag.moved) {
    drag = null;
    deferAutoplay();
  }
});

function endDrag(event) {
  if (drag?.id !== event.pointerId) return;
  const { moved, start, distance } = drag;
  drag = null;
  if (moved) {
    if (phoneLayout.matches) {
      const step = event.type === "pointerup" && Math.abs(distance) >= 30 ? Math.sign(distance) : 0;
      destination = Math.round(start) + step;
      ensureFrame();
    } else if (motion.matches) {
      destination = start - Math.sign(distance);
    }
    if (spiral.hasPointerCapture(event.pointerId)) spiral.releasePointerCapture(event.pointerId);
    spiral.classList.remove("is-dragging");
  }
  deferAutoplay();
}

spiral.addEventListener("pointerup", endDrag);
spiral.addEventListener("pointercancel", endDrag);
spiral.addEventListener("lostpointercapture", endDrag);

window.addEventListener("resize", () => {
  viewportWidth = spiral.clientWidth;
  viewportHeight = spiral.clientHeight;
  ensureFrame();
});
motion.addEventListener("change", () => {
  phoneTitle.setAttribute("aria-live", motion.matches ? "polite" : "off");
  if (motion.matches) {
    destination = position;
    if (projectAnimation?.playState === "running") projectAnimation.finish();
  }
  ensureFrame();
});
phoneLayout.addEventListener("change", () => {
  if (phoneLayout.matches) destination = Math.round(destination);
  ensureFrame();
});
document.addEventListener("visibilitychange", ensureFrame);
cardStage.addEventListener("focusout", () => queueMicrotask(ensureFrame));

function showMenuPage(name) {
  get("menu-home").hidden = name !== "home";
  get("about").hidden = name !== "about";
  get("contact").hidden = name !== "contact";

  if (name === "home") {
    get("menu-home").firstElementChild.focus();
  } else {
    get(name).querySelector(".back-button").focus();
  }
}

function openMenu() {
  if (menu.open) return;
  playEffect("menu");
  clearCaption();
  showPreview(null);
  menu.showModal();
  menuTrigger.setAttribute("aria-expanded", "true");
  showMenuPage("home");
  get("menu-close").focus({ preventScroll: true });
}

function closeMenu() {
  if (!menu.open || menu.classList.contains("closing")) return;
  playEffect("menu");
  if (motion.matches) {
    menu.close();
    return;
  }
  menu.classList.add("closing");
  window.setTimeout(() => {
    if (menu.open) menu.close();
  }, 365);
}

function openProject(index, trigger) {
  if (project.open || menu.open || !works[index]) return;
  const source = trigger.getBoundingClientRect();
  const work = works[index];
  projectAnimation?.cancel();
  projectAnimation = null;
  project.classList.remove("closing");
  get("project-title").textContent = work.title;
  get("project-image").src = work.image;
  get("project-image").alt = "Sertifikat " + work.title + " atas nama Muhammad Aiman";
  get("project-description").textContent = work.description;
  clearCaption();
  showPreview(null);
  playEffect();
  destination = position;
  project.showModal();
  if (motion.matches || typeof project.animate !== "function") return;

  const panel = project.getBoundingClientRect();
  const x = clamp(source.left + source.width / 2 - panel.left - panel.width / 2, -viewportWidth * .42, viewportWidth * .42);
  const y = clamp(source.top + source.height / 2 - panel.top - panel.height / 2, -viewportHeight * .42, viewportHeight * .42);
  const scale = clamp(Math.min(source.width / panel.width, source.height / panel.height), .43, .8);
  projectAnimation = project.animate([
    { transform: `translate(${x}px, ${y}px) scale(${scale})`, opacity: 0 },
    { transform: "none", opacity: 1 }
  ], {
    duration: 460,
    easing: "cubic-bezier(.22, 1, .36, 1)",
    fill: "both"
  });
}

function closeProject() {
  if (!project.open || project.classList.contains("closing")) return;
  if (!projectAnimation?.currentTime || motion.matches) {
    project.close();
    return;
  }
  project.classList.add("closing");
  projectAnimation.reverse();
  projectAnimation.updatePlaybackRate?.(-1.45);
  projectAnimation.finished.then(() => project.close(), () => {});
}

let greetedAt = 0;
let greetingCount = 0;
let resetGreeting;
let endReaction;
const greetings = [
  "nice to meet you!",
  "glad you're here!",
  "thanks for stopping by!",
  "hey, you're still here!",
  "stay cool & explore"
];

mascot.addEventListener("click", () => {
  const now = performance.now();
  greetingCount = now - greetedAt < 2800 ? greetingCount + 1 : 1;
  greetedAt = now;
  const label = get("greeting");
  label.firstChild.textContent = greetings[clamp(greetingCount - 1, 0, greetings.length - 1)] + " ";
  get("mascot-reply").textContent = greetingCount === 1 ? "✦ yay!" : `✦ combo x${greetingCount}!`;
  mascot.classList.remove("reacting");
  void mascot.offsetWidth;
  mascot.classList.add("reacting", "show-reply");
  clearTimeout(endReaction);
  clearTimeout(resetGreeting);
  endReaction = window.setTimeout(() => mascot.classList.remove("reacting"), 1000);
  resetGreeting = window.setTimeout(() => {
    label.firstChild.textContent = "hi, i'm Aiman ";
    mascot.classList.remove("show-reply");
  }, 2600);
  playEffect("mascot");
});

for (const button of document.querySelectorAll("[data-enter]")) {
  button.addEventListener("click", () => enter(button.dataset.enter === "sound"));
}
for (const button of document.querySelectorAll("[data-view]")) {
  button.addEventListener("click", () => setMode(button.dataset.view));
}
for (const button of document.querySelectorAll("[data-sound]")) {
  button.addEventListener("click", () => setSound(button.dataset.sound === "on"));
}
for (const button of document.querySelectorAll("[data-menu-page]")) {
  button.addEventListener("click", () => {
    const name = button.dataset.menuPage;
    if (name === "works") {
      closeMenu();
    } else {
      showMenuPage(name);
      playEffect();
    }
  });
}
for (const link of document.querySelectorAll("[data-profile]")) {
  const url = profiles[link.dataset.profile];
  if (url) {
    link.href = url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.removeAttribute("aria-disabled");
  }
}

list.addEventListener("pointermove", movePreview);
get("sound-toggle").addEventListener("click", () => setSound(!soundOn));
menuTrigger.addEventListener("click", openMenu);
get("menu-close").addEventListener("click", closeMenu);
menu.addEventListener("cancel", (event) => {
  event.preventDefault();
  closeMenu();
});
menu.addEventListener("close", () => {
  menu.classList.remove("closing");
  menuTrigger.setAttribute("aria-expanded", "false");
  ensureFrame();
});
menu.addEventListener("click", (event) => {
  if (event.target === menu && event.clientX < menu.getBoundingClientRect().left) closeMenu();
});
get("project-close").addEventListener("click", closeProject);
project.addEventListener("cancel", (event) => {
  event.preventDefault();
  closeProject();
});
project.addEventListener("close", () => {
  if (project.open) return;
  projectAnimation?.cancel();
  projectAnimation = null;
  project.classList.remove("closing");
  deferAutoplay();
  ensureFrame();
});
project.addEventListener("click", (event) => {
  if (event.target !== project) return;
  const box = project.getBoundingClientRect();
  if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) {
    closeProject();
  }
});
document.addEventListener("keydown", (event) => {
  if (!entered || selectedMode !== "spiral" || menu.open || project.open) return;
  if (["ArrowDown", "ArrowRight", "ArrowUp", "ArrowLeft"].includes(event.key)) {
    event.preventDefault();
    const direction = event.key === "ArrowDown" || event.key === "ArrowRight" ? 1 : -1;
    rotateBy(direction * (phoneLayout.matches ? -1 : .85));
  }
});
makeList();
setSound(false);
phoneTitle.setAttribute("aria-live", motion.matches ? "polite" : "off");
startIntro();
