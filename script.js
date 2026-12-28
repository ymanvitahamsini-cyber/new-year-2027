
// 1. LIVE COUNTDOWN
const newYear = new Date("January 1, 2027 00:00:00").getTime();


// UPDATED COUNTDOWN WITH GRAND CELEBRATION


let celebrationStarted = false;

function updateCountdown() {
    const now = new Date().getTime();
    const difference = newYear - now;

    if (difference <= 0) {

        document.getElementById("countdown").innerHTML =
            "<h2>🎉 HAPPY NEW YEAR 2027! 🎉</h2>";

        if (!celebrationStarted) {
            celebrationStarted = true;
            startGrandCelebration();
        }

        return;
    }

    const days = Math.floor(difference / (1000 * 60 * 60 * 24));
    const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((difference / (1000 * 60)) % 60);
    const seconds = Math.floor((difference / 1000) % 60);

    document.getElementById("days").textContent = days;
    document.getElementById("hours").textContent = hours;
    document.getElementById("minutes").textContent = minutes;
    document.getElementById("seconds").textContent = seconds;
}


updateCountdown();
setInterval(updateCountdown, 1000);


// 2. PERSONALIZED NEW YEAR WISH

let currentWish = "";

function generateWish() {
    const name = document.getElementById("visitorName").value.trim();
    const output = document.getElementById("generatedWish");
    const shareBtn = document.getElementById("shareBtn");

    if (name === "") {
        output.textContent = "Please enter your name first! 😊";
        shareBtn.style.display = "none";
        return;
    }

    currentWish = `🎆 Happy New Year 2027, ${name}! 🎆

May this year bring you happiness, success, love and unforgettable memories!

Wishing you a wonderful 2027! ❤️✨`;

    output.textContent = currentWish;
    shareBtn.style.display = "inline-block";
}

function shareWish() {
    if (!currentWish) return;

    const whatsappURL =
        "https://wa.me/?text=" + encodeURIComponent(currentWish);

    window.open(whatsappURL, "_blank");
}

// 3. MUSIC PLAY / PAUSE
const music = document.getElementById("bgMusic");
const musicBtn = document.getElementById("musicBtn");

musicBtn.addEventListener("click", async () => {
    if (music.paused) {
        try {
            await music.play();
            musicBtn.textContent = "⏸ Pause Music";
        } catch (error) {
            alert("Please add a valid music file in the assets folder!");
        }
    } else {
        music.pause();
        musicBtn.textContent = "🎵 Play Music";
    }
});


// 4. FIREWORKS ANIMATION
const canvas = document.getElementById("fireworks");
const ctx = canvas.getContext("2d");

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}

resizeCanvas();
window.addEventListener("resize", resizeCanvas);

let particles = [];

function createFirework(x, y) {
    const colors = ["#ff0080", "#ffd700", "#00eaff",
                    "#00ff88", "#ff6600", "#ffffff"];

    for (let i = 0; i < 65; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = Math.random() * 5 + 1;

        particles.push({
            x: x,
            y: y,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,
            life: 100,
            color: colors[Math.floor(Math.random() * colors.length)]
        });
    }
}

function animateFireworks() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.035;
        p.life--;

        ctx.globalAlpha = Math.max(0, p.life / 100);
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, 3, 0, Math.PI * 2);
        ctx.fill();
    });

    ctx.globalAlpha = 1;
    particles = particles.filter(p => p.life > 0);

    requestAnimationFrame(animateFireworks);
}

animateFireworks();

// Automatic fireworks
setInterval(() => {
    createFirework(
        Math.random() * canvas.width,
        Math.random() * canvas.height * 0.65
    );
}, 1000);


// 5. CELEBRATE BUTTON
function celebrate() {
    for (let i = 0; i < 5; i++) {
        createFirework(
            Math.random() * canvas.width,
            Math.random() * canvas.height * 0.7
        );
    }
}

// RANDOM NEW YEAR WISHES

const wishes = [
    "May 2027 bring endless happiness and beautiful opportunities! ❤️",
    "Dream big, work hard and make 2027 your year! 🚀",
    "May every day of 2027 bring a reason to smile! 😊",
    "New year, new hopes, new adventures and new achievements! ✨",
    "May your dreams turn into reality this year! 🌟",
    "Wishing you 365 days of positivity and success! 🎉",
    "Leave behind your worries and welcome endless possibilities! 💖",
    "May 2027 be filled with unforgettable memories! 🎆",
    "Believe in yourself. Your best chapter is yet to come! 💫",
    "May this year bring peace, love and prosperity! ❤️"
];

function newWish() {
    const randomIndex = Math.floor(Math.random() * wishes.length);

    document.getElementById("randomWish").textContent =
        wishes[randomIndex];
}

// BACK TO TOP BUTTON

const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll", () => {
    if (window.scrollY > 300) {
        topBtn.style.display = "block";
    } else {
        topBtn.style.display = "none";
    }
});

// SOCIAL MEDIA SHARING

const websiteURL = "https://ymanvitahamsini-cyber.github.io/new-year-2027/";

function shareWebsite(platform) {
    const message = "🎆 Celebrate the New Year 2027 with me! Visit this website: " + websiteURL;

    if (platform === "whatsapp") {
        window.open("https://wa.me/?text=" + encodeURIComponent(message), "_blank");
    }

    else if (platform === "facebook") {
        window.open("https://www.facebook.com/sharer/sharer.php?u=" + encodeURIComponent(websiteURL), "_blank");
    }

    else if (platform === "telegram") {
        window.open("https://t.me/share/url?url=" + encodeURIComponent(websiteURL) + "&text=" + encodeURIComponent("Welcome 2027! 🎉"), "_blank");
    }

    else if (platform === "copy") {
        navigator.clipboard.writeText(websiteURL)
            .then(() => alert("Website link copied! 🎉"))
            .catch(() => alert("Unable to copy. Please copy the website URL manually."));
    }
}

// START GRAND CELEBRATION

function startGrandCelebration() {

    const overlay = document.getElementById("celebrationOverlay");

    overlay.style.display = "flex";

    // Launch multiple fireworks
    for (let i = 0; i < 20; i++) {
        setTimeout(() => {
            createFirework(
                Math.random() * canvas.width,
                Math.random() * canvas.height * 0.7
            );
        }, i * 250);
    }

    // Continuous fireworks during celebration
    const celebrationInterval = setInterval(() => {
        if (overlay.style.display === "none") {
            clearInterval(celebrationInterval);
            return;
        }

        createFirework(
            Math.random() * canvas.width,
            Math.random() * canvas.height * 0.7
        );

    }, 500);
}


// CLOSE CELEBRATION

function closeCelebration() {
    document.getElementById("celebrationOverlay").style.display = "none";
}


