document.addEventListener("DOMContentLoaded", () => {
  initDataBinding();
  initOpeningScreen();
  initAudioController();
  initCountdown();
  initScrollEffects();
  initLightbox();
  initRsvpForm();
  initWeddingCalendar();
  initYouTubeAudio(); // Initialize YouTube audio player
});
let ytPlayer = null;
let isYtReady = false;
let pendingPlay = false;

// Hàm tự động lấy Video ID từ mọi định dạng link YouTube
function extractYouTubeVideoId(url) {
  if (!url) return "";
  const regExp = /(?:youtube\.com\/(?:[^\/]+\/.+\/|(?:v|e(?:mbed)?|shorts)\/|.*[?&]v=)|youtu\.be\/)([^"&?\/\s]{11})/;
  const match = url.match(regExp);
  return match ? match[1] : url.trim();
}

function initYouTubeAudio() {
  const videoId = extractYouTubeVideoId(WEDDING_CONFIG.youtubeMusicUrl);
  if (!videoId) return;

  // Tải YouTube IFrame API bất đồng bộ
  const tag = document.createElement("script");
  tag.src = "https://www.youtube.com/iframe_api";
  const firstScriptTag = document.getElementsByTagName("script")[0];
  firstScriptTag.parentNode.insertBefore(tag, firstScriptTag);

  // Callback toàn cục khi YouTube API sẵn sàng
  window.onYouTubeIframeAPIReady = function () {
    ytPlayer = new YT.Player("youtube-player", {
      height: "1",
      width: "1",
      videoId: videoId,
      playerVars: {
        autoplay: 0,
        controls: 0,
        disablekb: 1,
        fs: 0,
        loop: 1,
        playlist: videoId, // Bắt buộc phải có playlist = videoId để YouTube tự động lặp lại 1 bài
        modestbranding: 1,
        playsinline: 1,    // Bắt buộc để phát trên iOS Safari không bị bật toàn màn hình
        rel: 0
      },
      events: {
        onReady: (event) => {
          isYtReady = true;
          event.target.setVolume(WEDDING_CONFIG.musicVolume ?? 45);
          if (pendingPlay) {
            playYouTubeMusic();
          }
        },
        onStateChange: (event) => {
          const musicBtn = document.getElementById("music-toggle");
          const label = musicBtn?.querySelector(".music-label");
          if (event.data === YT.PlayerState.PLAYING) {
            musicBtn?.classList.add("playing");
            if (label) label.textContent = "SOUND ON";
          } else if (
            event.data === YT.PlayerState.PAUSED ||
            event.data === YT.PlayerState.ENDED
          ) {
            musicBtn?.classList.remove("playing");
            if (label) label.textContent = "SOUND OFF";
          }
        }
      }
    });
  };

  // Gắn sự kiện cho nút Bật / Tắt nhạc góc màn hình
  const musicBtn = document.getElementById("music-toggle");
  musicBtn?.addEventListener("click", () => {
    if (!isYtReady || !ytPlayer) return;
    const state = ytPlayer.getPlayerState();
    if (state === YT.PlayerState.PLAYING) {
      ytPlayer.pauseVideo();
    } else {
      playYouTubeMusic();
    }
  });
}

function playYouTubeMusic() {
  if (isYtReady && ytPlayer && typeof ytPlayer.playVideo === "function") {
    ytPlayer.unMute();
    ytPlayer.playVideo();
    pendingPlay = false;
  } else {
    // Nếu người dùng bấm OPEN INVITATION trước khi YouTube API tải xong, tự phát ngay khi sẵn sàng
    pendingPlay = true;
  }
}

/* =========================================================
   1. BIND DATA FROM CONFIG.JS
========================================================= */
function initDataBinding() {
  // Text bindings
  document.querySelectorAll("[data-bind]").forEach((el) => {
    const key = el.getAttribute("data-bind");
    if (WEDDING_CONFIG[key]) {
      el.textContent = WEDDING_CONFIG[key];
    }
  });

  // Image source bindings
  document.querySelectorAll("[data-bind-src]").forEach((el) => {
    const key = el.getAttribute("data-bind-src");
    if (WEDDING_CONFIG[key]) {
      el.src = WEDDING_CONFIG[key];
    }
  });

  // Map & Directions
  const mapIframe = document.getElementById("google-map-iframe");
  const dirLink = document.getElementById("directions-link");
  if (mapIframe && WEDDING_CONFIG.googleMapsEmbedUrl) {
    mapIframe.src = WEDDING_CONFIG.googleMapsEmbedUrl;
  }
  if (dirLink && WEDDING_CONFIG.googleMapsDirectionsUrl) {
    dirLink.href = WEDDING_CONFIG.googleMapsDirectionsUrl;
  }

  // Render Our Story Timeline
  const timelineContainer = document.getElementById("story-timeline");
  if (timelineContainer && Array.isArray(WEDDING_CONFIG.ourStory)) {
    WEDDING_CONFIG.ourStory.forEach((item) => {
      const article = document.createElement("article");
      article.className = "story-item reveal";
      article.innerHTML = `
        <div class="story-image-box">
          <img src="${item.image}" alt="${item.title}" loading="lazy" />
        </div>
        <div class="story-text-box">
          <span class="story-milestone-tag">${item.milestone}</span>
          <h3 class="story-heading">${item.title}</h3>
          <p class="story-desc">${item.description}</p>
        </div>
      `;
      timelineContainer.appendChild(article);
    });
  }

  // Render Events Schedule
  const eventsGrid = document.getElementById("events-grid");
  if (eventsGrid && Array.isArray(WEDDING_CONFIG.events)) {
    const icons = {
      rings: `<svg class="event-icon" viewBox="0 0 40 40" fill="none" stroke="currentColor" stroke-width="1.1">
                <circle cx="15" cy="22" r="8"/><circle cx="25" cy="22" r="8"/>
                <path d="M23 11L25 8L27 11" stroke-linecap="round"/>
              </svg>`,
      arch: `<svg class="event-icon" viewBox="0 0 40 40" fill="none" stroke="currentColor" stroke-width="1.1">
               <path d="M10 35V18C10 11.5 14.5 7 20 7C25.5 7 30 11.5 30 18V35"/>
               <line x1="6" y1="35" x2="34" y2="35"/>
             </svg>`,
      toast: `<svg class="event-icon" viewBox="0 0 40 40" fill="none" stroke="currentColor" stroke-width="1.1">
                <path d="M12 8H28L25 20C24.5 22.5 22.5 24 20 24C17.5 24 15.5 22.5 15 20L12 8Z"/>
                <line x1="20" y1="24" x2="20" y2="34"/>
                <line x1="14" y1="34" x2="26" y2="34"/>
              </svg>`
    };

    WEDDING_CONFIG.events.forEach((ev) => {
      const card = document.createElement("div");
      card.className = "event-card reveal";
      card.innerHTML = `
        ${icons[ev.icon] || icons.arch}
        <span class="event-time">${ev.time}</span>
        <h3 class="event-title">${ev.title}</h3>
        <p class="event-location">${ev.location}</p>
        <p class="event-desc">${ev.description}</p>
      `;
      eventsGrid.appendChild(card);
    });
  }

  // Render Masonry Gallery
  const galleryContainer = document.getElementById("masonry-gallery");
  if (galleryContainer && Array.isArray(WEDDING_CONFIG.gallery)) {
    WEDDING_CONFIG.gallery.forEach((photo, idx) => {
      const figure = document.createElement("figure");
      figure.className = "masonry-item reveal";
      figure.innerHTML = `
        <img src="${photo.src}" alt="${photo.caption}" data-index="${idx}" loading="lazy" />
      `;
      galleryContainer.appendChild(figure);
    });
  }
}

/* =========================================================
   2. SECTION 01 – OPENING TRANSITION & AUDIO START
========================================================= */
function initOpeningScreen() {
  const openingScreen = document.getElementById("opening");
  const openBtn = document.getElementById("open-invitation-btn");
  const navbar = document.getElementById("navbar");
  const musicBtn = document.getElementById("music-toggle");

  if (!openBtn || !openingScreen) return;

  openBtn.addEventListener("click", () => {
    openingScreen.classList.add("opened");
    document.body.classList.remove("locked");
    navbar.classList.add("visible");
    musicBtn.classList.remove("hidden");

    // Start YouTube music from the user's opening click.
    playYouTubeMusic();
  });
}

/* =========================================================
   3. AMBIENT MUSIC CONTROLLER
========================================================= */
function startBackgroundMusic() {
  const audio = document.getElementById("bg-music");
  const musicBtn = document.getElementById("music-toggle");
  const label = musicBtn?.querySelector(".music-label");

  if (!audio) return;
  audio.volume = 0.45;
  audio.play()
    .then(() => {
      musicBtn?.classList.add("playing");
      if (label) label.textContent = "SOUND ON";
    })
    .catch(() => {
      // Fallback if audio file is not yet placed in /music/
      if (label) label.textContent = "SOUND OFF";
    });
}

function initAudioController() {
  const audio = document.getElementById("bg-music");
  const musicBtn = document.getElementById("music-toggle");
  const label = musicBtn?.querySelector(".music-label");

  if (!audio || !musicBtn) return;

  musicBtn.addEventListener("click", () => {
    if (audio.paused) {
      startBackgroundMusic();
    } else {
      audio.pause();
      musicBtn.classList.remove("playing");
      if (label) label.textContent = "SOUND OFF";
    }
  });
}

/* =========================================================
   4. LIVE WEDDING COUNTDOWN
========================================================= */
function initCountdown() {
  const targetTime = new Date(WEDDING_CONFIG.weddingDateISO).getTime();
  const daysEl = document.getElementById("cd-days");
  const hoursEl = document.getElementById("cd-hours");
  const minsEl = document.getElementById("cd-minutes");
  const secsEl = document.getElementById("cd-seconds");

  function updateTimer() {
    const now = Date.now();
    const diff = Math.max(0, targetTime - now);

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((diff / (1000 * 60)) % 60);
    const seconds = Math.floor((diff / 1000) % 60);

    if (daysEl) daysEl.textContent = String(days).padStart(2, "0");
    if (hoursEl) hoursEl.textContent = String(hours).padStart(2, "0");
    if (minsEl) minsEl.textContent = String(minutes).padStart(2, "0");
    if (secsEl) secsEl.textContent = String(seconds).padStart(2, "0");
  }

  updateTimer();
  setInterval(updateTimer, 1000);
}

/* =========================================================
   5. EDITORIAL SCROLL REVEAL & SUBTLE PARALLAX
========================================================= */
function initScrollEffects() {
  const revealEls = document.querySelectorAll(".reveal");
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.14 }
  );

  revealEls.forEach((el) => observer.observe(el));

  // Subtle parallax on hero and footer images
  const parallaxImages = document.querySelectorAll(".parallax-img");
  window.addEventListener(
    "scroll",
    () => {
      const scrolled = window.scrollY;
      parallaxImages.forEach((img) => {
        const rect = img.parentElement.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom > 0) {
          const offset = (rect.top * -0.12);
          img.style.transform = `translate3d(0, ${offset}px, 0)`;
        }
      });
    },
    { passive: true }
  );
}

/* =========================================================
   6. GALLERY LIGHTBOX WITH MOBILE TOUCH SWIPE
========================================================= */
function initLightbox() {
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxCaption = document.getElementById("lightbox-caption");
  const closeBtn = document.getElementById("lightbox-close");
  const prevBtn = document.getElementById("lightbox-prev");
  const nextBtn = document.getElementById("lightbox-next");
  const gallery = document.getElementById("masonry-gallery");

  if (!lightbox || !gallery) return;

  let currentIndex = 0;
  let touchStartX = 0;

  function showSlide(index) {
    const items = WEDDING_CONFIG.gallery;
    currentIndex = (index + items.length) % items.length;
    lightboxImg.src = items[currentIndex].src;
    lightboxImg.alt = items[currentIndex].caption;
    lightboxCaption.textContent = items[currentIndex].caption;
  }

  gallery.addEventListener("click", (e) => {
    const img = e.target.closest("img");
    if (!img) return;
    currentIndex = Number(img.dataset.index || 0);
    showSlide(currentIndex);
    lightbox.classList.add("active");
    lightbox.setAttribute("aria-hidden", "false");
  });

  function closeLightbox() {
    lightbox.classList.remove("active");
    lightbox.setAttribute("aria-hidden", "true");
  }

  closeBtn?.addEventListener("click", closeLightbox);
  prevBtn?.addEventListener("click", () => showSlide(currentIndex - 1));
  nextBtn?.addEventListener("click", () => showSlide(currentIndex + 1));

  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  document.addEventListener("keydown", (e) => {
    if (!lightbox.classList.contains("active")) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") showSlide(currentIndex - 1);
    if (e.key === "ArrowRight") showSlide(currentIndex + 1);
  });

  // Mobile swipe gestures
  lightbox.addEventListener("touchstart", (e) => {
    touchStartX = e.changedTouches[0].screenX;
  }, { passive: true });

  lightbox.addEventListener("touchend", (e) => {
    const diff = e.changedTouches[0].screenX - touchStartX;
    if (Math.abs(diff) > 45) {
      diff > 0 ? showSlide(currentIndex - 1) : showSlide(currentIndex + 1);
    }
  }, { passive: true });
}

/* =========================================================
   7. RSVP SUBMISSION TO GOOGLE SHEETS
========================================================= */
function escapeHtml(text) {
  const div = document.createElement("div");
  div.textContent = text;
  return div.innerHTML;
}

function renderWishes(wishes) {
  const listEl = document.getElementById("wishes-list");
  if (!listEl) return;

  if (!Array.isArray(wishes) || wishes.length === 0) {
    listEl.innerHTML = `<p class="wishes-empty">Hãy là người đầu tiên gửi lời chúc phúc đến cô dâu và chú rể.</p>`;
    return;
  }

  listEl.innerHTML = wishes
    .map(
      (item) => `
        <article class="wish-card">
          <p class="wish-message">“${escapeHtml(item.message)}”</p>
          <div class="wish-meta">
            <span>${escapeHtml(item.name || "Khách mời")}</span>
            <span class="wish-time">${escapeHtml(item.timestamp || "")}</span>
          </div>
        </article>
      `
    )
    .join("");
}

function loadWishes() {
  const localSaved = JSON.parse(localStorage.getItem("wedding_rsvps") || "[]")
    .filter((item) => item.message && item.message.trim())
    .reverse();

  if (!WEDDING_CONFIG.rsvpGoogleSheetsUrl) {
    renderWishes(localSaved);
    return;
  }

  const callbackName = `__weddingWishes${Date.now()}${Math.random().toString(36).slice(2)}`;
  const script = document.createElement("script");
  const endpoint = new URL(WEDDING_CONFIG.rsvpGoogleSheetsUrl);
  endpoint.searchParams.set("callback", callbackName);

  let timeoutId;
  const cleanup = () => {
    window.clearTimeout(timeoutId);
    delete window[callbackName];
    script.remove();
  };

  window[callbackName] = (data) => {
    renderWishes(data && Array.isArray(data.wishes) ? data.wishes : []);
    cleanup();
  };
  script.onerror = () => {
    renderWishes(localSaved);
    cleanup();
  };
  script.src = endpoint.toString();
  script.async = true;
  timeoutId = window.setTimeout(() => {
    renderWishes(localSaved);
    cleanup();
  }, 15000);
  document.head.appendChild(script);
}

function initRsvpForm() {
  const form = document.getElementById("rsvp-form");
  const attendanceSelect = document.getElementById("guest-attendance");
  const guestsGroup = document.getElementById("guests-count-group");
  const feedbackEl = document.getElementById("rsvp-feedback");
  const submitBtn = document.getElementById("rsvp-submit-btn");

  if (!form) return;

  loadWishes();

  attendanceSelect?.addEventListener("change", () => {
    if (attendanceSelect.value === "Không thể tham dự") {
      guestsGroup.style.opacity = "0.45";
      guestsGroup.style.pointerEvents = "none";
    } else {
      guestsGroup.style.opacity = "1";
      guestsGroup.style.pointerEvents = "auto";
    }
  });

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const name = document.getElementById("guest-name").value.trim();
    const attendance = attendanceSelect.value;
    const guests = attendance === "Tham dự" ? document.getElementById("guest-count").value : "0";
    const message = document.getElementById("guest-message").value.trim();

    if (!name) {
      feedbackEl.textContent = "Vui lòng nhập họ và tên của quý khách.";
      return;
    }

    submitBtn.disabled = true;
    submitBtn.textContent = "ĐANG GỬI...";

    const payload = {
      timestamp: new Date().toLocaleString("vi-VN"),
      name,
      attendance,
      guests,
      message
    };

    try {
      if (WEDDING_CONFIG.rsvpGoogleSheetsUrl) {
        await fetch(WEDDING_CONFIG.rsvpGoogleSheetsUrl, {
          method: "POST",
          mode: "no-cors",
          headers: { "Content-Type": "text/plain;charset=utf-8" },
          body: JSON.stringify(payload)
        });
      }

      const saved = JSON.parse(localStorage.getItem("wedding_rsvps") || "[]");
      saved.push(payload);
      localStorage.setItem("wedding_rsvps", JSON.stringify(saved));

      // Cập nhật lời chúc lên danh sách ngay lập tức nếu có nhập lời chúc
      if (message) {
        const listEl = document.getElementById("wishes-list");
        const emptyMsg = listEl?.querySelector(".wishes-empty");
        if (emptyMsg) emptyMsg.remove();

        const newCard = document.createElement("article");
        newCard.className = "wish-card";
        newCard.innerHTML = `
          <p class="wish-message">“${escapeHtml(message)}”</p>
          <div class="wish-meta">
            <span>${escapeHtml(name)}</span>
            <span class="wish-time">${escapeHtml(payload.timestamp)}</span>
          </div>
        `;
        listEl?.prepend(newCard);
      }

      feedbackEl.textContent = `Cảm ơn ${name}! Gia đình đã nhận được xác nhận và lời chúc của quý khách.`;
      form.reset();
      guestsGroup.style.opacity = "1";
      guestsGroup.style.pointerEvents = "auto";
    } catch (err) {
      feedbackEl.textContent = "Có lỗi kết nối, quý khách vui lòng thử lại sau giây lát.";
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = "GỬI XÁC NHẬN";
    }
  });
}


/* =========================================================
   4B. EDITORIAL WEDDING CALENDAR
========================================================= */
function initWeddingCalendar() {
  const monthYearEl = document.getElementById("calendar-month-year");
  const gridEl = document.getElementById("calendar-days-grid");
  if (!monthYearEl || !gridEl || !WEDDING_CONFIG.weddingDateISO) return;

  const weddingDate = new Date(WEDDING_CONFIG.weddingDateISO);
  if (Number.isNaN(weddingDate.getTime())) return;

  const year = weddingDate.getFullYear();
  const month = weddingDate.getMonth(); // 0 - 11
  const targetDay = weddingDate.getDate();

  const monthNames = [
    "JANUARY", "FEBRUARY", "MARCH", "APRIL", "MAY", "JUNE",
    "JULY", "AUGUST", "SEPTEMBER", "OCTOBER", "NOVEMBER", "DECEMBER"
  ];
  monthYearEl.textContent = `${monthNames[month]} • ${year}`;

  // Chuyển Chủ Nhật (0) thành 6 để tuần bắt đầu từ Thứ Hai (0..6)
  const firstDayOfMonth = new Date(year, month, 1).getDay();
  const leadingBlanks = (firstDayOfMonth + 6) % 7;
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  gridEl.innerHTML = "";

  for (let i = 0; i < leadingBlanks; i++) {
    const blank = document.createElement("span");
    blank.className = "calendar-day empty";
    gridEl.appendChild(blank);
  }

  for (let day = 1; day <= daysInMonth; day++) {
    const dayEl = document.createElement("span");
    dayEl.className = "calendar-day";
    dayEl.textContent = day;

    if (day === targetDay) {
      dayEl.classList.add("wedding-day");
      dayEl.setAttribute("aria-label", `Ngày cưới: ${day}/${month + 1}/${year}`);
      dayEl.title = `Ngày cưới: ${day}/${month + 1}/${year}`;
    }

    gridEl.appendChild(dayEl);
  }
}