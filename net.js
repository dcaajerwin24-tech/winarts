// Realtime link between the TV and the phones, over a free public MQTT broker (secure WebSocket).
// The TV publishes the whole game state (retained, so late joiners get it at once);
// phones publish small messages (join, buzz, vote, heartbeat) that only the TV listens to.
(function () {
  const BROKERS = [
    "wss://broker.hivemq.com:8884/mqtt",
    "wss://broker.emqx.io:8084/mqtt",
    "wss://test.mosquitto.org:8081/mqtt",
  ];
  const NS = window.BB_NS || "biblebuzz/v1/"; // each game sets its own channel
  const params = new URLSearchParams(location.search);

  function brokerFromUrl() {
    const custom = params.get("broker");
    if (custom) return custom;
    const b = parseInt(params.get("b"), 10);
    return BROKERS[Number.isInteger(b) && BROKERS[b] ? b : 0];
  }

  function open(url, { subs, onMessage, onStatus, timeout }) {
    return new Promise((resolve) => {
      let settled = false;
      const c = mqtt.connect(url, {
        clientId: "bb_" + Math.random().toString(36).slice(2, 12),
        clean: true,
        keepalive: 20,
        connectTimeout: timeout || 8000,
        reconnectPeriod: 1500,
        protocolVersion: 4,
      });
      const done = (val) => { if (!settled) { settled = true; resolve(val); } };
      const t = setTimeout(() => { if (!c.connected) { try { c.end(true); } catch (e) {} done(null); } }, (timeout || 8000) + 500);
      c.on("connect", () => {
        clearTimeout(t);
        c.subscribe(subs, { qos: 1 });
        onStatus && onStatus("online");
        done(c);
      });
      c.on("reconnect", () => onStatus && onStatus("reconnecting"));
      c.on("offline", () => onStatus && onStatus("offline"));
      c.on("close", () => onStatus && onStatus("offline"));
      c.on("error", () => {});
      c.on("message", (topic, buf) => {
        let m;
        try { m = JSON.parse(buf.toString()); } catch (e) { return; }
        if (m && typeof m === "object") onMessage(topic, m);
      });
    });
  }

  window.BBNet = {
    BROKERS,
    params,
    topicState: (room) => NS + room + "/state",
    topicPlayers: (room) => NS + room + "/p",
    topicPhoto: (room, pid) => NS + room + "/photo/" + pid,
    brokerFromUrl,
    // Host: try brokers in order until one answers. Returns {client, url, index}.
    async hostConnect(room, handlers) {
      const custom = params.get("broker");
      const list = custom ? [custom] : BROKERS;
      for (let i = 0; i < list.length; i++) {
        handlers.onStatus && handlers.onStatus("connecting", list[i]);
        const c = await open(list[i], { subs: [NS + room + "/p", NS + room + "/photo/+"], ...handlers, timeout: 7000 });
        if (c) return { client: c, url: list[i], index: custom ? -1 : i };
      }
      return null;
    },
    async playerConnect(room, handlers) {
      return open(brokerFromUrl(), { subs: [NS + room + "/state"], ...handlers, timeout: 10000 });
    },
  };
})();
