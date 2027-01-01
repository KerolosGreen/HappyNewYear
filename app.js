/**
 * New Year 2027 — Handmade Scrapbook & Film-Fireworks Edition for Martina
 * Zero buttons, YouTube background soundtrack with graceful synth fallback,
 * animated Santa & reindeer sleigh, and warm analog scroll animations.
 */
(() => {
  const CONFIG = window.NEW_YEAR_CONFIG;
  const audio = new window.NewYearAudio();

  // Warm 35mm-film firework palettes (no neon cyan/purple!)
  const PALETTES = [
    ["#f6e7c8", "#e5c07b", "#d98e54", "#fffaf0"],
    ["#f5dfd2", "#dc947e", "#c86d57", "#fff6ec"],
    ["#efe3cc", "#cfa86e", "#f7edd9", "#e0a56b"],
    ["#f4e5d3", "#e29a72", "#c85d4d", "#fff8ee"],
  ];

  let activeMood = "fireworks";
  let finaleStarted = false;
  let npTimer = null;

  // ===== 1. Hydrate Content =====
  function setText(id, val) {
    const el = document.getElementById(id);
    if (el && val !== undefined) el.textContent = val;
  }

  function hydrateContent() {
    setText("heroDate", CONFIG.dateLabel);
    setText("friendName", `${CONFIG.friendName}.`);
    setText("heroNote", CONFIG.heroNote);

    setText("hopesTitle", CONFIG.hopesTitle);
    setText("letterDate", CONFIG.dateLabel);
    setText("letterSalutation", 'Ya ' + CONFIG.letterSalutation);
    setText("letterClosing", CONFIG.letterClosing);
    setText("fromName", CONFIG.fromName);
    setText("endingName", CONFIG.friendName);

    // Scrapbook photo prints
    const container = document.getElementById("scenesContainer");
    container.innerHTML = "";
    CONFIG.places.forEach((place, idx) => {
      const article = document.createElement("article");
      article.className = `scene ${place.anim}`;
      article.style.setProperty("--tilt", place.tilt);
      article.style.setProperty("--pr", place.tilt);
      article.style.setProperty("--tape-rot", idx % 2 === 0 ? "-3deg" : "2.6deg");
      article.dataset.mood = place.mood;
      article.dataset.baseTilt = place.tilt.replace("deg", "");

      article.innerHTML = `
        <figure class="polaroid-frame" style="margin:0;">
          <span class="masking-tape" aria-hidden="true"></span>
          <div class="scene-photo-wrap">
            <img class="scene-photo" src="${place.image}" alt="${place.place}" loading="eager" />
          </div>
          <figcaption class="photo-meta">
            <span class="photo-place">${place.place}</span>
            <p class="photo-caption">${place.caption}</p>
          </figcaption>
        </figure>
      `;
      container.appendChild(article);
    });

    // Notebook hopes list
    const hopesList = document.getElementById("hopesList");
    hopesList.innerHTML = "";
    CONFIG.hopes.forEach((line) => {
      const li = document.createElement("li");
      li.textContent = line;
      hopesList.appendChild(li);
    });

    // Letter paragraphs
    const body = document.getElementById("letterBody");
    body.innerHTML = "";
    CONFIG.letterParagraphs.forEach((text) => {
      const p = document.createElement("p");
      p.textContent = text;
      body.appendChild(p);
    });
  }

  // ===== 2. Warm Film-Style Canvas (Stars, Fireworks, Lanterns, Snow, Sparklers) =====
  const canvas = document.getElementById("skyCanvas");
  const ctx = canvas.getContext("2d");
  let width = 0;
  let height = 0;
  let dpr = 1;

  const stars = [];
  const shootingStars = [];
  const rockets = [];
  const particles = [];
  const lanterns = [];
  const snowflakes = [];
  let flashAlpha = 0;

  function resizeCanvas() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    stars.length = 0;
    const count = Math.min(115, Math.floor((width * height) / 10500));
    for (let i = 0; i < count; i++) {
      stars.push({
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() * 1.3 + 0.3,
        phase: Math.random() * Math.PI * 2,
        tint: Math.random() > 0.55 ? "#f1e3c8" : "#fffaf0",
      });
    }

    snowflakes.length = 0;
    for (let i = 0; i < 40; i++) {
      snowflakes.push({
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() * 2 + 0.8,
        vy: 0.6 + Math.random() * 1.0,
        vx: (Math.random() - 0.5) * 0.55,
        alpha: 0.22 + Math.random() * 0.48,
      });
    }
  }

  function spawnShootingStar() {
    shootingStars.push({
      x: width * (0.12 + Math.random() * 0.66),
      y: height * (0.05 + Math.random() * 0.26),
      vx: 6.5 + Math.random() * 4.5,
      vy: 2.3 + Math.random() * 2,
      life: 1,
    });
  }

  function launchRocket(targetX, targetY, pattern = null) {
    const startX = targetX !== undefined
      ? targetX + (Math.random() - 0.5) * 80
      : width * (0.12 + Math.random() * 0.76);
    const destX = targetX !== undefined ? targetX : startX + (Math.random() - 0.5) * 60;
    const destY = targetY !== undefined
      ? targetY
      : height * (0.12 + Math.random() * 0.36);

    const palette = PALETTES[Math.floor(Math.random() * PALETTES.length)];
    rockets.push({
      x: startX,
      y: height + 18,
      vx: (destX - startX) / 42,
      vy: (destY - (height + 18)) / 42,
      destY,
      color: palette[1],
      palette,
      pattern,
      trail: [],
    });
  }

  function explodeFirework(x, y, palette, pattern = null) {
    const patterns = ["chrysanthemum", "willow", "ring", "heart"];
    const type = pattern || patterns[Math.floor(Math.random() * 3)];
    const count = type === "ring" ? 40 : type === "heart" ? 46 : type === "willow" ? 54 : 58;

    if (fallbackActive && audio.isPlaying) {
      audio.playFireworkPop(type === "willow" ? 0.42 : 0.56);
    }

    flashAlpha = Math.min(0.08, flashAlpha + 0.045);

    for (let i = 0; i < count; i++) {
      let vx = 0;
      let vy = 0;
      const color = palette[Math.floor(Math.random() * palette.length)];

      if (type === "ring") {
        const angle = (Math.PI * 2 * i) / count;
        const speed = 3.0 + Math.random() * 0.4;
        vx = Math.cos(angle) * speed;
        vy = Math.sin(angle) * speed;
      } else if (type === "heart") {
        const t = (Math.PI * 2 * i) / count;
        const hx = 16 * Math.pow(Math.sin(t), 3);
        const hy = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t));
        const scale = 0.2 + Math.random() * 0.025;
        vx = hx * scale;
        vy = hy * scale;
      } else if (type === "willow") {
        const angle = Math.random() * Math.PI * 2;
        const speed = 1.1 + Math.random() * 2.5;
        vx = Math.cos(angle) * speed;
        vy = Math.sin(angle) * speed - 0.85;
      } else {
        const angle = Math.random() * Math.PI * 2;
        const speed = 1.0 + Math.random() * 3.7;
        vx = Math.cos(angle) * speed;
        vy = Math.sin(angle) * speed;
      }

      particles.push({
        x,
        y,
        vx,
        vy,
        alpha: 1,
        decay: type === "willow" ? 0.0082 + Math.random() * 0.005 : 0.0115 + Math.random() * 0.007,
        gravity: type === "willow" ? 0.068 : 0.042,
        drag: type === "willow" ? 0.985 : 0.972,
        size: type === "willow" ? 1.9 : 2.1 + Math.random() * 1.1,
        color,
        prevX: x,
        prevY: y,
        twinkle: Math.random() > 0.65,
      });
    }
  }

  function spawnSkyLantern() {
    if (lanterns.length > 10) return;
    lanterns.push({
      x: width * (0.12 + Math.random() * 0.76),
      y: height + 34,
      vx: (Math.random() - 0.5) * 0.3,
      vy: -(0.7 + Math.random() * 0.42),
      swayPhase: Math.random() * Math.PI * 2,
      scale: 0.74 + Math.random() * 0.46,
      flicker: Math.random() * 10,
    });
  }

  function launchVolley(count = 3) {
    for (let i = 0; i < count; i++) {
      setTimeout(() => {
        launchRocket(
          width * (0.16 + Math.random() * 0.68),
          height * (0.12 + Math.random() * 0.34)
        );
      }, i * 260);
    }
  }

  function triggerGrandFinale() {
    if (finaleStarted) return;
    finaleStarted = true;
    launchVolley(5);
    let ticks = 0;
    const timer = setInterval(() => {
      ticks++;
      launchRocket(
        width * (0.12 + Math.random() * 0.76),
        height * (0.12 + Math.random() * 0.36),
        ticks === 4 ? "heart" : null
      );
      if (ticks >= 10) {
        clearInterval(timer);
        finaleStarted = false;
      }
    }, 520);
  }

  function animateCanvas() {
    ctx.clearRect(0, 0, width, height);

    if (flashAlpha > 0.002) {
      ctx.fillStyle = `rgba(244, 215, 168, ${flashAlpha})`;
      ctx.fillRect(0, 0, width, height);
      flashAlpha *= 0.88;
    }

    // Subtle warm stars
    const now = performance.now();
    for (let i = 0; i < stars.length; i++) {
      const s = stars[i];
      const tw = 0.35 + 0.65 * (0.5 + 0.5 * Math.sin(now * 0.0016 + s.phase * 3));
      ctx.globalAlpha = tw * 0.68;
      ctx.fillStyle = s.tint;
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;

    // Shooting stars
    for (let i = shootingStars.length - 1; i >= 0; i--) {
      const st = shootingStars[i];
      st.x += st.vx;
      st.y += st.vy;
      st.life -= 0.018;
      const g = ctx.createLinearGradient(st.x, st.y, st.x - st.vx * 11, st.y - st.vy * 11);
      g.addColorStop(0, `rgba(255, 245, 224, ${st.life})`);
      g.addColorStop(1, "rgba(220, 180, 120, 0)");
      ctx.strokeStyle = g;
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(st.x, st.y);
      ctx.lineTo(st.x - st.vx * 11, st.y - st.vy * 11);
      ctx.stroke();
      if (st.life <= 0) shootingStars.splice(i, 1);
    }

    // Gentle snow on the Alps photo
    if (activeMood === "snow") {
      for (let i = 0; i < snowflakes.length; i++) {
        const f = snowflakes[i];
        f.y += f.vy;
        f.x += f.vx + Math.sin(now * 0.001 + i) * 0.22;
        if (f.y > height + 10) { f.y = -10; f.x = Math.random() * width; }
        if (f.x < -10) f.x = width + 10;
        if (f.x > width + 10) f.x = -10;
        ctx.globalAlpha = f.alpha;
        ctx.fillStyle = "#f2ece2";
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    }

    // Warm paper lanterns
    for (let i = lanterns.length - 1; i >= 0; i--) {
      const l = lanterns[i];
      l.swayPhase += 0.016;
      l.flicker += 0.14;
      l.x += l.vx + Math.sin(l.swayPhase) * 0.36;
      l.y += l.vy;

      const glowR = 42 * l.scale + Math.sin(l.flicker) * 3;
      const g = ctx.createRadialGradient(l.x, l.y, 4, l.x, l.y, glowR);
      g.addColorStop(0, "rgba(245, 208, 145, 0.42)");
      g.addColorStop(0.55, "rgba(210, 128, 68, 0.16)");
      g.addColorStop(1, "rgba(180, 95, 45, 0)");
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(l.x, l.y, glowR, 0, Math.PI * 2);
      ctx.fill();

      ctx.save();
      ctx.translate(l.x, l.y);
      ctx.rotate(Math.sin(l.swayPhase) * 0.07);
      ctx.scale(l.scale, l.scale);
      const bodyGrad = ctx.createLinearGradient(0, -16, 0, 15);
      bodyGrad.addColorStop(0, "#f5dcab");
      bodyGrad.addColorStop(0.7, "#d98d52");
      bodyGrad.addColorStop(1, "#8c4223");
      ctx.fillStyle = bodyGrad;
      ctx.beginPath();
      ctx.roundRect(-11, -15, 22, 29, [8, 8, 5, 5]);
      ctx.fill();
      ctx.fillStyle = "#fff6de";
      ctx.beginPath();
      ctx.arc(0, 8.5, 3.6 + Math.sin(l.flicker) * 0.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      if (l.y < -70) lanterns.splice(i, 1);
    }

    // Soft warm dust trail behind Santa's sleigh
    const santaEl = document.getElementById("santaFlight");
    if (santaEl && Math.random() > 0.5 && particles.length < 240) {
      const sr = santaEl.getBoundingClientRect();
      if (sr.right > 0 && sr.left < width) {
        const sx = sr.left + sr.width * 0.1 + (Math.random() - 0.5) * 14;
        const sy = sr.top + sr.height * 0.65 + (Math.random() - 0.5) * 10;
        particles.push({
          x: sx,
          y: sy,
          vx: -0.45 - Math.random() * 0.7,
          vy: (Math.random() - 0.5) * 0.45 + 0.18,
          alpha: 0.78,
          decay: 0.018 + Math.random() * 0.014,
          gravity: 0.008,
          drag: 0.97,
          size: 1.4 + Math.random() * 1.1,
          color: Math.random() > 0.4 ? "#efe0c2" : "#cfa86e",
          prevX: sx,
          prevY: sy,
          twinkle: true,
        });
      }
    }

    // Rising rockets
    for (let i = rockets.length - 1; i >= 0; i--) {
      const r = rockets[i];
      r.trail.push({ x: r.x, y: r.y });
      if (r.trail.length > 8) r.trail.shift();

      r.x += r.vx;
      r.y += r.vy;
      r.vy += 0.04;

      if (r.trail.length > 1) {
        ctx.beginPath();
        ctx.moveTo(r.trail[0].x, r.trail[0].y);
        for (let t = 1; t < r.trail.length; t++) ctx.lineTo(r.trail[t].x, r.trail[t].y);
        ctx.strokeStyle = r.color;
        ctx.lineWidth = 1.8;
        ctx.globalAlpha = 0.62;
        ctx.stroke();
        ctx.globalAlpha = 1;
      }

      ctx.fillStyle = "#fff8eb";
      ctx.beginPath();
      ctx.arc(r.x, r.y, 2.2, 0, Math.PI * 2);
      ctx.fill();

      if (r.y <= r.destY || r.vy >= -0.4) {
        explodeFirework(r.x, r.y, r.palette, r.pattern);
        rockets.splice(i, 1);
      }
    }

    // Particles
    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.prevX = p.x;
      p.prevY = p.y;
      p.vx *= p.drag;
      p.vy *= p.drag;
      p.vy += p.gravity;
      p.x += p.vx;
      p.y += p.vy;
      p.alpha -= p.decay;

      if (p.alpha <= 0.01) {
        particles.splice(i, 1);
        continue;
      }

      const flicker = p.twinkle && Math.random() > 0.52 ? 0.42 : 1;
      ctx.globalAlpha = p.alpha * flicker;
      ctx.strokeStyle = p.color;
      ctx.lineWidth = p.size;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(p.prevX, p.prevY);
      ctx.lineTo(p.x, p.y);
      ctx.stroke();
    }
    ctx.globalAlpha = 1;

    requestAnimationFrame(animateCanvas);
  }

  // ===== 3. YouTube Background Soundtrack (zero buttons, graceful fallback) =====
  const YT_VIDEO_ID = CONFIG.youtubeVideoId || "";
  let ytPlayer = null;
  let ytReady = false;
  let ytPlaying = false;
  let ytFailed = false;
  let ytUnmuted = false;
  let userInteracted = false;
  let fallbackActive = false;

  function showNowPlaying(title) {
    const np = document.getElementById("nowPlaying");
    document.getElementById("npText").textContent = title;
    np.classList.add("is-visible", "is-playing");
    clearTimeout(npTimer);
    npTimer = setTimeout(() => {
      np.classList.remove("is-visible");
    }, 4200);
  }

  function startFallbackAudio() {
    if (fallbackActive || !ytFailed) return;
    fallbackActive = true;
    audio.start(0);
    showNowPlaying("Jingle Bells");
  }

  function getYouTubeTitle() {
    try {
      const data = ytPlayer && ytPlayer.getVideoData ? ytPlayer.getVideoData() : null;
      return (data && data.title) ? data.title : "Playing music";
    } catch {
      return "Playing music";
    }
  }

  function unlockFromGesture() {
    userInteracted = true;
    if (ytFailed || !YT_VIDEO_ID) {
      startFallbackAudio();
      return;
    }
    if (!ytReady || !ytPlayer) return;
    try {
      ytPlayer.unMute();
      ytPlayer.setVolume(100);
      ytUnmuted = true;
      ytPlayer.playVideo();
    } catch { }
  }

  window.onYouTubeIframeAPIReady = () => {
    if (!YT_VIDEO_ID || !window.YT || !window.YT.Player) {
      ytFailed = true;
      return;
    }

    const playerVars = {
      autoplay: 1,
      controls: 0,
      disablekb: 1,
      fs: 0,
      iv_load_policy: 3,
      loop: 1,
      modestbranding: 1,
      playsinline: 1,
      playlist: YT_VIDEO_ID,
      rel: 0,
    };
    if (window.location.protocol === "http:" || window.location.protocol === "https:") {
      playerVars.origin = window.location.origin;
    }

    ytPlayer = new window.YT.Player("ytPlayer", {
      height: "200",
      width: "200",
      videoId: YT_VIDEO_ID,
      playerVars,
      events: {
        onReady: (ev) => {
          ytReady = true;
          try {
            ev.target.setVolume(100);
            if (userInteracted) {
              ev.target.unMute();
              ytUnmuted = true;
            }
            ev.target.playVideo();
          } catch { }
        },
        onStateChange: (ev) => {
          if (ev.data === window.YT.PlayerState.PLAYING) {
            ytPlaying = true;
            showNowPlaying(getYouTubeTitle());
          } else if (ev.data === window.YT.PlayerState.ENDED) {
            try {
              ev.target.seekTo(0);
              ev.target.playVideo();
            } catch { }
          }
        },
        onError: () => {
          ytFailed = true;
          if (userInteracted) startFallbackAudio();
        },
      },
    });
  };

  setTimeout(() => {
    if (!ytReady && !window.YT) {
      ytFailed = true;
      if (userInteracted) startFallbackAudio();
    }
  }, 6000);

  ["pointerdown", "touchstart", "click", "wheel", "keydown", "scroll"].forEach((evt) => {
    window.addEventListener(
      evt,
      () => {
        if (ytFailed) {
          if (!fallbackActive) startFallbackAudio();
          return;
        }
        if (!ytPlaying || !ytUnmuted) {
          unlockFromGesture();
        }
      },
      { passive: true }
    );
  });

  // ===== 4. Scroll Parallax & Scene Triggers =====
  let scrollTicking = false;
  function onScroll() {
    if (scrollTicking) return;
    scrollTicking = true;
    requestAnimationFrame(() => {
      const scrollTop = window.scrollY;
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const pct = Math.min(100, Math.max(0, (scrollTop / maxScroll) * 100));
      document.getElementById("scrollFuseFill").style.width = `${pct}%`;

      document.querySelectorAll(".scene.is-visible").forEach((scene) => {
        const rect = scene.getBoundingClientRect();
        const norm = (rect.top + rect.height / 2 - window.innerHeight / 2) / window.innerHeight;
        const clamped = Math.max(-1, Math.min(1, norm));
        const frame = scene.querySelector(".polaroid-frame");
        const img = scene.querySelector(".scene-photo");
        const baseTilt = parseFloat(scene.dataset.baseTilt || "0");
        if (frame) {
          frame.style.setProperty("--py", `${(clamped * 24).toFixed(1)}px`);
          frame.style.setProperty("--pr", `${(baseTilt + clamped * 1.6).toFixed(2)}deg`);
        }
        if (img) {
          const zoom = 1.0 + Math.abs(clamped) * 0.1;
          img.style.setProperty("--img-scale", zoom.toFixed(3));
        }
      });

      scrollTicking = false;
    });
  }

  function setupObservers() {
    const popObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          if (entry.target.classList.contains("ending")) {
            triggerGrandFinale();
          }
          popObs.unobserve(entry.target);
        });
      },
      { threshold: 0.2 }
    );
    document.querySelectorAll(".scroll-pop").forEach((el) => popObs.observe(el));

    const sceneObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const scene = entry.target;
          activeMood = scene.dataset.mood || "fireworks";
          if (!scene.classList.contains("is-visible")) {
            scene.classList.add("is-visible");
            setTimeout(() => scene.classList.add("is-settled"), 1250);
            if (activeMood === "lanterns") {
              for (let i = 0; i < 3; i++) setTimeout(spawnSkyLantern, i * 320);
            } else if (activeMood === "sparklers") {
              launchVolley(2);
              setTimeout(() => explodeFirework(width * 0.5, height * 0.28, PALETTES[1], "heart"), 520);
            } else if (activeMood === "stars") {
              spawnShootingStar();
            } else {
              launchVolley(2);
            }
          }
        });
      },
      { threshold: 0.22, rootMargin: "0px 0px -50px 0px" }
    );
    document.querySelectorAll(".scene").forEach((s) => sceneObs.observe(s));
  }

  // Tap anywhere on the sky to burst a warm firework
  document.addEventListener("click", (e) => {
    const palette = PALETTES[Math.floor(Math.random() * PALETTES.length)];
    explodeFirework(e.clientX, e.clientY, palette);
  });

  // ===== 5. Boot =====
  hydrateContent();
  resizeCanvas();
  setupObservers();
  window.addEventListener("resize", resizeCanvas);
  window.addEventListener("scroll", onScroll, { passive: true });

  onScroll();
  animateCanvas();
  launchVolley(3);
  setTimeout(() => explodeFirework(width * 0.5, height * 0.26, PALETTES[1], "heart"), 900);
  setTimeout(spawnShootingStar, 1800);

  setInterval(() => {
    if (document.visibilityState !== "visible") return;
    if (activeMood === "lanterns" && Math.random() > 0.35) {
      spawnSkyLantern();
    } else if (activeMood === "stars" && Math.random() > 0.5) {
      spawnShootingStar();
    } else if (rockets.length < 3 && particles.length < 200) {
      launchRocket();
    }
  }, 3000);
})();
