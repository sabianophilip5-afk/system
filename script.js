function showSurprise() {
    document.getElementById("surprise").innerHTML =
        "🎈 You are amazing! Enjoy your special day! 🎈";

    createBalloons();
    createConfetti();
    showCake();
    showGallery();
    showEnvelope();
}

function createBalloons() {
    for (let i = 0; i < 10; i++) {
        let balloon = document.createElement("div");
        balloon.className = "balloon";
        balloon.style.left = Math.random() * 100 + "vw";
        balloon.style.backgroundColor =
            ["red","blue","yellow","green","purple"][Math.floor(Math.random()*5)];
        balloon.style.animationDuration = (4 + Math.random() * 3) + "s";
        document.body.appendChild(balloon);
    }
}

function createConfetti() {
    for (let i = 0; i < 50; i++) {
        let confetti = document.createElement("div");
        confetti.className = "confetti";
        confetti.style.left = Math.random() * 100 + "vw";
        confetti.style.backgroundColor =
            ["red","blue","yellow","green","purple","orange"][Math.floor(Math.random()*6)];
        confetti.style.animationDuration = (2 + Math.random() * 2) + "s";
        document.body.appendChild(confetti);
    }
}

function showCake() {
    const cakeHTML = `
        <div class="cake">
            <div class="layer top"></div>
            <div class="layer middle"></div>
            <div class="layer bottom"></div>
            <div class="candle" onclick="blowCandle()">
                <div class="flame" id="flame"></div>

            </div>
        </div>
    `;
    document.getElementById("cakeContainer").innerHTML = cakeHTML;
    
}

function blowCandle() {
    const flame = document.getElementById("flame");
    if (flame) {
        flame.style.display = "none";
        document.getElementById("wishMessage").innerHTML =
            "✨ Make a wish... Happy Birthday! ✨";

        // Play music
        const song = document.getElementById("birthdaySong");
        song.play();
    }
}
function showGallery() {
    const galleryHTML = `
        <div class="gallery">
            <img src="m1.jpg"alt="Memory 1"/>
            <img src="m6.jpg" alt="Memory 6"/>
            <img src="m3.jpg" alt="Memory 3"/>
            <img src="m4.jpg" alt="Memory 4"/>
            <img src="m5.jpg" alt="Memory 6"/>
            <img src="m2.jpg" alt="Memory 2"/>
         </div>
    `;
    document.getElementById("galleryContainer").innerHTML = galleryHTML;
}
function showEnvelope() {
    const envelopeHTML = `
        <div class="envelope-wrapper">
            <div class="envelope" onclick="openEnvelope(this)">
                <div class="flap"></div>
                <div class="letter">
              
                💌 Happy Birthday Angel!!<br><br>
                Stay happy and keep smiling always.<br>
                I hope your day is filled with happiness, laughter, and everything you love.<br>
                You deserve all the good things life has to offer.<br>
                May this year bring you success, good health, and unforgettable memories.
                </div>
                     
        </div>
    `;
    document.getElementById("envelopeContainer").innerHTML = envelopeHTML;
}
function createHearts(envelope) {
    for (let i = 0; i < 12; i++) {
        let heart = document.createElement("div");
        heart.className = "heart";

        heart.style.left = Math.random() * 180 + "px";
        heart.style.top = Math.random() * 120 + "px";
        heart.style.animationDuration = (1.5 + Math.random()) + "s";

        envelope.appendChild(heart);

        // remove after animation
        setTimeout(() => {
            heart.remove();
        }, 3000);
    }
}

function openEnvelope(el) {
    el.classList.toggle("open");

    if (el.classList.contains("open")) {
        createHearts(el);
    }
}