const images = [
    "pictures/me.jpeg", "pictures/survivor.png", "pictures/thumbnail.png"
];

const links = ["index.html", "https://r-snow.itch.io/group-project-part-1", "gameProject.html"];

const prompts = ["This is me!",
    "My gameproject from CMPT306",
    "A project currently in development"
];

let current = 0;

let interval = setInterval(changeSlide, 10000);

document.getElementById("next").addEventListener("click", changeSlide);
document.getElementById("prev").addEventListener("click", previousSlide);

function changeSlide() {
    current++;

    if (current >= images.length) {
        current = 0;
    }

    document.getElementById("slide").src = images[current];
    document.getElementById("slideLink").href = links[current];
    document.getElementById("slide").alt = prompts[current];
    resetTimer();
}

function previousSlide() {
    current--;

    if (current < 0) {
        current = images.length - 1;
    }

    document.getElementById("slide").src = images[current];
    document.getElementById("slideLink").href = links[current];
    document.getElementById("slide").alt = prompts[current];
    resetTimer();
}

function resetTimer() {
    clearInterval(interval);
    interval = setInterval(changeSlide, 10000);
}