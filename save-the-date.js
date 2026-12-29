const scene = document.getElementById('scene');
const card = document.getElementById('card');

const MARGIN = 16; // space left on each side of the card at the end, in px

// Work out how much the scene can grow on this screen
function fit() {
  const w = scene.offsetWidth; // unaffected by the scaling itself
  const { clientWidth, clientHeight } = document.documentElement;
  const byWidth = (clientWidth - 2 * MARGIN) / (w * 0.66 * 1.1); // card's final width
  const byHeight = (clientHeight / 2 - 28) / (w * 0.6);          // keeps the link on screen
  scene.style.setProperty('--zoom', Math.max(1, Math.min(byWidth, byHeight)));
}
window.addEventListener('resize', fit);

function play() {
  fit();
  scene.classList.remove('play');
  void scene.offsetWidth; // forces a reflow so the animation restarts
  scene.classList.add('play');
}

document.getElementById('replay').addEventListener('click', play);

// Start only once the picture is ready, so it never pops in halfway
card.decode().catch(() => {}).then(() => setTimeout(play, 300));
