const scene = document.getElementById('scene');
const card = document.getElementById('card');

const MARGIN = 16; // space left on each side of the card at the end, in px
const TOP = 24;    // space above the card at the end, in px

// Work out how much the scene can grow on this screen
function fit() {
  const w = scene.offsetWidth; // unaffected by the scaling itself
  const { clientWidth, clientHeight } = document.documentElement;
  const byWidth = (clientWidth - 2 * MARGIN) / (w * 0.66 * 1.1); // card's final width
  const byHeight = (clientHeight - TOP - 96) / (w * 1.11);       // leaves room for link and button
  const zoom = Math.max(1, Math.min(byWidth, byHeight));
  const cardTop = clientHeight / 2 - w * 0.508 * zoom; // where the card would end if centred
  scene.style.setProperty('--zoom', zoom);
  scene.style.setProperty('--shift', Math.min(0, TOP - cardTop) + 'px');
}
window.addEventListener('resize', fit);

function play() {
  fit();
  scene.classList.remove('play');
  void scene.offsetWidth; // forces a reflow so the animation restarts
  scene.classList.add('play');
}

document.getElementById('replay').addEventListener('click', play);
document.getElementById('open').addEventListener('click', play);

// Prepare the layout without opening the envelope automatically.
card.decode().catch(() => {}).then(fit);
