let messageCount = localStorage.getItem("messageCount");

if (messageCount === null) {
    messageCount = 0;
} else {
    messageCount = Number(messageCount);
}

let rickrollCount = localStorage.getItem("rickrolls");

if (rickrollCount === null) {
    rickrollCount = 0;
} else {
    rickrollCount = Number(rickrollCount);
}

let rareResponses = localStorage.getItem("rareResponses");

if (rareResponses === null) {
    rareResponses = 0;
} else {
    rareResponses = Number(rareResponses);
}

let ultraResponses = localStorage.getItem("ultraResponses");

if (ultraResponses === null) {
    ultraResponses = 0;
} else {
    ultraResponses = Number(ultraResponses);
}

let duckCount = localStorage.getItem("duckCount");

if (duckCount === null) {
    duckCount = 0;
} else {
    duckCount = Number(duckCount);
}

let potatoCount = localStorage.getItem("potatoCount");

if (potatoCount === null) {
    potatoCount = 0;
} else {
    potatoCount = Number(potatoCount);
}



document.getElementById('rickroll').textContent = rickrollCount;
document.getElementById('messageCount').textContent = messageCount;
document.getElementById('rareResponse').textContent = rareResponses;
document.getElementById('ultraResponse').textContent = ultraResponses;
document.getElementById('duckCount').textContent = duckCount;
document.getElementById('potatoCount').textContent = potatoCount;
