// render the track with turtle and hare emojis
//start race with a button click
//trigger the move of the turtle and hare every second
//move the turtle randomly every sec
//move the hare randomly every sec
//fix position if they go beyond the race track
//render the track again with the new positions
//when the animals reach the end of the track, show result

const startBtn = document.getElementById("startBtn");
const messageEl = document.getElementById("message");
const trackEl = document.getElementById("track");

const TRACK_LENGTH = 70;

let tortoisePosition = 1;
let harePosition = 1;
let raceIntervalId = null;

startBtn.addEventListener("click", startRace);
//start race with a button click

function startRace() {
    tortoisePosition = 1;
    harePosition = 1;

    messageEl.textContent =
        "BANGGGGG!!!! ANDDDD THEY'RE OFFFF!!!!! YAHAHHHHOOOOOO";

    startBtn.disabled = true;

    //avoid double races
    if (raceIntervalId !== null) {
        clearInterval(raceIntervalId);
    }
    //run a race step every one second
    raceIntervalId = setInterval(raceStep, 1000);
}

function raceStep() {
    moveTortoise(); //move the turtle randomly every sec
    moveHare(); //move the hare randomly
    clampPositions(); //fix position if they go beyond the race track
    renderTrack(); //render the track again with the new positions

    //check finish
    if (tortoisePosition >= TRACK_LENGTH || harePosition >= TRACK_LENGTH) {
        clearInterval(raceIntervalId);
        raceIntervalId = null;
        startBtn.disabled = false;
        showResult();
    }
}

function moveTortoise() {
    //random integer 1-10
    let roll = Math.floor(Math.random() * 10) + 1;

    if (roll >= 1 && roll <= 5) {
        //1-5 fast plod
        tortoisePosition += 4;
    } else if (roll >= 6 && roll <= 7) {
        //6-7 slip
        tortoisePosition -= 5;
    } else
        //8-10 slow plod
        tortoisePosition += 1;
}

function moveHare() {
    let roll = Math.floor(Math.random() * 10) + 1;

    if (roll >= 1 && roll <= 5) {
        harePosition += 3;
    } else if (roll >= 8 && roll <= 4) {
        harePosition -= 3;
    } else harePosition += 1;
}

function clampPositions() {
    //fit the position within the track
    const MIN_POSITION = 1;
    const MAX_POSITION = TRACK_LENGTH;

    tortoisePosition = Math.min(
        MAX_POSITION,
        Math.max(MIN_POSITION, tortoisePosition),
    );

    harePosition = Math.min(MAX_POSITION, Math.max(MIN_POSITION, harePosition));
}

//render the track with tortoise and hare emojis

function renderTrack() {
    trackEl.innerHTML = "";

    for (let i = 1; i <= TRACK_LENGTH; i++) {
        const cell = document.createElement("div");
        cell.classList.add("cell");

        const isTortoiseHere = tortoisePosition === i;
        const isHareHere = harePosition === i;

        if (isTortoiseHere && isHareHere) {
            cell.textContent = "💥";
            cell.classList.add("both");
        } else if (isTortoiseHere) {
            cell.textContent = "🐢";
            cell.classList.add("tortoise");
        } else if (isHareHere) {
            cell.textContent = "🐇";
            cell.classList.add("hare");
        }
        trackEl.appendChild(cell);
    }
}

function showResult() {
    if (tortoisePosition >= TRACK_LENGTH && harePosition >= TRACK_LENGTH) {
        messageEl.textContent = "damn its a tie...";
    } else if (tortoisePosition >= TRACK_LENGTH) {
        messageEl.textContent = "AYEEEE TORTOISE WINS OMG??";
    } else if (harePosition) {
        messageEl.textContent = "CLOCK ITTTTT HAREEEEE";
    } else {
        messageEl.textContent = "race ended.";
    }
}

renderTrack();
