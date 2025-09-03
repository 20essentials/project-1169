document.addEventListener('click', e => {
  if (e.target.matches('svg *') || e.target.matches('svg')) {
    window.open('https://20essentials.github.io/20TracksForEachOne/', '_blank');
  }
});
