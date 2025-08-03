
'use client';

import { useEffect } from 'react';

export function VideoPlayer() {

  useEffect(() => {
    // Elements
    const customVideoPlayerCtn = document.getElementById("customVideoPlayerCtn");
    if (!customVideoPlayerCtn) return;

    const videoEl = document.getElementById("videoEl") as HTMLVideoElement;
    const loadingEl = document.getElementById("loadingEl");
    const errorEl = document.getElementById("errorEl");
    const subtitleTrack = document.getElementById("subtitleTrack") as HTMLTrackElement;
    const playIconEl = document.getElementById("playIconEl");
    const controlsCtn = document.getElementById("controlsCtn");
    const seekbarEl = document.getElementById("seekbarEl");
    const progressEl = document.getElementById("progressEl") as HTMLDivElement;
    const handleEl = document.getElementById("handleEl") as HTMLDivElement;
    const previewCtn = document.getElementById("previewCtn");
    const previewVideoEl = document.getElementById("previewVideoEl") as HTMLVideoElement;
    const previewTimeEl = document.getElementById("previewTimeEl");
    const currentTimeEl = document.getElementById("currentTimeEl");
    const durationEl = document.getElementById("durationEl");
    const volumeIconEl = document.getElementById("volumeIconEl");
    const muteIconEl = document.getElementById("muteIconEl");
    const muteBtn = document.getElementById("muteBtn");
    const volumeSliderEl = document.getElementById("volumeSliderEl");
    const volumeLevelEl = document.getElementById("volumeLevelEl") as HTMLDivElement;
    const volumeHandleEl = document.getElementById("volumeHandleEl") as HTMLDivElement;
    const subtitleBtn = document.getElementById("subtitleBtn");
    const fullscreenBtn = document.getElementById("fullscreenBtn");
    const leftZoneEl = document.getElementById("leftZoneEl");
    const centerZoneEl = document.getElementById("centerZoneEl");
    const rightZoneEl = document.getElementById("rightZoneEl");

    if (!videoEl || !loadingEl || !errorEl || !subtitleTrack || !playIconEl || !controlsCtn || !seekbarEl || !progressEl || !handleEl || !previewCtn || !previewVideoEl || !previewTimeEl || !currentTimeEl || !durationEl || !volumeIconEl || !muteIconEl || !muteBtn || !volumeSliderEl || !volumeLevelEl || !volumeHandleEl || !subtitleBtn || !fullscreenBtn || !leftZoneEl || !centerZoneEl || !rightZoneEl) {
        return;
    }

    // Variables
    let isDragging = false, isLongPressingLeft = false, isLongPressingRight = false, longPressTimer: NodeJS.Timeout | null = null, hideControlsTimeout: NodeJS.Timeout | null = null, wasPlaying = false, longPressDelay = 500, subtitlesEnabled = false;

    // Network & Error Handling
    videoEl.addEventListener("waiting", () => loadingEl.hidden = false);
    videoEl.addEventListener("canplay", () => loadingEl.hidden = true);
    videoEl.addEventListener("playing", () => loadingEl.hidden = true);
    videoEl.addEventListener("stalled", () => loadingEl.hidden = false);
    videoEl.addEventListener("error", handleVideoError);

    function handleVideoError() {
      if(loadingEl) loadingEl.hidden = true;
      if(errorEl) errorEl.hidden = false;
      console.error("Video error:", videoEl.error);
    }

    function retryVideo() {
      if(errorEl) errorEl.hidden = true;
      if(loadingEl) loadingEl.hidden = false;
      let currentSrc = videoEl.src;
      videoEl.src = "";
      setTimeout(() => { videoEl.src = currentSrc; videoEl.load(); }, 500);
    }

    // Subtitle handling
    function loadSubtitles() {
      // Sample subtitles - in production, you would use a real subtitle file
      const sampleSubtitlesURL = "data:text/vtt,WEBVTT\n\n00:00:01.000 --> 00:00:04.000\nWelcome to Earn4Share video player\n\n00:00:05.000 --> 00:00:08.000\nThis is a sample subtitle track";
      subtitleTrack.src = sampleSubtitlesURL;
    }

    function toggleSubtitles() {
      subtitlesEnabled = !subtitlesEnabled;
      if (subtitlesEnabled) {
        if (!subtitleTrack.src) loadSubtitles();
        subtitleTrack.mode = "showing";
        subtitleBtn?.classList.add("active-control");
      } else {
        subtitleTrack.mode = "hidden";
        subtitleBtn?.classList.remove("active-control");
      }
    }

    // Initialize
    videoEl.addEventListener("loadedmetadata", () => {
      updateDuration();
      if(previewVideoEl) {
        previewVideoEl.currentTime = 0;
        previewVideoEl.pause();
      }
      loadSubtitles();
      subtitleTrack.mode = "hidden";
    });

    videoEl.addEventListener("timeupdate", updateProgress);

    // Format time in MM:SS
    function formatTime(s: number) { const m = Math.floor(s / 60), sec = Math.floor(s % 60); return `${m}:${sec < 10 ? '0' + sec : sec}` }

    // Update duration display
    function updateDuration() { if (videoEl.duration && durationEl) durationEl.textContent = formatTime(videoEl.duration) }

    // Update current time display and progress bar
    function updateProgress() {
      if (videoEl.duration) {
        const p = (videoEl.currentTime / videoEl.duration) * 100;
        if(progressEl) progressEl.style.width = `${p}%`;
        if(handleEl) handleEl.style.left = `${p}%`;
        if(currentTimeEl) currentTimeEl.textContent = formatTime(videoEl.currentTime);
      }
    }

    // Toggle play/pause
    function togglePlayPause() {
      if (videoEl.paused) { videoEl.play(); if(playIconEl) playIconEl.hidden = true }
      else { videoEl.pause(); if(playIconEl) playIconEl.hidden = false }
    }

    // Skip forward/backward
    function skipTime(s: number) { videoEl.currentTime += s; updateProgress() }

    // Change playback rate
    function changePlaybackRate(r: number) {
      if (r < 0) {
        videoEl.pause();
        let ri = setInterval(() => {
          if (!isLongPressingLeft || videoEl.currentTime <= 0) { clearInterval(ri); return }
          videoEl.currentTime -= 0.1;
        }, 50);
      } else { videoEl.playbackRate = r; videoEl.play() }
    }

    // Reset playback rate
    function resetPlaybackRate() { videoEl.playbackRate = 1.0 }

    // Start long press timer
    function startLongPressTimer(isLeft: boolean) {
      if(longPressTimer) clearTimeout(longPressTimer);
      longPressTimer = setTimeout(() => {
        if (isLeft) { isLongPressingLeft = true; changePlaybackRate(-2.0) }
        else { isLongPressingRight = true; changePlaybackRate(2.0) }
      }, longPressDelay);
    }

    // Clear long press timer
    function clearLongPressTimer() {
      if (longPressTimer) clearTimeout(longPressTimer);
      if (isLongPressingLeft || isLongPressingRight) resetPlaybackRate();
      isLongPressingLeft = false; isLongPressingRight = false;
    }

    // Update seekbar preview
    function updatePreview(e: MouseEvent) {
      const r = seekbarEl.getBoundingClientRect();
      const p = Math.max(0, Math.min(1, (e.clientX - r.left) / r.width));
      const pt = p * videoEl.duration;
      if (previewCtn) {
          previewCtn.style.left = `${p * 100}%`;
          if (previewTimeEl) previewTimeEl.textContent = formatTime(pt);
          if (previewVideoEl) previewVideoEl.currentTime = pt;
      }
      return p;
    }

    // Set volume level
    function setVolumeLevel(l: number) {
      const v = Math.max(0, Math.min(1, l));
      videoEl.volume = v;
      if (volumeLevelEl) volumeLevelEl.style.width = `${v * 100}%`;
      if (volumeHandleEl) volumeHandleEl.style.left = `${v * 100}%`;
      if (v === 0) {
          if(volumeIconEl) volumeIconEl.hidden = true;
          if(muteIconEl) muteIconEl.hidden = false;
          muteBtn?.classList.add("active-control");
      } else {
          if(volumeIconEl) volumeIconEl.hidden = false;
          if(muteIconEl) muteIconEl.hidden = true;
          muteBtn?.classList.remove("active-control");
      }
    }

    // Toggle fullscreen
    function toggleFullscreen() {
      if (!document.fullscreenElement) {
        customVideoPlayerCtn.requestFullscreen().then(() => {
          if (window.screen && window.screen.orientation) {
            window.screen.orientation.lock("landscape").catch(e => {
              console.warn("Unable to lock to landscape orientation:", e);
            });
          }
          fullscreenBtn?.classList.add("active-control");
        }).catch(err => {
          console.error(`Error attempting to enable fullscreen: ${err.message}`);
        });
      } else {
        document.exitFullscreen();
        fullscreenBtn?.classList.remove("active-control");
      }
    }

    // Hide controls after inactivity
    function startHideControlsTimer() {
      if (hideControlsTimeout) clearTimeout(hideControlsTimeout);
      if (controlsCtn) controlsCtn.style.opacity = '1';
      hideControlsTimeout = setTimeout(() => {
        if (!videoEl.paused && controlsCtn) controlsCtn.style.opacity = '0';
      }, 3000);
    }

    // Event Listeners
    leftZoneEl.addEventListener("mousedown", () => { startLongPressTimer(true) });
    leftZoneEl.addEventListener("touchstart", () => { startLongPressTimer(true) });
    leftZoneEl.addEventListener("mouseup", clearLongPressTimer);
    leftZoneEl.addEventListener("mouseleave", clearLongPressTimer);
    leftZoneEl.addEventListener("touchend", clearLongPressTimer);
    leftZoneEl.addEventListener("dblclick", () => { skipTime(-10) });

    centerZoneEl.addEventListener("dblclick", togglePlayPause);
    playIconEl.addEventListener("click", togglePlayPause);

    rightZoneEl.addEventListener("mousedown", () => { startLongPressTimer(false) });
    rightZoneEl.addEventListener("touchstart", () => { startLongPressTimer(false) });
    rightZoneEl.addEventListener("mouseup", clearLongPressTimer);
    rightZoneEl.addEventListener("mouseleave", clearLongPressTimer);
    rightZoneEl.addEventListener("touchend", clearLongPressTimer);
    rightZoneEl.addEventListener("dblclick", () => { skipTime(10) });

    // Seekbar drag
    seekbarEl.addEventListener("mousedown", (e) => {
      isDragging = true; wasPlaying = !videoEl.paused; videoEl.pause();
      if (previewCtn) previewCtn.hidden = false;
      const p = updatePreview(e);
      if (progressEl) progressEl.style.width = `${p * 100}%`;
      if (handleEl) handleEl.style.left = `${p * 100}%`;
    });

    seekbarEl.addEventListener("touchstart", (e) => {
      isDragging = true; wasPlaying = !videoEl.paused; videoEl.pause();
      if(previewCtn) previewCtn.hidden = false;
      const t = e.touches[0], r = seekbarEl.getBoundingClientRect();
      const p = Math.max(0, Math.min(1, (t.clientX - r.left) / r.width));
      if (previewCtn) previewCtn.style.left = `${p * 100}%`;
      if (previewTimeEl) previewTimeEl.textContent = formatTime(p * videoEl.duration);
      if (previewVideoEl) previewVideoEl.currentTime = p * videoEl.duration;
      if (progressEl) progressEl.style.width = `${p * 100}%`;
      if (handleEl) handleEl.style.left = `${p * 100}%`;
    });

    document.addEventListener("mousemove", (e) => {
      if (isDragging) {
        const p = updatePreview(e);
        if (progressEl) progressEl.style.width = `${p * 100}%`;
        if (handleEl) handleEl.style.left = `${p * 100}%`;
      }
    });

    document.addEventListener("touchmove", (e) => {
      if (isDragging) {
        const t = e.touches[0], r = seekbarEl.getBoundingClientRect();
        const p = Math.max(0, Math.min(1, (t.clientX - r.left) / r.width));
        if (previewCtn) previewCtn.style.left = `${p * 100}%`;
        if (previewTimeEl) previewTimeEl.textContent = formatTime(p * videoEl.duration);
        if (previewVideoEl) previewVideoEl.currentTime = p * videoEl.duration;
        if (progressEl) progressEl.style.width = `${p * 100}%`;
        if (handleEl) handleEl.style.left = `${p * 100}%`;
      }
    });

    document.addEventListener("mouseup", (e) => {
      if (isDragging) {
        const r = seekbarEl.getBoundingClientRect();
        const p = Math.max(0, Math.min(1, (e.clientX - r.left) / r.width));
        videoEl.currentTime = p * videoEl.duration;
        if (wasPlaying) videoEl.play();
        isDragging = false;
        if (previewCtn) previewCtn.hidden = true;
      }
    });

    document.addEventListener("touchend", (e) => {
      if (isDragging) {
        const t = e.changedTouches[0], r = seekbarEl.getBoundingClientRect();
        const p = Math.max(0, Math.min(1, (t.clientX - r.left) / r.width));
        videoEl.currentTime = p * videoEl.duration;
        if (wasPlaying) videoEl.play();
        isDragging = false;
        if (previewCtn) previewCtn.hidden = true;
      }
    });

    // Volume controls
    muteBtn.addEventListener("click", () => {
      if (videoEl.volume > 0) {
        if (muteBtn) (muteBtn as any).dataset.previousVolume = videoEl.volume.toString();
        setVolumeLevel(0);
      } else {
        setVolumeLevel(parseFloat((muteBtn as any).dataset.previousVolume) || 1);
      }
    });

    volumeSliderEl.addEventListener("mousedown", (e) => {
      const r = volumeSliderEl.getBoundingClientRect();
      const p = Math.max(0, Math.min(1, (e.clientX - r.left) / r.width));
      setVolumeLevel(p);

      const handleVolumeMove = (me: MouseEvent) => {
        const mp = Math.max(0, Math.min(1, (me.clientX - r.left) / r.width));
        setVolumeLevel(mp);
      };

      const handleVolumeUp = () => {
        document.removeEventListener("mousemove", handleVolumeMove);
        document.removeEventListener("mouseup", handleVolumeUp);
      };

      document.addEventListener("mousemove", handleVolumeMove);
      document.addEventListener("mouseup", handleVolumeUp);
    });

    volumeSliderEl.addEventListener("touchstart", (e) => {
        const r = volumeSliderEl.getBoundingClientRect();
        const t = e.touches[0];
        const p = Math.max(0,Math.min(1,(t.clientX - r.left) / r.width));
        setVolumeLevel(p);

        const handleVolumeMove = (me: TouchEvent) => {
            const mt = me.touches[0];
            const mp = Math.max(0,Math.min(1,(mt.clientX - r.left) / r.width));
            setVolumeLevel(mp);
        };
        const handleVolumeEnd = () => {
            document.removeEventListener("touchmove", handleVolumeMove);
            document.removeEventListener("touchend", handleVolumeEnd);
        };

        document.addEventListener("touchmove", handleVolumeMove);
        document.addEventListener("touchend", handleVolumeEnd);
    });


    // Ensure landscape orientation in fullscreen
    document.addEventListener("fullscreenchange", () => {
      if (document.fullscreenElement && window.screen && window.screen.orientation) {
        window.screen.orientation.lock("landscape").catch(e => {
          console.warn("Unable to lock to landscape orientation:", e);
        });
        fullscreenBtn?.classList.add("active-control");
      } else {
        if (window.screen && window.screen.orientation) {
          window.screen.orientation.unlock();
        }
        fullscreenBtn?.classList.remove("active-control");
      }
    });

    // Fullscreen button
    fullscreenBtn.addEventListener("click", toggleFullscreen);

    // Subtitle button
    subtitleBtn.addEventListener("click", toggleSubtitles);

    // Show controls on mouse move
    customVideoPlayerCtn.addEventListener("mousemove", startHideControlsTimer);

    // Show controls on touch
    customVideoPlayerCtn.addEventListener("touchstart", () => { startHideControlsTimer() });

    // End of video
    videoEl.addEventListener("ended", () => { if (playIconEl) playIconEl.hidden = false; });

    // Initial play
    videoEl.addEventListener("click", () => { togglePlayPause() });

    // Set initial volume
    setVolumeLevel(0.75);

    // Make retryVideo and toggleSubtitles accessible globally
    (window as any).retryVideo = retryVideo;
    (window as any).toggleSubtitles = toggleSubtitles;

  }, []);

  return (
    <>
      <div id="customVideoPlayerCtn">
        {/* Loading and Error Indicators */}
        <div id="loadingEl" hidden style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', color: 'white', zIndex: 20, textAlign: 'center' }}>
          <div style={{ width: '40px', height: '40px', border: '3px solid rgba(255,255,255,.3)', borderRadius: '50%', borderTopColor: 'white', animation: 'spin 1s linear infinite', margin: '0 auto 10px' }}></div>
          <div>Loading...</div>
        </div>
        <div id="errorEl" hidden style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', color: 'white', zIndex: 20, textAlign: 'center', background: 'rgba(0,0,0,0.7)', padding: '20px', borderRadius: '8px' }}>
          <div style={{ fontSize: '32px', marginBottom: '10px' }}>404</div>
          <div>Video could not be loaded</div>
          <button onClick={() => (window as any).retryVideo()} style={{ marginTop: '10px', padding: '5px 15px', background: '#4361ee', border: 'none', color: 'white', borderRadius: '4px', cursor: 'pointer' }}>Retry</button>
        </div>

        {/* Video Element */}
        <video id="videoEl" src="https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4">
          <track id="subtitleTrack" kind="subtitles" srcLang="en" label="English" default></track>
        </video>

        {/* Watermark */}
        <div id="watermarkEl" style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', fontSize: '32px', color: 'white', opacity: 0.2, pointerEvents: 'none', zIndex: 5, fontWeight: 'bold', textShadow: '1px 1px 3px rgba(0,0,0,0.5)' }}>Earn4Share</div>

        {/* Interaction Zones */}
        <div id="leftZoneEl"></div>
        <div id="centerZoneEl">
          <div id="playIconEl" hidden>
            <img src="https://i.ibb.co/qLbSYgJ1/Earn4share.png" alt="Play" />
          </div>
        </div>
        <div id="rightZoneEl"></div>

        {/* Controls Container */}
        <div id="controlsCtn">
          {/* Seekbar with Preview */}
          <div id="seekbarCtn">
            <div id="seekbarEl">
              <div id="progressEl"></div>
              <div id="handleEl"></div>
            </div>
            <div id="previewCtn" hidden>
              <video id="previewVideoEl" src="https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4"></video>
              <div id="previewTimeEl"></div>
            </div>
          </div>

          {/* Bottom Controls */}
          <div id="bottomControlsCtn">
            {/* Time Display */}
            <div id="timeCtn">
              <span id="currentTimeEl">0:00</span>
              <span>/</span>
              <span id="durationEl">0:00</span>
            </div>

            {/* Right Controls */}
            <div id="rightControlsCtn">
              {/* Volume Control */}
              <div id="volumeCtn">
                <button id="muteBtn">
                  <svg id="volumeIconEl" viewBox="0 0 24 24">
                    <path d="M3,9 L3,15 L7,15 L12,20 L12,4 L7,9 Z"></path>
                    <path id="volumeWave1" d="M16,7 C17.7,8.2 19,10.9 19,12 C19,13.1 17.7,15.8 16,17"></path>
                    <path id="volumeWave2" d="M19,4 C22.1,6 24,9.3 24,12 C24,14.7 22.1,18 19,20"></path>
                  </svg>
                  <svg id="muteIconEl" viewBox="0 0 24 24" hidden>
                    <path d="M3,9 L3,15 L7,15 L12,20 L12,4 L7,9 Z"></path>
                    <line x1="15" y1="9" x2="21" y2="15" strokeWidth="2"></line>
                    <line x1="15" y1="15" x2="21" y2="9" strokeWidth="2"></line>
                  </svg>
                </button>
                <div id="volumeSliderCtn">
                  <div id="volumeSliderEl">
                    <div id="volumeLevelEl"></div>
                    <div id="volumeHandleEl"></div>
                  </div>
                </div>
              </div>

              {/* Subtitle Toggle Button */}
              <button id="subtitleBtn">
                <svg viewBox="0 0 24 24" width="24" height="24" fill="white">
                  <path d="M20,4H4C2.9,4,2,4.9,2,6v12c0,1.1,0.9,2,2,2h16c1.1,0,2-0.9,2-2V6C22,4.9,21.1,4,20,4z M20,18H4V6h16V18z" />
                  <rect x="6" y="10" width="12" height="2" />
                  <rect x="6" y="14" width="8" height="2" />
                </svg>
              </button>

              {/* Fullscreen Button */}
              <button id="fullscreenBtn">
                <svg viewBox="0 0 24 24">
                  <path d="M4,4 L9,4 L9,6 L6,6 L6,9 L4,9 Z"></path>
                  <path d="M20,4 L15,4 L15,6 L18,6 L18,9 L20,9 Z"></path>
                  <path d="M4,20 L9,20 L9,18 L6,18 L6,15 L4,15 Z"></path>
                  <path d="M20,20 L15,20 L15,18 L18,18 L18,15 L20,15 Z"></path>
                </svg>
              </button>

              {/* Logo */}
              <div id="logoCtn">
                <img src="https://i.ibb.co/qLbSYgJ1/Earn4share.png" alt="Logo" id="logoEl" />
              </div>
            </div>
          </div>
        </div>
      </div>
      <style jsx>{`
        @keyframes spin { 0% { transform:rotate(0deg) } 100% { transform:rotate(360deg) } }
        #customVideoPlayerCtn { position:relative; width:100%; max-width:900px; margin:0 auto; overflow:hidden; background-color:#000; border-radius:8px; box-shadow:0 4px 15px rgba(0,0,0,.3) }
        #videoEl { width:100%; display:block; cursor:pointer }
        #leftZoneEl, #centerZoneEl, #rightZoneEl { position:absolute; top:0; height:calc(100% - 60px); z-index:5 }
        #leftZoneEl { left:0; width:33.33% }
        #centerZoneEl { left:33.33%; width:33.34%; display:flex; align-items:center; justify-content:center }
        #rightZoneEl { right:0; width:33.33% }
        #playIconEl { width:70px; height:70px; background-color:rgba(0,0,0,.7); border-radius:50%; display:flex; align-items:center; justify-content:center; cursor:pointer }
        #playIconEl img { width:40px; height:40px; border-radius:50% }
        #controlsCtn { position:absolute; bottom:0; left:0; right:0; background:linear-gradient(transparent,rgba(0,0,0,.7)); padding:10px; opacity:0; transition:opacity .3s ease; z-index:10 }
        #customVideoPlayerCtn:hover #controlsCtn { opacity:1 }
        #seekbarCtn { position:relative; width:100%; margin-bottom:10px }
        #seekbarEl { height:5px; background-color:rgba(255,255,255,.2); border-radius:2.5px; position:relative; cursor:pointer }
        #progressEl { height:100%; width:0; background-color:#4361ee; border-radius:2.5px; position:absolute }
        #handleEl { width:12px; height:12px; background-color:#fff; border-radius:50%; position:absolute; top:50%; transform:translate(-50%,-50%); left:0 }
        #previewCtn { position:absolute; bottom:20px; transform:translateX(-50%); background-color:rgba(0,0,0,.8); border-radius:4px; padding:5px; pointer-events:none }
        #previewVideoEl { width:160px; height:90px; border-radius:2px }
        #previewTimeEl { text-align:center; color:#fff; font-size:12px; margin-top:4px }
        #bottomControlsCtn { display:flex; justify-content:space-between; align-items:center }
        #timeCtn { color:#fff; font-family:sans-serif; font-size:14px; display:flex; gap:4px }
        #rightControlsCtn { display:flex; align-items:center; gap:15px }
        #volumeCtn { display:flex; align-items:center; position:relative }
        #volumeSliderCtn { width:0; overflow:hidden; transition:width .3s ease; display:flex; align-items:center }
        #volumeCtn:hover #volumeSliderCtn { width:80px }
        #volumeSliderEl { width:70px; height:4px; background-color:rgba(255,255,255,.2); border-radius:2px; position:relative; margin-left:10px; cursor:pointer }
        #volumeLevelEl { height:100%; background-color:#fff; border-radius:2px; width:100% }
        #volumeHandleEl { width:12px; height:12px; background-color:#fff; border-radius:50%; position:absolute; top:50%; transform:translate(-50%,-50%); left:100% }
        #logoCtn { display:flex; align-items:center }
        #logoEl { height:24px; border-radius:4px }
        #fullscreenBtn, #subtitleBtn { background:none; border:none; padding:0; cursor:pointer; width:32px; height:32px }
        #fullscreenBtn svg, #subtitleBtn svg { width:24px; height:24px; fill:#fff }
        button { background:none; border:none; padding:0; cursor:pointer; color:#fff }
        #muteBtn svg { width:24px; height:24px; fill:#fff; stroke:#fff }
        #customVideoPlayerCtn::after { content:''; position:absolute; top:0; left:0; width:100%; height:4px; background:linear-gradient(to right,#4361ee,#f72585,#4cc9f0); z-index:20 }
        #customVideoPlayerCtn:fullscreen { width:100vw!important; height:100vh!important; display:flex; align-items:center; justify-content:center }
        #customVideoPlayerCtn:fullscreen #videoEl { width:100%; height:auto; max-height:100vh; aspect-ratio:16/9; object-fit:contain }
        .active-control { background:rgba(255,255,255,0.3)!important; border-radius:4px }
        #subtitleBtn.active-control svg { fill:#4361ee }
      `}</style>
    </>
  );
}
