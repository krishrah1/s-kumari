
/* =================================
   SHIKSHA - ROMANTIC NEW YEAR WEBSITE
================================= */

// START SURPRISE
function startSurprise() {

    const welcome = document.getElementById("welcome");
    const journey = document.getElementById("journey");

    welcome.style.display = "none";

    journey.classList.remove("hidden");

    createHearts();
}


// SHOW SPECIAL MESSAGE
function showLetter() {

    alert(
        "Dear Shiksha ❤️\n\n" +
        "Some people make life beautiful " +
        "without even trying.\n\n" +
        "You are one of those special people.\n\n" +
        "May this New Year bring you happiness, " +
        "success and endless smiles.\n\n" +
        "Happy New Year, Shiksha! 💗"
    );

}

function showLetter() {
    document.getElementById("journey").classList.add("hidden");
    document.getElementById("favouritePerson").classList.add("hidden");
    document.getElementById("gallery").classList.remove("hidden");
}


function showFinal() {
    document.getElementById("gallery").classList.add("hidden");
    document.getElementById("finalSurprise").classList.remove("hidden");
}

// CREATE FLOATING HEARTS
function createHearts() {

    const hearts = ["❤️", "💗", "💕", "💖", "💓"];

    for (let i = 0; i < 20; i++) {

        const heart = document.createElement("span");

        heart.innerHTML =
            hearts[Math.floor(Math.random() * hearts.length)];

        heart.style.position = "fixed";
        heart.style.left = Math.random() * 100 + "vw";
        heart.style.bottom = "-30px";
        heart.style.fontSize = (15 + Math.random() * 20) + "px";
        heart.style.pointerEvents = "none";
        heart.style.zIndex = "10";

        document.body.appendChild(heart);

        const duration = 4000 + Math.random() * 4000;

        heart.animate(
            [
                {
                    transform: "translateY(0) rotate(0deg)",
                    opacity: 1
                },
                {
                    transform: "translateY(-110vh) rotate(360deg)",
                    opacity: 0
                }
            ],
            {
                duration: duration,
                easing: "linear"
            }
        );

        setTimeout(() => {
            heart.remove();
        }, duration);

    }

}


// CONTINUOUS HEART ANIMATION
setInterval(() => {

    const journey = document.getElementById("journey");

    if (journey && !journey.classList.contains("hidden")) {
        createHearts();
    }

}, 3000);


function showFinal() {

    document.getElementById("gallery").classList.add("hidden");

    document.getElementById("finalSurprise").classList.remove("hidden");

    createHearts();

}
