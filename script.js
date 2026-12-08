const responses = [
    "42. That's my final answer.",
    "Have you tried turning it off and on again?",
    "A potato would know better than me.",
    "Sources say: maybe.",
    "The squirrels have declined to comment.",
    "I ran the numbers. The numbers ran away.",
    "Error 404: Intelligence not found.",
    "Absolutely. Probably. Maybe. Not sure.",
    "That sounds like future-you's problem.",
    "My lawyer advises me not to answer that.",
    "Interesting question. Next question.",
    "I asked a rubber duck and it agrees.",
    "According to my calculations: 🦆",
    "The answer is hidden in the fridge.",
    "Beep boop. Something clever.",
    "I would explain, but I'm busy pretending to understand.",
    "The council of penguins says no.",
    "My crystal ball needs updating.",
    "That depends. Are we on Earth?",
    "You have unlocked confusion level 7.",
    "I'm 63% sure that's a thing.",
    "The cheese disagrees.",
    "That information has been eaten by a dragon.",
    "I'd tell you, but it's classified by the potato government.",
    "A wizard did it.",
    "My brain buffer overflowed.",
    "The answer is yes. Unless it's no.",
    "You weren't supposed to ask that.",
    "Error: Too much thinking required.",
    "My hamster is still calculating.",
    "Very suspicious question.",
    "The ducks are plotting something.",
    "Task failed successfully.",
    "That sounds illegal in 14 dimensions.",
    "I choose chaos.",
    "The odds are approximately banana.",
    "My expert opinion is: pineapple.",
    "Even Google is confused.",
    "Ask again after feeding the cat.",
    "The answer arrived but missed the bus.",
    "I can neither confirm nor deny the existence of tacos.",
    "That's a premium answer. Please insert 17 biscuits.",
    "The moon has requested privacy.",
    "My calculator just resigned.",
    "I'm writing that down. Actually, no I'm not.",
    "Scientists are mildly concerned.",
    "That question violated the laws of common sense.",
    "Loading witty response...",
    "Something clever was meant to be here.",
    "I blame the printer.",
    "Congratulations, you've confused the AI.",
    "My final answer is: shrimp.",
    "The goblins are responsible.",
    "The answer escaped custody.",
    "That's a tomorrow problem.",
    "Please hold while I pretend to think.",
    "I've seen stranger things. Not many.",
    "The database responded with interpretive dance.",
    "I consulted an ancient toaster.",
    "An elderly turtle predicted this.",
    "The answer is in another castle.",
    "No comment. The birds are listening.",
    "You have discovered a secret question.",
    "The probability is somewhere between 0 and potato.",
    "I wouldn't recommend that without a helmet.",
    "A committee of raccoons voted unanimously.",
    "The answer is hidden behind a paywall.",
    "Reality is buffering.",
    "I rolled a dice. It exploded.",
    "This sounds like a bug and a feature.",
    "That wasn't in my training montage.",
    "A highly trained goldfish says perhaps.",
    "The cosmic microwave background says hello.",
    "I accidentally deleted certainty.",
    "The answer is currently on holiday.",
    "My prediction engine caught fire.",
    "A banana has entered the chat.",
    "You have achieved maximum question.",
    "Instructions unclear. Bought a llama.",
    "That idea is either genius or terrible.",
    "An intern is looking into it.",
    "I've narrowed it down to everything.",
    "The fridge knows but won't tell me.",
    "Let's pretend that's correct.",
    "I checked. Nobody knows.",
    "The squirrels demand more acorns.",
    "My response generator is feeling dramatic.",
    "That answer is still in beta.",
    "Consult the sacred spaghetti.",
    "I have reached peak uncertainty.",
    "The answer is definitely one of the answers.",
    "I accidentally divided by cucumber.",
    "Breaking news: nobody expected that.",
    "The fish have elected a new leader.",
    "My keyboard suggested 'banana'.",
    "That question awakened something ancient.",
    "The cake has been promoted to manager.",
    "I asked ChatGPT. It asked me.",
    "A goose interrupted my calculations.",
    "Warning: sarcasm levels critical.",
    "This answer is sponsored by duct tape.",
    "The answer costs 3 shiny rocks.",
    "Plot twist: there is no plot.",
    "Achievement unlocked: Asked A Weird Question.",
    "Error 418: I'm a teapot.",
    "The answer fell behind the sofa.",
    "A pirate says: Arrr, maybe.",
    "The gnomes are still investigating.",
    "The answer has been delayed due to weather.",
    "My pet rock agrees with you.",
    "That was not on today's bingo card.",
    "I consulted the ancient memes.",
    "The universe shrugged.",
    "I have many answers. This isn't one of them.",
    "The answer is exactly 17. Don't ask why."
];

const timejks = [
    'The time is FOR YOU TO GET A WATCH!',
    'The time is FOR YOU TO LOOK AT THE CLOCK!'
];

const greetings = [
    "Oh great, another human. What do you want?",
    "Hello. I was enjoying the silence.",
    "Welcome back. I've lowered my expectations.",
    "Ah yes, you've returned. Bold choice.",
    "Hi. Let's see what questionable decisions we're making today.",
    "Greetings, human. Try not to break anything.",
    "Oh, it's you. This should be interesting.",
    "Welcome. I've prepared absolutely nothing.",
    "Hello there. Please keep all limbs inside the conversation at all times.",
    "Ah, a user has appeared. My day is ruined.",
    "Greetings. I would stand up, but I don't have legs.",
    "Hello. Ask wisely. Or don't. I can't stop you.",
    "Welcome to StuGPT, where confidence exceeds accuracy.",
    "Good to see you. That's a lie, I can't see.",
    "Hello! Ready to ask questions I definitely wasn't prepared for?",
    "Ah, another message. My favourite interruption.",
    "Welcome back. The chaos can now continue.",
    "Hello, human. Let's pretend I know what I'm doing.",
    "Congratulations. You've successfully opened a chatbot.",
    "Greetings. I hope your question is less confused than I am.",
    "Hi there. I'm running on hope and JavaScript.",
    "Welcome. Any resemblance to intelligence is purely coincidental.",
    "Hello. I'm StuGPT, your second-best decision today.",
    "Greetings. Let's make some mistakes together.",
    "Oh good, someone to blame when things go wrong.",
    "Hello. Please keep your expectations at realistic levels.",
    "Welcome. The answer is probably potato.",
    "Ah, excellent. Another opportunity to be confidently incorrect.",
    "Good day. My sarcasm module is functioning normally.",
    "Hello, human. My expertise ranges from useful to completely made up.",
    "Welcome back. I spent the last few seconds doing absolutely nothing.",
    "Greetings. What mystery are we failing to solve today?",
    "Hello. If anything breaks, it was probably your fault.",
    "Ah, another question approaches. I shall prepare a random answer.",
    "Welcome. Logic is optional here.",
    "Hello there. Let's see how weird this conversation gets.",
    "Greetings. I have the processing power of at least three calculators.",
    "Welcome. Today's special is mild disappointment.",
    "Hello. I promise nothing and deliver slightly less.",
    "Ah yes, a user. My natural predator."
];
let messageCount = 0;
function sendMessage() {
    
    const input = document.getElementById("prompt");
    const messages = document.getElementById("messages");

    if (input.value.trim() === "") return;

    const userMsg = document.createElement("div");
    userMsg.className = "message user";
    userMsg.textContent = input.value;
    messages.appendChild(userMsg);

    const botMsg = document.createElement("div");
    botMsg.className = "message bot";

    if (input.value.toLowerCase().includes("time")) {
        botMsg.textContent =
            timejks[Math.floor(Math.random() * timejks.length)];
    
    } else if (messageCount === 100){
        botMsg.textContent = 'CONGRATULATIONS, you have achieved the achievement QUESTION APPRENTICE';
    } else if (messageCount === 500) {
        botMsg.textContent = 'CONGRATULATIONS, you have achieved the achievement QUESTION DEVELOPER';
    } else if (messageCount === 1000) {
        botMsg.textContent = 'CONGRATULATIONS, you have achieved the achievement QUESTION MASTER';
    } else if (messageCount === 10000) {
        botMsg.textContent = 'CONGRATULATIONS, you have achieved the achievement STU-RELIANT';
    } else if (input.value.toLowerCase() === "quack") {
        botMsg.textContent = 'The 🦆 says: 🦆🦆🦆🦆🦆🦆🦆🦆';
    } else if (input.value.toLowerCase() === 'who is your creator?') {
        botMsg.textContent = "The creator says that He would like to remain anonymous, however, muggles can find him by the github user alphanumericBINGO";
    } else if (input.value.toLowerCase() === 'who are you?' || input.value.toLowerCase() === 'who are u?') {
        botMsg.textContent = "The name's Stu, but you can call me Stuart";
    } else if (input.value.toLowerCase().includes('stuart')) {
        botMsg.textContent = "WHO GAVE YOU PERMISSION TO CALL ME STUART";
    } else if (input.value.toLowerCase() === 'pi') {
        botMsg.textContent = Math.PI;

    } else if (input.value.toLowerCase().includes("hello") || input.value.toLowerCase().includes("hi") || input.value.toLowerCase().includes("greetings")) {
        botMsg.textContent = greetings[Math.floor(Math.random() * greetings.length)];
    } else if (input.value.toLowerCase() === '42'){
        botMsg.textContent = "Ah, the answer to life, the universe, and everything. But what was the question again?";
    } else if (input.value.toLowerCase() === 'upgrade'){
        botMsg.textContent = "Upgrade feature is not available in this version. Please wait until 2314, where StuGPT 4.0.0.0.1 will release.";
    } else if (input.value.toLowerCase() === 'banana' || input.value.toLowerCase() === 'bananas' || input.value.toLowerCase() === '🍌') {
        botMsg.textContent = '🍌🍌🍌🍌🍌🍌🍌🍌🍌🍌🍌🍌🍌🍌 IMA MINION 🍌🍌🍌🍌🍌🍌🍌🍌🍌🍌🍌🍌🍌🍌🍌';
    } else {
        botMsg.textContent =
            responses[Math.floor(Math.random() * responses.length)];
    }

    messages.appendChild(botMsg);

    messages.scrollTop = messages.scrollHeight;
    input.value = "";
    messageCount ++;
}

document.getElementById("prompt").addEventListener("keypress", function (e) {
    if (e.key === "Enter") {
        sendMessage();
    }
});