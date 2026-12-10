# EVDash

EVDash is a personal dashboard in development for news, weather, markets, and live sports. Its Auto board lets cards change size and position as the day develops. Yahoo Fantasy is a planned read-only card alongside the scores, highlights, and other sports coverage.

[Explore the boards](https://kp2828.github.io/evdash-about/#boards) · [Player Wire and highlights](https://kp2828.github.io/evdash-about/#wire) · [Yahoo Fantasy integration](https://kp2828.github.io/evdash-about/#yahoo)

[![EVDash Auto board at game time showing a featured game, a scoreboard, news, weather, and a smaller fantasy card](docs/media/auto-live.webp)](https://kp2828.github.io/evdash-about/#boards)

The concept screens and videos use generated data.

## Boards

| Board | What it shows | Preview |
| --- | --- | --- |
| **Auto** | Weather and the schedule lead in the morning. Live games and breaking stories grow into that space as the day develops. | [Morning](docs/media/auto-morning.webp) · [Live games](docs/media/auto-live.webp) |
| **Sports** | Scoreboard, a featured game, highlights, injury updates, and upcoming games. | [Sports board](docs/media/sports.webp) |
| **Daily** | Weather, schedule, headlines, and markets. | [Daily board](docs/media/daily.webp) |

## Fantasy card in focus

| View | What the concept shows | Preview |
| --- | --- | --- |
| **Kickoff Desk** | See who starts soon, what needs attention, and where a player’s status could affect the lineup. | [Full screenshot](docs/media/kickoff.webp) |
| **Live Board** | Follow the current matchup, see who’s still to play, and connect a football play to its fantasy scoring impact. | [Full screenshot](docs/media/live.webp) |
| **Week Review** | Compare weekly totals and understand which lineup slots made the difference. | [Full screenshot](docs/media/review.webp) |

The generated Week 7 example follows the Harbor Foxes and Summit Owls. A 14-yard touchdown moves the Foxes from **104.68 to 112.08** in standard receiving scoring. The replay walks through the **+7.40** point change, from football play to matchup impact.

## Player Wire

The planned wire combines broader scores and headlines with items about players and teams you follow. The fictional examples show a touchdown clip linked to a matchup event, a warmup injury update linked to a starting lineup slot, and a wider league story linked to a player card. Live reporting and original highlight playback would depend on available sources.

## Watch the concepts

| [Product walkthrough](https://kp2828.github.io/evdash-about/#tour) | [One play, 7.40 points](https://kp2828.github.io/evdash-about/media/replay.mp4) |
| :--- | :--- |
| [![Kickoff Desk preview](docs/media/kickoff.webp)](https://kp2828.github.io/evdash-about/#tour) | [![Scoring video preview](docs/media/replay-poster.webp)](https://kp2828.github.io/evdash-about/media/replay.mp4) |

See the [video gallery](https://kp2828.github.io/evdash-about/#tour) for both videos and the text walkthrough.

## What I’d build with Yahoo Fantasy

I plan to authorize EVDash with my Yahoo account and show weekly matchups, points, lineups, and players still to play in a small card. For a lineup change, league management, or a full player or team page, the card would send me to Yahoo. Later ideas include scoring history, pregame lineup checks, and links between a score change and the relevant football play where data is available.

Yahoo league data would stay in my private local dashboard. The public showcase uses fictional teams, players, and scores. It includes no real league data and the proposed API use requires no write access.

[Open Yahoo Fantasy Football](https://football.fantasysports.yahoo.com/) · [Development roadmap](https://kp2828.github.io/evdash-about/#roadmap) · [Project contact on GitHub](https://github.com/kp2828)
