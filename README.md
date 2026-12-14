# VKMI Bible Buzzer Blitz

A Christian party game for the TV. Open `index.html` on the laptop connected to the TV, players scan the QR code, and their phones become buzzers and answer pads.

Games: **Buzzer Blitz** (fastest team answers out loud, host judges), **Fact or Fake** (everyone votes True/False), or **Mix it up**.

Host keys: Space = next step, C = correct, W = wrong, R = show answer, N = skip, Esc = end game, F = full screen.

Realtime runs through a free public MQTT broker over secure WebSockets (HiveMQ, with EMQX and Mosquitto as fallbacks), so it must be served from an https site such as GitHub Pages. Questions live in `data.js`.

## Game 2: VKMI Who Am I? Reveal (`/who-am-i/`)

A blurred cartoon of a Bible character sharpens over 25 seconds while four clues appear. Everyone picks the name from 4 choices on their phone; earlier right answers score more (500 down to 100). Team score per character is the average of its players. Characters, clues and the original SVG art live in `who-am-i/chars.js`. Host keys: Space = next, R = reveal now, Esc = end game, F = full screen.
