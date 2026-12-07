const romanticMessages = {
    msg1: {
        title: "رسالة اعتراف لا تُنسى",
        text: "في أول دقيقة من يوم 1 يناير 2026، لم أكن أعترف لكِ بحبي فقط يا أيوته، بل كنت أعلن بداية أجمل فصل في عمري كله. من تلك الدقيقة وأنتِ نبض قلبي الأول والأخير."
    },
    msg2: {
        title: "لماذا أنتِ بنتي الأولى؟",
        text: "لأنكِ تجمعين بين رقة الحبيبة وبراءة الطفلة التي أخاف عليها من نسمة الهواء.. أنتِ دلوعتي وبنتي الأولى يا أيوته، وضحكتكِ هي سر سعادتي في هذه الدنيا."
    },
    msg3: {
        title: "قصيدة غزل لعيون أيوته",
        text: "سبحان من صاغ الجمال بعينكِ .. وجعلتُ قلبي في هواكِ أسيرا .. يا أجمل الأسماء يا أيوته .. أنتِ الصباح إذا أتى منيرا."
    },
    msg4: {
        title: "وعد علوش الأبدي لكِ",
        text: "أعدكِ أن أبقى السند والأمان لكِ في كل خطوة، حتى أراكِ دكتورةً يشار إليها بالبنان، ونبني معاً شركتنا وبيتنا الذي يجمعنا مع وتين ومفيد بإذن الله."
    },
    msg5: {
        title: "كلمة من قلب علوش",
        text: "أحبكِ بحجم السماء وأكثر، وكلما سمعت صوتكِ أو تذكرت تفاصيلكِ الصغيرة أبتسم وكأنني ملكت الدنيا وما فيها."
    }
};

const shortSurpriseMessages = [
    "أيوته.. وجودكِ لحاله يغنيني عن كل الدنيا ❤️",
    "أحبكِ اليوم أكثر من أمس، وبكرا أكثر من اليوم ✨",
    "يا بنتي الأولى ويا أحلى قدر كتبني لكِ 💖",
    "لو كان للحب عنوان، فاسمه أيوته في قلب علوش 🌸",
    "ابتسامتكِ هي أجمل شيفرة برمجية تسعد قلبي 😊"
];

let lastShortIndex = -1;
let totalGalleryPhotos = 50;
let activePhotoIndex = 1;

document.addEventListener("DOMContentLoaded", function () {
    createFloatingHearts();
    loadAloshGallery(totalGalleryPhotos);
    setupLightboxControls();
    startLoveTimer();
    updateBirthdayCountdowns();

    setInterval(function () {
        startLoveTimer();
        updateBirthdayCountdowns();
    }, 1000);

    const choice1 = document.getElementById("choice1");
    const choice2 = document.getElementById("choice2");
    const toggleAudioBtn = document.getElementById("toggleAudioBtn");
    const bgAudio = document.getElementById("bgAudio");
    const heartsSurpriseBtn = document.getElementById("heartsSurpriseBtn");
    const shortSurpriseBtn = document.getElementById("shortSurpriseBtn");

    if (choice1) {
        choice1.addEventListener("click", function () {
            enterSiteWithSong("60-daqiqa.mp3", "60 دقيقة حياة - إهداء أيوته");
        });
    }

    if (choice2) {
        choice2.addEventListener("click", function () {
            enterSiteWithSong("khalini-fi-hodnak.mp3", "خليني في حضنك - إهداء علوش");
        });
    }

    if (toggleAudioBtn && bgAudio) {
        toggleAudioBtn.addEventListener("click", function () {
            if (bgAudio.paused) {
                bgAudio.play().catch(function () {});
                toggleAudioBtn.textContent = "إيقاف مؤقت";
            } else {
                bgAudio.pause();
                toggleAudioBtn.textContent = "تشغيل";
            }
        });
    }

    if (heartsSurpriseBtn) {
        heartsSurpriseBtn.addEventListener("click", function () {
            triggerHeartsBurst();
            const titleEl = document.querySelector("#messageDisplay h3");
            const textEl = document.getElementById("messageText");
            if (titleEl) titleEl.textContent = "مفاجأة القلوب لكِ يا أيوته 💖";
            if (textEl) textEl.textContent = "انظري حولكِ.. كل قلب يرتفع هو نبضة حب من علوش إلى قلبكِ!";
        });
    }

    if (shortSurpriseBtn) {
        shortSurpriseBtn.addEventListener("click", function () {
            let idx = Math.floor(Math.random() * shortSurpriseMessages.length);
            if (idx === lastShortIndex && shortSurpriseMessages.length > 1) {
                idx = (idx + 1) % shortSurpriseMessages.length;
            }
            lastShortIndex = idx;

            const titleEl = document.querySelector("#messageDisplay h3");
            const textEl = document.getElementById("messageText");
            if (titleEl) titleEl.textContent = "رسالة مفاجأة قصيرة ✨";
            if (textEl) textEl.textContent = shortSurpriseMessages[idx];
        });
    }

    const loveButtons = document.querySelectorAll(".love-btn[data-msg]");
    loveButtons.forEach(function (btn) {
        btn.addEventListener("click", function () {
            const key = this.getAttribute("data-msg");
            const data = romanticMessages[key];
            if (data) {
                const titleEl = document.querySelector("#messageDisplay h3");
                const textEl = document.getElementById("messageText");
                if (titleEl) titleEl.textContent = data.title;
                if (textEl) textEl.textContent = data.text;
            }
        });
    });
});

function loadAloshGallery(totalPhotos) {
    const gallery = document.getElementById("aloshGallery");
    if (!gallery) return;

    const fragment = document.createDocumentFragment();

    for (let i = 1; i <= totalPhotos; i++) {
        const item = document.createElement("div");
        item.className = "gallery-item";

        const img = document.createElement("img");
        img.src = `${i}.jpg`;
        img.alt = `صورة علوش ${i}`;
        img.loading = "lazy";

        const label = document.createElement("span");
        label.textContent = `صورة ${i}`;

        item.appendChild(img);
        item.appendChild(label);

        item.addEventListener("click", function () {
            openLightboxPhoto(i);
        });

        fragment.appendChild(item);
    }

    gallery.appendChild(fragment);
}

function openLightboxPhoto(index) {
    activePhotoIndex = index;
    const overlay = document.getElementById("lightboxOverlay");
    const img = document.getElementById("lightboxImg");
    const caption = document.getElementById("lightboxCaption");

    if (!overlay || !img) return;

    img.src = `${activePhotoIndex}.jpg`;
    img.alt = `صورة علوش ${activePhotoIndex}`;
    if (caption) {
        caption.textContent = `صورة ${activePhotoIndex} من ${totalGalleryPhotos}`;
    }

    overlay.classList.remove("hidden");
    overlay.style.display = "flex";
}

function closeLightboxPhoto() {
    const overlay = document.getElementById("lightboxOverlay");
    if (!overlay) return;
    overlay.classList.add("hidden");
    overlay.style.display = "none";
}

function setupLightboxControls() {
    const overlay = document.getElementById("lightboxOverlay");
    const closeBtn = document.getElementById("lightboxCloseBtn");
    const prevBtn = document.getElementById("prevPhotoBtn");
    const nextBtn = document.getElementById("nextPhotoBtn");

    if (closeBtn) {
        closeBtn.addEventListener("click", closeLightboxPhoto);
    }

    if (overlay) {
        overlay.addEventListener("click", function (e) {
            if (e.target === overlay) {
                closeLightboxPhoto();
            }
        });
    }

    if (prevBtn) {
        prevBtn.addEventListener("click", function () {
            const prevIdx = activePhotoIndex > 1 ? activePhotoIndex - 1 : totalGalleryPhotos;
            openLightboxPhoto(prevIdx);
        });
    }

    if (nextBtn) {
        nextBtn.addEventListener("click", function () {
            const nextIdx = activePhotoIndex < totalGalleryPhotos ? activePhotoIndex + 1 : 1;
            openLightboxPhoto(nextIdx);
        });
    }
}

function enterSiteWithSong(songSrc, songLabel) {
    const bgAudio = document.getElementById("bgAudio");
    const introOverlay = document.getElementById("introOverlay");
    const mainWrapper = document.getElementById("mainWrapper");
    const miniPlayer = document.getElementById("miniPlayer");
    const nowPlayingName = document.getElementById("nowPlayingName");
    const toggleAudioBtn = document.getElementById("toggleAudioBtn");

    if (introOverlay) {
        introOverlay.style.display = "none";
        introOverlay.classList.add("hidden");
    }

    if (mainWrapper) {
        mainWrapper.classList.remove("hidden");
        mainWrapper.style.display = "block";
    }

    if (miniPlayer) {
        miniPlayer.classList.remove("hidden");
        miniPlayer.style.display = "flex";
    }

    if (nowPlayingName) {
        nowPlayingName.textContent = songLabel;
    }

    if (bgAudio) {
        bgAudio.src = songSrc;
        bgAudio.load();
        const playPromise = bgAudio.play();
        if (playPromise && typeof playPromise.then === "function") {
            playPromise.then(function () {
                if (toggleAudioBtn) toggleAudioBtn.textContent = "إيقاف مؤقت";
            }).catch(function () {
                if (toggleAudioBtn) toggleAudioBtn.textContent = "تشغيل";
            });
        }
    }
}

function startLoveTimer() {
    const startDate = new Date(2026, 0, 1, 0, 0, 0);
    const now = new Date();

    if (now < startDate) return;

    let years = now.getFullYear() - startDate.getFullYear();
    let months = now.getMonth() - startDate.getMonth();
    let days = now.getDate() - startDate.getDate();
    let hours = now.getHours() - startDate.getHours();
    let minutes = now.getMinutes() - startDate.getMinutes();
    let seconds = now.getSeconds() - startDate.getSeconds();

    if (seconds < 0) {
        seconds += 60;
        minutes--;
    }
    if (minutes < 0) {
        minutes += 60;
        hours--;
    }
    if (hours < 0) {
        hours += 24;
        days--;
    }
    if (days < 0) {
        const prevMonthDays = new Date(now.getFullYear(), now.getMonth(), 0).getDate();
        days += prevMonthDays;
        months--;
    }
    if (months < 0) {
        months += 12;
        years--;
    }

    const yEl = document.getElementById("tYears");
    const mEl = document.getElementById("tMonths");
    const dEl = document.getElementById("tDays");
    const hEl = document.getElementById("tHours");
    const minEl = document.getElementById("tMinutes");
    const sEl = document.getElementById("tSeconds");

    if (yEl) yEl.textContent = years;
    if (mEl) mEl.textContent = months;
    if (dEl) dEl.textContent = days;
    if (hEl) hEl.textContent = hours;
    if (minEl) minEl.textContent = minutes;
    if (sEl) sEl.textContent = seconds;
}

function getDaysUntilNextBirthday(monthIndex, dayOfMonth) {
    const now = new Date();
    const todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    let nextBday = new Date(now.getFullYear(), monthIndex, dayOfMonth);

    if (nextBday < todayStart) {
        nextBday = new Date(now.getFullYear() + 1, monthIndex, dayOfMonth);
    }

    const diffMs = nextBday - todayStart;
    return Math.ceil(diffMs / (1000 * 60 * 60 * 24));
}

function updateBirthdayCountdowns() {
    const ayotaEl = document.getElementById("ayotaBdayDays");
    const aloshEl = document.getElementById("aloshBdayDays");

    if (ayotaEl) ayotaEl.textContent = getDaysUntilNextBirthday(0, 17);
    if (aloshEl) aloshEl.textContent = getDaysUntilNextBirthday(8, 1);
}

function triggerHeartsBurst() {
    const burstSymbols = ["💖", "💕", "❤️", "💗", "💓"];
    for (let i = 0; i < 36; i++) {
        const heart = document.createElement("span");
        heart.className = "burst-heart";
        heart.textContent = burstSymbols[i % burstSymbols.length];
        heart.style.left = (Math.random() * 100) + "vw";
        heart.style.fontSize = (20 + Math.random() * 24) + "px";
        const duration = 2.5 + Math.random() * 2.5;
        heart.style.animationDuration = duration + "s";
        heart.style.animationDelay = (Math.random() * 0.6) + "s";

        document.body.appendChild(heart);

        setTimeout(function () {
            heart.remove();
        }, (duration + 0.8) * 1000);
    }
}

function createFloatingHearts() {
    const container = document.getElementById("heartsBg");
    if (!container) return;

    const heartSymbols = ["❤", "♥", "💕"];
    for (let i = 0; i < 24; i++) {
        const span = document.createElement("span");
        span.className = "floating-heart";
        span.textContent = heartSymbols[i % heartSymbols.length];
        span.style.left = (Math.random() * 100) + "%";
        span.style.fontSize = (14 + Math.random() * 20) + "px";
        span.style.animationDuration = (8 + Math.random() * 10) + "s";
        span.style.animationDelay = (Math.random() * 8) + "s";
        container.appendChild(span);
    }
}
