    const nav = document.querySelector("#site-nav");
    const menuButton = document.querySelector("#menu-toggle");
    const themeButton = document.querySelector("#theme-toggle");
    const editButton = document.querySelector("#edit-toggle");
    const exitEditButton = document.querySelector("#exit-edit");
    const resetEditsButton = document.querySelector("#reset-edits");
    const exportHtmlButton = document.querySelector("#export-html");
    const addTextBoxButton = document.querySelector("#add-text-box");
    const editToast = document.querySelector("#edit-toast");
    const designPanel = document.querySelector("#design-panel");
    const designText = document.querySelector("#design-text");
    const designLinkWrap = document.querySelector("#design-link-wrap");
    const designLink = document.querySelector("#design-link");
    const designFontSize = document.querySelector("#design-font-size");
    const designWidth = document.querySelector("#design-width");
    const designColor = document.querySelector("#design-color");
    const designBg = document.querySelector("#design-bg");
    const designPadding = document.querySelector("#design-padding");
    const designAlign = document.querySelector("#design-align");
    const designBold = document.querySelector("#design-bold");
    const designClearStyle = document.querySelector("#design-clear-style");
    const designDelete = document.querySelector("#design-delete");
    const designClose = document.querySelector("#design-close");
    const layoutX = document.querySelector("#layout-x");
    const layoutY = document.querySelector("#layout-y");
    const layoutWidth = document.querySelector("#layout-width");
    const layoutHeight = document.querySelector("#layout-height");
    const layoutReset = document.querySelector("#layout-reset");
    const layoutLock = document.querySelector("#layout-lock");
    const profilePhotoFrame = document.querySelector("#profile-photo-frame");
    const profilePhotoImg = document.querySelector("#profile-photo-img");
    const profilePhotoInput = document.querySelector("#profile-photo-input");
    const graphicGallery = document.querySelector("#graphic-gallery");
    const graphicMainTitle = document.querySelector("#graphic-main-title");
    const graphicMainIndex = document.querySelector("#graphic-main-index");
    const graphicMainName = document.querySelector("#graphic-main-name");
    const graphicThumbs = Array.from(document.querySelectorAll(".graphic-thumb"));
    const circularGallery = document.querySelector("#graphic-thumbs");
    const galleryPrev = document.querySelector("#gallery-prev");
    const galleryNext = document.querySelector("#gallery-next");
    const imageLightbox = document.querySelector("#image-lightbox");
    const imageLightboxImg = document.querySelector("#image-lightbox-img");
    const imageLightboxCaption = document.querySelector("#image-lightbox-caption");
    const imageLightboxClose = document.querySelector("#image-lightbox-close");
    const imageLightboxPrev = document.querySelector("#image-lightbox-prev");
    const imageLightboxNext = document.querySelector("#image-lightbox-next");
    const videoLightbox = document.querySelector("#video-lightbox");
    const videoLightboxFrame = document.querySelector("#video-lightbox-frame");
    let videoLightboxPlayerElement = document.querySelector("#video-lightbox-player");
    const videoLightboxTitle = document.querySelector("#video-lightbox-title");
    const videoLightboxStatus = document.querySelector("#video-lightbox-status");
    const videoLightboxClose = document.querySelector("#video-lightbox-close");
    const videoLightboxCloseButtons = Array.from(document.querySelectorAll("[data-video-close]"));
    let videoLightboxPlayer = null;
    let videoLightboxOpenToken = 0;
    let inlineVideoShell = null;
    let inlineVideoPlayer = null;
    let inlineVideoHost = null;
    let lastInlineVideoCloseAt = 0;
    let inlineVideoHistoryArmed = false;
    let inlineVideoWasHidden = false;
    let lastInlineVideoNativeModeAt = 0;
    let suppressNextInlineVideoPopstate = false;

    const getGalleryImage = (item) => item?.querySelector(".gallery-art img");
    let imageLightboxItems = [];
    let imageLightboxIndex = -1;

    const setImageLightboxItem = (index) => {
      if (!imageLightboxItems.length || !imageLightboxImg) return;
      imageLightboxIndex = (index + imageLightboxItems.length) % imageLightboxItems.length;
      const item = imageLightboxItems[imageLightboxIndex];
      const image = getGalleryImage(item);
      if (!image || !imageLightbox || !imageLightboxImg) return;
      imageLightboxImg.src = image.dataset.full || image.currentSrc || image.src;
      imageLightboxImg.alt = image.alt || item.dataset.title || "作品大图";
      if (imageLightboxCaption) {
        const index = item.querySelector("span")?.textContent?.trim();
        const title = item.dataset.title || item.dataset.name || item.querySelector("strong")?.textContent?.trim() || "作品";
        imageLightboxCaption.textContent = [index, title].filter(Boolean).join(" / ");
      }
    };

    const openImageLightbox = (item) => {
      const gallery = item?.closest(".circular-gallery");
      imageLightboxItems = gallery
        ? Array.from(gallery.querySelectorAll(".circular-gallery-item.has-art"))
        : item
          ? [item]
          : [];
      const startIndex = Math.max(0, imageLightboxItems.indexOf(item));
      setImageLightboxItem(startIndex);
      if (!imageLightbox || !imageLightboxImg?.src) return;
      imageLightbox.classList.add("is-open");
      imageLightbox.setAttribute("aria-hidden", "false");
      document.body.classList.add("modal-open");
      imageLightboxClose?.focus({ preventScroll: true });
    };

    const closeImageLightbox = () => {
      if (!imageLightbox || !imageLightboxImg) return;
      imageLightbox.classList.remove("is-open");
      imageLightbox.setAttribute("aria-hidden", "true");
      document.body.classList.remove("modal-open");
      imageLightboxImg.removeAttribute("src");
      imageLightboxImg.alt = "";
      imageLightboxItems = [];
      imageLightboxIndex = -1;
      if (imageLightboxCaption) imageLightboxCaption.textContent = "";
    };

    imageLightboxClose?.addEventListener("click", closeImageLightbox);
    imageLightboxPrev?.addEventListener("click", (event) => {
      event.preventDefault();
      event.stopPropagation();
      setImageLightboxItem(imageLightboxIndex - 1);
    });
    imageLightboxNext?.addEventListener("click", (event) => {
      event.preventDefault();
      event.stopPropagation();
      setImageLightboxItem(imageLightboxIndex + 1);
    });
    imageLightbox?.addEventListener("click", (event) => {
      if (event.target === imageLightbox) closeImageLightbox();
    });
    document.addEventListener("keydown", (event) => {
      if (!imageLightbox?.classList.contains("is-open")) return;
      if (event.key === "Escape") {
        closeImageLightbox();
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        setImageLightboxItem(imageLightboxIndex - 1);
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        setImageLightboxItem(imageLightboxIndex + 1);
      }
    });

    const setVideoLightboxStatus = (message) => {
      if (videoLightboxStatus) videoLightboxStatus.textContent = message;
    };

    const clearVideoPoster = (player) => {
      if (!player) return;
      try { player.removeAttribute("poster"); } catch (error) {}
      try { player.poster = ""; } catch (error) {}
    };

    const checkVideoFrameVisibility = (player) => {
      if (!player || videoLightboxPlayer !== player) return;
      if (!player.paused && player.currentTime > 1 && (!player.videoWidth || !player.videoHeight)) {
        clearVideoPoster(player);
        setVideoLightboxStatus("视频声音已播放，但当前浏览器可能不支持这个视频编码。建议使用 Chrome/Edge/Safari 最新版，或将视频重新导出为 H.264 MP4。");
      }
    };

    const getFreshVideoUrl = (videoUrl) => {
      return videoUrl;
    };

    const shouldUseInlineVideo = () => {
      return false;
    };

    const hasInlineVideoSurface = () => Boolean(
      inlineVideoPlayer ||
      inlineVideoShell ||
      document.querySelector(".mobile-video-stage video, .inline-video-shell video")
    );

    const refreshInlineVideoChrome = () => {
      if (!inlineVideoShell || !inlineVideoPlayer) return;
      try { inlineVideoPlayer.controls = false; } catch (error) {}
      try { inlineVideoPlayer.removeAttribute("controls"); } catch (error) {}
      try { inlineVideoPlayer.setAttribute("playsinline", ""); } catch (error) {}
      try { inlineVideoPlayer.setAttribute("webkit-playsinline", ""); } catch (error) {}
      inlineVideoShell.classList.toggle("is-paused", inlineVideoPlayer.paused);
      inlineVideoShell.classList.toggle("is-playing", !inlineVideoPlayer.paused);
      const playToggle = inlineVideoShell.querySelector(".mobile-video-play-toggle");
      if (playToggle) playToggle.textContent = inlineVideoPlayer.paused ? "播放视频" : "暂停视频";
    };

    const markInlineVideoNativeMode = () => {
      if (!shouldUseInlineVideo() || !hasInlineVideoSurface()) return;
      inlineVideoWasHidden = true;
      lastInlineVideoNativeModeAt = Date.now();
    };

    const armInlineVideoHistory = () => {
      if (!shouldUseInlineVideo() || inlineVideoHistoryArmed) return;
      try {
        window.history.pushState({ ...(window.history.state || {}), wuhaoInlineVideo: true }, "", window.location.href);
        inlineVideoHistoryArmed = true;
      } catch (error) {}
    };

    const stopMediaElement = (media) => {
      if (!media) return;
      try { media.pause(); } catch (error) {}
      try { media.controls = false; } catch (error) {}
      try { media.muted = true; } catch (error) {}
      try { media.volume = 0; } catch (error) {}
      try { media.currentTime = 0; } catch (error) {}
      try { media.webkitExitFullscreen?.(); } catch (error) {}
      try { media.exitFullscreen?.(); } catch (error) {}
      try { media.removeAttribute("src"); } catch (error) {}
      try { media.src = ""; } catch (error) {}
      try { media.srcObject = null; } catch (error) {}
      try {
        media.querySelectorAll?.("source").forEach((source) => {
          source.removeAttribute("src");
          source.remove();
        });
      } catch (error) {}
      try { media.load(); } catch (error) {}
    };

    const hardStopMediaElement = (media) => {
      if (!media) return;
      stopMediaElement(media);
      [80, 240, 560].forEach((delay) => {
        window.setTimeout(() => stopMediaElement(media), delay);
      });
    };

    const exitNativeVideoModes = () => {
      const exitFullscreen = document.exitFullscreen
        || document.webkitExitFullscreen
        || document.msExitFullscreen;
      if (document.fullscreenElement || document.webkitFullscreenElement || document.msFullscreenElement) {
        try { exitFullscreen?.call(document); } catch (error) {}
      }
      if (document.pictureInPictureElement && document.exitPictureInPicture) {
        try { document.exitPictureInPicture(); } catch (error) {}
      }
    };

    const stopAllPageMedia = () => {
      exitNativeVideoModes();
      const mediaElements = new Set([
        videoLightboxPlayer,
        inlineVideoPlayer,
        ...document.querySelectorAll("video, audio")
      ].filter(Boolean));
      mediaElements.forEach(stopMediaElement);
    };

    const closeInlineVideo = ({ fromHistory = false, keepHistory = false } = {}) => {
      const hadInlineVideo = Boolean(inlineVideoShell || inlineVideoPlayer || inlineVideoHost);
      if (hadInlineVideo) lastInlineVideoCloseAt = Date.now();
      inlineVideoWasHidden = false;
      if (inlineVideoPlayer) {
        hardStopMediaElement(inlineVideoPlayer);
      }
      document.querySelectorAll(".mobile-video-stage video, .inline-video-shell video").forEach(hardStopMediaElement);
      if (inlineVideoHost) {
        inlineVideoHost.classList.remove("inline-video-active");
      }
      if (inlineVideoShell) {
        try { inlineVideoShell.remove(); } catch (error) {}
      }
      document.querySelectorAll(".mobile-video-stage, .inline-video-shell").forEach((stage) => {
        try { stage.remove(); } catch (error) {}
      });
      inlineVideoShell = null;
      inlineVideoPlayer = null;
      inlineVideoHost = null;
      document.body.classList.remove("mobile-video-open");
      if (hadInlineVideo && inlineVideoHistoryArmed && !fromHistory && !keepHistory) {
        inlineVideoHistoryArmed = false;
        suppressNextInlineVideoPopstate = true;
        try { window.history.back(); } catch (error) {}
      } else if (fromHistory) {
        inlineVideoHistoryArmed = false;
      }
      if (hadInlineVideo) {
        [120, 360, 900].forEach((delay) => {
          window.setTimeout(() => {
            exitNativeVideoModes();
            document.querySelectorAll("video, audio").forEach(stopMediaElement);
          }, delay);
        });
      }
    };

    const forceCloseMobilePlayback = ({ fromHistory = false } = {}) => {
      if (!shouldUseInlineVideo()) return;
      if (hasInlineVideoSurface()) {
        closeInlineVideo({ fromHistory });
      }
      stopAllPageMedia();
    };

    const restoreInlineVideoSurface = (message = "已返回网页播放器，可继续播放或关闭。") => {
      if (!shouldUseInlineVideo() || !inlineVideoShell) return;
      try { exitNativeVideoModes(); } catch (error) {}
      if (!inlineVideoShell.isConnected) {
        document.body.appendChild(inlineVideoShell);
      }
      document.body.classList.add("mobile-video-open");
      refreshInlineVideoChrome();
      const status = inlineVideoShell.querySelector(".inline-video-status");
      if (status) status.textContent = message;
      inlineVideoShell.classList.add("show-video-hint");
      inlineVideoWasHidden = false;
      window.setTimeout(() => inlineVideoShell?.classList.remove("show-video-hint"), 700);
    };

    const destroyVideoLightboxPlayer = () => {
      videoLightboxOpenToken += 1;
      const player = videoLightboxPlayer || videoLightboxPlayerElement;
      if (player) {
        try { player.pause(); } catch (error) {}
        try { player.muted = true; } catch (error) {}
        try { player.volume = 0; } catch (error) {}
        try { player.currentTime = 0; } catch (error) {}
        try { player.removeAttribute("poster"); } catch (error) {}
        try { player.removeAttribute("src"); } catch (error) {}
        try { player.src = ""; } catch (error) {}
        try { player.srcObject = null; } catch (error) {}
        try { player.load(); } catch (error) {}
        player.hidden = true;
        if (player.isConnected && videoLightboxFrame) {
          const cleanPlayer = player.cloneNode(false);
          cleanPlayer.className = "video-lightbox-player";
          cleanPlayer.id = "video-lightbox-player";
          cleanPlayer.controls = true;
          cleanPlayer.playsInline = true;
          cleanPlayer.preload = "metadata";
          cleanPlayer.hidden = true;
          cleanPlayer.setAttribute("playsinline", "");
          cleanPlayer.setAttribute("webkit-playsinline", "");
          cleanPlayer.removeAttribute("data-lightbox-bound");
          videoLightboxFrame.replaceChildren(cleanPlayer);
          videoLightboxPlayerElement = cleanPlayer;
        }
      }
      videoLightboxPlayer = null;
    };

    const getMobileVideoAnchor = (host) => {
      const worksSection = host?.closest?.("#works");
      if (worksSection) {
        return worksSection.querySelector(".section-head") || worksSection;
      }
      const showreelSection = host?.closest?.("#showreel");
      if (showreelSection) {
        return showreelSection.querySelector(".showreel") || showreelSection;
      }
      return host;
    };

    const createInlineVideoPlayer = ({ host, title, videoUrl, poster }) => {
      if (!host || !videoUrl) return null;
      if (Date.now() - lastInlineVideoCloseAt < 700) return null;
      closeVideoLightbox();
      closeInlineVideo({ keepHistory: true });
      armInlineVideoHistory();
      const shell = document.createElement("div");
      shell.className = "mobile-video-stage";
      shell.setAttribute("role", "region");
      shell.setAttribute("aria-label", title ? `${title} 播放器` : "视频播放器");
      shell.innerHTML = `
        <div class="mobile-video-stage-head">
          <div class="mobile-video-stage-title">
            <span>Now Playing</span>
            <strong></strong>
          </div>
          <button class="inline-video-close" type="button">关闭视频</button>
        </div>
        <div class="mobile-video-viewport">
          <video class="work-video mobile-video-element" playsinline webkit-playsinline preload="metadata"></video>
          <canvas class="mobile-video-canvas" aria-hidden="true"></canvas>
          <button class="mobile-video-native-shield" type="button" aria-label="播放或暂停视频"></button>
        </div>
        <div class="mobile-video-controls">
          <button class="mobile-video-play-toggle" type="button">播放视频</button>
          <button class="mobile-video-replay" type="button">重新播放</button>
          <button class="mobile-video-full-toggle" type="button">网页全屏</button>
        </div>
        <p class="inline-video-status">视频正在准备播放。</p>
      `;
      const player = shell.querySelector("video");
      const canvasSurface = shell.querySelector(".mobile-video-canvas");
      const canvasContext = canvasSurface?.getContext?.("2d");
      const useCanvasSurface = shouldUseInlineVideo();
      let canvasFrameRequest = 0;
      let canvasLoopActive = true;
      const status = shell.querySelector(".inline-video-status");
      const closeButton = shell.querySelector(".inline-video-close");
      const playToggle = shell.querySelector(".mobile-video-play-toggle");
      const replayButton = shell.querySelector(".mobile-video-replay");
      const fullToggle = shell.querySelector(".mobile-video-full-toggle");
      const nativeShield = shell.querySelector(".mobile-video-native-shield");
      const titleNode = shell.querySelector(".mobile-video-stage-title strong");
      if (titleNode) titleNode.textContent = title || "视频作品";
      if (useCanvasSurface) shell.classList.add("uses-canvas");
      const resizeCanvasSurface = () => {
        if (!canvasSurface) return;
        const rect = canvasSurface.getBoundingClientRect();
        const scale = Math.min(window.devicePixelRatio || 1, 2);
        const nextWidth = Math.max(2, Math.round(rect.width * scale));
        const nextHeight = Math.max(2, Math.round(rect.height * scale));
        if (canvasSurface.width !== nextWidth) canvasSurface.width = nextWidth;
        if (canvasSurface.height !== nextHeight) canvasSurface.height = nextHeight;
      };
      const drawVideoFrame = () => {
        if (!canvasLoopActive || inlineVideoPlayer !== player || !shell.isConnected) return;
        if (useCanvasSurface && canvasSurface && canvasContext) {
          resizeCanvasSurface();
          const width = canvasSurface.width;
          const height = canvasSurface.height;
          canvasContext.clearRect(0, 0, width, height);
          canvasContext.fillStyle = "#000";
          canvasContext.fillRect(0, 0, width, height);
          if (player.readyState >= 2 && player.videoWidth && player.videoHeight) {
            const videoRatio = player.videoWidth / player.videoHeight;
            const canvasRatio = width / height;
            let drawWidth = width;
            let drawHeight = height;
            if (videoRatio > canvasRatio) {
              drawHeight = width / videoRatio;
            } else {
              drawWidth = height * videoRatio;
            }
            const drawX = (width - drawWidth) / 2;
            const drawY = (height - drawHeight) / 2;
            try {
              canvasContext.drawImage(player, drawX, drawY, drawWidth, drawHeight);
            } catch (error) {}
          }
        }
        canvasFrameRequest = window.requestAnimationFrame(drawVideoFrame);
      };
      if (useCanvasSurface) {
        canvasFrameRequest = window.requestAnimationFrame(drawVideoFrame);
      }
      const updateInlinePlayState = () => {
        if (!playToggle) return;
        playToggle.textContent = player.paused ? "播放视频" : "暂停视频";
        shell.classList.toggle("is-paused", player.paused);
        shell.classList.toggle("is-playing", !player.paused);
      };
      player.controls = false;
      player.removeAttribute("controls");
      player.playsInline = true;
      player.autoplay = false;
      player.disablePictureInPicture = true;
      try { player.disableRemotePlayback = true; } catch (error) {}
      player.controlsList = "nodownload noplaybackrate noremoteplayback";
      player.setAttribute("playsinline", "");
      player.setAttribute("webkit-playsinline", "");
      player.setAttribute("x5-playsinline", "");
      player.setAttribute("x5-video-player-type", "h5");
      player.setAttribute("x5-video-player-fullscreen", "false");
      player.setAttribute("x5-video-orientation", "portrait");
      player.setAttribute("disableRemotePlayback", "");
      player.setAttribute("aria-label", title || "视频作品");
      player.setAttribute("x-webkit-airplay", "deny");
      player.dataset.currentVideoTitle = title || "视频作品";
      player.dataset.videoPoster = poster || "";
      player.src = getFreshVideoUrl(videoUrl);
      player.addEventListener("loadedmetadata", () => {
        clearVideoPoster(player);
        if (status) status.textContent = "视频已准备好。";
        updateInlinePlayState();
      });
      player.addEventListener("playing", () => {
        clearVideoPoster(player);
        if (status) status.textContent = "正在播放。";
        updateInlinePlayState();
      });
      player.addEventListener("pause", () => {
        if (status && inlineVideoPlayer === player) status.textContent = "已暂停，可继续播放或关闭。";
        updateInlinePlayState();
      });
      player.addEventListener("ended", () => {
        if (status && inlineVideoPlayer === player) status.textContent = "播放完成。";
        updateInlinePlayState();
      });
      player.addEventListener("waiting", () => {
        if (status) status.textContent = "视频正在缓冲，请稍等。";
      });
      player.addEventListener("error", () => {
        if (status) status.textContent = "当前浏览器加载视频失败，请刷新后重试。";
      });
      const handleNativeVideoTakeover = () => {
        if (!shouldUseInlineVideo()) return;
        markInlineVideoNativeMode();
        window.setTimeout(() => {
          try { player.controls = false; } catch (error) {}
          try { player.removeAttribute("controls"); } catch (error) {}
          try { player.webkitExitFullscreen?.(); } catch (error) {}
          restoreInlineVideoSurface("已返回网页内部播放器，可继续播放或关闭。");
          updateInlinePlayState();
        }, 0);
      };
      [
        "webkitbeginfullscreen",
        "webkitendfullscreen",
        "x5videoenterfullscreen",
        "x5videoexitfullscreen",
        "enterpictureinpicture",
        "leavepictureinpicture"
      ].forEach((eventName) => {
        player.addEventListener(eventName, handleNativeVideoTakeover);
      });
      const playInlineVideo = () => {
        clearVideoPoster(player);
        try { player.controls = false; } catch (error) {}
        try { player.removeAttribute("controls"); } catch (error) {}
        try { player.muted = false; } catch (error) {}
        try { player.volume = 1; } catch (error) {}
        const promise = player.play?.();
        if (promise && typeof promise.catch === "function") {
          promise.catch(() => {
            if (status) status.textContent = "浏览器阻止了自动播放，请点击播放视频。";
            updateInlinePlayState();
          });
        }
      };
      const toggleInlineVideo = (event) => {
        event.preventDefault();
        event.stopPropagation();
        if (player.paused) {
          playInlineVideo();
        } else {
          player.pause();
        }
        updateInlinePlayState();
        shell.classList.add("show-video-hint");
        window.setTimeout(() => shell.classList.remove("show-video-hint"), 520);
      };
      const replayInlineVideo = (event) => {
        event.preventDefault();
        event.stopPropagation();
        try { player.currentTime = 0; } catch (error) {}
        playInlineVideo();
      };
      playToggle?.addEventListener("click", toggleInlineVideo);
      let lastShieldToggleAt = 0;
      const handleShieldToggle = (event) => {
        const now = Date.now();
        event.preventDefault();
        event.stopPropagation();
        if (now - lastShieldToggleAt < 420) return;
        lastShieldToggleAt = now;
        toggleInlineVideo(event);
      };
      ["click", "touchend", "pointerup"].forEach((eventName) => {
        nativeShield?.addEventListener(eventName, handleShieldToggle, { passive: false });
      });
      ["touchstart", "pointerdown", "dblclick", "contextmenu"].forEach((eventName) => {
        nativeShield?.addEventListener(eventName, (event) => {
          event.preventDefault();
          event.stopPropagation();
        }, { passive: false });
      });
      replayButton?.addEventListener("click", replayInlineVideo);
      fullToggle?.addEventListener("click", (event) => {
        event.preventDefault();
        event.stopPropagation();
        shell.classList.toggle("is-web-fullscreen");
        fullToggle.textContent = shell.classList.contains("is-web-fullscreen") ? "退出全屏" : "网页全屏";
      });
      ["click", "dblclick", "contextmenu", "touchstart", "touchend", "pointerdown", "pointerup"].forEach((eventName) => {
        player.addEventListener(eventName, (event) => {
          event.preventDefault();
          event.stopPropagation();
        }, { passive: false });
      });
      const requestInlineClose = (event) => {
        event.preventDefault();
        event.stopPropagation();
        canvasLoopActive = false;
        if (canvasFrameRequest) {
          window.cancelAnimationFrame(canvasFrameRequest);
          canvasFrameRequest = 0;
        }
        closeInlineVideo();
      };
      ["pointerdown", "touchstart", "click"].forEach((eventName) => {
        closeButton?.addEventListener(eventName, requestInlineClose, { passive: false });
      });
      shell.addEventListener("click", (event) => {
        event.stopPropagation();
      });
      ["pointerdown", "touchstart", "touchmove", "touchend"].forEach((eventName) => {
        shell.addEventListener(eventName, (event) => {
          if (event.target?.closest?.(".inline-video-close")) return;
          event.stopPropagation();
        }, { passive: true });
      });
      document.body.appendChild(shell);
      document.body.classList.add("mobile-video-open");
      host.classList.add("inline-video-active");
      inlineVideoShell = shell;
      inlineVideoPlayer = player;
      inlineVideoHost = host;
      player.load();
      playInlineVideo();
      return player;
    };

    const attemptVideoAutoplay = (player) => {
      if (!player) return;
      player.autoplay = true;
      player.muted = false;
      player.playsInline = true;
      setVideoLightboxStatus("\u6b63\u5728\u81ea\u52a8\u64ad\u653e\u3002");

      const playPromise = player.play?.();
      if (!playPromise || typeof playPromise.then !== "function") return;

      playPromise
        .then(() => {
          if (videoLightboxPlayer === player) {
            clearVideoPoster(player);
            setVideoLightboxStatus("\u6b63\u5728\u64ad\u653e\u3002");
            window.setTimeout(() => checkVideoFrameVisibility(player), 1600);
          }
        })
        .catch(() => {
          if (videoLightboxPlayer !== player) return;
          player.muted = true;
          player.play?.()
            ?.then(() => {
              if (videoLightboxPlayer === player) {
                clearVideoPoster(player);
                setVideoLightboxStatus("\u6d4f\u89c8\u5668\u9650\u5236\u81ea\u52a8\u64ad\u653e\u58f0\u97f3\uff0c\u5df2\u81ea\u52a8\u9759\u97f3\u64ad\u653e\uff0c\u53ef\u5728\u64ad\u653e\u5668\u91cc\u6253\u5f00\u58f0\u97f3\u3002");
                window.setTimeout(() => checkVideoFrameVisibility(player), 1600);
              }
            })
            ?.catch(() => {
              if (videoLightboxPlayer === player) {
                setVideoLightboxStatus("\u5f53\u524d\u6d4f\u89c8\u5668\u963b\u6b62\u4e86\u81ea\u52a8\u64ad\u653e\uff0c\u8bf7\u70b9\u51fb\u64ad\u653e\u5668\u64ad\u653e\u3002");
              }
            });
        });
    };

    const createVideoLightboxPlayerLegacy = ({ title, videoUrl, poster }) => {
      if (!videoLightboxFrame || !videoUrl) return null;
      destroyVideoLightboxPlayer();
      const player = document.createElement("video");
      player.className = "video-lightbox-player";
      player.controls = true;
      player.playsInline = true;
      player.autoplay = true;
      player.preload = "metadata";
      player.disablePictureInPicture = true;
      try { player.disableRemotePlayback = true; } catch (error) {}
      player.controlsList = "nodownload nofullscreen noplaybackrate noremoteplayback";
      player.setAttribute("playsinline", "");
      player.setAttribute("webkit-playsinline", "");
      player.setAttribute("x5-playsinline", "");
      player.setAttribute("x5-video-player-type", "h5");
      player.setAttribute("x5-video-player-fullscreen", "false");
      player.setAttribute("x-webkit-airplay", "deny");
      player.setAttribute("disableRemotePlayback", "");
      player.dataset.originalVideoUrl = videoUrl;
      player.dataset.currentVideoTitle = title || "视频作品";
      player.src = getFreshVideoUrl(videoUrl);
      player.dataset.videoPoster = poster || "";
      player.addEventListener("loadedmetadata", () => {
        clearVideoPoster(player);
        setVideoLightboxStatus("视频已准备好，正在播放。");
      });
      player.addEventListener("loadeddata", () => {
        clearVideoPoster(player);
        setVideoLightboxStatus("正在播放。");
      });
      player.addEventListener("canplay", () => {
        clearVideoPoster(player);
      });
      player.addEventListener("waiting", () => {
        setVideoLightboxStatus("视频正在缓冲。文件较大时，手机端可能需要多等待一会儿。");
      });
      player.addEventListener("play", () => {
        clearVideoPoster(player);
      });
      player.addEventListener("playing", () => {
        clearVideoPoster(player);
        setVideoLightboxStatus("正在播放。");
        window.setTimeout(() => checkVideoFrameVisibility(player), 1600);
      });
      player.addEventListener("timeupdate", () => {
        if (player.currentTime > 0.2) clearVideoPoster(player);
      });
      player.addEventListener("error", () => {
        clearVideoPoster(player);
        setVideoLightboxStatus("当前浏览器加载或解码视频失败。请刷新重试，或使用支持 H.264 MP4 的浏览器打开。");
      });
      const preventMobileNativeTakeover = () => {
        if (window.innerWidth > 820) return;
        window.setTimeout(() => {
          try { player.webkitExitFullscreen?.(); } catch (error) {}
          try { document.exitFullscreen?.(); } catch (error) {}
          try { document.webkitExitFullscreen?.(); } catch (error) {}
        }, 0);
      };
      ["webkitbeginfullscreen", "enterpictureinpicture", "x5videoenterfullscreen"].forEach((eventName) => {
        player.addEventListener(eventName, preventMobileNativeTakeover);
      });
      videoLightboxFrame.appendChild(player);
      videoLightboxPlayer = player;
      player.load();
      return player;
    };

    // Prepare metadata only after deliberate hover or keyboard focus.
    let prepareTimer;
    let prepareBudget = 3;
    for (const card of document.querySelectorAll(".showreel[data-video-url], .work-card[data-video-url]")) {
      const cancel = () => clearTimeout(prepareTimer);
      const prepare = () => {
        cancel();
        prepareTimer = setTimeout(() => {
          const net = navigator.connection;
          const video = videoLightboxPlayerElement;
          if (!video || videoLightboxPlayer || document.hidden || !prepareBudget ||
              net?.saveData || /2g|3g/.test(net?.effectiveType || "") ||
              video.src === card.dataset.videoUrl) return;
          prepareBudget--;
          video.autoplay = false;
          video.preload = "metadata";
          video.src = card.dataset.videoUrl;
        }, 450);
      };
      card.addEventListener("pointerenter", e => { if (e.pointerType === "mouse") prepare(); });
      card.addEventListener("pointerleave", cancel);
      card.addEventListener("focusin", prepare);
      card.addEventListener("focusout", cancel);
    }

    const createVideoLightboxPlayer = ({ title, videoUrl, poster }) => {
      if (!videoLightboxFrame || !videoUrl) return null;
      clearTimeout(prepareTimer);
      const reuse = !videoLightboxPlayer && videoLightboxPlayerElement?.src === videoUrl &&
        !videoLightboxPlayerElement.error && videoLightboxPlayerElement.networkState !== 3;
      if (!reuse) destroyVideoLightboxPlayer();
      const player = videoLightboxPlayerElement || videoLightboxFrame.querySelector("video");
      if (!player) return null;
      let retried = false;
      const currentToken = videoLightboxOpenToken + 1;
      videoLightboxOpenToken = currentToken;

      player.className = "video-lightbox-player";
      player.controls = true;
      player.playsInline = true;
      player.autoplay = true;
      player.preload = "metadata";
      player.muted = false;
      player.volume = 1;
      try { player.disablePictureInPicture = false; } catch (error) {}
      try { player.disableRemotePlayback = false; } catch (error) {}
      player.controlsList = "nodownload noplaybackrate";
      player.setAttribute("playsinline", "");
      player.setAttribute("webkit-playsinline", "");
      player.removeAttribute("x5-playsinline");
      player.removeAttribute("x5-video-player-type");
      player.removeAttribute("x5-video-player-fullscreen");
      player.removeAttribute("x5-video-orientation");
      player.setAttribute("x-webkit-airplay", "allow");
      player.removeAttribute("disableRemotePlayback");
      player.removeAttribute("poster");
      if (poster) {
        try { player.setAttribute("poster", poster); } catch (error) {}
      }

      player.dataset.originalVideoUrl = videoUrl;
      player.dataset.currentVideoTitle = title || "视频作品";
      player.dataset.videoPoster = poster || "";
      if (!reuse) player.src = getFreshVideoUrl(videoUrl);

      if (player.dataset.lightboxBound !== "true") {
        player.dataset.lightboxBound = "true";
        
        player.addEventListener("loadeddata", () => {
          if (videoLightboxPlayer !== player) return;
          clearVideoPoster(player);
          setVideoLightboxStatus("正在播放。");
        });
        player.addEventListener("canplay", () => {
          if (videoLightboxPlayer !== player) return;
          clearVideoPoster(player);
        });
        player.addEventListener("waiting", () => {
          if (videoLightboxPlayer !== player) return;
          setVideoLightboxStatus("视频正在缓冲。文件较大时，手机端可能需要多等待一会儿。");
        });
        
        player.addEventListener("playing", () => {
          if (videoLightboxPlayer !== player) return;
          clearVideoPoster(player);
          setVideoLightboxStatus("正在播放。");
          window.setTimeout(() => {
            checkVideoFrameVisibility(player);
          }, 1600);
        });
        player.addEventListener("timeupdate", () => {
          if (videoLightboxPlayer !== player) return;
          if (player.currentTime > 0.2) clearVideoPoster(player);
        });
        player.addEventListener("error", () => {
          if (videoLightboxPlayer !== player) return;
          if (player.error?.code === 2 && !retried) {
            retried = true;
            const resume = player.currentTime;
            setVideoLightboxStatus("连接中断，正在重试…");
            window.setTimeout(() => {
              if (videoLightboxPlayer !== player || currentToken !== videoLightboxOpenToken) return;
              if (resume > 0) player.addEventListener("loadedmetadata", () => {
                if (videoLightboxPlayer === player) player.currentTime = resume;
              }, { once: true });
              player.load();
              attemptVideoAutoplay(player);
            }, 900);
            return;
          }
          setVideoLightboxStatus("视频暂时无法播放，请关闭后重试。");
        });
      }

      videoLightboxPlayer = player;
      player.hidden = false;
      if (!reuse) player.load();
      return player;
    };

    const openVideoLightbox = ({ title, videoUrl, poster }) => {
      if (!videoLightbox || !videoUrl) return;
      if (videoLightboxTitle) videoLightboxTitle.textContent = title || "视频作品";
      setVideoLightboxStatus("视频正在准备播放。移动网络下大文件可能需要等待，请保持页面打开。");
      const player = createVideoLightboxPlayer({ title, videoUrl, poster });
      videoLightbox.hidden = false;
      videoLightbox.classList.add("is-open");
      videoLightbox.setAttribute("aria-hidden", "false");
      document.body.classList.add("modal-open");
      document.body.classList.add("video-modal-open");
      attemptVideoAutoplay(player);
      videoLightboxClose?.focus({ preventScroll: true });
    };

    const closeVideoLightbox = () => {
      if (!videoLightbox) return;
      videoLightbox.classList.remove("is-open");
      videoLightbox.setAttribute("aria-hidden", "true");
      videoLightbox.hidden = true;
      document.body.classList.remove("modal-open");
      document.body.classList.remove("video-modal-open");
      destroyVideoLightboxPlayer();
      if (videoLightboxTitle) videoLightboxTitle.textContent = "视频作品";
      setVideoLightboxStatus("视频正在准备播放。移动网络下大文件可能需要等待，请保持页面打开。");
    };

    const restoreVideoLightboxSurface = () => {
      if (!videoLightbox || !videoLightboxPlayer) return;
      videoLightbox.hidden = false;
      videoLightbox.classList.add("is-open");
      videoLightbox.setAttribute("aria-hidden", "false");
      document.body.classList.add("modal-open");
      document.body.classList.add("video-modal-open");
      videoLightboxPlayer.hidden = false;
      if (videoLightboxFrame && videoLightboxPlayer.parentElement !== videoLightboxFrame) {
        videoLightboxFrame.replaceChildren(videoLightboxPlayer);
      }
    };

    const handleVideoCloseRequest = (event) => {
      const target = event.target?.closest?.("[data-video-close], #video-lightbox-close");
      if (!target) return;
      event.preventDefault();
      event.stopPropagation();
      closeVideoLightbox();
    };

    ["click", "pointerup", "touchend"].forEach((eventName) => {
      document.addEventListener(eventName, handleVideoCloseRequest, { capture: true, passive: false });
    });
    const handleInlineVideoCloseRequest = (event) => {
      const target = event.target?.closest?.(".inline-video-close");
      if (!target) return;
      event.preventDefault();
      event.stopPropagation();
      closeInlineVideo();
    };
    ["click", "pointerdown", "pointerup", "touchstart", "touchend"].forEach((eventName) => {
      document.addEventListener(eventName, handleInlineVideoCloseRequest, { capture: true, passive: false });
    });
    videoLightboxClose?.addEventListener("click", closeVideoLightbox);
    videoLightboxCloseButtons.forEach((button) => button.addEventListener("click", closeVideoLightbox));
    videoLightbox?.addEventListener("click", (event) => {
      if (event.target === videoLightbox) closeVideoLightbox();
    });
    document.addEventListener("keydown", (event) => {
      if (!videoLightbox?.classList.contains("is-open")) return;
      if (event.key === "Escape") closeVideoLightbox();
    });
    window.addEventListener("pagehide", () => {
      if (videoLightbox?.classList.contains("is-open")) {
        return;
      }
      if (shouldUseInlineVideo() && hasInlineVideoSurface()) {
        markInlineVideoNativeMode();
        refreshInlineVideoChrome();
        return;
      }
      closeInlineVideo({ fromHistory: true });
      stopAllPageMedia();
    });
    window.addEventListener("beforeunload", stopAllPageMedia);
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) {
        if (videoLightbox?.classList.contains("is-open")) {
          return;
        }
        if (shouldUseInlineVideo() && hasInlineVideoSurface()) {
          markInlineVideoNativeMode();
          refreshInlineVideoChrome();
          return;
        }
        closeInlineVideo({ fromHistory: true });
        stopAllPageMedia();
        return;
      }
      if (videoLightboxPlayer) {
        window.setTimeout(restoreVideoLightboxSurface, 80);
      }
      if (inlineVideoWasHidden || hasInlineVideoSurface()) {
        window.setTimeout(() => {
          if (document.visibilityState === "visible" && hasInlineVideoSurface()) {
            restoreInlineVideoSurface("已返回网页播放器，进度已保留，可继续播放或关闭。");
          }
        }, 80);
      }
    });
    window.addEventListener("popstate", () => {
      if (suppressNextInlineVideoPopstate) {
        suppressNextInlineVideoPopstate = false;
        return;
      }
      if (!inlineVideoHistoryArmed && !hasInlineVideoSurface()) return;
      if (
        shouldUseInlineVideo() &&
        hasInlineVideoSurface() &&
        (inlineVideoWasHidden || Date.now() - lastInlineVideoNativeModeAt < 2500)
      ) {
        inlineVideoHistoryArmed = false;
        restoreInlineVideoSurface("已回到网页播放器，视频没有被隐藏。");
        return;
      }
      forceCloseMobilePlayback({ fromHistory: true });
    });
    ["fullscreenchange", "webkitfullscreenchange", "mozfullscreenchange", "MSFullscreenChange"].forEach((eventName) => {
      document.addEventListener(eventName, () => {
        window.setTimeout(() => {
          const fullscreenElement = document.fullscreenElement
            || document.webkitFullscreenElement
            || document.mozFullScreenElement
            || document.msFullscreenElement;
          if (!fullscreenElement && videoLightboxPlayer) {
            restoreVideoLightboxSurface();
          }
          if (!shouldUseInlineVideo()) return;
          if (!fullscreenElement && hasInlineVideoSurface()) {
            restoreInlineVideoSurface("已返回网页内部播放器，可继续播放或关闭。");
          }
        }, 80);
      });
    });
    window.addEventListener("pageshow", () => {
      window.setTimeout(() => {
        if (document.visibilityState === "visible" && videoLightboxPlayer) {
          restoreVideoLightboxSurface();
        }
        if (!shouldUseInlineVideo() || !hasInlineVideoSurface()) return;
        if (document.visibilityState === "visible" && hasInlineVideoSurface()) {
          restoreInlineVideoSurface("已恢复网页播放器，可继续播放或关闭。");
        }
      }, 120);
    });
    window.addEventListener("focus", () => {
      window.setTimeout(() => {
        if (document.visibilityState === "visible" && videoLightboxPlayer) {
          restoreVideoLightboxSurface();
        }
        if (!shouldUseInlineVideo() || !hasInlineVideoSurface()) return;
        if (document.visibilityState === "visible" && hasInlineVideoSurface()) {
          restoreInlineVideoSurface("已恢复网页播放器，可继续播放或关闭。");
        }
      }, 180);
    });

    const showreelCard = document.querySelector("#showreel .showreel");
    const playShowreel = () => {
      if (!showreelCard) return;
      if (Date.now() - lastInlineVideoCloseAt < 700) return;
      const videoUrl = showreelCard.dataset.videoUrl?.trim();
      if (!videoUrl) return;
      const payload = {
        title: showreelCard.dataset.videoTitle || "作品总览",
        videoUrl,
        poster: showreelCard.dataset.videoPoster || showreelCard.querySelector("img")?.getAttribute("src") || ""
      };
      if (shouldUseInlineVideo()) {
        createInlineVideoPlayer({ host: showreelCard, ...payload });
        return;
      }
      openVideoLightbox({
        ...payload
      });
    };
    showreelCard?.addEventListener("click", playShowreel);
    showreelCard?.addEventListener("keydown", (event) => {
      if (event.key !== "Enter" && event.key !== " ") return;
      event.preventDefault();
      playShowreel();
    });
    const root = document.documentElement;
    const themeMeta = document.querySelector('meta[name="theme-color"]');
    const motionCanvas = document.querySelector("#motion-canvas");
    const motionContext = motionCanvas ? motionCanvas.getContext("2d") : null;
    const canUseMotion = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    async function matchesEditorPassword(value) {
      const encoder = new TextEncoder();
      const key = await crypto.subtle.importKey("raw", encoder.encode(value), "PBKDF2", false, ["deriveBits"]);
      const bits = await crypto.subtle.deriveBits({
        name: "PBKDF2", salt: encoder.encode("f172cf98b7c8c97d29e607c9cb5e8bbe"), iterations: 600000, hash: "SHA-256"
      }, key, 256);
      return Array.from(new Uint8Array(bits), b => b.toString(16).padStart(2, "0")).join("") === "8d91666ce5b761faa414063260ca5e4f417cb4b90f8aa201413318848e2a4387";
    }
    const legacyEditStorageKey = "wuhao-prototype-content-edits";
    const editStorageKey = "wuhao-prototype-content-edits-circular-v2";
    const photoStorageKey = "wuhao-profile-photo";
    const layoutSelector = [
      ".hero-grid > .reveal",
      ".hero-side-stack",
      ".hero-panel",
      ".profile-photo-frame",
      ".showreel",
      ".work-card",
      ".work-media",
      ".graphic-cover",
      ".graphic-gallery",
      ".graphic-main",
      ".graphic-thumb",
      ".circular-gallery",
      ".asset-gallery-row",
      ".asset-row-head",
      ".workflow",
      ".workflow-visual",
      ".step",
      ".case-card",
      ".case-image",
      ".about-grid > .reveal",
      ".skill",
      ".button",
      ".custom-text-box"
    ].join(", ");
    const editableSelector = [
      "header .brand small",
      "header .nav a",
      "main h1 span",
      "main h2",
      "main h3",
      "main p",
      "main a",
      "main .eyebrow",
      "main .kicker",
      "main .media-placeholder span",
      "main .focus-list strong",
      "main .focus-list span",
      "main .tag",
      "main .skill",
      "main .contact-list li > span",
      "footer .footer-mark",
      "footer p",
      ".custom-text-box"
    ].join(", ");
    let cursorFrame = 0;
    let cursorX = window.innerWidth * 0.5;
    let cursorY = window.innerHeight * 0.34;
    let motionFrame = 0;
    let motionPoints = [];
    let editMode = false;
    let editToastTimer = 0;
    let selectedEditable = null;
    let selectedLayout = null;
    let customBoxCounter = 0;
    let dragState = null;
    let graphicActiveIndex = 0;

    const getEditableNodes = () => Array.from(document.querySelectorAll(editableSelector))
      .filter((el) => !el.closest(".edit-toolbar") && !el.closest("#edit-toolbar") && !el.closest("#design-panel"));

    const getLayoutNodes = () => Array.from(document.querySelectorAll(layoutSelector))
      .filter((el) => !el.closest(".edit-toolbar") && !el.closest("#edit-toolbar") && !el.closest("#design-panel"));

    const readEdits = () => {
      try {
        return JSON.parse(localStorage.getItem(editStorageKey) || "{}");
      } catch {
        return {};
      }
    };

    const writeEdits = (edits) => {
      localStorage.setItem(editStorageKey, JSON.stringify(edits));
    };

    const getStyleFromElement = (el) => ({
      fontSize: el.style.fontSize || "",
      color: el.style.color || "",
      backgroundColor: el.style.backgroundColor || "",
      width: el.style.width || "",
      maxWidth: el.style.maxWidth || "",
      padding: el.style.padding || "",
      textAlign: el.style.textAlign || "",
      fontWeight: el.style.fontWeight || "",
      position: el.style.position || "",
      left: el.style.left || "",
      top: el.style.top || "",
      height: el.style.height || ""
    });

    const applyStyleToElement = (el, style = {}) => {
      Object.entries(style).forEach(([key, value]) => {
        el.style[key] = value || "";
      });
    };

    const cssSizeToNumber = (value) => {
      const number = parseFloat(value || "");
      return Number.isFinite(number) ? String(number) : "";
    };

    const colorToHex = (value, fallback) => {
      if (!value) return fallback;
      if (value.startsWith("#")) return value;
      const match = value.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)/);
      if (!match) return fallback;
      return "#" + match.slice(1, 4).map((part) => Number(part).toString(16).padStart(2, "0")).join("");
    };

    const showToast = (message) => {
      editToast.textContent = message;
      editToast.classList.add("is-visible");
      clearTimeout(editToastTimer);
      editToastTimer = window.setTimeout(() => {
        editToast.classList.remove("is-visible");
      }, 2400);
    };

    const updateScrollProgress = () => {
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      root.style.setProperty("--scroll-progress", Math.min(window.scrollY / maxScroll, 1).toFixed(4));
    };

    const resizeMotionCanvas = () => {
      if (!motionCanvas || !motionContext) return;
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      motionCanvas.width = Math.floor(window.innerWidth * ratio);
      motionCanvas.height = Math.floor(window.innerHeight * ratio);
      motionCanvas.style.width = window.innerWidth + "px";
      motionCanvas.style.height = window.innerHeight + "px";
      motionContext.setTransform(ratio, 0, 0, ratio, 0, 0);
      const count = Math.min(9, Math.max(6, Math.round(window.innerWidth / 220)));
      motionPoints = Array.from({ length: count }, () => ({
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        vx: (Math.random() - 0.5) * 0.72,
        vy: (Math.random() - 0.5) * 0.58,
        phase: Math.random() * Math.PI * 2
      }));
    };

    const drawMotionField = () => {
      if (!motionCanvas || !motionContext || !canUseMotion) return;
      motionContext.fillStyle = "rgba(14, 14, 14, 0.16)";
      motionContext.fillRect(0, 0, window.innerWidth, window.innerHeight);

      motionPoints.forEach((point) => {
        point.x += point.vx + Math.sin(point.phase + performance.now() * 0.00035) * 0.16;
        point.y += point.vy + Math.cos(point.phase + performance.now() * 0.0003) * 0.12;

        const dx = cursorX - point.x;
        const dy = cursorY - point.y;
        const distance = Math.hypot(dx, dy);
        if (distance < 300) {
          point.x -= dx * 0.006;
          point.y -= dy * 0.006;
        }

        if (point.x < -80 || point.x > window.innerWidth + 80) point.vx *= -1;
        if (point.y < -80 || point.y > window.innerHeight + 80) point.vy *= -1;
      });

      if (motionPoints.length > 1) {
        motionContext.beginPath();
        motionContext.moveTo(motionPoints[0].x, motionPoints[0].y);
        for (let i = 1; i < motionPoints.length; i += 1) {
          const previous = motionPoints[i - 1];
          const point = motionPoints[i];
          const x = (previous.x + point.x) / 2;
          const y = (previous.y + point.y) / 2;
          motionContext.quadraticCurveTo(previous.x, previous.y, x, y);
        }
        motionContext.strokeStyle = "rgba(0, 229, 255, 0.08)";
        motionContext.lineWidth = 1;
        motionContext.stroke();
      }

      motionPoints.forEach((point) => {
        const distanceToCursor = Math.hypot(point.x - cursorX, point.y - cursorY);
        const glow = Math.max(0, 1 - distanceToCursor / 280);
        motionContext.fillStyle = `rgba(0, 229, 255, ${0.18 + glow * 0.42})`;
        motionContext.beginPath();
        motionContext.arc(point.x, point.y, 1.4 + glow * 2.2, 0, Math.PI * 2);
        motionContext.fill();
      });

      motionFrame = requestAnimationFrame(drawMotionField);
    };

    const setupKineticInteractions = () => {
      if (!canUseMotion || !window.matchMedia("(pointer: fine)").matches) return;

      document.querySelectorAll(".work-card").forEach((card) => {
        card.addEventListener("pointermove", (event) => {
          const rect = card.getBoundingClientRect();
          const x = (event.clientX - rect.left) / rect.width - 0.5;
          const y = (event.clientY - rect.top) / rect.height - 0.5;
          card.style.setProperty("--tilt-x", (-y * 5).toFixed(2) + "deg");
          card.style.setProperty("--tilt-y", (x * 6).toFixed(2) + "deg");
        });
        card.addEventListener("pointerleave", () => {
          card.style.setProperty("--tilt-x", "0deg");
          card.style.setProperty("--tilt-y", "0deg");
        });
      });

      document.querySelectorAll(".button, .icon-button, .edit-button").forEach((button) => {
        button.addEventListener("pointermove", (event) => {
          const rect = button.getBoundingClientRect();
          const x = (event.clientX - rect.left - rect.width / 2) * 0.16;
          const y = (event.clientY - rect.top - rect.height / 2) * 0.16;
          button.style.translate = `${x.toFixed(1)}px ${y.toFixed(1)}px`;
        });
        button.addEventListener("pointerleave", () => {
          button.style.translate = "";
        });
      });
    };

    const prepareEditableNodes = () => {
      getEditableNodes().forEach((el, index) => {
        if (!el.dataset.editId) {
          el.dataset.editId = "editable-" + String(index).padStart(3, "0");
        }
      });
      getLayoutNodes().forEach((el, index) => {
        if (!el.dataset.layoutId) {
          el.dataset.layoutId = "layout-" + String(index).padStart(3, "0");
        }
      });
    };

    const createCustomTextBox = (box) => {
      const el = document.createElement("div");
      el.className = "custom-text-box";
      el.dataset.editId = box.id;
      el.textContent = box.text || "新文字框";
      el.style.left = box.left || "80px";
      el.style.top = box.top || Math.round(window.scrollY + 180) + "px";
      applyStyleToElement(el, box.style || {});
      document.body.appendChild(el);
      return el;
    };

    const applySavedEdits = () => {
      const edits = readEdits();
      (edits.customBoxes || []).forEach((box) => {
        if (!document.querySelector(`[data-edit-id="${box.id}"]`)) {
          createCustomTextBox(box);
        }
      });

      getEditableNodes().forEach((el) => {
        const saved = edits[el.dataset.editId];
        if (!saved) return;
        if (typeof saved.text === "string") {
          el.textContent = saved.text;
        }
        if (el.matches("a") && typeof saved.href === "string") {
          el.setAttribute("href", saved.href);
        }
        if (saved.style) {
          applyStyleToElement(el, saved.style);
        }
      });

      getLayoutNodes().forEach((el) => {
        const saved = edits[el.dataset.layoutId];
        if (saved && saved.style) {
          applyStyleToElement(el, saved.style);
        }
      });
    };

    const saveElementEdit = (el) => {
      const edits = readEdits();
      const id = el.dataset.editId;
      edits[id] = {
        text: el.textContent,
        style: getStyleFromElement(el)
      };

      if (el.matches("a")) {
        edits[id].href = el.getAttribute("href") || "";
      }

      if (el.classList.contains("custom-text-box")) {
        const customBoxes = (edits.customBoxes || []).filter((box) => box.id !== id);
        customBoxes.push({
          id,
          text: el.textContent,
          left: el.style.left,
          top: el.style.top,
          style: getStyleFromElement(el)
        });
        edits.customBoxes = customBoxes;
      }

      writeEdits(edits);
    };

    const saveLayoutEdit = (el) => {
      if (!el || !el.dataset.layoutId) return;
      const edits = readEdits();
      edits[el.dataset.layoutId] = { style: getStyleFromElement(el) };
      writeEdits(edits);
    };

    const syncLayoutPanel = () => {
      const el = selectedLayout;
      [layoutX, layoutY, layoutWidth, layoutHeight, layoutReset, layoutLock].forEach((control) => {
        if (control) control.disabled = !el;
      });
      if (!el) {
        layoutX.value = "";
        layoutY.value = "";
        layoutWidth.value = "";
        layoutHeight.value = "";
        return;
      }
      const computed = window.getComputedStyle(el);
      layoutX.value = cssSizeToNumber(el.style.left);
      layoutY.value = cssSizeToNumber(el.style.top);
      layoutWidth.value = cssSizeToNumber(el.style.width || computed.width);
      layoutHeight.value = cssSizeToNumber(el.style.height || computed.height);
    };

    const selectLayout = (el) => {
      if (selectedLayout) {
        selectedLayout.classList.remove("is-layout-selected");
      }
      selectedLayout = el;
      if (selectedLayout) {
        selectedLayout.classList.add("is-layout-selected");
        if (!selectedLayout.style.position || selectedLayout.style.position === "static") {
          selectedLayout.style.position = selectedLayout.classList.contains("custom-text-box") ? "absolute" : "relative";
        }
      }
      syncLayoutPanel();
    };

    const updateSelectedLayout = () => {
      if (!selectedLayout) return;
      if (!selectedLayout.style.position || selectedLayout.style.position === "static") {
        selectedLayout.style.position = "relative";
      }
      selectedLayout.style.left = layoutX.value ? layoutX.value + "px" : "";
      selectedLayout.style.top = layoutY.value ? layoutY.value + "px" : "";
      selectedLayout.style.width = layoutWidth.value ? layoutWidth.value + "px" : "";
      selectedLayout.style.maxWidth = layoutWidth.value ? layoutWidth.value + "px" : "";
      selectedLayout.style.height = layoutHeight.value ? layoutHeight.value + "px" : "";
      saveLayoutEdit(selectedLayout);
    };

    const syncPanelFromSelection = () => {
      const el = selectedEditable;
      const hasSelection = !!el;
      designPanel.toggleAttribute("data-has-selection", hasSelection);
      [designText, designLink, designFontSize, designWidth, designColor, designBg, designPadding, designAlign].forEach((control) => {
        control.disabled = !hasSelection;
      });
      designBold.disabled = !hasSelection;
      designClearStyle.disabled = !hasSelection;
      designDelete.disabled = !hasSelection || !(el && el.classList.contains("custom-text-box"));

      if (!el) {
        designText.value = "";
        designLink.value = "";
        designFontSize.value = "";
        designWidth.value = "";
        designPadding.value = "";
        designAlign.value = "";
        designLinkWrap.style.display = "none";
        return;
      }

      const computed = window.getComputedStyle(el);
      designText.value = el.textContent.trim();
      designLinkWrap.style.display = el.matches("a") ? "grid" : "none";
      designLink.value = el.matches("a") ? el.getAttribute("href") || "" : "";
      designFontSize.value = cssSizeToNumber(el.style.fontSize || computed.fontSize);
      designWidth.value = cssSizeToNumber(el.style.width || el.style.maxWidth);
      designColor.value = colorToHex(el.style.color || computed.color, "#f6f3ee");
      designBg.value = colorToHex(el.style.backgroundColor || computed.backgroundColor, "#111114");
      designPadding.value = cssSizeToNumber(el.style.padding);
      designAlign.value = el.style.textAlign || "";
      designBold.textContent = (el.style.fontWeight === "700" || el.style.fontWeight === "900") ? "取消加粗" : "加粗";
    };

    const selectEditable = (el) => {
      if (selectedEditable) {
        selectedEditable.classList.remove("is-selected");
      }
      selectedEditable = el;
      if (selectedEditable) {
        selectedEditable.classList.add("is-selected");
      }
      syncPanelFromSelection();
    };

    const setEditMode = (enabled) => {
      editMode = enabled;
      document.body.classList.toggle("edit-mode", enabled);
      editButton?.classList.toggle("is-active", enabled);
      editButton?.setAttribute("aria-pressed", String(enabled));
      if (editButton) editButton.textContent = enabled ? "编辑中" : "编辑";
      getEditableNodes().forEach((el) => {
        el.classList.toggle("editable-target", enabled);
      });
      getLayoutNodes().forEach((el) => {
        el.classList.toggle("layout-edit-target", enabled);
      });
      if (!enabled) {
        selectEditable(null);
        selectLayout(null);
      }
      showToast(enabled ? "已进入设计编辑模式，点击文字后在右侧面板调整。" : "已退出编辑模式。");
    };

    const updateSelectedContent = () => {
      if (!selectedEditable) return;
      selectedEditable.textContent = designText.value;
      if (selectedEditable.matches("a")) {
        selectedEditable.setAttribute("href", designLink.value);
      }
      saveElementEdit(selectedEditable);
    };

    const updateSelectedCss = (property, value) => {
      if (!selectedEditable) return;
      selectedEditable.style[property] = value;
      if (property === "width") {
        selectedEditable.style.maxWidth = value;
      }
      saveElementEdit(selectedEditable);
    };

    const exportCurrentHtml = () => {
      const clone = document.documentElement.cloneNode(true);
      const clonedBody = clone.querySelector("body");
      if (clonedBody) {
        clonedBody.classList.remove("edit-mode", "pointer-active", "js-ready");
      }
      clone.querySelectorAll(".editable-target, .layout-edit-target, .is-layout-selected, .is-selected, .is-active, .is-visible").forEach((el) => {
        el.classList.remove("editable-target", "layout-edit-target", "is-layout-selected", "is-selected", "is-active", "is-visible");
      });
      const editToggle = clone.querySelector("#edit-toggle");
      if (editToggle) {
        editToggle.textContent = "编辑";
        editToggle.setAttribute("aria-pressed", "false");
      }

      const html = "<!doctype html>\n" + clone.outerHTML;
      const blob = new Blob([html], { type: "text/html;charset=utf-8" });
      const link = document.createElement("a");
      link.href = URL.createObjectURL(blob);
      link.download = "WUHAO-portfolio-edited.html";
      link.click();
      URL.revokeObjectURL(link.href);
      showToast("已导出当前编辑后的 HTML 文件。");
    };

    const loadProfilePhoto = () => {
      const savedPhoto = localStorage.getItem(photoStorageKey);
      if (savedPhoto && profilePhotoImg && profilePhotoFrame) {
        profilePhotoImg.src = savedPhoto;
        profilePhotoFrame.classList.add("has-photo");
      }
    };

    const renderCircularGallery = () => {
      if (!graphicThumbs.length) return;
      const total = graphicThumbs.length;
      const spread = Math.min(window.innerWidth * 0.18, 210);
      graphicThumbs.forEach((thumb, index) => {
        let offset = index - graphicActiveIndex;
        if (offset > total / 2) offset -= total;
        if (offset < -total / 2) offset += total;
        const abs = Math.abs(offset);
        const x = offset * spread;
        const y = Math.pow(abs, 1.35) * 18;
        const rotate = offset * -5;
        const scale = Math.max(0.74, 1 - abs * 0.1);
        thumb.style.transform = `translate(calc(-50% + ${x}px), calc(-50% + ${y}px)) rotate(${rotate}deg) scale(${scale})`;
        thumb.style.opacity = String(Math.max(0.2, 1 - abs * 0.24));
        thumb.style.zIndex = String(100 - Math.round(abs * 10));
        thumb.classList.toggle("is-active", index === graphicActiveIndex);
      });
    };

    const setGraphicActive = (index) => {
      if (!graphicThumbs.length) return;
      graphicActiveIndex = (index + graphicThumbs.length) % graphicThumbs.length;
      const active = graphicThumbs[graphicActiveIndex];
      if (graphicMainTitle) graphicMainTitle.textContent = active.dataset.title || active.textContent.trim();
      if (graphicMainIndex) graphicMainIndex.textContent = "GRAPHIC / " + String(graphicActiveIndex + 1).padStart(2, "0");
      if (graphicMainName) graphicMainName.textContent = active.dataset.name || active.textContent.trim();
      renderCircularGallery();
    };

    const setupGraphicGallery = () => {
      const galleries = Array.from(document.querySelectorAll(".circular-gallery"));

      galleries.forEach((gallery) => {
        const items = Array.from(gallery.querySelectorAll(".circular-gallery-item"));
        if (!items.length) return;

        const prev = gallery.querySelector(".gallery-nav-prev");
        const next = gallery.querySelector(".gallery-nav-next");
        const keepPosterDepth = Boolean(gallery.closest("#aigc-poster-gallery"));
        let activeIndex = Math.max(0, items.findIndex((item) => item.classList.contains("is-active")));
        let dragStartX = 0;
        let dragStartIndex = 0;
        let dragStartItem = null;
        let isDraggingGallery = false;

        const getItemRatio = (item) => {
          const image = getGalleryImage(item);
          if (image?.naturalWidth && image?.naturalHeight) {
            return image.naturalWidth / image.naturalHeight;
          }
          return 16 / 9;
        };

        const sizeItemToImage = (item) => {
          const ratio = getItemRatio(item);
          const galleryHeight = gallery.clientHeight || 520;
          const isMobile = window.innerWidth <= 780;
          const maxWidth = Math.min(window.innerWidth * (isMobile ? 0.82 : 0.56), isMobile ? 380 : 880);
          const maxHeight = galleryHeight * (isMobile ? 0.72 : 0.86);
          const minWidth = isMobile ? 190 : 220;
          const minHeight = isMobile ? 190 : 210;
          let width = maxWidth;
          let height = width / ratio;

          if (height > maxHeight) {
            height = maxHeight;
            width = height * ratio;
          }

          if (width < minWidth) {
            width = minWidth;
            height = width / ratio;
          }

          if (height < minHeight) {
            height = minHeight;
            width = height * ratio;
          }

          item.style.setProperty("--card-width", `${Math.round(width)}px`);
          item.style.setProperty("--card-height", `${Math.round(height)}px`);
          return { width, height, ratio };
        };

        const renderGallery = () => {
          const total = items.length;
          const dimensions = items.map(sizeItemToImage);
          const activeWidth = dimensions[activeIndex]?.width || 320;
          const isMobile = window.innerWidth <= 780;
          const firstLayerGap = keepPosterDepth
            ? (isMobile ? activeWidth * 0.58 : activeWidth * 0.5)
            : (isMobile ? activeWidth * 0.54 : activeWidth * 0.42);
          const nextLayerGap = keepPosterDepth
            ? (isMobile ? activeWidth * 0.15 : activeWidth * 0.16)
            : (isMobile ? activeWidth * 0.11 : activeWidth * 0.12);
          items.forEach((item, index) => {
            let offset = index - activeIndex;
            if (offset > total / 2) offset -= total;
            if (offset < -total / 2) offset += total;
            const abs = Math.abs(offset);
            const x = offset === 0 ? 0 : Math.sign(offset) * (firstLayerGap + (abs - 1) * nextLayerGap);
            const y = 0;
            const rotate = offset * (keepPosterDepth ? -3.2 : -2.6);
            const sideScaleBase = keepPosterDepth ? 0.56 : 0.42;
            const sideScaleStep = keepPosterDepth ? 0.12 : 0.07;
            const sideOpacityBase = keepPosterDepth ? 0.34 : 0.32;
            const sideOpacityStep = keepPosterDepth ? 0.08 : 0.055;
            const sideBlurBase = keepPosterDepth ? 1.7 : 1.8;
            const sideBlurStep = keepPosterDepth ? 1.15 : 0.78;
            const scale = index === activeIndex ? 1 : Math.max(keepPosterDepth ? 0.22 : 0.18, sideScaleBase - (abs - 1) * sideScaleStep);
            const opacity = index === activeIndex ? 1 : Math.max(0, sideOpacityBase - (abs - 1) * sideOpacityStep);
            const blur = index === activeIndex ? 0 : Math.min(6, sideBlurBase + (abs - 1) * sideBlurStep);
            const brightness = index === activeIndex ? 1 : Math.max(0.42, (keepPosterDepth ? 0.68 : 0.62) - (abs - 1) * 0.06);
            const saturation = index === activeIndex ? 1.12 : Math.max(0.42, (keepPosterDepth ? 0.72 : 0.68) - (abs - 1) * 0.045);
            item.style.transform = `translate(calc(-50% + ${x}px), calc(-50% + ${y}px)) rotate(${rotate}deg) scale(${scale})`;
            item.style.opacity = String(opacity);
            item.style.filter = `blur(${blur}px) brightness(${brightness}) saturate(${saturation})`;
            item.style.zIndex = String(100 - Math.round(abs * 10));
            item.classList.toggle("is-active", index === activeIndex);
          });
        };

        const setActive = (index) => {
          activeIndex = (index + items.length) % items.length;
          renderGallery();
        };

        items.forEach((item, index) => {
          const image = getGalleryImage(item);
          if (image) {
            if (image.complete) {
              sizeItemToImage(item);
            } else {
              image.addEventListener("load", renderGallery, { once: true });
            }
          }
          item.addEventListener("keydown", (event) => {
            if (event.key !== "Enter" && event.key !== " ") return;
            event.preventDefault();
            if (index === activeIndex) {
              openImageLightbox(item);
            } else {
              setActive(index);
            }
          });
        });

        if (prev) {
          prev.addEventListener("pointerdown", (event) => {
            event.preventDefault();
            event.stopPropagation();
          });
          prev.addEventListener("click", (event) => {
            event.preventDefault();
            event.stopPropagation();
            setActive(activeIndex - 1);
          });
        }

        if (next) {
          next.addEventListener("pointerdown", (event) => {
            event.preventDefault();
            event.stopPropagation();
          });
          next.addEventListener("click", (event) => {
            event.preventDefault();
            event.stopPropagation();
            setActive(activeIndex + 1);
          });
        }

        if (!gallery.nextElementSibling || !gallery.nextElementSibling.classList.contains("circular-gallery-help")) {
          gallery.insertAdjacentHTML("afterend", '<div class="circular-gallery-help">scroll or drag to browse</div>');
        }

        gallery.addEventListener("wheel", (event) => {
          event.preventDefault();
          setActive(activeIndex + (event.deltaY > 0 || event.deltaX > 0 ? 1 : -1));
        }, { passive: false });

        gallery.addEventListener("pointerdown", (event) => {
          if (event.target.closest(".gallery-nav")) return;
          isDraggingGallery = true;
          dragStartX = event.clientX;
          dragStartIndex = activeIndex;
          dragStartItem = event.target.closest(".circular-gallery-item");
          gallery.setPointerCapture(event.pointerId);
        });

        gallery.addEventListener("pointermove", (event) => {
          if (!isDraggingGallery) return;
          const delta = event.clientX - dragStartX;
          const step = Math.round(delta / 120);
          setActive(dragStartIndex - step);
        });

        gallery.addEventListener("pointerup", (event) => {
          if (event.target.closest(".gallery-nav")) return;
          if (!isDraggingGallery) return;
          const delta = event.clientX - dragStartX;
          if (Math.abs(delta) < 8 && dragStartItem) {
            const itemIndex = items.indexOf(dragStartItem);
            if (itemIndex >= 0) {
              if (itemIndex === activeIndex) {
                openImageLightbox(dragStartItem);
              } else {
                setActive(itemIndex);
              }
            }
          }
          isDraggingGallery = false;
          dragStartItem = null;
        });

        gallery.addEventListener("pointercancel", () => {
          isDraggingGallery = false;
          dragStartItem = null;
        });

        window.addEventListener("resize", renderGallery, { passive: true });
        setActive(activeIndex);
      });
    };

    const setupVideoWorksSlider = (videoWorksGrid) => {
      const rail = videoWorksGrid.closest(".works-rail-wrap");
      const videoPrev = rail.querySelector('[data-slide="prev"]');
      const videoNext = rail.querySelector('[data-slide="next"]');
      const missingVideoUrlMessage = "\u8bf7\u5148\u8bbe\u7f6e\u8fd9\u4e2a\u89c6\u9891\u4f5c\u54c1\u7684\u94fe\u63a5";
      videoWorksGrid.querySelectorAll(".work-card").forEach((card, index) => {
        if (!card.dataset.videoUrl?.trim()) return;
        const media = card.querySelector(".work-media");
        if (!media || media.querySelector(".video-play-link")) return;
        const title = card.querySelector(".work-meta h3")?.textContent?.trim() || `Video ${index + 1}`;
        const poster = card.querySelector(".work-media img")?.getAttribute("src") || "";
        const playLink = document.createElement("button");
        playLink.className = "video-play-link";
        playLink.type = "button";
        playLink.dataset.videoUrl = card.dataset.videoUrl || "";
        playLink.dataset.videoTitle = title;
        playLink.dataset.videoPoster = poster;
        playLink.dataset.videoIndex = String(index + 1);
        playLink.setAttribute("aria-label", `${title} play video`);
        playLink.innerHTML = '<span class="video-play-core" aria-hidden="true"></span>';
        media.appendChild(playLink);
      });

      const getCardAtPoint = (event) => {
        const x = event.clientX;
        const y = event.clientY;
        if (!Number.isFinite(x) || !Number.isFinite(y)) return null;
        const cards = Array.from(videoWorksGrid.querySelectorAll(".work-card"));
        const hits = cards
          .map((card) => ({ card, rect: card.getBoundingClientRect() }))
          .filter(({ rect }) => (
            x >= rect.left &&
            x <= rect.right &&
            y >= rect.top &&
            y <= rect.bottom
          ));
        if (!hits.length) return null;
        hits.sort((a, b) => {
          const aDistance = Math.abs(x - (a.rect.left + a.rect.width / 2)) + Math.abs(y - (a.rect.top + a.rect.height / 2));
          const bDistance = Math.abs(x - (b.rect.left + b.rect.width / 2)) + Math.abs(y - (b.rect.top + b.rect.height / 2));
          return aDistance - bDistance;
        });
        return hits[0].card;
      };

      videoWorksGrid.addEventListener("click", (event) => {
        const playButton = event.target.closest(".video-play-link");
        if (!playButton) return;
        event.preventDefault();
        event.stopPropagation();
        if (document.body.classList.contains("edit-mode")) return;
        if (Date.now() - lastInlineVideoCloseAt < 700) return;
        const card = getCardAtPoint(event) || playButton.closest(".work-card");
        const videoUrl = playButton.dataset.videoUrl?.trim() || card?.dataset.videoUrl?.trim() || "";
        const title = playButton.dataset.videoTitle || card?.querySelector(".work-meta h3")?.textContent?.trim() || "Video";
        const poster = playButton.dataset.videoPoster || card?.querySelector(".work-media img")?.getAttribute("src") || "";
        if (!videoUrl) {
          alert(missingVideoUrlMessage);
          return;
        }
        if (shouldUseInlineVideo()) {
          const host = card?.querySelector(".work-media");
          createInlineVideoPlayer({ host, title, videoUrl, poster });
          return;
        }
        openVideoLightbox({ title, videoUrl, poster });
      });

      const getStep = () => {
        const firstCard = videoWorksGrid.querySelector(".work-card");
        if (!firstCard) return Math.min(window.innerWidth * 0.82, 420);
        const rect = firstCard.getBoundingClientRect();
        const styles = window.getComputedStyle(videoWorksGrid);
        const gap = parseFloat(styles.columnGap || styles.gap || "0") || 0;
        return rect.width + gap;
      };
      const slideByCard = (direction) => {
        videoWorksGrid.scrollBy({
          left: direction * getStep(),
          behavior: "smooth"
        });
      };

      let isDown = false;
      let startX = 0;
      let startLeft = 0;

      videoWorksGrid.addEventListener("wheel", (event) => {
        if (Math.abs(event.deltaY) <= Math.abs(event.deltaX)) return;
        const end = videoWorksGrid.scrollWidth - videoWorksGrid.clientWidth;
        if (event.deltaY > 0 ? videoWorksGrid.scrollLeft >= end - 1 : videoWorksGrid.scrollLeft <= 1) return;
        event.preventDefault();
        videoWorksGrid.scrollBy({
          left: event.deltaY,
          behavior: "smooth"
        });
      }, { passive: false });

      videoWorksGrid.addEventListener("pointerdown", (event) => {
        if (event.target.closest(".video-play-link")) return;
        if (event.button && event.button !== 0) return;
        isDown = true;
        startX = event.clientX;
        startLeft = videoWorksGrid.scrollLeft;
        videoWorksGrid.setPointerCapture(event.pointerId);
      });

      videoWorksGrid.addEventListener("pointermove", (event) => {
        if (!isDown) return;
        const delta = event.clientX - startX;
        videoWorksGrid.scrollLeft = startLeft - delta;
      });

      const endDrag = () => {
        isDown = false;
      };

      videoWorksGrid.addEventListener("pointerup", endDrag);
      videoWorksGrid.addEventListener("pointercancel", endDrag);
      videoWorksGrid.addEventListener("pointerleave", endDrag);

      if (videoPrev) {
        videoPrev.addEventListener("click", () => slideByCard(-1));
      }
      if (videoNext) {
        videoNext.addEventListener("click", () => slideByCard(1));
      }
    };

    const setupSlideHints = () => {
      const hintText = "\u5de6\u53f3\u6ed1\u52a8\u67e5\u770b";
      document.querySelectorAll(".video-slider-bar p").forEach(el => el.textContent = hintText);

      document.querySelectorAll(".graphic-gallery.circular-only").forEach((gallery) => {
        if (gallery.querySelector(":scope > .slide-hint")) return;
        const hint = document.createElement("div");
        hint.className = "slide-hint";
        hint.textContent = hintText;
        gallery.prepend(hint);
      });
    };


    prepareEditableNodes();
    applySavedEdits();
    loadProfilePhoto();
    setupSlideHints();
    setupGraphicGallery();
    document.querySelectorAll("#works .works-grid").forEach(setupVideoWorksSlider);
    syncPanelFromSelection();
    syncLayoutPanel();
    updateScrollProgress();
    setupKineticInteractions();

    if (canUseMotion && motionCanvas && motionContext) {
      resizeMotionCanvas();
      drawMotionField();
    }

    window.addEventListener("scroll", updateScrollProgress, { passive: true });
    window.addEventListener("resize", () => {
      updateScrollProgress();
      resizeMotionCanvas();
      if (!shouldUseInlineVideo() && inlineVideoShell) {
        closeInlineVideo();
      }
    }, { passive: true });

    menuButton.addEventListener("click", () => {
      const isOpen = nav.classList.toggle("is-open");
      menuButton.setAttribute("aria-expanded", String(isOpen));
      menuButton.textContent = isOpen ? "×" : "☰";
    });

    nav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        closeInlineVideo();
        nav.classList.remove("is-open");
        menuButton.setAttribute("aria-expanded", "false");
        menuButton.textContent = "☰";
      });
    });

    themeButton?.addEventListener("click", () => {
      const nextTheme = root.dataset.theme === "dark" ? "light" : "dark";
      root.dataset.theme = nextTheme;
      if (themeButton) themeButton.textContent = nextTheme === "dark" ? "☼" : "☾";
      if (themeMeta) {
        themeMeta.setAttribute("content", nextTheme === "dark" ? "#09090b" : "#f4f0e8");
      }
      localStorage.setItem("wuhao-prototype-theme", nextTheme);
    });

    const savedTheme = localStorage.getItem("wuhao-prototype-theme");
    if (savedTheme) {
      root.dataset.theme = savedTheme;
      if (themeButton) themeButton.textContent = savedTheme === "dark" ? "☼" : "☾";
      if (themeMeta) {
        themeMeta.setAttribute("content", savedTheme === "dark" ? "#09090b" : "#f4f0e8");
      }
    }

    editButton?.addEventListener("click", async () => {
      if (editMode) {
        setEditMode(false);
        return;
      }

      const password = window.prompt("请输入编辑密码：");
      if (password === null) return;
      if (!window.crypto?.subtle) return showToast("请使用 HTTPS 或本机预览打开编辑模式。");
      if (await matchesEditorPassword(password)) {
        setEditMode(true);
      } else if (password !== null) {
        showToast("密码不正确，无法进入编辑模式。");
      }
    });

    exitEditButton.addEventListener("click", () => {
      setEditMode(false);
    });

    addTextBoxButton.addEventListener("click", () => {
      const edits = readEdits();
      customBoxCounter += 1;
      const id = "custom-box-" + Date.now() + "-" + customBoxCounter;
      const box = {
        id,
        text: "新文字框",
        left: "80px",
        top: Math.round(window.scrollY + 180) + "px",
        style: {
          fontSize: "18px",
          color: "",
          backgroundColor: "",
          width: "280px",
          maxWidth: "280px",
          padding: "12px",
          textAlign: "left",
          fontWeight: ""
        }
      };
      edits.customBoxes = [...(edits.customBoxes || []), box];
      writeEdits(edits);
      const el = createCustomTextBox(box);
      prepareEditableNodes();
      el.classList.toggle("editable-target", editMode);
      el.classList.toggle("layout-edit-target", editMode);
      selectEditable(el);
      selectLayout(el);
      showToast("已添加文字框，可直接拖动位置。");
    });

    resetEditsButton.addEventListener("click", () => {
      if (!window.confirm("确定清除当前浏览器保存的所有文字修改吗？")) return;
      localStorage.removeItem(editStorageKey);
      localStorage.removeItem(legacyEditStorageKey);
      localStorage.removeItem(photoStorageKey);
      window.location.reload();
    });

    exportHtmlButton.addEventListener("click", exportCurrentHtml);

    designText.addEventListener("input", updateSelectedContent);
    designLink.addEventListener("input", updateSelectedContent);
    designFontSize.addEventListener("input", () => updateSelectedCss("fontSize", designFontSize.value ? designFontSize.value + "px" : ""));
    designWidth.addEventListener("input", () => updateSelectedCss("width", designWidth.value ? designWidth.value + "px" : ""));
    designColor.addEventListener("input", () => updateSelectedCss("color", designColor.value || ""));
    designBg.addEventListener("input", () => updateSelectedCss("backgroundColor", designBg.value || ""));
    designPadding.addEventListener("input", () => updateSelectedCss("padding", designPadding.value ? designPadding.value + "px" : ""));
    designAlign.addEventListener("change", () => updateSelectedCss("textAlign", designAlign.value || ""));

    designBold.addEventListener("click", () => {
      if (!selectedEditable) return;
      const isBold = selectedEditable.style.fontWeight === "700" || selectedEditable.style.fontWeight === "900";
      selectedEditable.style.fontWeight = isBold ? "" : "700";
      saveElementEdit(selectedEditable);
      syncPanelFromSelection();
    });

    designClearStyle.addEventListener("click", () => {
      if (!selectedEditable) return;
      applyStyleToElement(selectedEditable, {
        fontSize: "",
        color: "",
        backgroundColor: "",
        width: "",
        maxWidth: "",
        padding: "",
        textAlign: "",
        fontWeight: ""
      });
      saveElementEdit(selectedEditable);
      syncPanelFromSelection();
      showToast("已清除所选文字的自定义样式。");
    });

    designDelete.addEventListener("click", () => {
      if (!selectedEditable || !selectedEditable.classList.contains("custom-text-box")) return;
      const id = selectedEditable.dataset.editId;
      const edits = readEdits();
      delete edits[id];
      edits.customBoxes = (edits.customBoxes || []).filter((box) => box.id !== id);
      writeEdits(edits);
      selectedEditable.remove();
      selectEditable(null);
      showToast("已删除文字框。");
    });

    designClose.addEventListener("click", () => {
      selectEditable(null);
      selectLayout(null);
      showToast("已取消选择，点击页面文字或方框可继续编辑。");
    });

    [layoutX, layoutY, layoutWidth, layoutHeight].forEach((control) => {
      if (control) control.addEventListener("input", updateSelectedLayout);
    });

    layoutReset.addEventListener("click", () => {
      if (!selectedLayout) return;
      applyStyleToElement(selectedLayout, {
        position: "",
        left: "",
        top: "",
        width: "",
        maxWidth: "",
        height: ""
      });
      saveLayoutEdit(selectedLayout);
      syncLayoutPanel();
    });

    layoutLock.addEventListener("click", () => {
      selectLayout(null);
    });

    if (profilePhotoInput) {
      profilePhotoInput.addEventListener("change", () => {
        const file = profilePhotoInput.files && profilePhotoInput.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.addEventListener("load", () => {
          const dataUrl = String(reader.result || "");
          localStorage.setItem(photoStorageKey, dataUrl);
          profilePhotoImg.src = dataUrl;
          profilePhotoFrame.classList.add("has-photo");
          showToast("个人照片已嵌入当前浏览器，导出 HTML 会带上照片。");
        });
        reader.readAsDataURL(file);
      });
    }

    document.addEventListener("click", (event) => {
      if (!editMode) return;
      const textTarget = event.target.closest("[data-edit-id]");
      const layoutTarget = event.target.closest("[data-layout-id]");
      if (!textTarget && !layoutTarget) return;
      event.preventDefault();
      event.stopPropagation();
      if (textTarget) selectEditable(textTarget);
      if (layoutTarget) selectLayout(layoutTarget);
    }, true);

    document.addEventListener("mousedown", (event) => {
      if (!editMode) return;
      const target = event.target.closest("[data-layout-id]");
      if (!target || target.closest("#design-panel") || target.closest("#edit-toolbar")) return;
      const rect = target.getBoundingClientRect();
      const isAbsolute = window.getComputedStyle(target).position === "absolute";
      dragState = {
        el: target,
        isAbsolute,
        startClientX: event.clientX,
        startClientY: event.clientY,
        startLeft: parseFloat(target.style.left || "0") || 0,
        startTop: parseFloat(target.style.top || "0") || 0,
        offsetX: event.clientX - rect.left,
        offsetY: event.clientY - rect.top
      };
      selectLayout(target);
      event.preventDefault();
    });

    window.addEventListener("mousemove", (event) => {
      if (!dragState) return;
      if (dragState.isAbsolute) {
        dragState.el.style.left = Math.max(0, event.clientX - dragState.offsetX) + "px";
        dragState.el.style.top = Math.max(0, event.clientY + window.scrollY - dragState.offsetY) + "px";
      } else {
        dragState.el.style.left = dragState.startLeft + event.clientX - dragState.startClientX + "px";
        dragState.el.style.top = dragState.startTop + event.clientY - dragState.startClientY + "px";
      }
    });

    window.addEventListener("mouseup", () => {
      if (!dragState) return;
      if (dragState.el.classList.contains("custom-text-box")) {
        saveElementEdit(dragState.el);
      }
      saveLayoutEdit(dragState.el);
      syncLayoutPanel();
      dragState = null;
    });

    if (canUseMotion && window.matchMedia("(pointer: fine)").matches) {
      window.addEventListener("pointermove", (event) => {
        cursorX += (event.clientX - cursorX) * 0.32;
        cursorY += (event.clientY - cursorY) * 0.32;
        document.body.classList.add("pointer-active");

        if (!cursorFrame) {
          cursorFrame = requestAnimationFrame(() => {
            root.style.setProperty("--cursor-x", cursorX + "px");
            root.style.setProperty("--cursor-y", cursorY + "px");
            cursorFrame = 0;
          });
        }
      }, { passive: true });

      window.addEventListener("pointerleave", () => {
        document.body.classList.remove("pointer-active");
      });
    }

    const revealItems = Array.from(document.querySelectorAll(".reveal"));
    if ("IntersectionObserver" in window) {
      document.body.classList.add("js-ready");
      const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.14 });

      revealItems.forEach((el, index) => {
        el.style.transitionDelay = Math.min(index * 45, 260) + "ms";
        observer.observe(el);
      });
    } else {
      revealItems.forEach((el) => {
        el.classList.add("is-visible");
      });
    }
  
