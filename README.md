# VKMI Bible Buzzer Blitz

A Christian party game for the TV. Open `index.html` on the laptop connected to the TV, players scan the QR code, and their phones become buzzers and answer pads.

Games: **Buzzer Blitz** (fastest team answers out loud, host judges), **Fact or Fake** (everyone votes True/False), or **Mix it up**.

Host keys: Space = next step, C = correct, W = wrong, R = show answer, N = skip, Esc = end game, F = full screen.

Realtime runs through a free public MQTT broker over secure WebSockets (HiveMQ, with EMQX and Mosquitto as fallbacks), so it must be served from an https site such as GitHub Pages. Questions live in `data.js`.
