const rickrollAudio = new Audio("/static/assets/audio/rickroll.mp3");
rickrollAudio.volume = 1.0;

let rickrolls = localStorage.getItem("rickrolls");

if (rickrolls === null) {
    rickrolls = 0;
} else {
    rickrolls = Number(rickrolls);
}

function rickroll() {
    rickrollAudio.play();
    rickrolls ++;
    localStorage.setItem("rickrolls", rickrolls);
};