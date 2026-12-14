(function () {
  const T = window.TRIP;
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  // Photos come from photos.js: fixed, small Wikimedia Commons thumbnails (no searching at load time).
  const P = window.PHOTOS || {};
  const usedPhotos = new Set();
  function photo(key, cls, alt, opts = {}) {
    const p = P[key];
    if (!p) return `<div class="img ${cls}"></div>`;
    usedPhotos.add(key);
    const src = opts.big ? p.big : p.src;
    const srcset = opts.big ? "" : `srcset="${esc(p.srcset)}" sizes="(max-width: 760px) 92vw, 360px"`;
    const load = opts.big ? `fetchpriority="high"` : `loading="lazy"`;
    return `<div class="img ${cls}"><img src="${esc(src)}" ${srcset} ${load} decoding="async" alt="${esc(alt || p.title)}" onerror="this.remove()"><a class="credit" href="${esc(p.page)}" target="_blank" rel="noopener">Photo: ${esc(p.author)} · ${esc(p.license)}</a></div>`;
  }
  const kindLabel = { travel: "Travel", see: "See", eat: "Eat", stay: "Stay" };
  const placeIndex = {};
  [...T.food, ...T.sights].forEach((p) => (placeIndex[p.id] = p));

  // ---------- Header ----------
  $("tripTitle").textContent = T.title;
  $("tripDates").textContent = T.dates;
  if (T.eyebrow) document.querySelector(".eyebrow").textContent = T.eyebrow;
  if (T.glanceLead) $("glanceLead").textContent = T.glanceLead;

  const heroP = P[T.heroImage];
  if (heroP) {
    usedPhotos.add(T.heroImage);
    $("heroImg").innerHTML = `<img src="${esc(heroP.big)}" fetchpriority="high" decoding="async" alt="">`;
    $("heroImg").insertAdjacentHTML("afterend", `<a class="credit" href="${esc(heroP.page)}" target="_blank" rel="noopener">Photo: ${esc(heroP.author)} · ${esc(heroP.license)}</a>`);
  }

  // Petals
  const petals = document.querySelector(".petals");
  for (let i = 0; i < 18; i++) {
    const p = document.createElement("span");
    p.className = "petal";
    p.style.left = Math.random() * 100 + "%";
    p.style.animationDuration = 9 + Math.random() * 10 + "s";
    p.style.animationDelay = -Math.random() * 15 + "s";
    p.style.transform = `scale(${0.6 + Math.random() * 0.8})`;
    petals.appendChild(p);
  }

  // ---------- Glance ----------
  $("glanceGrid").innerHTML = T.glance
    .map((g) => `<div class="glance"><div class="label">${esc(g.label)}</div><div class="value">${esc(g.value)}</div><div class="note">${esc(g.note)}</div></div>`)
    .join("");

  // ---------- Map ----------
  if (window.L) {
    const map = L.map("map", { scrollWheelZoom: false });
    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 18,
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
    }).addTo(map);
    T.mapStops.forEach((s) => {
      const optional = /optional/i.test(s.name);
      const m = L.circleMarker([s.lat, s.lng], {
        radius: 9, color: "#fff", weight: 3, fillColor: optional ? "#8a7b81" : "#c25c74", fillOpacity: 1,
      }).addTo(map);
      m.bindPopup(`<b>${esc(s.name)}</b><br>${esc(s.day)}<br><a target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(s.name.replace(/\(.*\)/, "") + " Japan")}">Open in Google Maps</a>`);
    });
    const byName = (n) => T.mapStops.find((s) => s.name.startsWith(n));
    const loop = T.route.map(byName).filter(Boolean).map((s) => [s.lat, s.lng]);
    L.polyline(loop, { color: "#7a2e3a", weight: 3, opacity: 0.7, dashArray: "6 8" }).addTo(map);
    map.fitBounds(L.latLngBounds(T.mapStops.map((s) => [s.lat, s.lng])).pad(0.12));
  }

  // ---------- Days ----------
  const tabs = $("dayTabs");
  const panels = $("dayPanels");
  T.days.forEach((d, i) => {
    tabs.insertAdjacentHTML(
      "beforeend",
      `<button class="day-tab" role="tab" aria-selected="${i === 1}" aria-controls="${d.id}" id="tab-${d.id}">${esc(d.tag)}<small>${esc(d.date.split(",")[0])}</small></button>`
    );
    const items = d.items
      .map((it) => {
        const p = placeIndex[it.place];
        const links = p ? `<div class="tl-links"><a href="${p.maps}" target="_blank" rel="noopener">Map</a><a href="#card-${p.id}">More</a></div>` : "";
        return `<li class="tl-item">
          <div class="tl-time">${esc(it.time)}</div>
          <div class="tl-dot k-${it.kind}"></div>
          <div class="tl-body"><h4><span class="kind k-${it.kind}">${kindLabel[it.kind]}</span>${esc(it.title)}</h4><p>${esc(it.text)}</p>${links}</div>
        </li>`;
      })
      .join("");
    panels.insertAdjacentHTML(
      "beforeend",
      `<div class="day-panel ${i === 1 ? "active" : ""}" role="tabpanel" id="${d.id}" aria-labelledby="tab-${d.id}">
        <div class="day-head">
          <div>
            <div class="day-date">${esc(d.date)}</div>
            <h3>${esc(d.title)}</h3>
            <p class="lead">${esc(d.summary)}</p>
            <div class="sleep">Sleep: ${esc(d.sleep)}</div>
          </div>
          ${photo(d.img, "day-img", d.title)}
        </div>
        <ul class="timeline">${items}</ul>
      </div>`
    );
  });
  tabs.addEventListener("click", (e) => {
    const btn = e.target.closest(".day-tab");
    if (!btn) return;
    tabs.querySelectorAll(".day-tab").forEach((b) => b.setAttribute("aria-selected", b === btn));
    panels.querySelectorAll(".day-panel").forEach((p) => p.classList.toggle("active", p.id === btn.getAttribute("aria-controls")));
  });

  const od = T.optionalDay;
  $("optionalDay").innerHTML = `<h3 style="font-size:1.6rem;color:var(--plum)">${esc(od.title)}</h3><p class="lead">${esc(od.intro)}</p>
    <div class="option-grid">${od.options
      .map((o) => card({ name: o.name, text: o.text, img: o.img, maps: o.maps }))
      .join("")}</div>`;

  // ---------- Cards ----------
  function card(o) {
    const actions = [
      o.maps ? `<a href="${o.maps}" target="_blank" rel="noopener">Google Maps</a>` : "",
      o.link ? `<a href="${o.link}" target="_blank" rel="noopener">Check prices</a>` : "",
    ].join("");
    return `<article class="card" ${o.id ? `id="card-${o.id}"` : ""}>
      ${photo(o.img, "", o.name)}
      <div class="content">
        ${o.level ? `<div><span class="level">${esc(o.level)}</span></div>` : ""}
        ${o.meta ? `<div class="meta">${esc(o.meta)}</div>` : ""}
        <h4>${esc(o.name)}</h4>
        <p>${esc(o.text)}</p>
        ${actions ? `<div class="actions">${actions}</div>` : ""}
      </div>
    </article>`;
  }

  $("eventGrid").innerHTML = T.events.map((e) => card({ name: e.name, meta: e.when, text: e.text, img: e.img, maps: e.maps })).join("");
  $("sightGrid").innerHTML = T.sights.map((s) => card({ id: s.id, name: s.name, meta: s.area, text: s.text, img: s.img, maps: s.maps })).join("");
  $("outdoorGrid").innerHTML = (T.outdoors || []).map((s) => card({ name: s.name, meta: s.area, text: s.text, img: s.img, maps: s.maps })).join("");
  $("foodGrid").innerHTML = T.food.map((f) => card({ id: f.id, name: f.name, meta: f.where, text: f.text, img: f.img, maps: f.maps })).join("");
  $("stayBlocks").innerHTML = T.stays
    .map(
      (b) => `<div class="stay-block"><h3>${esc(b.night)}</h3><p class="lead">${esc(b.note)}</p>
      <div class="card-grid small">${b.options.map((o) => card({ name: o.name, level: o.level, text: o.text, img: o.img, maps: o.maps, link: o.link })).join("")}</div></div>`
    )
    .join("");

  // ---------- Tables ----------
  $("transportTable").innerHTML =
    `<thead><tr><th>Leg</th><th>How</th><th>Time</th><th>Cost (adult)</th></tr></thead><tbody>` +
    T.transport.map((r) => `<tr><td><strong>${esc(r.leg)}</strong></td><td>${esc(r.how)}</td><td>${esc(r.time)}</td><td>${esc(r.cost)}</td></tr>`).join("") +
    `</tbody>`;
  $("passGrid").innerHTML = T.passes.map((p) => `<div class="pass"><h4>${esc(p.title)}</h4><p>${esc(p.text)}</p></div>`).join("");
  $("budgetNote").textContent = T.budget.note;
  $("budgetTable").innerHTML =
    `<thead><tr><th></th><th>Lean</th><th>Mid</th><th>Comfort</th></tr></thead><tbody>` +
    T.budget.rows
      .map((r, i, a) => `<tr class="${i === a.length - 1 ? "total" : ""}"><td>${esc(r.item)}</td><td>${esc(r.lean)}</td><td>${esc(r.mid)}</td><td>${esc(r.comfy)}</td></tr>`)
      .join("") +
    `</tbody>`;

  $("rainList").innerHTML = T.rain.map((r) => `<li><strong>${esc(r.where)}</strong>${esc(r.text)}</li>`).join("");
  $("packList").innerHTML = T.packing.map((p) => `<li>${esc(p)}</li>`).join("");

  // ---------- Checklist (saved locally) ----------
  const KEY = "kyushu-trip-checklist-v1";
  const saved = JSON.parse(localStorage.getItem(KEY) || "{}");
  $("checkList").innerHTML = T.checklist
    .map(
      (c, i) => `<li><label><input type="checkbox" data-i="${i}" ${saved[i] ? "checked" : ""}/><span>${esc(c.text)}</span><em class="when">${esc(c.when)}</em></label></li>`
    )
    .join("");
  $("checkList").addEventListener("change", (e) => {
    if (e.target.matches("input[type=checkbox]")) {
      saved[e.target.dataset.i] = e.target.checked;
      localStorage.setItem(KEY, JSON.stringify(saved));
    }
  });

  $("sourceList").innerHTML = T.sources.map((s) => `<li><a href="${s.url}" target="_blank" rel="noopener">${esc(s.name)}</a></li>`).join("");

  // ---------- Photo credits ----------
  $("creditList").innerHTML = [...usedPhotos]
    .map((k) => P[k])
    .map((p) => `<li><a href="${esc(p.page)}" target="_blank" rel="noopener">${esc(p.title)}</a> by ${esc(p.author)}, ${esc(p.license)}</li>`)
    .join("");
})();
