const boards = {
  'auto-morning': {
    alt: 'Auto board in the morning with large weather and schedule cards, headlines, upcoming games, and markets',
    caption: 'Morning starts with the weather and schedule. News, upcoming games, and the market brief fit below.',
  },
  'auto-live': {
    alt: 'Auto board at game time with a featured game, scoreboard, news, weather, and a smaller fantasy card',
    caption: 'During live games, Auto gives the featured game and scoreboard more space. Fantasy appears as a small companion card beside news and weather.',
  },
  sports: {
    alt: 'Sports board with a featured game, scoreboard, highlights, availability, and upcoming games',
    caption: 'Sports keeps scores, the game in focus, highlights, and injury reports together across the whole slate.',
  },
  daily: {
    alt: 'Daily board with weather, upcoming events, local and national headlines, and market changes',
    caption: 'Daily puts the forecast, schedule, headlines, and markets in view throughout the day.',
  },
};

const boardControls = document.querySelector('#board-controls');
const boardImage = document.querySelector('#board-image');
const boardLink = document.querySelector('#board-image-link');
const boardCaption = document.querySelector('#board-caption');

boardControls.addEventListener('change', ({ target }) => {
  const board = boards[target.value];
  const path = `media/${target.value}.webp`;
  boardImage.src = path;
  boardImage.alt = board.alt;
  boardLink.href = path;
  boardCaption.textContent = board.caption;
});
boardControls.hidden = false;
