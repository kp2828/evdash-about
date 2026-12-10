const roster = [
  { slot: 'QB', mine: 'Theo Mercer', theirs: 'Riley Voss', myPoints: [2268, 2268, 2268, 2764], oppPoints: [2202, 2202, 2202, 2842] },
  { slot: 'WR', mine: 'Malik Rowan', theirs: 'Sam Ridge', myPoints: [1400, 2140, 2140, 2620], oppPoints: [1740, 1740, 1740, 2200] },
  { slot: 'RB', mine: 'Ellis Shaw', theirs: 'Devon Mills', myPoints: [2920, 2920, 2920, 2920], oppPoints: [1800, 1800, 2580, 2890] },
  { slot: 'WR', mine: 'Jordan Vale', theirs: 'Casey Wynn', myPoints: [1280, 1280, 1280, 1280], oppPoints: [1700, 1700, 1700, 1700], injured: true },
  { slot: 'FLEX', mine: 'Cameron Holt', theirs: 'Remy Cole', myPoints: [2600, 2600, 2600, 3100], oppPoints: [2300, 2300, 2300, 2300] },
];

const clips = {
  rowan: { phase: 1, title: 'Rowan takes it 14 yards for six', info: 'Red Basin at Northport · Q4 6:24 · Simulated play', label: 'Simulated highlight of Malik Rowan’s receiving touchdown' },
  mills: { phase: 2, title: 'Mills runs 18 yards for the score', info: 'Bay City at Lake County · Q4 2:12 · Simulated play', label: 'Simulated highlight of Devon Mills’s rushing touchdown' },
};

const phases = [
  { time: '4:16', featured: 'Q4 · 6:52', other: 'Q4 · 9:11', red: 17, lake: 24, title: 'Before the scoring plays', detail: 'Compare the lineups and watch the two games that can move the matchup.', delta: '' },
  { time: '4:18', featured: 'Q4 · 6:24', other: 'Q4 · 9:11', red: 24, lake: 24, title: 'Malik Rowan · 14-yard receiving TD', detail: '6.00 touchdown + 1.40 receiving yards', delta: '+7.40', clip: 'rowan', row: 1 },
  { time: '4:29', featured: 'Q4 · 2:03', other: 'Q4 · 2:12', red: 24, lake: 31, title: 'Devon Mills · 18-yard rushing TD', detail: '6.00 touchdown + 1.80 rushing yards', delta: '+7.80', clip: 'mills', row: 2 },
  { time: '4:53', featured: 'Final', other: 'Final', red: 24, lake: 31, title: 'Harbor wins the Week 7 matchup', detail: 'Mercer, Rowan, and Holt add late points. Harbor finishes second in the standings.', delta: 'W' },
];

const boardNotes = {
  auto: 'Auto gives the stories and scores more room and leaves Fantasy as a compact companion card.',
  gameday: 'Game Day brings the active matchup forward with the scores and related clips.',
  lineup: 'Kickoff opens a saved pregame lineup check alongside the live board.',
  standings: 'Standings shows the week’s result in league context. The day’s scores and clips remain in view.',
};

const byId = id => document.getElementById(id);
const put = (id, text) => { byId(id).textContent = text; };
const points = cents => (cents / 100).toFixed(2);
const press = (selector, key, value) => {
  document.querySelectorAll(selector).forEach(button => {
    button.setAttribute('aria-pressed', String(button.dataset[key] === String(value)));
  });
};

let selectedClip = 'rowan';
let currentPhase = 1;
let gamePhase = 1;

function displayClip(key) {
  if (selectedClip === key) return;
  selectedClip = key;
  const clip = clips[key];
  const video = byId('play-video');
  video.pause();
  video.poster = `highlights/${key}.webp`;
  video.src = `highlights/${key}.mp4`;
  video.setAttribute('aria-label', clip.label);
  video.load();
  put('clip-title', clip.title);
  put('clip-info', clip.info);
  press('[data-clip]', 'clip', key);
}

function renderLineups(phase) {
  const tbody = byId('lineups');
  const rows = roster.map((player, i) => {
    const tr = document.createElement('tr');
    if (i === phases[phase].row) tr.className = 'active-row';
    const slot = document.createElement('th');
    slot.scope = 'row';
    slot.textContent = player.slot;
    tr.append(slot);
    for (const value of [player.mine, points(player.myPoints[phase]), player.theirs, points(player.oppPoints[phase])]) {
      const td = document.createElement('td');
      td.textContent = value;
      if (player.injured && value === player.mine && phase !== 3) {
        const flag = document.createElement('span');
        flag.className = 'tag injury';
        flag.textContent = 'Q';
        flag.title = 'Questionable to return';
        flag.setAttribute('aria-label', 'Questionable to return');
        td.append(' ', flag);
      }
      tr.append(td);
    }
    return tr;
  });
  tbody.replaceChildren(...rows);
}

function showPhase(index) {
  currentPhase = index;
  const phase = phases[index];
  const mine = roster.reduce((sum, row) => sum + row.myPoints[index], 0);
  const theirs = roster.reduce((sum, row) => sum + row.oppPoints[index], 0);
  const final = index === 3;
  put('my-score', points(mine));
  put('opp-score', points(theirs));
  put('my-left', final ? 'Final' : '2 playing');
  put('opp-left', final ? 'Final' : '3 playing');
  put('match-margin', final ? `Harbor wins by ${points(mine - theirs)}` : `Harbor leads by ${points(mine - theirs)}`);
  put('receipt-title', phase.title);
  put('receipt-detail', phase.detail);
  put('receipt-delta', phase.delta);
  byId('receipt-delta').className = index === 2 ? 'opponent-ink' : 'positive';
  const time = byId('mock-time');
  const period = document.createElement('span');
  period.textContent = ' PM';
  time.replaceChildren(phase.time, period);
  put('featured-clock', phase.featured);
  put('second-clock', phase.other);
  put('red-score', phase.red);
  put('lake-score', phase.lake);
  byId('red-game').classList.toggle('active-game', index !== 2);
  byId('lake-game').classList.toggle('active-game', index === 2);
  put('score-window', final ? 'Final scores' : 'In progress');
  byId('score-window').classList.toggle('final', final);
  press('[data-phase]', 'phase', index);
  renderLineups(index);
  if (phase.clip) displayClip(phase.clip);
}

function showBoard(key) {
  const grid = document.querySelector('.mock-grid');
  const previous = grid.dataset.mode;
  if (key === 'standings' && previous !== 'standings') {
    gamePhase = currentPhase;
    showPhase(3);
  } else if (previous === 'standings' && key !== 'standings') {
    showPhase(gamePhase);
  }
  grid.dataset.mode = key;
  byId('matchup').hidden = key === 'standings' || key === 'lineup';
  byId('kickoff').hidden = key !== 'lineup';
  byId('standings').hidden = key !== 'standings';
  press('.dash-modes [data-board]', 'board', key);
  put('board-note', boardNotes[key]);
}

document.querySelectorAll('[data-board]').forEach(button => {
  button.addEventListener('click', () => {
    showBoard(button.dataset.board);
    if (!button.closest('.dash-modes')) {
      document.querySelector(`.dash-modes [data-board="${button.dataset.board}"]`).focus();
    }
  });
});
document.querySelectorAll('[data-phase]').forEach(button => {
  button.addEventListener('click', () => showPhase(Number(button.dataset.phase)));
});
document.querySelectorAll('[data-clip]').forEach(button => {
  button.addEventListener('click', () => {
    showBoard('gameday');
    showPhase(clips[button.dataset.clip].phase);
  });
});
document.querySelectorAll('[data-game-clip]').forEach(button => {
  button.addEventListener('click', () => {
    const key = button.dataset.gameClip;
    showBoard('gameday');
    showPhase(clips[key].phase);
    document.querySelector(`.clip-list [data-clip="${key}"]`).focus();
  });
});
byId('open-injury').addEventListener('click', () => {
  const report = byId('vale-report');
  report.open = true;
  report.querySelector('summary').focus();
});
document.querySelectorAll('[data-example]').forEach(button => {
  button.addEventListener('click', () => {
    const index = Number(button.dataset.example);
    showBoard('gameday');
    showPhase(index);
    if (index === 3) showBoard('standings');
    document.querySelector(`.dash-modes [data-board="${index === 3 ? 'standings' : 'gameday'}"]`).focus();
    byId('dashboard').scrollIntoView();
  });
});

showPhase(1);
