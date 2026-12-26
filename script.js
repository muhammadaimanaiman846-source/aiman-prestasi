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
const clamp = (value, min, max) => Math.max(min, Math.min(max, value));
const wrap = (value, total) => ((value % total) + total) % total;
const page = get("portfolio");
const intro = get("intro");
const spiral = get("spiral");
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
let lastDragTime = 0;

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
    button.addEventListener("click", () => openProject(index));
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
  image.alt = "";
  image.draggable = false;
  card.append(image);
  get("cards").append(card);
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
  card.addEventListener("click", () => {
    if (performance.now() - lastDragTime > 230) openProject(entry.index);
  });

  return entry;
}

const cards = Array.from({ length: 13 }, makeCard);

function updateCard(entry, slot, time, width, height) {
  const phase = slot - position;
  const theta = phase * .825 + .145;
  const depth = Math.cos(theta);
  const near = (depth + 1) / 2;
  const mobile = viewportWidth <= 700;
  const radius = mobile ? viewportWidth * .295 : Math.min(viewportWidth * .222, height * .46);
  const wave = motion.matches ? 0 : Math.sin(time / 1750 + phase * .7);
  const side = Math.sin(theta);
  const x = viewportWidth * (mobile ? .475 : .525) + radius * side - phase * width * .028 + parallaxX * (6 + near * 11);
  const centeredY = height * .49;
  const projectedDepth = side * Math.max(0, depth + .12) * height * .061;
  const y = centeredY + phase * height * (mobile ? .12 : .087) + projectedDepth + wave * 3 + parallaxY * (4 + near * 12);
  const scale = .64 + .36 * near;
  const angleY = Math.atan2(side, Math.abs(depth)) * 180 / Math.PI * -.98;
  const angleX = clamp(-phase * 8.4, -37, 37) + (1 - near) * 8;
  const angleZ = side * 5.5 - clamp(phase * 1.4, -7, 7);
  const skew = (1 - near) * (phase > 0 ? 12 : -13);
  const index = wrap(-slot, works.length);
  const visible = Math.abs(phase) < 5.6;
  const brightness = .73 + .3 * near;

  if (entry.index !== index) {
    entry.index = index;
    entry.image.src = works[index].image;
    entry.card.setAttribute("aria-label", works[index].title);
  }

  const { card, image } = entry;
  card.hidden = !visible;
  if (!visible) {
    card.tabIndex = -1;
    return;
  }

  card.style.width = width + "px";
  card.style.zIndex = String(Math.round(near * 100));
  card.style.opacity = String(clamp(5.6 - Math.abs(phase), 0, 1));
  card.style.filter = `brightness(${brightness}) blur(${(1 - near) * (mobile ? 1.1 : 2.9)}px)`;
  card.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%) perspective(${width * 2.8}px) rotateZ(${angleZ}deg) rotateX(${angleX}deg) rotateY(${angleY}deg) skewX(${skew}deg) scale(${scale})`;
  image.style.transform = depth < 0 ? "scaleX(-1)" : "";
  const keyboardReachable = slot >= Math.round(position) - 1 && slot < Math.round(position) + 3;
  card.tabIndex = keyboardReachable ? 0 : -1;
}

function render(time) {
  activeFrame = 0;
  if (!entered || selectedMode !== "spiral") return;

  const elapsed = lastFrame ? Math.min(48, time - lastFrame) : 16.7;
  lastFrame = time;
  const easing = motion.matches ? 1 : 1 - Math.pow(.87, elapsed / 16.7);
  position += (destination - position) * easing;
  parallaxX += (pointerX - parallaxX) * easing;
  parallaxY += (pointerY - parallaxY) * easing;

  const width = viewportWidth <= 700
    ? Math.min(viewportWidth * .55, viewportHeight * .34)
    : Math.min(viewportWidth * .226, viewportHeight * .476);
  const center = Math.round(position);
  cards.forEach((entry, offset) => updateCard(entry, center + offset - 6, time, width, viewportHeight));

  if (!motion.matches || Math.abs(destination - position) > .001) ensureFrame();
}

function ensureFrame() {
  if (!activeFrame && entered && selectedMode === "spiral") {
    activeFrame = requestAnimationFrame(render);
  }
}

function rotateBy(amount) {
  if (motion.matches) {
    destination += Math.sign(amount);
  } else {
    destination += amount;
  }
  clearCaption();
  ensureFrame();
}

spiral.addEventListener("wheel", (event) => {
  event.preventDefault();
  const unit = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? viewportHeight : 1;
  const delta = (Math.abs(event.deltaY) >= Math.abs(event.deltaX) ? event.deltaY : event.deltaX) * unit;
  if (delta) rotateBy(clamp(delta * .0039, -1.2, 1.2));
}, { passive: false });

spiral.addEventListener("pointerdown", (event) => {
  if (!event.isPrimary || event.button !== 0) return;
  drag = {
    id: event.pointerId,
    x: event.clientX,
    y: event.clientY,
    start: destination,
    distance: 0,
    moved: false
  };
});

spiral.addEventListener("pointermove", (event) => {
  if (!motion.matches) {
    pointerX = event.clientX / viewportWidth - .5;
    pointerY = event.clientY / viewportHeight - .5;
  }
  if (drag?.id !== event.pointerId) return;
  const dx = event.clientX - drag.x;
  const dy = event.clientY - drag.y;
  if (!drag.moved && Math.hypot(dx, dy) < 7) return;
  if (!drag.moved) {
    drag.moved = true;
    spiral.setPointerCapture(event.pointerId);
    spiral.classList.add("is-dragging");
    clearCaption();
  }
  drag.distance = Math.abs(dy) > Math.abs(dx) ? dy : dx;
  destination = drag.start - drag.distance / clamp(viewportHeight * .2, 100, 210);
  ensureFrame();
});

spiral.addEventListener("pointerleave", () => {
  pointerX = 0;
  pointerY = 0;
  if (drag && !drag.moved) drag = null;
});

function endDrag(event) {
  if (drag?.id !== event.pointerId) return;
  if (drag.moved) {
    lastDragTime = performance.now();
    if (motion.matches) destination = drag.start - Math.sign(drag.distance);
    if (spiral.hasPointerCapture(event.pointerId)) spiral.releasePointerCapture(event.pointerId);
    spiral.classList.remove("is-dragging");
  }
  drag = null;
}

spiral.addEventListener("pointerup", endDrag);
spiral.addEventListener("pointercancel", endDrag);
spiral.addEventListener("lostpointercapture", endDrag);

window.addEventListener("resize", () => {
  viewportWidth = spiral.clientWidth;
  viewportHeight = spiral.clientHeight;
  ensureFrame();
});
motion.addEventListener("change", ensureFrame);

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

function openProject(index) {
  if (project.open || menu.open || !works[index]) return;
  const work = works[index];
  get("project-title").textContent = work.title;
  get("project-image").src = work.image;
  get("project-image").alt = "Sertifikat " + work.title + " atas nama Muhammad Aiman";
  get("project-description").textContent = work.description;
  clearCaption();
  showPreview(null);
  playEffect();
  project.showModal();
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
});
menu.addEventListener("click", (event) => {
  if (event.target === menu && event.clientX < menu.getBoundingClientRect().left) closeMenu();
});
get("project-close").addEventListener("click", () => project.close());
project.addEventListener("click", (event) => {
  if (event.target !== project) return;
  const box = project.getBoundingClientRect();
  if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) {
    project.close();
  }
});
document.addEventListener("keydown", (event) => {
  if (!entered || selectedMode !== "spiral" || menu.open || project.open) return;
  if (["ArrowDown", "ArrowRight", "ArrowUp", "ArrowLeft"].includes(event.key)) {
    event.preventDefault();
    rotateBy(event.key === "ArrowDown" || event.key === "ArrowRight" ? .85 : -.85);
  }
});
makeList();
setSound(false);
startIntro();
