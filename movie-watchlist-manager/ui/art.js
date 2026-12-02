// Original poster artwork drawn as SVG, so the project works offline. Interns do NOT edit this.
(function () {
  const seq = (n, fn) => Array.from({ length: n }, (_, i) => fn(i)).join("");
  const stars = (n, seed) =>
    seq(n, (i) => `<circle cx="${(i * 97 + seed * 31) % 400}" cy="${(i * 53 + seed * 17) % 380}" r="${(i % 3) * 0.6 + 0.6}" fill="#fff" opacity="${0.25 + (i % 5) * 0.12}"/>`);

  // id: [sky top, sky bottom, scene]
  const SCENES = {
    1: ["#0b1d2a", "#2f6f7e", seq(9, (i) => `<rect x="${60 + i * 15}" y="${100 + i * 15}" width="${280 - i * 30}" height="${280 - i * 30}" fill="none" stroke="#d9f3f0" stroke-opacity="${0.15 + i * 0.09}" stroke-width="2" transform="rotate(${i * 11} 200 240)"/>`)],
    2: ["#f2a93b", "#b3421f", `<circle cx="200" cy="190" r="120" fill="#ffe3a1" opacity=".65"/>` + seq(3, (i) => `<circle cx="${110 + i * 90}" cy="${285 - (i % 2) * 40}" r="30" fill="#2b1208"/><path d="M${68 + i * 90} 600 Q${110 + i * 90} ${250 - (i % 2) * 40} ${152 + i * 90} 600Z" fill="#2b1208"/>`)],
    3: ["#05060f", "#1b2547", stars(70, 3) + `<circle cx="230" cy="250" r="105" fill="#d98c4a"/><circle cx="262" cy="232" r="105" fill="#0a0d1d" opacity=".72"/><ellipse cx="230" cy="250" rx="200" ry="34" fill="none" stroke="#f6d7a7" stroke-width="5" transform="rotate(-18 230 250)"/>`],
    4: ["#0a0f18", "#33445c", `<path d="M190 430 L40 0 L250 0Z" fill="#cfe0ff" opacity=".16"/><ellipse cx="140" cy="105" rx="80" ry="45" fill="#dbe8ff" opacity=".8"/>` + seq(9, (i) => `<rect x="${i * 46 - 6}" y="${300 + ((i * 67) % 120)}" width="42" height="320" fill="#070a10"/>`) + seq(30, (i) => `<rect x="${(i * 47) % 390}" y="${430 + ((i * 29) % 110)}" width="6" height="9" fill="#ffd27a" opacity=".7"/>`)],
    5: ["#7a1f14", "#d9792b", `<circle cx="200" cy="215" r="95" fill="#ffd36b"/>` + seq(5, (i) => `<ellipse cx="200" cy="470" rx="${60 + i * 50}" ry="${18 + i * 17}" fill="none" stroke="#fff0d0" stroke-opacity="${0.6 - i * 0.1}" stroke-width="4"/>`)],
    6: ["#1c1146", "#7b2d8e", stars(35, 6) + seq(16, (i) => `<ellipse cx="200" cy="140" rx="20" ry="72" fill="${i % 2 ? "#ff9e2c" : "#ffc247"}" opacity=".85" transform="rotate(${i * 22.5} 200 230)"/>`) + `<circle cx="200" cy="230" r="42" fill="#e8561e"/><path d="M0 520 Q200 360 400 520" fill="none" stroke="#ffb13d" stroke-width="16"/>`],
    7: ["#16241c", "#6f8663", `<rect x="250" y="70" width="90" height="120" fill="#f4e9b8"/>` + seq(10, (i) => `<rect x="${i * 40}" y="${510 - i * 30}" width="40" height="${120 + i * 30}" fill="#0c130f" opacity="${0.95 - i * 0.04}"/>`)],
    8: ["#200b12", "#8d1f35", `<circle cx="290" cy="150" r="70" fill="#f3c9a8" opacity=".55"/><g transform="rotate(-12 200 330)">` + seq(11, (i) => `<rect x="${i * 44 - 40}" y="240" width="41" height="190" fill="#f5f0e8"/>`) + seq(10, (i) => (i % 7 === 2 || i % 7 === 6 ? "" : `<rect x="${i * 44 - 14}" y="240" width="26" height="115" fill="#14090c"/>`)) + `</g>`],
    9: ["#2f7fd1", "#a8dcf5", seq(6, (i) => { const x = (i * 139) % 330, y = 60 + i * 62; return `<g fill="#fff" opacity=".9"><circle cx="${x}" cy="${y}" r="24"/><circle cx="${x + 28}" cy="${y - 12}" r="32"/><circle cx="${x + 60}" cy="${y}" r="24"/></g>`; }) + `<path d="M0 600 L0 500 Q200 430 400 500 L400 600Z" fill="#3f9a4f"/>`],
    10: ["#e8b25c", "#8a4a22", `<circle cx="200" cy="185" r="85" fill="#fff2c4"/><path d="M0 420 Q200 360 400 420 L400 600 L0 600Z" fill="#5a2e14"/>` + seq(3, (i) => `<rect x="${150 + i * 45}" y="270" width="11" height="180" rx="4" fill="#2a1408"/>`) + `<rect x="146" y="262" width="55" height="8" fill="#2a1408"/><rect x="199" y="262" width="55" height="8" fill="#2a1408"/>`],
    12: ["#171717", "#8c8c8c", `<circle cx="200" cy="170" r="55" fill="#e9e9e9"/>` + seq(11, (i) => `<line x1="200" y1="260" x2="${-300 + i * 100}" y2="600" stroke="#f2f2f2" stroke-opacity=".5" stroke-width="2"/>`) + seq(6, (i) => `<line x1="0" y1="${290 + i * i * 9}" x2="400" y2="${290 + i * i * 9}" stroke="#111" stroke-width="2"/>`)],
  };

  function scene(id) {
    if (SCENES[id]) return SCENES[id];
    const hue = (Number(id) * 67) % 360;
    const shapes = seq(6, (i) => `<circle cx="${(i * 113 + id * 41) % 400}" cy="${(i * 89 + id * 23) % 460}" r="${40 + ((i * 37) % 90)}" fill="hsl(${(hue + i * 22) % 360} 55% 62%)" opacity=".28"/>`);
    return [`hsl(${hue},45%,16%)`, `hsl(${(hue + 50) % 360},48%,38%)`, shapes];
  }

  window.posterArt = function (id, shade = true) {
    const [top, bottom, body] = scene(id);
    const fade = shade
      ? `<linearGradient id="f" x1="0" y1="0" x2="0" y2="1"><stop offset=".5" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".9"/></linearGradient>`
      : "";
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 600" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${top}"/><stop offset="1" stop-color="${bottom}"/></linearGradient>${fade}</defs><rect width="400" height="600" fill="url(#s)"/>${body}${shade ? `<rect width="400" height="600" fill="url(#f)"/>` : ""}</svg>`;
    return `data:image/svg+xml,${encodeURIComponent(svg)}`;
  };

  window.posterColor = (id) => scene(id)[1];
})();
