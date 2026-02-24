/* ============================================
   Aniii — Anime Streaming Website  (script.js)
   ============================================ */

// ──────────────────────────────────────────────
//  1.  ANIME DATA (posters use picsum/placeholder)
// ──────────────────────────────────────────────

const ANIME_DATA = [
  {
    id: 1,
    title: "Attack on Titan",
    genre: "Action",
    rating: 9.0,
    poster: "https://cdn.myanimelist.net/images/anime/10/47347.jpg",
    desc: "Humanity fights for survival against giant humanoid Titans that have driven civilization to the brink of extinction.",
    video: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
  },
  {
    id: 2,
    title: "Demon Slayer",
    genre: "Action",
    rating: 8.7,
    poster: "https://cdn.myanimelist.net/images/anime/1286/99889.jpg",
    desc: "Tanjiro Kamado sets out to become a demon slayer after his family is slaughtered and his sister turned into a demon.",
    video: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4",
  },
  {
    id: 3,
    title: "Jujutsu Kaisen",
    genre: "Action",
    rating: 8.8,
    poster: "https://cdn.myanimelist.net/images/anime/1171/109222.jpg",
    desc: "Yuji Itadori joins a secret organisation of sorcerers to kill a powerful Curse born from a legendary demon.",
    video: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
  },
  {
    id: 4,
    title: "One Piece",
    genre: "Adventure",
    rating: 8.9,
    poster: "https://cdn.myanimelist.net/images/anime/6/73245.jpg",
    desc: "Monkey D. Luffy and his pirate crew explore the Grand Line in search of the world's ultimate treasure, the One Piece.",
    video: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4",
  },
  {
    id: 5,
    title: "Death Note",
    genre: "Thriller",
    rating: 9.0,
    poster: "https://cdn.myanimelist.net/images/anime/9/9453.jpg",
    desc: "A high-school student discovers a supernatural notebook that grants him the power to kill anyone whose name he writes in it.",
    video: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4",
  },
  {
    id: 6,
    title: "My Hero Academia",
    genre: "Action",
    rating: 8.4,
    poster: "https://cdn.myanimelist.net/images/anime/10/78745.jpg",
    desc: "In a world where superpowers are common, a quirkless boy dreams of becoming the greatest hero.",
    video: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4",
  },
  {
    id: 7,
    title: "Spy × Family",
    genre: "Comedy",
    rating: 8.6,
    poster: "https://cdn.myanimelist.net/images/anime/1441/122795.jpg",
    desc: "A spy, an assassin, and a telepath form an unlikely family, each hiding their true identity from one another.",
    video: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerMeltdowns.mp4",
  },
  {
    id: 8,
    title: "Fullmetal Alchemist",
    genre: "Adventure",
    rating: 9.1,
    poster: "https://cdn.myanimelist.net/images/anime/1223/96541.jpg",
    desc: "Two brothers use alchemy in a quest to restore their bodies after a disastrous failed attempt to bring their mother back to life.",
    video: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4",
  },
  {
    id: 9,
    title: "Naruto Shippuden",
    genre: "Action",
    rating: 8.6,
    poster: "https://cdn.myanimelist.net/images/anime/5/17407.jpg",
    desc: "Naruto Uzumaki returns from training and faces powerful enemies while chasing his dream to become Hokage.",
    video: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/SubaruOutbackOnStreetAndDirt.mp4",
  },
  {
    id: 10,
    title: "Steins;Gate",
    genre: "Sci-Fi",
    rating: 9.1,
    poster: "https://cdn.myanimelist.net/images/anime/5/73199.jpg",
    desc: "A self-proclaimed mad scientist accidentally discovers time travel and must undo the consequences of altering the past.",
    video: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4",
  },
  {
    id: 11,
    title: "Violet Evergarden",
    genre: "Drama",
    rating: 8.7,
    poster: "https://cdn.myanimelist.net/images/anime/1795/95088.jpg",
    desc: "A former child soldier becomes an Auto Memory Doll, writing letters for others as she searches for the meaning of love.",
    video: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
  },
  {
    id: 12,
    title: "Chainsaw Man",
    genre: "Action",
    rating: 8.5,
    poster: "https://cdn.myanimelist.net/images/anime/1806/126216.jpg",
    desc: "Denji, a young man who merges with his pet devil Pochita, becomes the Chainsaw Man and joins the Public Safety Division.",
    video: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4",
  },
];

// Split into two groups for the two sections
const trendingAnime = ANIME_DATA.slice(0, 8);
const popularAnime  = ANIME_DATA.slice(0, 12);

// Genres extracted from data
const GENRES = ["All", ...new Set(ANIME_DATA.map((a) => a.genre))];

// ──────────────────────────────────────────────
//  2.  STAR‑FIELD CANVAS ANIMATION
// ──────────────────────────────────────────────

(function initStars() {
  const canvas = document.getElementById("stars-canvas");
  const ctx    = canvas.getContext("2d");
  let stars    = [];
  const STAR_COUNT = 260;

  /** Resize canvas to fill viewport */
  function resize() {
    canvas.width  = window.innerWidth;
    canvas.height = window.innerHeight;
  }

  /** Create a single star object */
  function createStar() {
    return {
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 1.6 + 0.3,
      dx: (Math.random() - 0.5) * 0.15,
      dy: (Math.random() - 0.5) * 0.15,
      opacity: Math.random() * 0.7 + 0.3,
      twinkleSpeed: Math.random() * 0.008 + 0.003,
      twinkleDir: 1,
    };
  }

  /** Populate stars array */
  function populate() {
    stars = [];
    for (let i = 0; i < STAR_COUNT; i++) stars.push(createStar());
  }

  /** Main animation loop */
  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    stars.forEach((s) => {
      // Twinkling
      s.opacity += s.twinkleSpeed * s.twinkleDir;
      if (s.opacity >= 1) s.twinkleDir = -1;
      if (s.opacity <= 0.2) s.twinkleDir = 1;

      // Movement
      s.x += s.dx;
      s.y += s.dy;
      if (s.x < 0) s.x = canvas.width;
      if (s.x > canvas.width) s.x = 0;
      if (s.y < 0) s.y = canvas.height;
      if (s.y > canvas.height) s.y = 0;

      // Draw
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(200, 200, 255, ${s.opacity})`;
      ctx.fill();
    });

    requestAnimationFrame(draw);
  }

  window.addEventListener("resize", () => { resize(); populate(); });
  resize();
  populate();
  draw();

  // Occasional shooting star
  setInterval(() => {
    const sx = Math.random() * canvas.width;
    const sy = Math.random() * canvas.height * 0.4;
    let length = 0;
    const maxLen = 120 + Math.random() * 80;
    const angle = Math.PI / 5 + Math.random() * 0.3;

    function shootFrame() {
      length += 5;
      ctx.beginPath();
      ctx.moveTo(sx + Math.cos(angle) * length, sy + Math.sin(angle) * length);
      ctx.lineTo(
        sx + Math.cos(angle) * (length - 30),
        sy + Math.sin(angle) * (length - 30)
      );
      ctx.strokeStyle = `rgba(167,139,250,${1 - length / maxLen})`;
      ctx.lineWidth = 1.5;
      ctx.stroke();
      if (length < maxLen) requestAnimationFrame(shootFrame);
    }
    shootFrame();
  }, 4000);
})();

// ──────────────────────────────────────────────
//  3.  RENDER ANIME CARDS
// ──────────────────────────────────────────────

/**
 * Create a single anime card DOM element.
 * @param {Object} anime  – anime data object
 * @param {number} index  – position index (used for stagger)
 * @returns {HTMLElement}
 */
function createAnimeCard(anime, index) {
  const card = document.createElement("div");
  card.classList.add("anime-card");

  // Vary the floating duration so cards float at different speeds
  card.style.setProperty("--float-duration", `${5.5 + (index % 5) * 0.7}s`);
  card.style.setProperty("--float-delay", `${(index % 4) * 0.4}s`);

  card.innerHTML = `
    <div class="card-poster">
      <img src="${anime.poster}" alt="${anime.title}" loading="lazy" />
      <div class="card-rating"><span class="star">★</span> ${anime.rating}</div>
    </div>
    <div class="card-body">
      <div class="card-title">${anime.title}</div>
      <div class="card-genre">${anime.genre}</div>
      <button class="btn-watch" data-id="${anime.id}">▶&ensp;Watch</button>
    </div>
  `;

  // Watch button opens modal
  card.querySelector(".btn-watch").addEventListener("click", (e) => {
    e.stopPropagation();
    openModal(anime);
  });

  return card;
}

/** Render cards into a grid container */
function renderGrid(container, list) {
  container.innerHTML = "";
  if (list.length === 0) {
    container.innerHTML = `
      <div class="no-results">
        <div class="emoji">🛸</div>
        <p>No anime found in this galaxy…</p>
      </div>`;
    return;
  }
  list.forEach((anime, i) => container.appendChild(createAnimeCard(anime, i)));
  observeCards(); // Re‑attach intersection observers
}

// Initial render
const trendingGrid = document.getElementById("trendingGrid");
const popularGrid  = document.getElementById("popularGrid");
renderGrid(trendingGrid, trendingAnime);
renderGrid(popularGrid, popularAnime);

// ──────────────────────────────────────────────
//  4.  GENRE FILTER PILLS
// ──────────────────────────────────────────────

const genrePillsContainer = document.getElementById("genrePills");
let activeGenre = "All";

GENRES.forEach((genre) => {
  const pill = document.createElement("span");
  pill.classList.add("genre-pill");
  if (genre === "All") pill.classList.add("active");
  pill.textContent = genre;
  pill.addEventListener("click", () => {
    activeGenre = genre;
    document.querySelectorAll(".genre-pill").forEach((p) => p.classList.remove("active"));
    pill.classList.add("active");
    const filtered = genre === "All"
      ? popularAnime
      : popularAnime.filter((a) => a.genre === genre);
    renderGrid(popularGrid, filtered);
  });
  genrePillsContainer.appendChild(pill);
});

// ──────────────────────────────────────────────
//  5.  SEARCH
// ──────────────────────────────────────────────

const searchInput = document.getElementById("searchInput");
searchInput.addEventListener("input", () => {
  const q = searchInput.value.trim().toLowerCase();
  const filteredTrending = trendingAnime.filter((a) =>
    a.title.toLowerCase().includes(q)
  );
  const filteredPopular = popularAnime.filter((a) =>
    a.title.toLowerCase().includes(q) &&
    (activeGenre === "All" || a.genre === activeGenre)
  );
  renderGrid(trendingGrid, filteredTrending);
  renderGrid(popularGrid, filteredPopular);
});

// ──────────────────────────────────────────────
//  6.  VIDEO PLAYER MODAL
// ──────────────────────────────────────────────

const modalOverlay  = document.getElementById("modalOverlay");
const modalClose    = document.getElementById("modalClose");
const videoPlayer   = document.getElementById("videoPlayer");
const playPauseBtn  = document.getElementById("playPauseBtn");
const progressBar   = document.getElementById("progressBar");
const progressFill  = document.getElementById("progressFill");
const timeDisplay   = document.getElementById("timeDisplay");
const muteBtn       = document.getElementById("muteBtn");
const volumeSlider  = document.getElementById("volumeSlider");
const fullscreenBtn = document.getElementById("fullscreenBtn");
const modalTitle    = document.getElementById("modalTitle");
const modalDesc     = document.getElementById("modalDesc");
const videoWrapper  = document.getElementById("videoWrapper");

/** Open the modal with anime info */
function openModal(anime) {
  modalTitle.textContent = anime.title;
  modalDesc.textContent  = anime.desc;
  videoPlayer.src = anime.video;
  modalOverlay.classList.add("active");
  document.body.style.overflow = "hidden";    // prevent background scroll
  videoPlayer.play().catch(() => {});          // autoplay (may be blocked by browser)
}

/** Close the modal */
function closeModal() {
  modalOverlay.classList.remove("active");
  videoPlayer.pause();
  videoPlayer.removeAttribute("src");
  videoPlayer.load();
  document.body.style.overflow = "";
}

modalClose.addEventListener("click", closeModal);
modalOverlay.addEventListener("click", (e) => {
  if (e.target === modalOverlay) closeModal();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeModal();
});

// ── Custom Controls ──

// Play / Pause
playPauseBtn.addEventListener("click", () => {
  if (videoPlayer.paused) {
    videoPlayer.play();
    playPauseBtn.textContent = "⏸";
  } else {
    videoPlayer.pause();
    playPauseBtn.textContent = "▶";
  }
});

videoPlayer.addEventListener("play",  () => { playPauseBtn.textContent = "⏸"; });
videoPlayer.addEventListener("pause", () => { playPauseBtn.textContent = "▶"; });

// Time update → progress bar
videoPlayer.addEventListener("timeupdate", () => {
  if (!videoPlayer.duration) return;
  const pct = (videoPlayer.currentTime / videoPlayer.duration) * 100;
  progressFill.style.width = pct + "%";
  timeDisplay.textContent =
    formatTime(videoPlayer.currentTime) + " / " + formatTime(videoPlayer.duration);
});

// Click on progress bar to seek
progressBar.addEventListener("click", (e) => {
  const rect = progressBar.getBoundingClientRect();
  const ratio = (e.clientX - rect.left) / rect.width;
  videoPlayer.currentTime = ratio * videoPlayer.duration;
});

// Mute toggle
muteBtn.addEventListener("click", () => {
  videoPlayer.muted = !videoPlayer.muted;
  muteBtn.textContent = videoPlayer.muted ? "🔇" : "🔊";
  volumeSlider.value = videoPlayer.muted ? 0 : videoPlayer.volume;
});

// Volume slider
volumeSlider.addEventListener("input", () => {
  videoPlayer.volume = volumeSlider.value;
  videoPlayer.muted = volumeSlider.value == 0;
  muteBtn.textContent = videoPlayer.muted ? "🔇" : "🔊";
});

// Fullscreen
fullscreenBtn.addEventListener("click", () => {
  if (!document.fullscreenElement) {
    videoWrapper.requestFullscreen().catch(() => {});
  } else {
    document.exitFullscreen();
  }
});

/** Format seconds → m:ss */
function formatTime(sec) {
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return m + ":" + (s < 10 ? "0" : "") + s;
}

// ──────────────────────────────────────────────
//  7.  SCROLL REVEAL (Intersection Observer)
// ──────────────────────────────────────────────

function observeCards() {
  const cards = document.querySelectorAll(".anime-card:not(.visible)");
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
          // Stagger the reveal by index
          setTimeout(() => {
            entry.target.classList.add("visible");
          }, i * 80);
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );
  cards.forEach((card) => observer.observe(card));
}
observeCards();

// ──────────────────────────────────────────────
//  8.  HAMBURGER MENU (mobile)
// ──────────────────────────────────────────────

const hamburger = document.getElementById("hamburger");
const navLinks  = document.getElementById("navLinks");

hamburger.addEventListener("click", () => {
  navLinks.classList.toggle("open");
});

// Close menu when a link is clicked
navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => navLinks.classList.remove("open"));
});

// ──────────────────────────────────────────────
//  9.  NAVBAR SHRINK ON SCROLL
// ──────────────────────────────────────────────

const navbar = document.getElementById("navbar");
window.addEventListener("scroll", () => {
  if (window.scrollY > 60) {
    navbar.style.padding = "10px 48px";
    navbar.style.background = "rgba(6,6,15,.88)";
  } else {
    navbar.style.padding = "16px 48px";
    navbar.style.background = "rgba(6,6,15,.65)";
  }
});

// ──────────────────────────────────────────────
// 10.  PARALLAX‑STYLE FLOATING FOR HERO
// ──────────────────────────────────────────────

const hero = document.querySelector(".hero");
window.addEventListener("mousemove", (e) => {
  const x = (e.clientX / window.innerWidth  - 0.5) * 10;
  const y = (e.clientY / window.innerHeight - 0.5) * 10;
  hero.style.transform = `translate(${x}px, ${y}px)`;
});
