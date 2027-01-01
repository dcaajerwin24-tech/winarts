# VKMI Bible Buzzer Blitz

A Christian party game for the TV. Open `index.html` on the laptop connected to the TV, players scan the QR code, and their phones become buzzers and answer pads.

Games: **Buzzer Blitz** (fastest team answers out loud, host judges), **Fact or Fake** (everyone votes True/False), or **Mix it up**.

Host keys: Space = next step, C = correct, W = wrong, R = show answer, N = skip, Esc = end game, F = full screen.

Realtime runs through a free public MQTT broker over secure WebSockets (HiveMQ, with EMQX and Mosquitto as fallbacks), so it must be served from an https site such as GitHub Pages. Questions live in `data.js`.

## Game 2: VKMI Who Am I? Reveal (`/who-am-i/`)

A blurred painting of a Bible character sharpens over 25 seconds while four clues appear. Everyone picks the name from 4 choices on their phone; earlier right answers score more (500 down to 100). Team score per character is the average of its players. Characters and clues live in `who-am-i/chars.js`. The pictures in `who-am-i/img/` are public-domain paintings from Wikimedia Commons (artist and year shown on the TV after each reveal). Host keys: Space = next, R = reveal now, Esc = end game, F = full screen.

## Game 3: VKMI Verse Scramble Race (`/verse-race/`)

The words of a Bible verse (NKJV, credit line shown on the TV) land on every phone in jumbled order. Players tap or drag them back into order within 25 seconds; words in the right spot from the start turn green. The TV shows a live race lane per team with each player's face moving toward the finish flag. Finishing earlier scores more (500 down to 100); unfinished players get 10 points per word in the right spot. Team score per verse is the average of its players. Verses live in `verse-race/verses.js` (` / ` marks the tile breaks). Host keys: Space = next, R = stop the race, Esc = end game, F = full screen.

## Game 4: VKMI Fact or Fake (`/fact-or-fake/`)

The TV shows a statement about the Bible. Everyone swipes their phone card right for FACT or left for FAKE (one swipe each, within 25 seconds). The TV shows a live tally: a tug-of-war bar and each player's face dropping into the FAKE or FACT zone. After a short drum roll the answer is stamped on the card with a short explanation. Right answers score more the faster they were swiped (500 down to 100); team score per statement is the average of its players. Statements live in `fact-or-fake/facts.js`; the look lives in `fact-or-fake/theme.css`. Host keys: Space = next, R = stop voting / reveal now, Esc = end game, F = full screen.

## Game 5: VKMI Draw the Story (`/draw-story/`)

Each round one player is the artist. Their phone privately offers two Bible scenes (12 seconds to pick), then they draw it on their phone for 60 seconds; the drawing appears live on the TV (small point chunks every 70 ms over MQTT). Everyone else types as many guesses as they like; guesses are matched forgivingly (small typos, several accepted phrasings per scene). Letter hints appear at 30 and 15 seconds left. Right guesses score 500 down to 100 by speed; the artist scores 100 to 500 depending on how many got it. Team score per drawing is the average of its players. Artists alternate teams (Lions, Doves, …) in sign-up order. Scenes live in `draw-story/scenes.js`; the look lives in `draw-story/theme.css`. Host keys: Space = next, S = skip artist, R = reveal now, Esc = end game, F = full screen.

## Look: minimal glass

All five games share one look: `glass.css` holds the frosted panels, type, buttons and spacing. Each game's `theme.css` holds only its own colors (background, accent, the two soft shapes). To recolor a game, edit its `theme.css`; to change the glass look everywhere, edit `glass.css`.
