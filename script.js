/* Bihta Cricket Academy - edit the CONFIG block below to update content. */
const CONFIG = {
  whatsapp: "917050212100", // number that receives admission enquiries (country code + number)
  social: { instagram: "", facebook: "", youtube: "" }, // paste official profile URLs here
  programs: [
    { icon: "🌱", name: "Foundation", text: "For beginners. Basics of batting, bowling and fielding." },
    { icon: "📈", name: "Intermediate", text: "For players with some experience. Technique and match skills." },
    { icon: "🚀", name: "Performance", text: "For serious players. Advanced skills, fitness and match play." },
    { icon: "☀️", name: "Holiday Camp", text: "Short intensive camps during school holidays." }
  ],
  players: [ // SAMPLE placeholders. Replace with real players.
    { name: "Player Name", role: "Batter", achievement: "Add achievement here" },
    { name: "Player Name", role: "Bowler", achievement: "Add achievement here" },
    { name: "Player Name", role: "All-rounder", achievement: "Add achievement here" }
  ],
  results: [ // SAMPLE placeholders
    { date: "Date to be added", match: "Academy XI vs Opponent", result: "Result to be added" },
    { date: "Date to be added", match: "Academy XI vs Opponent", result: "Result to be added" }
  ],
  tournaments: [ // SAMPLE placeholders
    { date: "Date to be announced", name: "Tournament name", info: "Venue and details to be added" },
    { date: "Date to be announced", name: "Tournament name", info: "Venue and details to be added" }
  ],
  photos: [ // replace src with your own images in assets/img/
    { src: "assets/img/nets.svg", cat: "batting", cap: "Net practice" },
    { src: "assets/img/bowl.svg", cat: "bowling", cap: "Bowling spell" },
    { src: "assets/img/field.svg", cat: "fielding", cap: "Fielding drill" },
    { src: "assets/img/fit.svg", cat: "fitness", cap: "Fitness session" },
    { src: "assets/img/match.svg", cat: "matches", cap: "Match day" },
    { src: "assets/img/machine.svg", cat: "batting", cap: "Bowling machine" },
    { src: "assets/img/keeper.svg", cat: "fielding", cap: "Wicket keeping" },
    { src: "assets/img/team.svg", cat: "matches", cap: "Team photo" }
  ],
  videos: [ // paste the 11-character YouTube ID, e.g. "dQw4w9WgXcQ"
    { id: "", title: "Academy highlights" },
    { id: "", title: "Batting session" },
    { id: "", title: "Match day" }
  ]
};

const $ = (s, r = document) => r.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

/* Render content */
$("#programGrid").innerHTML = CONFIG.programs.map(p => `<article class="card rv"><div class="ico" aria-hidden="true">${p.icon}</div><h3>${esc(p.name)}</h3><p>${esc(p.text)}</p></article>`).join("");
$("#prog").insertAdjacentHTML("beforeend", CONFIG.programs.map(p => `<option>${esc(p.name)}</option>`).join(""));
$("#playerGrid").innerHTML = CONFIG.players.map(p => `<article class="card player rv"><div class="avatar" role="img" aria-label="Photo placeholder"></div><h3>${esc(p.name)}</h3><span class="tag">${esc(p.role)}</span><div class="stat"><span>Achievement</span><span>${esc(p.achievement)}</span></div><p class="note" style="margin-top:.6rem">Sample placeholder</p></article>`).join("");
$("#resultList").innerHTML = CONFIG.results.map(r => `<div class="item rv"><span>${esc(r.date)}</span><strong>${esc(r.match)}</strong><span>${esc(r.result)}</span></div>`).join("");
$("#tourList").innerHTML = CONFIG.tournaments.map(t => `<div class="item rv"><span>${esc(t.date)}</span><strong>${esc(t.name)}</strong><span>${esc(t.info)}</span></div>`).join("");
$("#vidGrid").innerHTML = CONFIG.videos.map((v, i) => `<div><div class="vid" data-id="${esc(v.id)}">${v.id
  ? `<button type="button" aria-label="Play video: ${esc(v.title)}"><span class="play">▶</span><span>${esc(v.title)}</span></button>`
  : `<div style="text-align:center;padding:1rem"><span class="play" style="margin:0 auto .5rem">▶</span><span>${esc(v.title)}</span><br><span class="note">Placeholder: add YouTube ID</span></div>`}</div></div>`).join("");
$("#vidGrid").addEventListener("click", e => {
  const box = e.target.closest(".vid[data-id]"); if (!box || !box.dataset.id || !e.target.closest("button")) return;
  box.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(box.dataset.id)}?autoplay=1" title="Academy video" allow="accelerometer; autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>`;
});
$("#soc").innerHTML = [["instagram", "Instagram"], ["facebook", "Facebook"], ["youtube", "YouTube"]].map(([k, n]) =>
  CONFIG.social[k] ? `<a href="${esc(CONFIG.social[k])}" target="_blank" rel="noopener">${n}</a>` : `<span title="Link coming soon">${n} (coming soon)</span>`).join("");
$("#yr").textContent = new Date().getFullYear();

/* Gallery + lightbox */
const cats = ["all", ...new Set(CONFIG.photos.map(p => p.cat))];
$("#filters").innerHTML = cats.map(c => `<button type="button" class="chip" data-cat="${c}" aria-pressed="${c === "all"}">${c[0].toUpperCase() + c.slice(1)}</button>`).join("");
$("#galGrid").innerHTML = CONFIG.photos.map((p, i) => `<button type="button" data-i="${i}" data-cat="${p.cat}" aria-label="View photo: ${esc(p.cap)}"><img src="${esc(p.src)}" alt="${esc(p.cap)}" width="800" height="600" loading="lazy"></button>`).join("");
$("#filters").addEventListener("click", e => {
  const b = e.target.closest(".chip"); if (!b) return;
  document.querySelectorAll(".chip").forEach(c => c.setAttribute("aria-pressed", c === b));
  document.querySelectorAll("#galGrid button").forEach(g => g.hidden = b.dataset.cat !== "all" && g.dataset.cat !== b.dataset.cat);
});
const lb = $("#lb"); let cur = 0;
const visible = () => [...document.querySelectorAll("#galGrid button:not([hidden])")].map(b => +b.dataset.i);
function show(i) { const p = CONFIG.photos[i]; cur = i; $("#lbImg").src = p.src; $("#lbImg").alt = p.cap; $("#lbCap").textContent = p.cap; }
function step(d) { const v = visible(); show(v[(v.indexOf(cur) + d + v.length) % v.length]); }
$("#galGrid").addEventListener("click", e => { const b = e.target.closest("button"); if (!b) return; show(+b.dataset.i); lb.showModal(); $("#lbPrev").classList.remove("hide"); $("#lbNext").classList.remove("hide"); });
$("#lbPrev").onclick = () => step(-1); $("#lbNext").onclick = () => step(1); $("#lbClose").onclick = () => lb.close();
lb.addEventListener("click", e => { if (e.target === lb) lb.close(); });
lb.addEventListener("keydown", e => { if (e.key === "ArrowLeft") step(-1); if (e.key === "ArrowRight") step(1); });

/* Menu */
const menuBtn = $("#menuBtn"), drawer = $("#drawer");
function toggleMenu(open) { drawer.classList.toggle("open", open); menuBtn.setAttribute("aria-expanded", open); menuBtn.innerHTML = open ? "&#10005;" : "&#9776;"; menuBtn.setAttribute("aria-label", open ? "Close menu" : "Open menu"); }
menuBtn.onclick = () => toggleMenu(!drawer.classList.contains("open"));
drawer.addEventListener("click", e => { if (e.target.closest("a")) toggleMenu(false); });
document.addEventListener("keydown", e => { if (e.key === "Escape") toggleMenu(false); });

/* Reveal, scoreboard counters, active nav */
const seen = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); seen.unobserve(e.target); } }), { threshold: .12 });
document.querySelectorAll(".rv").forEach(el => seen.observe(el));
function count(el) {
  const to = +el.dataset.count; if (reduce) { el.textContent = to; return; }
  let n = 0; const t = setInterval(() => { n++; el.textContent = n; if (n >= to) clearInterval(t); }, Math.max(40, 900 / to));
}
const cnt = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { count(e.target); cnt.unobserve(e.target); } }), { threshold: .6 });
document.querySelectorAll("[data-count]").forEach(el => cnt.observe(el));
const links = [...document.querySelectorAll(".dnav a")];
const nav = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) links.forEach(a => a.classList.toggle("on", a.getAttribute("href") === "#" + e.target.id)); }), { rootMargin: "-40% 0px -55% 0px" });
document.querySelectorAll("main section[id]").forEach(s => nav.observe(s));

/* Admission form */
const form = $("#adm");
const clean = v => v.replace(/[\s\-+()]/g, "").replace(/^(91|0)(?=\d{10}$)/, "");
const phoneOk = v => /^[6-9]\d{9}$/.test(clean(v));
$("#same").onchange = e => { if (e.target.checked) $("#wa").value = $("#mobile").value; };
$("#photo").onchange = e => {
  const f = e.target.files[0], pv = $("#preview"); $("#e-photo").textContent = ""; pv.hidden = true;
  if (!f) return;
  if (!/^image\/(jpeg|png|webp)$/.test(f.type)) { $("#e-photo").textContent = "Choose a JPG, PNG or WebP image."; e.target.value = ""; return; }
  if (f.size > 3 * 1024 * 1024) { $("#e-photo").textContent = "Photo is larger than 3 MB. Choose a smaller one."; e.target.value = ""; return; }
  pv.src = URL.createObjectURL(f); pv.hidden = false;
};
function validate() {
  const v = id => form.elements[id] ? form.elements[id].value.trim() : "";
  const errs = {};
  if (!/^[A-Za-z\u0900-\u097F .'-]{3,}$/.test(v("name"))) errs.name = "Enter the student's full name (letters only, at least 3).";
  if (!v("dob")) errs.dob = "Select the date of birth.";
  else { const d = new Date(v("dob")), now = new Date(), age = (now - d) / 31557600000; if (d > now || age < 4 || age > 30) errs.dob = "Enter a valid date of birth (age 4 to 30)."; }
  if (!form.elements.gender.value) errs.gender = "Select a gender.";
  if (!/^[A-Za-z\u0900-\u097F .'-]{3,}$/.test(v("parent"))) errs.parent = "Enter the parent or guardian's full name.";
  if (!phoneOk(v("mobile"))) errs.mobile = "Enter a valid 10-digit Indian mobile number.";
  if (!phoneOk(v("wa"))) errs.wa = "Enter a valid 10-digit WhatsApp number.";
  if (v("addr").length < 10) errs.addr = "Enter the full address (at least 10 characters).";
  if (v("exp").length < 2) errs.exp = "Describe previous experience, or write None.";
  if (!v("level")) errs.level = "Select a training level.";
  if (!v("prog")) errs.prog = "Select a coaching program.";
  if (!$("#terms").checked) errs.terms = "Please tick the box to continue.";
  return errs;
}
function refNo() {
  const d = new Date(), p = n => String(n).padStart(2, "0"), a = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const r = crypto.getRandomValues(new Uint8Array(4)); return `BCA-${String(d.getFullYear()).slice(2)}${p(d.getMonth() + 1)}${p(d.getDate())}-${[...r].map(x => a[x % a.length]).join("")}`;
}
form.addEventListener("submit", e => {
  e.preventDefault();
  const errs = validate();
  ["name", "dob", "gender", "parent", "mobile", "wa", "addr", "exp", "level", "prog", "terms"].forEach(k => {
    $("#e-" + k).textContent = errs[k] || "";
    const el = form.elements[k] || $("#" + k); if (el && el.setAttribute) el.setAttribute("aria-invalid", !!errs[k]);
  });
  const first = Object.keys(errs)[0];
  if (first) { (form.elements[first] && form.elements[first].focus ? form.elements[first] : $("#" + first)).focus(); return; }
  const f = k => form.elements[k].value.trim(), ref = refNo();
  const msg = `Hello Bihta Cricket Academy, I would like to enquire about admission.\n\nReference: ${ref}\nStudent: ${f("name")}\nDOB: ${f("dob")}\nGender: ${form.elements.gender.value}\nParent/Guardian: ${f("parent")}\nMobile: ${clean(f("mobile"))}\nWhatsApp: ${clean(f("wa"))}\nAddress: ${f("addr")}\nExperience: ${f("exp")}\nLevel: ${f("level")}\nProgram: ${f("prog")}`;
  $("#ref").textContent = ref;
  $("#waLink").href = `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(msg)}`;
  form.hidden = true; $("#done").hidden = false; $("#formPanel").classList.add("ok"); $("#done").scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "center" });
});
$("#again").onclick = () => { $("#done").hidden = true; form.hidden = false; $("#formPanel").classList.remove("ok"); };

/* Banner viewer */
$("#bannerBtn").onclick = () => { $("#lbImg").src = "assets/img/banner.webp"; $("#lbImg").alt = "Bihta Cricket Academy admission open banner"; $("#lbCap").textContent = "Admission open"; $("#lbPrev").classList.add("hide"); $("#lbNext").classList.add("hide"); lb.showModal(); };

/* 3D tilt (mouse only, off for reduced motion) */
if (!reduce && matchMedia("(hover:hover) and (pointer:fine)").matches) {
  let cur = null;
  const clear = t => { if (t) ["--rx", "--ry", "--gx", "--gy"].forEach(v => t.style.removeProperty(v)); };
  document.addEventListener("pointermove", e => {
    const t = e.target.closest(".card,.media,.banner,.tiltbox");
    if (t !== cur) { clear(cur); cur = t; }
    if (!t) return;
    const r = t.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
    t.style.setProperty("--rx", ((.5 - y) * 12).toFixed(1) + "deg"); t.style.setProperty("--ry", ((x - .5) * 14).toFixed(1) + "deg");
    t.style.setProperty("--gx", (x * 100).toFixed(0) + "%"); t.style.setProperty("--gy", (y * 100).toFixed(0) + "%");
  });
  document.addEventListener("pointerleave", () => { clear(cur); cur = null; });
}
