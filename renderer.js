const pet = document.getElementById("pet");
const chatPanel = document.getElementById("chat-panel");
const btnThinking = document.getElementById("btn-thinking");
const btnMusic = document.getElementById("btn-music");
const btnCry = document.getElementById("btn-cry");
const btnDance = document.getElementById("btn-dance");
const btnClose = document.getElementById("btn-close");

const idleFrames = [
  "assets/mascot/idle/idle1.png",
  "assets/mascot/idle/idle2.png",
  "assets/mascot/idle/idle3.png",
  "assets/mascot/idle/idle4.png"
];

const blinkFrames = [
  "assets/mascot/blink/blink1.png",
  "assets/mascot/blink/blink2.png",
  "assets/mascot/blink/blink3.png",
  "assets/mascot/blink/blink4.png",
  "assets/mascot/blink/blink5.png"
];

const reactFrames = [
  "assets/mascot/react/react1.png",
  "assets/mascot/react/react2.png",
  "assets/mascot/react/react3.png",
  "assets/mascot/react/react4.png",
  "assets/mascot/react/react5.png",
  "assets/mascot/react/react6.png"
];

const thinkingFrames = [
  "assets/mascot/thinking/thinking1.png",
  "assets/mascot/thinking/thinking2.png",
  "assets/mascot/thinking/thinking3.png",
  "assets/mascot/thinking/thinking4.png"
];

const musicFrames = [
  "assets/mascot/music/music1.png",
  "assets/mascot/music/music2.png",
  "assets/mascot/music/music3.png",
  "assets/mascot/music/music4.png",
  "assets/mascot/music/music5.png"
];

const cryFrames = [
  "assets/mascot/cry/cry1.png",
  "assets/mascot/cry/cry2.png",
  "assets/mascot/cry/cry3.png",
  "assets/mascot/cry/cry4.png"
];

const danceFrames = [
  "assets/mascot/dance/dance1.png",
  "assets/mascot/dance/dance2.png"
];

let currentState = "";
let currentFrame = 0;
let animationInterval = null;
let stateTimeout = null;
let selectedMode = null;

function clearAnimationInterval() {
  if (animationInterval) {
    clearInterval(animationInterval);
    animationInterval = null;
  }
}

function clearStateTimeout() {
  if (stateTimeout) {
    clearTimeout(stateTimeout);
    stateTimeout = null;
  }
}

function clearAllTimers() {
  clearAnimationInterval();
  clearStateTimeout();
}

function playLoop(frames, speed = 250) {
  if (!frames || frames.length === 0) return;

  clearAnimationInterval();
  currentFrame = 0;
  pet.src = frames[currentFrame];

  animationInterval = setInterval(() => {
    currentFrame = (currentFrame + 1) % frames.length;
    pet.src = frames[currentFrame];
  }, speed);
}

function isChatOpen() {
  return !chatPanel.classList.contains("hidden");
}

function showChat() {
  chatPanel.classList.remove("hidden");
  updateMenuButtons();
}

function hideChat() {
  chatPanel.classList.add("hidden");
}

function updateMenuButtons() {
  btnThinking.disabled = selectedMode === "thinking";
  btnMusic.disabled = selectedMode === "music";
  btnCry.disabled = selectedMode === "cry";
  btnDance.disabled = selectedMode === "dance";
}

function setBlinkState() {
  clearAllTimers();
  currentState = "blink";
  playLoop(blinkFrames, 220);

  stateTimeout = setTimeout(() => {
    setIdleState();
  }, 4000);
}

function setIdleState() {
  clearAllTimers();
  currentState = "idle";
  playLoop(idleFrames, 250);
}

function setReactState(duration = null) {
  clearAllTimers();
  currentState = "react";
  playLoop(reactFrames, 180);

  if (duration) {
    stateTimeout = setTimeout(() => {
      setIdleState();
    }, duration);
  }
}

function setThinkingState() {
  clearAllTimers();
  currentState = "thinking";
  selectedMode = "thinking";
  playLoop(thinkingFrames, 450);
  updateMenuButtons();
}

function setMusicState() {
  clearAllTimers();
  currentState = "music";
  selectedMode = "music";
  playLoop(musicFrames, 450);
  updateMenuButtons();
}

function setCryState() {
  clearAllTimers();
  currentState = "cry";
  selectedMode = "cry";
  playLoop(cryFrames, 450);
  updateMenuButtons();
}

function setDanceState() {
  clearAllTimers();
  currentState = "dance";
  selectedMode = "dance";
  playLoop(danceFrames, 220);
  updateMenuButtons();
}

function clearSelectedModeAndReturn() {
  selectedMode = null;
  updateMenuButtons();
  hideChat();
  setReactState(15000);
}

// Hover: si está idle, sin modo activo y chat cerrado
pet.addEventListener("mouseenter", () => {
  console.log("hover detectado", currentState, selectedMode, isChatOpen());

  if (currentState === "idle" && selectedMode === null && !isChatOpen()) {
    setReactState(15000);
  }
});

// Click en mascota: abrir/cerrar menú
pet.addEventListener("click", (event) => {
  event.stopPropagation();

  if (isChatOpen()) {
    hideChat();

    if (selectedMode === null && currentState !== "react") {
      setIdleState();
    }
  } else {
    showChat();

    if (selectedMode === null) {
      setReactState();
    }
  }
});

// Botones del chat
btnThinking.addEventListener("click", (event) => {
  event.stopPropagation();
  if (selectedMode === "thinking") return;
  setThinkingState();
});

btnMusic.addEventListener("click", (event) => {
  event.stopPropagation();
  if (selectedMode === "music") return;
  setMusicState();
});

btnCry.addEventListener("click", (event) => {
  event.stopPropagation();
  if (selectedMode === "cry") return;
  setCryState();
});

btnDance.addEventListener("click", (event) => {
  event.stopPropagation();
  if (selectedMode === "dance") return;
  setDanceState();
});

btnClose.addEventListener("click", (event) => {
  event.stopPropagation();
  clearSelectedModeAndReturn();
});


chatPanel.addEventListener("mousedown", (event) => {
  event.stopPropagation();
});


document.addEventListener("mousedown", (event) => {
  const clickedInsideChat = chatPanel.contains(event.target);
  const clickedPet = pet.contains(event.target);

  if (!clickedInsideChat && !clickedPet && isChatOpen()) {
    hideChat();
  }
});


setBlinkState();