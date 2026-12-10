const controls = document.querySelector('.replay-controls');
const previous = document.querySelector('#previous');
const next = document.querySelector('#next');
const score = document.querySelector('#foxes-score');
const playTitle = document.querySelector('#play-title');
const detail = document.querySelector('#play-detail');

function setPlay(applied) {
  score.textContent = applied ? '112.08' : '104.68';
  playTitle.textContent = applied ? 'Malik Rowan · 14-yard touchdown' : 'Before the play';
  detail.textContent = applied
    ? '+7.40 points (6.00 TD + 1.40 yards). Harbor now leads by 14.66.'
    : 'Harbor leads by 7.26 with the fourth quarter in progress.';
  previous.setAttribute('aria-pressed', String(!applied));
  next.setAttribute('aria-pressed', String(applied));
}

previous.addEventListener('click', () => setPlay(false));
next.addEventListener('click', () => setPlay(true));
controls.hidden = false;
