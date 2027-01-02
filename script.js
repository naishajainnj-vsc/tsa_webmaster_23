// ==============================
// CAROUSEL
// ==============================

const cards = document.querySelectorAll(".carousel-card");
const dots = document.querySelectorAll(".carousel-dot");

const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");

let currentIndex = 1;

function updateCarousel() {

    cards.forEach((card, index) => {

        card.classList.remove("active", "left", "right");

        if (index === currentIndex) {

            card.classList.add("active");

        } else if (index === (currentIndex - 1 + cards.length) % cards.length) {

            card.classList.add("left");

        } else {

            card.classList.add("right");

        }

    });

    dots.forEach((dot, index) => {

        dot.classList.toggle("active", index === currentIndex);

    });

}

// NEXT BUTTON

if (nextBtn) {
    nextBtn.addEventListener("click", () => {

        currentIndex = (currentIndex + 1) % cards.length;

        updateCarousel();

    });
}

// PREVIOUS BUTTON

if (prevBtn) {
    prevBtn.addEventListener("click", () => {

        currentIndex = (currentIndex - 1 + cards.length) % cards.length;

        updateCarousel();

    });
}

// DOT NAVIGATION

dots.forEach((dot, index) => {

    dot.addEventListener("click", () => {

        currentIndex = index;

        updateCarousel();

    });

});

// INITIALIZE CAROUSEL

if (cards.length > 0) {
    updateCarousel();
}


// ==============================
// ETHICS FLIP CARDS
// ==============================

document.querySelectorAll(".flip-card").forEach(card => {

    card.addEventListener("click", () => {

        card.classList.toggle("flipped");

    });

});
// RADIAL DIAGRAM CLICK REVEAL

document.querySelectorAll(".diagram-node").forEach(node => {

    node.addEventListener("click", () => {
        node.classList.toggle("active");
    });

});
