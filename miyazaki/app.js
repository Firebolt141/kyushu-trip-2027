{
const T = window.TRIP, P = window.PHOTOS;
const $ = id => document.getElementById(id);
const gm = q => "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(q);
const gd = (a, b, m) => "https://www.google.com/maps/dir/?api=1&origin=" + encodeURIComponent(a) + "&destination=" + encodeURIComponent(b) + "&travelmode=" + m;
const yen = n => n.toLocaleString("ja-JP") + "円";
const range = v => v[0] === v[1] ? yen(v[0]) : yen(v[0]) + "〜" + yen(v[1]);
const img = (k, cap, eager) => {
  const p = P[k], c = cap || (p.c ? "イメージ" : "");
  return `<span class="img"><img src="/miyazaki/images/${k}.jpg" alt="${p.alt}" ${eager ? "" : 'loading="lazy"'} decoding="async">${c ? `<span class="cap">${c}</span>` : ""}</span>`;
};
const KIND = { travel: "移動", see: "観光", eat: "食事", stay: "宿" };
const IDS = Object.keys(T.plans);
let plan = "bus", day = 1;
try { const s = localStorage.getItem("asuka-kyushu-plan"); if (IDS.includes(s)) plan = s; } catch (e) {}

// 駅名などを Google マップで見つけやすい名前に直す
const FULL = { "延岡駅": "延岡駅 宮崎県", "青島": "青島駅 宮崎県", "青島駅": "青島駅 宮崎県", "橘通3丁目": "橘通3丁目 バス停 宮崎市", "岩戸": "天岩戸神社", "宮崎市内": "橘通西 宮崎市", "宮崎市内の宿": "橘通西 宮崎市", "宮崎空港のレンタカー店": "宮崎空港", "羽田空港 第2": "羽田空港 第2ターミナル" };
const full = s => FULL[s] || s;

const item = i => `<li class="tl-item"><div class="tl-time">${i.t}</div><div class="tl-dot k-${i.k}"></div><div class="tl-body"><div>
  <h4><span class="kind k-${i.k}">${KIND[i.k]}</span>${i.tag ? `<span class="tag">${i.tag}</span>` : ""}${i.h}</h4>
  ${i.leg ? `<p><b class="num">${i.leg[0]} ${i.leg[1]}発 → ${i.leg[2]} ${i.leg[3]}着</b><br>${i.leg[4]}</p>` : ""}
  <p>${i.p}</p>${i.extra ? `<p><b>${i.extra}</b></p>` : ""}
  <div class="tl-links">${i.leg && i.mode ? `<a href="${gd(full(i.leg[0]), full(i.leg[2]), i.mode)}">経路を地図で見る</a>` : ""}${i.place ? `<a href="${gm(i.place)}">地図で見る</a>` : ""}</div>
  </div>${i.img ? img(i.img) : ""}</div></li>`;

const reach = r => `<div class="reach" aria-label="行ける交通プラン">${["電車", "バス", "車"].map((n, i) => `<span class="${r[i] ? "ok" : "no"}">${n}${r[i] ? "で行ける" : ""}</span>`).join("")}</div>`;
const card = (c, extra = "") => `<article class="card">${img(c.img, c.cap)}<div class="content"><div class="meta">${c.m}</div><h4>${c.n}</h4>${extra}<p>${c.p}</p>${c.r ? reach(c.r) : ""}<div class="actions"><a href="${gm(c.q)}">地図で見る</a></div></div></article>`;

// ---- 略図 ----
const PT = { takachiho: [131.305, 32.708], nobeoka: [131.665, 32.587], umagase: [131.687, 32.424], miyazaki: [131.425, 31.916], airport: [131.449, 31.877], aoshima: [131.475, 31.80], udo: [131.467, 31.65] };
const VIA = {
  "nobeoka-miyazaki": [[131.65, 32.48], [131.60, 32.40], [131.585, 32.28], [131.53, 32.16], [131.48, 32.04]],
  "nobeoka-airport": [[131.65, 32.48], [131.60, 32.40], [131.585, 32.28], [131.53, 32.16], [131.48, 32.04], [131.44, 31.93]],
  "umagase-miyazaki": [[131.60, 32.36], [131.57, 32.26], [131.52, 32.15], [131.47, 32.04]],
  "nobeoka-umagase": [[131.655, 32.48]],
  "nobeoka-takachiho": [[131.57, 32.605], [131.45, 32.66]],
  "miyazaki-udo": [[131.44, 31.85], [131.46, 31.77], [131.465, 31.70]],
  "udo-airport": [[131.475, 31.71], [131.48, 31.80]]
};
const COAST = [[131.94, 32.86], [131.90, 32.77], [131.80, 32.70], [131.74, 32.62], [131.70, 32.55], [131.69, 32.48], [131.70, 32.43], [131.65, 32.39], [131.62, 32.33], [131.60, 32.25], [131.56, 32.15], [131.53, 32.08], [131.50, 32.00], [131.48, 31.93], [131.47, 31.88], [131.48, 31.82], [131.49, 31.79], [131.485, 31.72], [131.475, 31.65], [131.45, 31.60], [131.40, 31.55]];
const X = lon => (lon - 131.02) * 527, Y = lat => (32.80 - lat) * 560;
const COL = ["#2f6286", "#c25c74", "#b9893f"];
const curve = (pts, dx) => { // なめらかな線にする
  const q = pts.map(([a, b]) => [X(a) + dx, Y(b)]);
  let d = `M${q[0]}`;
  for (let i = 0; i < q.length - 1; i++) {
    const p0 = q[i - 1] || q[i], p1 = q[i], p2 = q[i + 1], p3 = q[i + 2] || p2;
    d += `C${p1[0] + (p2[0] - p0[0]) / 6},${p1[1] + (p2[1] - p0[1]) / 6} ${p2[0] - (p3[0] - p1[0]) / 6},${p2[1] - (p3[1] - p1[1]) / 6} ${p2[0]},${p2[1]}`;
  }
  return d;
};
const LABEL = { takachiho: ["高千穂", 0, -18, "middle"], nobeoka: ["延岡", 15, 5, "start"], umagase: ["馬ヶ背", 14, 12, "start"], miyazaki: ["宮崎市", -15, 3, "end"], airport: ["宮崎空港", -15, 10, "end"], aoshima: ["青島", 14, 5, "start"], udo: ["鵜戸神宮", -15, 5, "end"] };
const drawMap = () => {
  const pl = T.plans[plan], used = new Set();
  const lines = pl.route.map(([type, a, b, d]) => {
    used.add(a); used.add(b);
    const v = VIA[a + "-" + b] || (VIA[b + "-" + a] || []).slice().reverse();
    const path = curve([PT[a], ...v, PT[b]], [-3.5, 3.5, 0][d]);
    return `<path d="${path}" fill="none" stroke="${COL[d]}" stroke-width="5" stroke-linecap="round" ${type === "rail" ? 'stroke-dasharray="11 8"' : ""}/>`;
  }).join("");
  if (plan === "car") used.add("aoshima");
  const land = curve(COAST, 0) + `L-20,${Y(31.5)}L-20,-40Z`;
  const pins = [...used].map(k => {
    const [n, dx, dy, an] = LABEL[k], x = X(PT[k][0]), y = Y(PT[k][1]), big = k === "takachiho" || k === "miyazaki";
    return `<circle cx="${x}" cy="${y}" r="${big ? 9 : 6}" fill="#fff" stroke="#7a2e3a" stroke-width="${big ? 5 : 3.5}"/><text x="${x + dx}" y="${y + dy}" text-anchor="${an}" font-size="${big ? 23 : 18}" font-weight="700" fill="#2a1f24" stroke="#f4eee2" stroke-width="5" paint-order="stroke">${n}</text>`;
  }).join("");
  $("map").innerHTML = `<svg viewBox="0 0 460 690" role="img" aria-label="${pl.full}の経路の略図。宮崎空港から延岡を経て高千穂へ行き、宮崎市、青島方面を回って空港へ戻る"><rect width="460" height="690" fill="#cfe3ec"/><path d="${land}" fill="#f4eee2" stroke="#fff" stroke-width="5"/>
  <text x="400" y="470" font-size="18" fill="#4b7a90" text-anchor="middle">日向灘</text><text x="105" y="330" font-size="18" fill="#8d8272" text-anchor="middle">宮崎県</text>${lines}${pins}
  <g font-size="15" fill="#2a1f24"><path d="M300 640h36" stroke="#2a1f24" stroke-width="4" stroke-dasharray="9 6"/><text x="346" y="645">鉄道</text><path d="M300 666h36" stroke="#2a1f24" stroke-width="4"/><text x="346" y="671">バス・車</text></g></svg>`;
  $("legs").innerHTML = pl.days.map((d, n) => `<li><h4><i style="background:${COL[n]}"></i>${T.dayMeta[n].d}</h4>${d.items.filter(i => i.leg && !/^(タクシー|飛行機|車$)/.test(i.leg[4])).map(i => `<div class="leg"><div><b>${i.leg[1]}</b>${i.leg[0]}</div><div class="mid">→</div><div class="to"><b>${i.leg[3]}</b>${i.leg[2]}</div><div class="by">${i.leg[4]}${i.tag ? `（${i.tag}）` : ""}　<a href="${gd(full(i.leg[0]), full(i.leg[2]), i.mode)}">経路を地図で見る</a></div></div>`).join("")}</li>`).join("");
};

const drawDays = () => {
  const pl = T.plans[plan], d = pl.days[day], m = T.dayMeta[day];
  $("dayTabs").innerHTML = T.dayMeta.map((x, i) => `<button class="day-tab" role="tab" id="tab${i}" aria-controls="dayPanel" aria-selected="${i === day}" tabindex="${i === day ? 0 : -1}" data-day="${i}">${i + 1}日目<small>${x.d}</small></button>`).join("");
  $("dayPanel").setAttribute("aria-labelledby", "tab" + day);
  $("dayPanel").innerHTML = `<div class="day-head"><div><p class="day-date">${m.d}・${pl.full}</p><h3>${m.s}</h3><p>${d.sum}</p>${m.sleep ? `<div class="sleep">宿泊：${m.sleep}</div>` : ""}</div>${img(m.img, "", true)}</div><ol class="timeline">${d.items.map(item).join("")}</ol>`;
};

const drawPlan = () => {
  $("planSwitch").innerHTML = IDS.map(k => { const p = T.plans[k]; return `<button class="plan-btn" data-plan="${k}" aria-pressed="${k === plan}">${img(p.img, k === "car" ? "馬ヶ背" : "", true)}<span class="in"><b>${p.full} ${p.pick ? '<span class="pill">おすすめ</span>' : ""}</b><span class="cost">2名 ${p.costText}</span><span class="one">${p.one}</span></span></button>`; }).join("");
  $("miniSwitch").innerHTML = IDS.map(k => `<button data-plan="${k}" aria-pressed="${k === plan}">${T.plans[k].name}</button>`).join("");
  const p = T.plans[plan];
  $("planNote").textContent = p.note;
  $("planParts").textContent = "2名分の内訳：" + p.parts.join("、") + "。";
  const row = (h, f) => `<tr><th scope="row">${h}</th>${IDS.map(k => `<td data-l="${T.plans[k].name}" class="${k === plan ? "on" : ""}">${f(T.plans[k])}</td>`).join("")}</tr>`;
  $("compare").innerHTML = `<thead><tr><th></th>${IDS.map(k => `<th scope="col">${T.plans[k].name}</th>`).join("")}</tr></thead><tbody>` +
    row("交通費（2名）", x => x.costText) + row("金曜の高千穂着", x => x.cmp.fri) + row("土曜の宮崎市着", x => x.cmp.sat) + row("乗り換え", x => x.cmp.change) +
    row("加えて行ける所", x => x.cmp.see) + row("鳥刺しの夜のお酒", x => x.cmp.drink) + row("気をつけたい点", x => x.cmp.weak) + "</tbody>";
  $("book").innerHTML = T.book.filter(b => b.p === "all" || b.p === plan || (b.p === "transit" && plan !== "car")).map(b => `<li><div class="d">${b.d}${b.s ? `<small>${b.s}</small>` : ""}</div><div><strong>${b.h}</strong><p>${b.t}</p></div></li>`).join("");
  const rows = [{ n: `交通（${p.full}）`, v: p.cost, t: "上の比較の内訳。目安を含む" }, ...T.budget];
  const sum = [0, 1].map(i => Math.round(rows.reduce((a, r) => a + r.v[i], 0) / 1000) * 1000);
  $("budget").innerHTML = `<thead><tr><th>項目</th><th>2名分</th><th>補足</th></tr></thead><tbody>${rows.map(r => `<tr><th scope="row">${r.n}</th><td class="num" data-l="2名分">${range(r.v)}</td><td data-l="補足">${r.t}</td></tr>`).join("")}<tr class="total"><th scope="row">合計</th><td class="num" data-l="2名分">約${range(sum)}</td><td data-l="補足">1人あたり 約${range(sum.map(x => x / 2))}</td></tr></tbody>`;
  drawMap(); drawDays();
};

document.addEventListener("click", e => {
  const a = e.target.closest("[data-plan]"), b = e.target.closest("[data-day]");
  if (a) {
    plan = a.dataset.plan;
    try { localStorage.setItem("asuka-kyushu-plan", plan); } catch (x) {}
    const box = a.parentElement.id, top = $(box).getBoundingClientRect().top;
    drawPlan();
    window.scrollBy({ top: $(box).getBoundingClientRect().top - top, behavior: "instant" });
    document.querySelector(`#${box} [data-plan="${plan}"]`).focus({ preventScroll: true });
  } else if (b) { day = +b.dataset.day; drawDays(); $("tab" + day).focus({ preventScroll: true }); }
});
$("dayTabs").addEventListener("keydown", e => {
  const s = { ArrowRight: 1, ArrowLeft: 2 }[e.key];
  if (s) { day = (day + s) % 3; drawDays(); $("tab" + day).focus({ preventScroll: true }); }
});

$("toriGrid").innerHTML = T.torisashi.map(c => card(c)).join("");
$("sightGrid").innerHTML = T.sights.map(c => card(c)).join("");
$("onsenGrid").innerHTML = T.onsen.map(c => card(c)).join("");
$("foodGrid").innerHTML = T.food.map(c => card(c)).join("");
$("stayTable").innerHTML = `<thead><tr><th>宿</th><th>1室2名・1泊</th><th>評価</th><th>特徴</th><th>場所</th></tr></thead><tbody>${T.stays.map(s => `<tr><th scope="row">${s.n}<br><span class="small muted">${s.m}</span></th><td class="num" data-l="1室2名・1泊">${s.price}</td><td class="num" data-l="評価">${s.s}</td><td data-l="特徴">${s.p}</td><td data-l="場所"><a href="${gm(s.q)}">地図で見る</a></td></tr>`).join("")}</tbody>`;
$("rainList").innerHTML = T.rain.map(([a, b]) => `<li><strong>${a}</strong>${b}</li>`).join("");
$("packList").innerHTML = T.pack.map(x => `<li>${x}</li>`).join("");
$("sourceList").innerHTML = T.sources.map(([n, u]) => `<li><a href="${u}">${n}</a></li>`).join("");
$("sourceNote").textContent = T.sourceNote;
$("creditList").innerHTML = Object.values(P).map(p => `<li>${p.alt}：<a href="https://commons.wikimedia.org/wiki/File:${encodeURIComponent(p.file)}">${p.by}</a>（${p.lic}）</li>`).join("");

const KEY = "asuka-kyushu-checklist-v1";
let done = {};
try { done = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) {}
$("checklist").innerHTML = T.check.map(([id, t, w]) => `<li><label><input type="checkbox" id="c-${id}" ${done[id] ? "checked" : ""}><span>${t}</span><span class="when">${w}</span></label></li>`).join("");
$("checklist").addEventListener("change", e => { done[e.target.id.slice(2)] = e.target.checked; try { localStorage.setItem(KEY, JSON.stringify(done)); } catch (x) {} });

for (let i = 0; i < 14; i++) {
  const s = document.createElement("span");
  s.className = "petal";
  s.style.cssText = `left:${Math.random() * 100}%;animation-duration:${9 + Math.random() * 10}s;animation-delay:${-Math.random() * 15}s`;
  $("petals").append(s);
}
drawPlan();
}
