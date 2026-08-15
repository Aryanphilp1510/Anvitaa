/* =====================================================
   ANVITAA — SCRIPT.JS
   Floating Hearts + Tap Hearts + Looping Music
===================================================== */


/* =====================================================
   MUSIC
===================================================== */

const music = document.getElementById("backgroundMusic");


function startMusic() {

    if (!music) {
        console.log("Audio element not found.");
        return;
    }

    music.loop = true;

    music.play()
        .then(() => {
            console.log("Music playing ❤️");
        })
        .catch((error) => {
            console.log("Music waiting for user interaction:", error);
        });
}


/*
   Start music after the first user interaction.
   Browsers normally block automatic audio.
*/

document.addEventListener(
    "click",
    function startMusicOnClick() {

        if (
            music &&
            music.paused
        ) {
            startMusic();
        }

    },
    { once: true }
);


/* =====================================================
   FLOATING HEART BACKGROUND
===================================================== */

function createFloatingHearts() {

    const container =
        document.querySelector(".hearts");

    if (!container) return;


    setInterval(() => {

        const heart =
            document.createElement("div");


        heart.className =
            "heart";


        const heartSymbols = [
            "♡",
            "♥",
            "♡",
            "❤",
            "✦"
        ];


        heart.textContent =
            heartSymbols[
                Math.floor(
                    Math.random() *
                    heartSymbols.length
                )
            ];


        /*
           Random horizontal position
        */

        heart.style.left =
            Math.random() * 100 + "%";


        /*
           Small elegant size
        */

        heart.style.fontSize =
            (14 + Math.random() * 22) +
            "px";


        /*
           Different floating speeds
        */

        heart.style.animationDuration =
            (8 + Math.random() * 7) +
            "s";


        /*
           Slight random delay
        */

        heart.style.animationDelay =
            Math.random() * 2 +
            "s";


        container.appendChild(
            heart
        );


        /*
           Remove old hearts
        */

        setTimeout(() => {

            heart.remove();

        }, 17000);


    }, 1200);

}


/* =====================================================
   HEART BURST ON CLICK / TAP
===================================================== */

document.addEventListener(
    "click",
    function(event) {

        const container =
            document.querySelector(".hearts");

        if (!container) return;


        const symbols = [
            "♥",
            "♡",
            "❤",
            "💕",
            "✦"
        ];


        /*
           Create 5 little hearts
        */

        for (
            let i = 0;
            i < 5;
            i++
        ) {

            const heart =
                document.createElement(
                    "div"
                );


            heart.className =
                "tap-heart";


            heart.textContent =
                symbols[
                    Math.floor(
                        Math.random() *
                        symbols.length
                    )
                ];


            /*
               Start exactly
               where user clicked
            */

            heart.style.left =
                event.clientX + "px";


            heart.style.top =
                event.clientY + "px";


            /*
               Random movement
            */

            heart.style.setProperty(
                "--x",
                (
                    Math.random() *
                    120 -
                    60
                ) + "px"
            );


            heart.style.setProperty(
                "--y",
                (
                    Math.random() *
                    -120 -
                    40
                ) + "px"
            );


            heart.style.fontSize =
                (
                    14 +
                    Math.random() * 16
                ) + "px";


            container.appendChild(
                heart
            );


            /*
               Remove after animation
            */

            setTimeout(() => {

                heart.remove();

            }, 1200);

        }

    }
);


/* =====================================================
   FINAL SURPRISE HEARTS
===================================================== */

function createHearts() {

    const surprise =
        document.getElementById(
            "surprise"
        );


    if (surprise) {

        surprise.innerHTML =
            "You are, and always will be, someone very special to me. ❤️";

    }


    const container =
        document.querySelector(
            ".hearts"
        );


    if (!container) return;


    for (
        let i = 0;
        i < 25;
        i++
    ) {

        setTimeout(() => {

            const heart =
                document.createElement(
                    "div"
                );


            heart.className =
                "tap-heart";


            heart.textContent =
                "♥";


            heart.style.left =
                Math.random() * 100 +
                "%";


            heart.style.top =
                "80%";


            heart.style.setProperty(
                "--x",
                (
                    Math.random() *
                    200 -
                    100
                ) + "px"
            );


            heart.style.setProperty(
                "--y",
                (
                    Math.random() *
                    -300 -
                    100
                ) + "px"
            );


            container.appendChild(
                heart
            );


            setTimeout(() => {

                heart.remove();

            }, 1500);


        }, i * 80);

    }

}


/* =====================================================
   LETTER
===================================================== */

function openLetter() {

    const envelope =
        document.querySelector(
            ".envelope"
        );


    const letter =
        document.getElementById(
            "letterContent"
        );


    if (!envelope || !letter) return;


    envelope.classList.toggle(
        "open"
    );


    letter.classList.toggle(
        "open"
    );

}


/* =====================================================
   PHOTO VIEWER
===================================================== */

function openPhoto(imageSource) {

    const viewer =
        document.getElementById(
            "photoViewer"
        );


    const largePhoto =
        document.getElementById(
            "largePhoto"
        );


    if (!viewer || !largePhoto) return;


    largePhoto.src =
        imageSource;


    viewer.classList.add(
        "active"
    );

}


function closePhoto() {

    const viewer =
        document.getElementById(
            "photoViewer"
        );


    if (!viewer) return;


    viewer.classList.remove(
        "active"
    );

}


/* =====================================================
   CLOSE PHOTO WITH ESCAPE
===================================================== */

document.addEventListener(
    "keydown",
    function(event) {

        if (
            event.key ===
            "Escape"
        ) {

            closePhoto();

        }

    }
);


/* =====================================================
   NAVIGATION EFFECT
===================================================== */

window.addEventListener(
    "scroll",
    function() {

        const nav =
            document.querySelector(
                ".top-nav"
            );


        if (!nav) return;


        if (
            window.scrollY > 80
        ) {

            nav.style.background =
                "rgba(20,38,61,.94)";

            nav.style.backdropFilter =
                "blur(15px)";

        } else {

            nav.style.background =
                "linear-gradient(rgba(10,20,34,.45), transparent)";

            nav.style.backdropFilter =
                "none";

        }

    }
);


/* =====================================================
   START FLOATING HEARTS
===================================================== */

document.addEventListener(
    "DOMContentLoaded",
    function() {

        createFloatingHearts();

    }
);