const scene = document.getElementById('scene');
const card = document.getElementById('card');

function play() {
  scene.classList.remove('play');
  void scene.offsetWidth; // forces a reflow so the animation restarts
  scene.classList.add('play');
}

document.getElementById('replay').addEventListener('click', play);

// Start only once the picture is ready, so it never pops in halfway
card.decode().catch(() => {}).then(() => setTimeout(play, 300));
