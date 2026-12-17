/*
 * Fortune content, kept separate from rendering logic.
 * Add entries to any category array. Each entry: { title, text, source?, interpretation, closing }.
 *
 * NOTE: Hafez entries must be verified against a critical edition of the Divan
 * before publishing. Only verses that are widely established are included here.
 */
(function (global) {
  "use strict";

  const FORTUNES = {
    hafez: {
      label: "فال حافظ",
      items: [] // served by HafezEngine (js/hafez-engine.js)
    },

    love: {
      label: "فال عشق",
      items: [
        { title: "گرمای یک گفت‌وگو", text: "گاهی یک جمله ساده، راه دلی را باز می‌کند.", interpretation: "در روابط نزدیک، صداقت و شنیدن بیشتر از حرف زدن، پیوند را محکم می‌کند.", closing: "امشب برای عزیزانت وقت بگذار." },
        { title: "نور یک شمع", text: "شمعی که آرام می‌سوزد، بیشتر از آتشی که شعله می‌کشد گرم می‌کند.", interpretation: "عشق آرام و پایدار، با مهربانی روزانه، معنا پیدا می‌کند.", closing: "به کوچک‌ترین مهربانی‌ها دقت کن." },
        { title: "باغچه‌ای تازه", text: "بذری که با صبر کاشته شود، روزی گل می‌دهد.", interpretation: "اگر دلت به کسی متمایل است، فرصت بده تا رابطه با صبر و احترام رشد کند.", closing: "عجله نکن؛ زمان با تو همراه است." },
        { title: "دو نیمه‌ی یک انار", text: "هر دانه‌ی انار در کنار دانه‌ی دیگر، طعم یک میوه را کامل می‌کند.", interpretation: "تفاهم یعنی کنار هم بودن، نه یکی شدن. تفاوت‌ها هم بخشی از زیبایی رابطه‌اند.", closing: "به تفاوت‌ها با کنجکاوی نگاه کن." },
        { title: "نامه‌ای نانوشته", text: "گاهی آنچه بیش از همه لازم است، هنوز گفته نشده است.", interpretation: "اگر حرفی سال‌هاست در دلت مانده، شاید وقت گفتنش به شکلی محترمانه رسیده باشد.", closing: "صادق باش، اما مهربان." },
        { title: "چراغ‌های کوچک", text: "شب بلند است، اما چند چراغ کوچک کافی‌اند تا راه پیدا شود.", interpretation: "دوستی و محبت‌های کوچک روزمره، بیشتر از وعده‌های بزرگ آرامش می‌آورند.", closing: "از کسانی که دوستشان داری تشکر کن." },
        { title: "دری که باز می‌شود", text: "کلید بعضی درها در دست خود ماست.", interpretation: "اگر منتظر اجازه‌ای بوده‌ای، شاید وقت آن رسیده که خودت قدم اول را برداری.", closing: "شجاعتِ کوچک، آغاز بزرگی است." },
        { title: "یاد مهربانی", text: "آنچه از عشق می‌ماند، مهربانی‌هایی است که بی‌ادعا داده شده‌اند.", interpretation: "عشق امروزت را با همان مهربانی‌های ساده بساز.", closing: "امشب یک پیام محبت‌آمیز بفرست." }
      ]
    },

    hope: {
      label: "فال امید",
      items: [
        { title: "روشنایی بعد از بلندترین شب", text: "یلدا بلندترین شب سال است و از فردا روزها بلندتر می‌شوند.", interpretation: "هر سختی‌ای نقطه‌ی اوجی دارد. پس از آن، روشنایی تدریجی می‌آید.", closing: "امید همیشه از فردا شروع می‌شود." },
        { title: "ریشه‌های آرام", text: "درختی که ریشه‌هایش محکم است، طوفان را بهتر از شاخه‌هایش تحمل می‌کند.", interpretation: "در روزهای سخت، به آنچه پایه‌ی زندگی‌ات است توجه کن.", closing: "به خودت فرصت استراحت بده." },
        { title: "قدم کوچک", text: "راهی که هزار قدم دارد، با یک قدم شروع می‌شود.", interpretation: "اگر کاری بزرگ پیش رو داری، با یک گام کوچک امروز شروع کن.", closing: "امروز یک کار کوچک را تمام کن." },
        { title: "نور از درز پنجره", text: "حتی از کوچک‌ترین درز پنجره هم نوری به اتاق می‌افتد.", interpretation: "فرصت‌های کوچک هم ارزش دارند. به نشانه‌های مثبت اطرافت دقت کن.", closing: "امروز یک خبر خوب کشف کن." },
        { title: "گفتن ناگفته‌ها", text: "گاهی سبک شدن دل، از گفتن یک حرف راست شروع می‌شود.", interpretation: "اگر بار سنگینی داری، با یک آدم مطمئن درباره‌اش حرف بزن.", closing: "تنها نباش؛ کمک خواستن هم شجاعت است." },
        { title: "تقویم تازه", text: "هر سال، برگ تازه‌ای در تقویم زندگی باز می‌شود.", interpretation: "این فرصت را داری که برای بخشی از زندگی‌ات برنامه‌ای امیدوارانه بچینی.", closing: "یک آرزوی کوچک برای سال پیش رو بنویس." },
        { title: "صبر ستاره‌ها", text: "نور ستاره‌ها هزاران سال راه می‌آید تا به چشم ما برسد.", interpretation: "بعضی نتیجه‌ها دیر می‌رسند، اما ارزش انتظار را دارند.", closing: "صبور باش و به مسیرت اعتماد کن." },
        { title: "لبخند فردا", text: "امید، همان چراغی است که حتی در تاریک‌ترین اتاق هم می‌توان روشن نگه داشت.", interpretation: "امشب به خودت یادآوری کن که هنوز چیزهای خوب در پیش داری.", closing: "امشب با یک لبخند به خودت شب به خیر بگو." }
      ]
    }
  };

  // Session-level no-repeat selection: each category cycles through all items before repeating.
  const used = {};

  function pickFortune(category) {
    const bucket = FORTUNES[category];
    if (!bucket || !bucket.items.length) return null;
    used[category] = used[category] || new Set();
    if (used[category].size >= bucket.items.length) used[category].clear();
    const remaining = bucket.items.map((_, i) => i).filter(i => !used[category].has(i));
    const index = remaining[Math.floor(Math.random() * remaining.length)];
    used[category].add(index);
    return { category, label: bucket.label, ...bucket.items[index] };
  }

  global.YaldaFortunes = { FORTUNES, pickFortune };
})(window);
