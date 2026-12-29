// トップの「本日の営業」。営業時間を変えるときは SHOPS だけ直す。
// 時刻は開店日の0時からの時間数(翌8:00 = 32)。week は日曜始まり、null は休み。
const all = (h, thu = h) => [h, h, h, h, thu, h, h];
const SHOPS = {
  funabashi: [{ week: [[15, 23], [17, 23], [17, 23], [17, 23], [17, 23], [17, 23], [15, 23]] }],
  takadanobaba: [
    { until: "2026-12-29", week: all([12, 29], [19, 29]) },
    { week: all([9, 32], [19, 32]) },
  ],
  enoshima: [{ months: [7, 8], week: all([11, 20]), closed: "7月・8月のみ営業" }],
};

// 閲覧者の端末設定によらず日本時間で判定する
const jst = (now) => new Date(now.getTime() + 9 * 3600e3);
const iso = (d) => d.toISOString().slice(0, 10);

function hoursOn(shop, day) {
  const plan = SHOPS[shop].find((p) => !p.until || iso(day) <= p.until);
  if (plan.months && !plan.months.includes(day.getUTCMonth() + 1)) return { closed: plan.closed };
  return { span: plan.week[day.getUTCDay()] };
}

const clock = (h) => (h >= 24 ? `翌${h - 24}:00` : `${h}:00`);

function status(shop, now = new Date()) {
  const today = jst(now);
  const hour = today.getUTCHours() + today.getUTCMinutes() / 60;
  const last = hoursOn(shop, new Date(today.getTime() - 86400e3)).span;
  if (last && hour + 24 < last[1]) return { open: true, text: `${last[1] - 24}:00まで`, label: "営業中" };
  const { span, closed } = hoursOn(shop, today);
  if (!span) return { open: false, text: closed || "定休日", label: "お休み" };
  const open = hour >= span[0] && hour < span[1];
  const label = open ? "営業中" : hour < span[0] ? "開店前" : "閉店";
  return { open, text: `${clock(span[0])}〜${clock(span[1])}`, label };
}

if (typeof document !== "undefined") {
  const draw = () =>
    document.querySelectorAll("[data-shop]").forEach((li) => {
      const s = status(li.dataset.shop);
      li.classList.toggle("open", s.open);
      li.querySelector("span").textContent = s.text;
      li.querySelector("em").textContent = s.label;
    });
  draw();
  setInterval(draw, 60000);
}
if (typeof module !== "undefined") module.exports = { status };
