const socket = io();

/* ---------------- PLAYER INFO ---------------- */

const formatTime = (seconds) => {
  if (!seconds) {
    return "0:00";
  }

  const mins = Math.floor(seconds / 60);

  const secs = Math.floor(seconds % 60);

  return `${mins}:${secs < 10 ? "0" + secs : secs}`;
};

const seekBar = document.getElementById("seekBar");

const queueList = document.getElementById("queueList");

const currentTime = document.getElementById("currentTime");

const duration = document.getElementById("duration");

const artwork = document.getElementById("artwork");

const songTitle = document.getElementById("songTitle");

const songArtist = document.getElementById("songArtist");

const volumeBar = document.getElementById("volumeBar");

/* ---------------- BUTTONS ---------------- */

const playBtn = document.getElementById("playBtn");

const pauseBtn = document.getElementById("pauseBtn");

const nextBtn = document.getElementById("nextBtn");

const previousBtn = document.getElementById("previousBtn");

/* ---------------- BUTTON EVENTS ---------------- */

playBtn.addEventListener("click", () => {
  socket.emit("play");
});

pauseBtn.addEventListener("click", () => {
  socket.emit("pause");
});

nextBtn.addEventListener("click", () => {
  socket.emit("next");
});

previousBtn.addEventListener("click", () => {
  socket.emit("previous");
});

volumeBar.addEventListener("input", () => {
  socket.emit("volume", Number(volumeBar.value));
});

socket.on("queue-data", (data) => {
  queueList.innerHTML = "";

  data.queue.forEach((song, index) => {
    const item = document.createElement("div");

    item.className = "queue-item";

    if (index === data.currentIndex) {
      item.classList.add("active");
    }

    item.innerHTML = `
      <div class="queue-title">
        ${song.title}
      </div>

      <div class="queue-artist">
        ${song.artist}
      </div>
    `;

    item.addEventListener("click", () => {
      socket.emit("play-index", index);
    });

    queueList.appendChild(item);
  });
});

/* ---------------- PLAYER DATA ---------------- */

socket.on("player-data", (data) => {
  // console.log("PLAYER DATA : ", data);

  songTitle.innerText = data.title || "No Song Playing";

  songArtist.innerText = data.artist || "Unknown Artist";

  artwork.src = data.artwork || "";

  currentTime.innerText = formatTime(data.position);

  duration.innerText = formatTime(data.duration);

  seekBar.max = data.duration || 1;

  seekBar.value = data.position || 0;
});

let isSeeking = false;

/* ---------------- SEEK START ---------------- */

seekBar.addEventListener("input", () => {
  isSeeking = true;

  currentTime.innerText = formatTime(seekBar.value);
});

/* ---------------- SEEK END ---------------- */

seekBar.addEventListener("change", () => {
  // console.log("SEEK TO : ", seekBar.value);

  socket.emit("seek", Number(seekBar.value));

  setTimeout(() => {
    isSeeking = false;
  }, 300);
});
