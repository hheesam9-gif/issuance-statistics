/* ⛄ آدم‌برفی سخنگو — فقط وقتی تم «زمستان» فعاله دیده می‌شه
   استفاده: قبل از </body> بنویس  <script src="snowman.js?v=3"></script> */
(function () {
  "use strict";

  /* متن‌های عاشقانه: true = روشن ، false = خاموش */
  const SHOW_FLIRTY = true;

  const MESSAGES = [
    // لباس گرم و مراقبت
    "تو این زمستون لباس گرم بپوشی‌ها! 🧥",
    "شال و کلاهت یادت نره، بیرون خیلی سرده 🧣",
    "تو که منو زدی، حواست باشه سرما نخوری! 🥹",
    "مواظب خودت باش، آدمای قشنگ نباید سرما بخورن 🤍",
    "یه چایی داغ بخور، خستگیت در بره ☕",
    "دستکش بپوش، دستات یخ نزنه 🧤",
    "تو این سرما دلت گرم، تنت سلامت و لبت خندون 🤍",
    "قول بده بیشتر از همیشه مراقب خودت باشی 🥹",
    "زمستون بهونه‌ست، هوای خودتو داشته باش ❄️",
    "زمین لیزه، آروم راه برو 🐧",

    // شوخی با کتک خوردن آدم‌برفی
    "آخ! آروم‌تر بزن، من آدم‌برفی‌ام، نه کیسه بوکس! 😂",
    "به‌جای آدم‌برفی زدن، برو یه چایی داغ بخور! ☕",
    "قوی بزن پهلوون، ولی بدون منم یه روز آب می‌شم! 🤣",
    "این همه خشونت برای یه مشت برف؟! 😂",
    "زدی که زدی، حداقل یه شال‌گردن برام می‌خریدی! 🥲",
    "اووووف! قلبم شکست، مسئولیتش با توئه 😂",
    "من آدم‌برفی‌ام، ولی احساس دارم نامرد! 🥲",
    "آروم‌تر قندعسل، با یه ضربه آب می‌شم! 🤣",
    "اگه سردته بیا بغلم... البته من خودم یخم! 😂",
    "هی شیطون! کارتو ول کردی اومدی سراغ من؟ 😏",
    "هوا برفیه، سفارش‌ها گرم بمونن 🔥",
    "برف‌بازی کنیم؟ ⛄",

    // شوخی‌های جدید
    "از صبح اینجا وایسادم، یه نفر نگفت بشین! 🥲",
    "دماغم هویجه، لطفاً گازش نزن 🥕",
    "من تنها کارمندیم که تابستون مرخصی اجباری دارم 😎",
    "بخاری رو نزدیک من نیار، شوخی ندارم! 🔥🚫",
    "رژیم گرفتم، فقط برف می‌خورم ❄️",
    "شکایتت رو به سازمان آدم‌برفی‌ها می‌برم! 📝",
    "هر چی زدی، آخرش پای خودت می‌نویسم 😂",
    "من سرما نمی‌خورم، سرما منو خورده! 🥶",
    "پا ندارم، وگرنه فرار می‌کردم 🏃",
    "حقوق من فقط یه شال‌گردنه، اونم قسطی 🧣",
    "انگشتت یخ نزد این‌قدر منو زدی؟ 🧤",
    "من خونسردترین همکارتم! 😌",
    "آب‌درمانی نه، لطفاً! من خودم آبم 💧",
    "اگه ناپدید شدم، تو آفتاب دنبالم بگرد ☀️",
    "دکمه‌ی آسانسور نیستم که تندتند می‌زنی! 🛗",
    "یخمک خودتی! 😜",
    "الان وقت کاره، ولی باشه، یه دونه دیگه بزن 🤫",
    "من برفی به دنیا اومدم، تو چرا این‌قدر باحال؟ 😄",
    "زیرم رو نگاه نکن، پا در کار نیست 🙈",
    "با این سرعت کلیک، تایپیست خوبی می‌شی ⌨️",
    "یه هویج اضافه داری؟ دماغم لق شده 🥕",
    "من نه خواب دارم نه پتو، تو برو استراحت کن 😴",
    "اخبار هواشناسی: احتمال بارش کلیک، صددرصد 📺",
    "کلاهم کج شد، خیالت راحت شد؟ 🎩",
    "آدم‌برفی هم آدمه... تقریباً! 🤔",
    "من نه خواب دارم نه پتو، ولی اضافه‌کاری هم نمی‌زنم! 😂",
    "اگه دیدی کج شدم، زلزله نبوده؛ فقط خسته شدم! 🤣",
    "لطفاً ازم عکس بگیر، شاید امسال برنده‌ی خوشگل‌ترین آدم‌برفی شدم 📸",
    "من از اونام که با یه نگاه خورشید، کل زندگیم می‌ره رو هوا! ☀️😭",
    "قرار بود برفی باشم، چرا شدم سیبل تمرین پرتاب؟! 🎯😂",
    "یه کم آروم‌تر، هنوز برفامو فیکس نکردم! 🥲",
    "منم دلم تفریح می‌خواد، ولی فعلاً مرخصی‌هام آب شده! 😂",
    "اگه هویجم افتاد، لطفاً بذارش سر جاش؛ آبرو داریم! 🥕",
    "این‌قدر منو نزن، همسایه‌ها فکر می‌کنن دعوامون شده! 🤣",
    "من آدم‌برفی‌ام؛ نه پیک موتوری، نه توپ فوتبال! 😂",
    "یه روزی بزرگ می‌شم... البته اگه تا بهار دوام بیارم! 😭",
    "لطفاً منو هل نده، سیستم تعادلم از اولم ضعیف بود! ⛄",
    "امروز حوصله ندارم، برفام از صبح توی هم پیچیده! 😵‍💫",
    "اگه دنبال آدم حسابی می‌گردی، من فقط آدم برفیم! 😎",
    "ببخشید، اینجا صف کتک‌کاریه یا می‌تونم برم؟ 😂",
    "من با کسی دعوا ندارم؛ فقط یه خورده زیادی تردم! 🥶",
    "یه دستمال بده، هویجم آبریزش پیدا کرده! 🥕😂",
    "این‌همه کلیک نکن، من دکمه‌ی آسانسور نیستم! 🛗",
    "اگه برف‌بازی تموم شد خبرم کن، می‌خوام برم بخوابم! 😴",

    // چند پیام کوتاه و خودمونی
    "تو فقط بخند، دنیای من گرم می‌شه 😊",
    "برف میاد و هوا سرده، ولی لبخندت از همه‌چی گرم‌تره ❄️"
  ];

  const FLIRTY = [
    "اگه برف بودم، دوست داشتم روی شونه‌های تو بشینم ☃️",
    "برف منو ساخته، ولی مهربونی تو آبم می‌کنه 🫠",
    "تو از بخاری هم گرم‌تری، فقط خواستم بدونی 😂❤️",
    "من از جنس برفم، تو از جنس آفتاب ☀️",
    "کاش زمستون تموم نشه، اگه تو آفتابم باشی ❄️",
    "اگه تو آفتاب باشی، آب شدنم هم قشنگه ❤️",
    "زمستون بدون تو از قطب شمالم سردتره 🥶",
    "من آب می‌شم، ولی دلم نمی‌خواد از یادت برم 🥺",
    "حتی اگه دنیا یخ بزنه، دلم با فکر تو گرمه ❤️",
    "اخطار! زدن این آدم‌برفی ممکنه باعث عاشق شدن بشه 🚨",
    "از وقتی اومدی، دارم از خجالت آب می‌شم 🫠",
    "لبخندت رو که دیدم، هویجم سرخ شد 🥕❤️",
    "قلب ندارم، ولی یه چیزی این تو تالاپ‌تالاپ می‌کنه 💓",
    "بین این همه دونه‌ی برف، تو تک‌دونه‌ای ❄️",
    "تو که باشی، زمستونم بهاره 🌸",
    "دلم می‌خواست دست داشتم، یه چایی برات می‌ریختم ☕❤️",
    "هر دونه برف امروز یه سلام از طرف منه 🤍",
    "چشم‌هام دکمه‌ست، ولی فقط تو رو می‌بینه 👀",
    "شال‌گردنم مال تو، تو فقط سرما نخور 🧣",
    "حال دلت چطوره؟ امیدوارم گرمِ گرم باشه ❤️",
    "تو قشنگ‌ترین اتفاق این زمستونی ✨",
    "من آدم‌برفی‌ام، ولی با تو دلم تابستونیه ☀️",
    "اگه خسته‌ای، بدون یکی اینجا طرفدارته 🤍",
    "خنده‌هاتو جمع می‌کنم برای شبای سرد 🌙",
    "کاش ساعت کاری من فقط دیدن تو بود 🥰",
    "برف قشنگه، ولی نه به قشنگی ذوق کردنت ❄️",
    "یه دونه برف آرزو کرد، تو اومدی ⭐",
    "تو لبخند بزن، آب شدنش با من 🫠",
    "امروز کسی بهت گفته چقدر خوبی؟ من گفتم 💙",
    "اگه دلت گرفت بیا پیشم، گوش دارم... خیالی! 🤍",
    "تو رو که می‌بینم یادم می‌ره یخی‌ام ❤️",
    "همیشه همین‌جام، منتظر یه کلیک از تو 🥺"
  ];

  const ALL = SHOW_FLIRTY ? MESSAGES.concat(FLIRTY) : MESSAGES;
  const root = document.documentElement;
  const REDUCE = matchMedia("(prefers-reduced-motion: reduce)").matches;

  const css = document.createElement("style");
  css.textContent = `
    .w-snowman { display: none !important; }

    .sm2 {
      position: fixed;
      bottom: 6px;
      right: max(16px, calc(50% - 500px - 150px));
      z-index: 60;
      display: none;
      direction: rtl;
    }

    html.winter .sm2 { display: block; }

    .sm2-btn {
      position: relative;
      display: block;
      border: 0;
      background: none;
      padding: 0;
      cursor: pointer;
      font-size: 104px;
      line-height: 1.05;
      -webkit-tap-highlight-color: transparent;
      user-select: none;
    }

    .sm2-btn:focus-visible {
      outline: 3px solid #8fc4ff;
      outline-offset: 4px;
      border-radius: 20px;
    }

    .sm2-body {
      display: block;
      transform-origin: 50% 100%;
      animation: sm2Idle 4s ease-in-out infinite;
      filter: drop-shadow(0 12px 18px rgba(0,0,0,.35));
    }

    .sm2-btn:hover .sm2-body {
      filter: drop-shadow(0 0 18px #8fc4ff);
    }

    @keyframes sm2Idle {
      0%, 70%, 100% { transform: translateY(0) rotate(0); }
      76% { transform: translateY(-16px) rotate(-6deg); }
      82% { transform: translateY(0) scale(1.08,.9); }
      88% { transform: translateY(-7px) rotate(5deg); }
      94% { transform: translateY(0); }
    }

    .sm2-body.hit { animation: sm2Hit .6s ease; }

    @keyframes sm2Hit {
      0% { transform: scale(1); }
      20% { transform: scale(1.25,.72); }
      45% { transform: scale(.85,1.2) rotate(-10deg); }
      70% { transform: scale(1.08,.94) rotate(7deg); }
      100% { transform: scale(1); }
    }

    .sm2-body.melt { animation: sm2Melt 2.2s ease; }

    @keyframes sm2Melt {
      35%, 65% { transform: scale(1.5,.25); opacity: .75; }
      85% { transform: scale(.9,1.15); }
    }

    .sm2-ring {
      position: absolute;
      left: 50%;
      bottom: 0;
      width: 100%;
      height: 26%;
      margin-left: -50%;
      border-radius: 50%;
      border: 2px solid #8fc4ff;
      pointer-events: none;
      animation: sm2Ring 1.8s ease-out infinite;
    }

    @keyframes sm2Ring {
      from { transform: scale(.6); opacity: 1; }
      to { transform: scale(1.5); opacity: 0; }
    }

    .sm2-bubble {
      position: absolute;
      bottom: calc(100% + 14px);
      right: 0;
      width: max-content;
      max-width: min(250px, 75vw);
      padding: 12px 16px;
      border-radius: 18px;
      background: #fff;
      color: #182044;
      border: 2px solid #8fc4ff;
      font-size: 14.5px;
      font-weight: 700;
      line-height: 1.9;
      text-align: center;
      cursor: pointer;
      box-shadow: 0 12px 34px rgba(0,0,0,.45), 0 0 24px rgba(143,196,255,.55);
      opacity: 0;
      visibility: hidden;
      transform: translateY(10px) scale(.6);
      transform-origin: 75% 100%;
      transition: opacity .2s, transform .4s cubic-bezier(.34,1.7,.5,1), visibility .2s;
    }

    .sm2-bubble.show {
      opacity: 1;
      visibility: visible;
      transform: none;
    }

    .sm2-bubble::after {
      content: "";
      position: absolute;
      top: 100%;
      right: 38px;
      border: 9px solid transparent;
      border-top-color: #8fc4ff;
    }

    .sm2-bubble.hint {
      background: linear-gradient(135deg, #3f6fe8, #6d4fe0);
      color: #fff;
      border-color: #fff;
      animation: sm2Wiggle 2.4s ease-in-out infinite;
    }

    .sm2-bubble.hint::after { border-top-color: #fff; }

    @keyframes sm2Wiggle {
      0%, 70%, 100% { rotate: 0deg; }
      76% { rotate: -4deg; }
      82% { rotate: 4deg; }
      88% { rotate: -2deg; }
    }

    .sm2-hand {
      position: absolute;
      top: 34%;
      left: -30px;
      font-size: 30px;
      pointer-events: none;
      animation: sm2Point .8s ease-in-out infinite alternate;
    }

    @keyframes sm2Point {
      to { transform: translateX(9px); }
    }

    .sm2-flake {
      position: fixed;
      z-index: 61;
      pointer-events: none;
      font-style: normal;
    }
.sm2-body img {
  display: block;
  width: 104px;
  height: auto;
  pointer-events: none;
  -webkit-user-drag: none;
}
@media (max-width: 1400px) {
  .sm2-body img { width: 58px; }
}
    @media (max-width: 1400px) {
      .sm2 { right: 10px; }
      .sm2-btn { font-size: 58px; }
      .sm2-hand { font-size: 22px; left: -24px; }
      .sm2-bubble { font-size: 13px; }
      .sm2-bubble::after { right: 18px; }
    }

    @media (prefers-reduced-motion: reduce) {
      .sm2-body, .sm2-ring, .sm2-bubble, .sm2-hand {
        animation: none !important;
      }
    }
  `;

  document.head.appendChild(css);

  const wrap = document.createElement("div");
  wrap.className = "sm2";

  wrap.innerHTML =
    '<div class="sm2-bubble" role="status" aria-live="polite"></div>' +
    '<button type="button" class="sm2-btn" aria-label="آدم‌برفی؛ برای دیدن پیام کلیک کن">' +
      '<span class="sm2-ring"></span><span class="sm2-body"><img src="snowman.webp" alt="" draggable="false"></span>' +
      '<span class="sm2-hand">👉</span>' +
    '</button>';

  document.body.appendChild(wrap);

  const q = (s) => wrap.querySelector(s);
  const bubble = q(".sm2-bubble");
  const btn = q(".sm2-btn");
  const body = q(".sm2-body");
  const ring = q(".sm2-ring");
  const hand = q(".sm2-hand");

  let hits = 0, hideTimer, idleTimer;

  function say(text, isHint) {
    bubble.classList.remove("show");
    void bubble.offsetWidth;
    bubble.textContent = text;
    bubble.classList.toggle("hint", !!isHint);
    bubble.classList.add("show");
  }

  /* متن‌های دیده‌شده تو مرورگر ذخیره می‌شن تا بعد از رفرش هم تکرار نشن */
  const KEY = "sm2_seen";
  let seen = [];

  try {
    seen = JSON.parse(localStorage.getItem(KEY)) || [];
  } catch (e) {}

  if (!Array.isArray(seen)) seen = [];

  function nextMessage() {
    let left = ALL.filter((m) => !seen.includes(m));

    if (!left.length) {
      seen = seen.slice(-10);
      left = ALL.filter((m) => !seen.includes(m));
    }

    const msg = left[Math.floor(Math.random() * left.length)];
    seen.push(msg);

    try {
      localStorage.setItem(KEY, JSON.stringify(seen));
    } catch (e) {}

    return msg;
  }

  function snowBurst(n) {
    if (REDUCE) return;

    const r = btn.getBoundingClientRect();
    const icons = ["❄️", "❅", "✨", "❄️", "🤍"];

    for (let i = 0; i < n; i++) {
      const p = document.createElement("i");
      p.className = "sm2-flake";
      p.textContent = icons[i % icons.length];
      p.style.left = (r.left + r.width / 2) + "px";
      p.style.top = (r.top + r.height / 2) + "px";
      p.style.fontSize = (10 + Math.random() * 14) + "px";
      p.style.color = "#cfe6ff";

      document.body.appendChild(p);

      if (!p.animate) {
        p.remove();
        continue;
      }

      const a = -Math.PI * Math.random();
      const d = 60 + Math.random() * 110;

      p.animate([
        { transform: "translate(0,0) rotate(0)", opacity: 1 },
        {
          transform: `translate(${Math.cos(a) * d}px, ${Math.sin(a) * d}px) rotate(180deg)`,
          opacity: 1,
          offset: 0.6
        },
        {
          transform: `translate(${Math.cos(a) * d * 1.3}px, ${Math.sin(a) * d + 60}px) rotate(320deg)`,
          opacity: 0
        }
      ], {
        duration: 900 + Math.random() * 500,
        easing: "ease-out"
      }).onfinish = () => p.remove();
    }
  }

  btn.addEventListener("click", (e) => {
    e.stopPropagation();
    hits++;

    hand.hidden = ring.hidden = true;

    clearTimeout(hideTimer);
    clearTimeout(idleTimer);

    const special = hits % 10 === 0;

    const text = (hits === 1 && !seen.length)
      ? "آخیش، بالاخره کلیک کردی! تو این زمستون لباس گرم بپوش 🧥❤️"
      : special
        ? `وای ${hits.toLocaleString("fa-IR")} تا ضربه! آب شدم رفت... 🫠💦`
        : nextMessage();

    if (hits === 1 && !seen.length) {
      seen.push(text);

      try {
        localStorage.setItem(KEY, JSON.stringify(seen));
      } catch (err) {}
    }

    body.classList.remove("hit", "melt");
    void body.offsetWidth;
    body.classList.add(special ? "melt" : "hit");

    snowBurst(special ? 40 : 14);
    say(text);

    try {
      window.sfx && window.sfx.play(special ? "sparkle" : "select");
    } catch (err) {}

    hideTimer = setTimeout(
      () => bubble.classList.remove("show"),
      3000 + text.length * 50
    );

    idleTimer = setTimeout(() => {
      hand.hidden = ring.hidden = false;
      say("هنوز کلی حرف دارم، بازم بزن 👀", true);
    }, 30000);
  });

  bubble.addEventListener("click", () => btn.click());

  /* دعوت اولیه: تا وقتی کلیک نشده می‌مونه */
  setTimeout(() => {
    if (!hits) say("پیس پیس! روی من کلیک کن، کارت دارم ⛄", true);
  }, 4000);

})();
