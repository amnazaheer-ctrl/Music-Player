const songs = [
  { title: "Song 1", category: "Pop", src: "songs/song1.mp3" },
  { title: "Song 2", category: "Rock", src: "songs/song2.mp3" },
  { title: "Song 3", category: "Jazz", src: "songs/song3.mp3" }
];

let currentIndex = 0;

const audio = document.getElementById("audio");
const playlist = document.getElementById("playlist");

// Load playlist
function loadPlaylist(list) {
  playlist.innerHTML = "";

  list.forEach((song, index) => {
    const li = document.createElement("li");
    li.textContent = `${song.title} (${song.category})`;

    li.onclick = () => {
      playSong(index);
    };

    playlist.appendChild(li);
  });
}

// Play song
function playSong(index) {
  currentIndex = index;
  audio.src = songs[index].src;
  audio.play();
}

// Play / Pause
function togglePlay() {
  if (audio.paused) {
    audio.play();
  } else {
    audio.pause();
  }
}

// Next song
function nextSong() {
  currentIndex = (currentIndex + 1) % songs.length;
  playSong(currentIndex);
}

// Previous song
function prevSong() {
  currentIndex = (currentIndex - 1 + songs.length) % songs.length;
  playSong(currentIndex);
}

// Volume control
document.getElementById("volume").addEventListener("input", function (e) {
  audio.volume = e.target.value;
});

// Search functionality
document.getElementById("search").addEventListener("input", function (e) {
  const query = e.target.value.toLowerCase();

  const filtered = songs.filter(song =>
    song.title.toLowerCase().includes(query) ||
    song.category.toLowerCase().includes(query)
  );

  loadPlaylist(filtered);
});

// Initialize
loadPlaylist(songs);
playSong(0);