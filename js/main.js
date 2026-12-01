const fmt = (n) => Math.abs(n).toLocaleString("en-US") + " جنية";
const $ = (id) => document.getElementById(id);
const state = { balance: 8450, income: 15000, expense: 10000 };

const navItems = [["الصفحة الرئيسية", "🏠", "stats"], ["المعاملات", "⇄", "transactions"], ["الميزانيات", "◔", "budgets"], ["المدخرات", "🐷", "summary"], ["الفواتير الشهرية", "🧾", "bills"]];
const quickActions = [
  { label: "إرسال أموال", icon: "✈", sign: -1, tx: "تحويل أموال", cat: "تحويل", t: "b" },
  { label: "إضافة أموال", icon: "＋", sign: 1, tx: "إيداع", cat: "دخل", t: "g" },
  { label: "دفع فاتورة", icon: "🧾", sign: -1, tx: "دفع فاتورة", cat: "فواتير", t: "r" },
  { label: "استثمار", icon: "📈", sign: -1, tx: "استثمار", cat: "استثمار", t: "b" }
];
const activity = [
  ["إنشاء حساب توفير جديد", "تم إنشاء حساب توفير بنك الأهلي بنجاح", "منذ ساعة واحدة", "حساب", false],
  ["إضافة بطاقة جديدة", "تمت إضافة بطاقة Visa الجديدة ****2847", "منذ 3 ساعات", "بطاقة", true]
];
// [الاسم, الوصف, الفئة, لون الفئة, التاريخ, الحالة, المبلغ, أيقونة]
const transactions = [
  ["محمود النجار", "تحويل أموال", "↓ دخل", "g", "14 أكتوبر 2025", "مكتمل", 350, "👤"],
  ["مطعم Meat moot", "دفع مطعم", "🍴 طعام", "o", "14 أكتوبر 2025", "مكتمل", -2200, "🍴"],
  ["مشتريات Amazon", "تسوق إلكتروني", "🛒 تسوق", "b", "13 أكتوبر 2025", "مكتمل", -1250, "🛒"],
  ["عمر المهدي", "دفع فاتورة مقسمة", "فاتورة مقسمة", "p", "13 أكتوبر 2025", "مكتمل", -1400, "👤"],
  ["محمد عوض", "دفع عمل حر", "↓ عمل", "g", "12 أكتوبر 2025", "مكتمل", 2500, "👤"],
  ["محطة وقود Shell", "شراء وقود", "⛽ مواصلات", "o", "12 أكتوبر 2025", "معلق", -700, "⛽"],
  ["اشتراك Netflix", "اشتراك شهري", "🎬 ترفيه", "r", "11 أكتوبر 2025", "مكتمل", -780, "🎬"],
  ["نادي FitLife", "عضوية شهرية", "❤ صحة", "p", "10 أكتوبر 2025", "مكتمل", -500, "💪"],
  ["كورس Jonas", "دورة تدريبية", "🎓 تعليم", "b", "9 أكتوبر 2025", "مكتمل", -250, "🎓"]
];
const bills = [["إنترنت", 450, "3 أيام"], ["كهرباء", 400, "5 أيام"], ["هاتف", 290, "10 أيام"], ["Netflix", 780, "15 يوم"]];
// [الاسم, الميزانية, المستخدم, اللون, أيقونة]
const budgets = [["ترفيه", 1500, 750, "#f59e0b", "🎬"], ["فواتير", 2000, 2000, "#ef4444", "🧾"], ["العناية الشخصية", 1500, 1200, "#ec4899", "♥"], ["مستلزمات المنزل", 5000, 4300, "#22c55e", "🛒"]];
const weeks = [["الأسبوع 4", 2200, 3000], ["الأسبوع 3", 2300, 3400], ["الأسبوع 2", 2500, 3600], ["الأسبوع 1", 2300, 3500]];

function renderNav() {
  $("nav").innerHTML = navItems.map(([t, ic, id], i) => `<a href="#${id}" class="${i ? "" : "active"}"><span>${ic}</span>${t}</a>`).join("");
  $("nav").addEventListener("click", (e) => {
    const a = e.target.closest("a");
    if (a) document.querySelectorAll("#nav a").forEach((x) => x.classList.toggle("active", x === a));
  });
}

function renderStats() {
  $("stats").innerHTML = `
    <div class="card stat"><span>الرصيد الحالي</span><strong>${fmt(state.balance)}</strong><em class="up">↑ +2.5%</em></div>
    <div class="card stat"><span>الدخل</span><strong>${fmt(state.income)}</strong><em class="up">↑ +8.2%</em></div>
    <div class="card stat"><span>المصروفات</span><strong>${fmt(state.expense)}</strong><em class="down">↓ -1.2%</em></div>`;
}

function renderTx(all) {
  const list = all ? transactions : transactions.slice(0, 5);
  $("tx-body").innerHTML = list.map(([n, d, cat, c, date, st, amt, ic]) => `
    <tr>
      <td><div class="who"><div class="ava">${ic}</div><div>${n}<small>${d}</small></div></div></td>
      <td><span class="tag ${c}">${cat}</span></td><td>${date}</td>
      <td><span class="tag ${st === "معلق" ? "o" : "g"}">${st}</span></td>
      <td class="${amt > 0 ? "pos" : ""}">${amt > 0 ? "+" : "-"}${fmt(amt)}</td>
    </tr>`).join("");
}

function renderStatic() {
  $("activity-list").innerHTML = activity.map(([t, d, w, tag, hl]) =>
    `<div class="act ${hl ? "hl" : ""}"><em>${tag}</em><b>${t}</b><small>${d}</small><small>${w}</small></div>`).join("");

  const tb = budgets.reduce((s, b) => s + b[1], 0), used = budgets.reduce((s, b) => s + b[2], 0);
  const usedPct = ((used / tb) * 100).toFixed(1);
  $("budget-list").innerHTML = `
    <div class="total">إجمالي الميزانية<b>${fmt(tb)}</b>المتبقي<div class="left">${fmt(tb - used)}</div>
      <small>المستخدم: ${fmt(used)} &nbsp; ${usedPct}%</small>
      <div class="bar"><i style="width:${usedPct}%;background:var(--blue)"></i></div></div>` +
    budgets.map(([n, b, u, col, ic]) => {
      const left = Math.round(((b - u) / b) * 100);
      const tag = left === 0 ? `<span class="tag r">مستخدم 100%</span>` : `<span class="tag ${left < 30 ? "o" : "g"}">متبقي ${left}%</span>`;
      return `<div class="bud"><div class="r"><div class="ic" style="background:${col}22;color:${col}">${ic}</div>
        <div style="flex:1"><b>${n}</b><small>الميزانية: ${fmt(b)}</small></div></div>
        <div class="amt">${fmt(u)}</div>${tag}
        <div class="bar"><i style="width:${(u / b) * 100}%;background:${col}"></i></div></div>`;
    }).join("");

  const total = bills.reduce((s, b) => s + b[1], 0);
  $("bills-list").innerHTML = `<div class="item"><b class="grow">إجمالي الفواتير</b><b>${fmt(total)}</b></div>` +
    bills.map(([n, a, d]) => `<div class="item"><div class="grow">${n}<small>يستحق بعد ${d}</small></div><b>${fmt(a)}</b></div>`).join("");

  const max = Math.max(...weeks.flatMap((w) => [w[1], w[2]]));
  $("chart").innerHTML = weeks.map(([n, exp, inc]) => `
    <div class="colw"><div class="bars">
      <i class="exp" title="المصروفات ${fmt(exp)}" style="height:${(exp / max) * 100}%"></i>
      <i title="الدخل ${fmt(inc)}" style="height:${(inc / max) * 100}%"></i>
    </div>${n}</div>`).join("");

  $("cards-list").innerHTML = `
    <div class="pay visa"><span class="chip"></span><span class="lbl">أساسية</span><div class="num">•••• •••• •••• 4532</div>
      <div class="meta"><div>تنتهي<b>12/26</b></div><div>حامل البطاقة<b>سيف أسامة</b></div></div></div>
    <div class="pay mc"><span class="chip"></span><div class="num">•••• •••• •••• 8901</div>
      <div class="meta"><div>تنتهي<b>08/27</b></div><div>حامل البطاقة<b>سيف أسامة</b></div></div></div>
    <div class="pay pp"><span class="chip"></span><div class="num" style="font-family:inherit;letter-spacing:0;text-align:center">حساب Paypal</div>
      <div class="meta"><div>الحالة<b style="color:#4ade80">موثق</b></div><div>الإيميل<b>seif@example.com</b></div></div></div>`;

  $("summary-list").innerHTML = `
    <div class="sum"><div class="ic">🏦</div><div class="grow"><b id="sum-checking"></b><small>حساب جاري - بنك مصر [•••• 4532]</small></div></div>
    <div class="sum"><div class="ic">🐷</div><div class="grow"><b>${fmt(297540)}</b><small>حساب التوفير - بنك مصر [•••• 8901]</small></div></div>
    <div class="sum"><div class="ic">💳</div><div class="grow"><b class="neg">- 6,000 جنية</b><small>بطاقة الائتمان - متاح: ${fmt(1850)} من ${fmt(2500)}</small></div></div>`;
}

let showAll = false;
function refresh() {
  renderStats();
  renderTx(showAll);
  $("sum-checking").textContent = fmt(state.balance);
}
$("all-link").addEventListener("click", (e) => {
  e.preventDefault();
  showAll = !showAll;
  $("all-link").textContent = showAll ? "‹ عرض أقل" : "‹ عرض الكل";
  refresh();
});

/* ---------- الإجراءات السريعة ---------- */
let pending = null;
$("quick").innerHTML = quickActions.map((a, i) => `<button data-i="${i}"><span>${a.icon}</span>${a.label}</button>`).join("");
$("quick").addEventListener("click", (e) => {
  const btn = e.target.closest("button");
  if (!btn) return;
  pending = quickActions[btn.dataset.i];
  $("dlg-title").textContent = pending.label;
  $("dlg-amount").value = "";
  $("dlg-error").textContent = "";
  $("dlg").showModal();
});
$("dlg-cancel").addEventListener("click", () => $("dlg").close());
$("dlg-ok").addEventListener("click", () => {
  const amount = Number($("dlg-amount").value);
  if (!amount || amount <= 0) { $("dlg-error").textContent = "اكتبي مبلغ صحيح أكبر من صفر"; return; }
  if (pending.sign < 0 && amount > state.balance) { $("dlg-error").textContent = "الرصيد غير كافي"; return; }
  state.balance += pending.sign * amount;
  if (pending.sign > 0) state.income += amount; else state.expense += amount;
  const today = new Date().toLocaleDateString("ar-EG", { day: "numeric", month: "long", year: "numeric" });
  transactions.unshift([pending.tx, pending.label, pending.cat, pending.t, today, "مكتمل", pending.sign * amount, pending.icon]);
  $("dlg").close();
  refresh();
});

renderNav();
renderStatic();
refresh();