document.addEventListener("DOMContentLoaded", () => {
    
    // --- 1. Full-Page Live Cursor Tracking & Interactive Physics Background ---
    const setupInteractiveBackground = () => {
        const isMobile = ('ontouchstart' in window) || (navigator.maxTouchPoints > 0);
        
        if (isMobile) {
            document.body.classList.add("is-mobile");
            return;
        }

        window.addEventListener("mousemove", (e) => {
            const xPercent = (e.clientX / window.innerWidth) * 100;
            const yPercent = (e.clientY / window.innerHeight) * 100;
            
            // Set coordinates directly onto documentElement for responsive CSS styling parameters
            document.documentElement.style.setProperty('--mouse-x', `${xPercent}%`);
            document.documentElement.style.setProperty('--mouse-y', `${yPercent}%`);

            // Add dynamic mild reaction vector offsets to floating dust fields
            const dustParticles = document.querySelectorAll(".dust");
            dustParticles.forEach((dust, idx) => {
                const shiftFactor = (idx % 3 + 1) * 4;
                const offsetX = (e.clientX - window.innerWidth / 2) / shiftFactor;
                dust.style.transform = `translateX(${offsetX}px)`;
            });
        });
    };

    // --- 2. Dynamic Cinematic Dust Generation ---
    const generateDustParticles = () => {
        const container = document.getElementById("dustContainer");
        if (!container) return;
        
        const particleCount = 25;
        for (let i = 0; i < particleCount; i++) {
            const dust = document.createElement("div");
            dust.classList.add("dust");
            
            dust.style.left = `${Math.random() * 100}%`;
            dust.style.width = `${Math.random() * 3 + 2}px`;
            dust.style.height = dust.style.width;
            
            dust.style.animationDuration = `${Math.random() * 12 + 8}s`;
            dust.style.animationDelay = `${Math.random() * 10}s`;
            
            container.appendChild(dust);
        }
    };

    // --- 3. Advanced Premium Scroll Reveal Animation Engine ---
    const setupScrollReveal = () => {
        const revealElements = document.querySelectorAll(".reveal");
        
        const revealOnScroll = () => {
            const triggerBottom = window.innerHeight * 0.88;
            
            revealElements.forEach(el => {
                const boxTop = el.getBoundingClientRect().top;
                if (boxTop < triggerBottom) {
                    el.classList.add("active");
                }
            });
        };

        window.addEventListener("scroll", revealOnScroll);
        revealOnScroll();
    };

    // --- 4. Interactive Theme Track Spectrum Equalizer Link ---
  // --- 4. Interactive Theme Track Spectrum Equalizer & Playlist System ---
    const setupAudioSpectrum = () => {
        const audio = document.getElementById("campaignAudio");
        const spectrum = document.getElementById("waveSpectrum");

        if (audio) {
            // Set volume to medium (50%)
            audio.volume = 0.25;

            // Define the specific playlist tracks
            const playlist = ["music1.mp3", "music2.mp3"];
            let currentTrackIndex = 0;

            // Initialize the audio source to the first track
            audio.src = playlist[currentTrackIndex];

            // Handle playlist progression and continuous looping
            audio.addEventListener("ended", () => {
                // Move to the next track, loop back to 0 if at the end of the array
                currentTrackIndex = (currentTrackIndex + 1) % playlist.length;
                audio.src = playlist[currentTrackIndex];
                
                // Play the next track automatically
                audio.play().catch(error => {
                    console.log("Browser autoplay policy requires user interaction first.", error);
                });
            });

            // Handle visual spectrum equalizer toggling
            if (spectrum) {
                audio.addEventListener("play", () => {
                    spectrum.classList.add("playing");
                });
                audio.addEventListener("pause", () => {
                    spectrum.classList.remove("playing");
                });
            }
        }
    };

    // --- 5. Vertical Marquee Seamless Loop Cloner Layout System ---
    const setupStoryMarqueeCloning = () => {
        const track = document.getElementById("marqueeTrack");
        const windowEl = document.getElementById("marqueeWindow");

        if (track && windowEl) {
            const clone = track.cloneNode(true);
            clone.removeAttribute("id");
            clone.classList.remove("animation-scroller");
            track.parentNode.appendChild(clone);

            windowEl.addEventListener("mouseenter", () => {
                track.style.animationPlayState = "paused";
            });
            windowEl.addEventListener("mouseleave", () => {
                track.style.animationPlayState = "running";
            });
        }
    };

    // --- 6. Feedback Station Interaction and Email Pipeline System ---
    const setupFeedbackMetrics = () => {
        const form = document.getElementById("feedbackForm");
        const stars = document.querySelectorAll(".star-rating span");
        const ratingInput = document.getElementById("fbRating");
        const toast = document.getElementById("toastNotification");

        if (stars.length > 0 && ratingInput) {
            stars.forEach(star => {
                star.addEventListener("click", function() {
                    const ratingValue = this.getAttribute("data-rating");
                    ratingInput.value = ratingValue;
                    
                    stars.forEach(s => s.classList.remove("selected"));
                    this.classList.add("selected");
                    let prev = this.nextElementSibling;
                    while (prev) {
                        prev.classList.add("selected");
                        prev = prev.nextElementSibling;
                    }
                });
            });
        }

        if (form) {
            form.addEventListener("submit", (e) => {
                e.preventDefault();
                
                const name = document.getElementById("fbName").value;
                const email = document.getElementById("fbEmail").value;
                const profession = document.getElementById("fbProfession").value;
                const ratingValue = ratingInput.value || "Not Evaluated";
                const text = document.getElementById("fbText").value;

                const emailSubject = encodeURIComponent(`Exhibition Feedback Entry from ${name}`);
                const emailBody = encodeURIComponent(
                    `[BECOMING POSTER EXHIBITION FEEDBACK LOG]\n\n` +
                    `Name: ${name}\n` +
                    `Email Address: ${email}\n` +
                    `Profession: ${profession}\n` +
                    `Evaluation Metric: ${ratingValue}/5 Stars\n\n` +
                    `Transmission Remarks:\n${text}\n\n` +
                    `----------------------------------------\n` +
                    `Submitted via Site Plan Code: Build-People-v1.0`
                );

                window.location.href = `mailto:rknexus77@gmail.com?subject=${emailSubject}&body=${emailBody}`;

                if(toast) {
                    toast.classList.remove("hidden");
                    setTimeout(() => {
                        toast.classList.add("hidden");
                    }, 4000);
                }

                form.reset();
                stars.forEach(s => s.classList.remove("selected"));
                ratingInput.value = "";
            });
        }
    };

    // Initialize all pipelines completely
    setupInteractiveBackground();
    generateDustParticles();
    setupScrollReveal();
    setupAudioSpectrum();
    setupStoryMarqueeCloning();
    setupFeedbackMetrics();
});