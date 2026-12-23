/* 🍉 شب یلدا (1405/09/30) + سبیل (1405/10/02) — فقط برای همین تاریخ‌ها */
(function () {
  "use strict";

  // سبیل به صورت SVG (ایموجی جدای سبیل وجود نداره)
  const MUSTACHE = `<svg viewBox="0 0 100 40" width="100%" fill="currentColor"><path d="M50 14C45 4 33 4 27 13C21 22 11 25 3 16C5 32 22 40 35 35C43 32 48 26 50 21C52 26 57 32 65 35C78 40 95 32 97 16C89 25 79 22 73 13C67 4 55 4 50 14Z"/></svg>`;

  // bonus20: از 20 تا زیر 30 ، bonus30: 30 به بالا
  const EVENTS = {
    "1405/09/30": { bonus20: 17000, bonus30: 30000, sticker: "melon" },
    "1405/10/02": { bonus20: 12000, bonus30: 25000, sticker: "mustache" },
  };
  const TEST = null; // فقط برای دیدن ظاهر: مثلاً 25 یا 35 ؛ بعدش دوباره null

  const eventOf = (d) => EVENTS[normalizeDigits(String(d || "").trim())];

  /* ---------- پاداش: فقط همین تاریخ‌ها عوض می‌شه ---------- */
  const normalPay = window.dayPay;
  window.dayPay = function (count, date) {
    const ev = eventOf(date);
    if (ev && count >= 20) {
      return count * (BASE_PRICE + (count >= 30 ? ev.bonus30 : ev.bonus20));
    }
    return normalPay(count, date);
  };

  /* ---------- ظاهر ---------- */
  const css = document.createElement("style");
  css.textContent = `
    @property --ya { syntax: "<angle>"; inherits: false; initial-value: 0deg; }

    .row.y-silver { --y1:#8c95b5; --y2:#ffffff; --yg:rgba(213,219,238,.28); }
    .row.y-gold   { --y1:#b9781c; --y2:#ffe9a3; --yg:rgba(245,197,66,.34); }
    .row.y-silver, .row.y-gold {
      border-color: transparent !important;
      box-shadow: 0 0 18px var(--yg), inset 0 0 22px var(--yg);
    }

    /* قاب فلزی چرخان */
    .row > .y-frame {
      position: absolute; inset: 0; border-radius: inherit; padding: 2px; pointer-events: none;
      background: conic-gradient(from var(--ya), var(--y1), var(--y2), var(--y1) 30%, var(--y1) 50%, var(--y2), var(--y1) 80%);
      -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0);
      -webkit-mask-composite: xor; mask-composite: exclude;
      animation: ySpin 4s linear infinite;
    }
    @keyframes ySpin { to { --ya: 360deg; } }

    /* استیکرهای خیلی کم‌رنگ */
    .row > .y-stickers { position: absolute; inset: 0; overflow: hidden; border-radius: inherit; pointer-events: none; }
    .y-stickers i {
      position: absolute; font-style: normal; line-height: 1; opacity: .13;
      animation: yFloat var(--t) ease-in-out var(--d) infinite alternate;
    }
    .y-stickers i.y-mustache { color: #c8901f; opacity: .18; }
    @keyframes yFloat {
      from { transform: translate(-6px, 7px) rotate(-22deg); }
      to   { transform: translate(7px, -7px) rotate(24deg) scale(1.15); }
    }
    [data-theme="light"] .y-stickers i { opacity: .17; }
    [data-theme="light"] .y-stickers i.y-mustache { opacity: .24; }

    @media (prefers-reduced-motion: reduce) {
      .row > .y-frame, .y-stickers i { animation: none; }
    }
  `;
  document.head.appendChild(css);

  function layer(cls) {
    const e = document.createElement("span");
    e.className = cls;
    e.setAttribute("aria-hidden", "true");
    return e;
  }

  function stickers(type) {
    const box = layer("y-stickers");
    // [چپ٪ ، بالا٪ ، اندازه px ، مدت ثانیه]
    [[2,48,22,4.2], [13,4,15,5.1], [25,55,18,4.6], [37,8,24,5.8], [49,58,14,3.9],
     [60,2,17,4.8], [72,50,25,5.4], [84,10,15,4.4], [92,52,19,5]].forEach(([x, y, s, t], i) => {
      const m = document.createElement("i");
      m.style.cssText = `left:${x}%;top:${y}%;font-size:${s}px;--t:${t}s;--d:-${i * 0.7}s`;
      if (type === "mustache") {
        m.className = "y-mustache";
        m.style.width = `${s * 1.7}px`;
        m.innerHTML = MUSTACHE;
      } else {
        m.textContent = "🍉";
      }
      box.appendChild(m);
    });
    return box;
  }

  function decorate() {
    document.querySelectorAll("#list .row").forEach((row) => {
      const ev = eventOf(row.dataset.date);
      if (!ev || row.dataset.special) return;
      row.dataset.special = "1";
      const count = TEST ?? Number(row.querySelector(".num-main").textContent);
      if (count < 20) return;
      row.classList.add(count >= 30 ? "y-gold" : "y-silver");
      if (count < 30) row.querySelector(".tier-badge").textContent = "20 الا 29";
      if (count >= 30) row.prepend(stickers(ev.sticker));
      row.appendChild(layer("y-frame"));
    });
  }

  new MutationObserver(decorate).observe(document.getElementById("list"), { childList: true });
  decorate();
})();
