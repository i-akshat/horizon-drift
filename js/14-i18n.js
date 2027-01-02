// Accessible English controls help card.
(() => {
  const rows = [
    ['W A S D / ↑↓←→', 'Drive'],
    ['Space', 'Drift'],
    ['C', 'Camera'],
    ['Z (hold)', 'Look back'],
    ['Shift', 'Boost'],
    ['V', 'Rain'],
    ['K', 'Ghost lap'],
    ['O', 'Photo mode'],
    ['R', 'Reset car'],
    ['P', 'Pause'],
    ['M', 'Mute'],
    ['H', 'Hide this card']
  ];
  document.documentElement.lang = 'en';
  const h = document.getElementById('help');
  if (!h) return;
  h.dir = 'ltr';
  h.innerHTML =
    rows.map(([k, label]) => `<div class="key-row"><kbd>${k}</kbd><span>${label}</span></div>`).join('') +
    '<div>B TV cameras · G town · T time jump · J timelapse · U HUD<br>F wet road · X reflections<br>Drag to look · scroll to zoom</div>';
})();
