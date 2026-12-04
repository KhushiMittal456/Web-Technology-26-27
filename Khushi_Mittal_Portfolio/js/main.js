(() => {
const D = DATA;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const tags = a => a.map(t => `<span class="tag">${esc(t)}</span>`).join("");
const ul = a => `<ul>${a.map(x => `<li>${esc(x)}</li>`).join("")}</ul>`;
const todo = t => `<span class="todo">${esc(t)}</span>`;
const mono = s => esc(({"C":"C","C++":"C++","Java":"Jv","Python":"Py","HTML":"<>","CSS":"{}","JavaScript":"JS","MySQL":"SQL"})[s] || s.replace(/^(MS |Google |Microsoft )/, "").slice(0, 2)).replace(/&amp;(lt|gt);/g, "&$1;");
const put = (id, html) => { const el = $("#" + id); if (el) el.innerHTML = html; };

/* hero */
put("heroName", esc(D.name)); put("heroTitle", esc(D.title)); put("heroHead", esc(D.headline));
put("heroIntro", esc(D.intro)); put("heroGoal", `<strong>Career objective.</strong> ${esc(D.objective)}`);
put("heroSkills", tags(D.primary));
put("heroMeta", `<li>${esc(D.location)}</li><li><a href="mailto:${esc(D.email)}">${esc(D.email)}</a></li>
<li>${D.linkedin ? link(D.linkedin, "LinkedIn") : todo("LinkedIn to be added")}</li>
<li>${D.github ? link(D.github, "GitHub") : todo("GitHub to be added")}</li>`);
put("photo", D.photo ? `<img src="${esc(D.photo)}" alt="Portrait of ${esc(D.name)}" width="480" height="600">`
  : `<div class="ph" role="img" aria-label="Photo placeholder"><b>${esc(D.name.split(" ").map(w => w[0]).join(""))}</b><span>Photo to be added</span></div>`);

put("aboutList", D.about.map(([t, d]) => `<div class="about-row reveal"><h3>${esc(t)}</h3><p>${esc(d)}</p></div>`).join("") +
  `<div class="about-row reveal"><h3>Languages</h3><p>${esc(D.languages.join(", "))}</p></div>`);

put("eduList", D.education.map(e => `<li class="reveal"><span class="year">${esc(e.years || e.passing)}</span>
<div class="card"><h3>${esc(e.degree)}</h3><p>${esc(e.school)}${e.board ? " · " + esc(e.board) : ""}</p>
<dl><div><dt>Academic years</dt><dd>${e.years ? esc(e.years) : todo("To be added")}</dd></div>
<div><dt>Passing year</dt><dd>${esc(e.passing)}</dd></div>
<div><dt>CGPA / Percentage</dt><dd>${e.score ? esc(e.score) : todo("To be added")}</dd></div></dl>${e.note ? `<p>${esc(e.note)}</p>` : ""}</div></li>`).join(""));

const subject = s => `<details><summary>${esc(s.name)}</summary><div class="body">
${s.desc ? `<p>${esc(s.desc)}</p>` : ""}${(s.units || []).map(u => `<h4>${esc(u.title)}</h4>${ul(u.topics || [])}`).join("")}
${[["Programming languages", s.languages], ["Technologies", s.technologies], ["Concepts", s.concepts]].filter(x => x[1]?.length).map(([t, a]) => `<h4>${t}</h4>${tags(a)}`).join("")}
${s.practical ? `<h4>Practical knowledge</h4><p>${esc(s.practical)}</p>` : ""}</div></details>`;
put("courseList", D.coursework.map(c => `<details class="program"><summary>${esc(c.program)}</summary><div class="body">${
  c.semesters.length ? c.semesters.map(m => `<h3 class="sem">${esc(m.name)}</h3>${m.subjects.map(subject).join("")}`).join("")
  : `<p>${todo("Semester-wise subjects and units will be added from the official syllabus.")}</p>`}</div></details>`).join(""));

put("skillList", D.skills.map(([c, a]) => `<div class="card reveal"><h3>${esc(c)}</h3><ul class="skills">${a.map(s => `<li><i aria-hidden="true">${mono(s)}</i>${esc(s)}</li>`).join("")}</ul></div>`).join(""));

const shots = p => p.screenshots.length ? p.screenshots.map(s => `<img src="${esc(s)}" alt="${esc(p.name)} screenshot" loading="lazy">`).join("") : `<div class="shot">${todo("Screenshots to be added")}</div>`;
put("projectList", D.projects.map((p, i) => `<article class="card project reveal${p.featured ? " featured" : ""}">
<p class="kicker">${p.featured ? "Featured project" : "Project " + (i + 1)}</p><h3>${esc(p.name)}</h3><p class="sub">${esc(p.sub)}</p>
<p>${esc(p.overview)}</p><div>${p.stack ? p.stack.map(([k, a]) => `<p class="stack"><strong>${esc(k)}:</strong> ${tags(a)}</p>`).join("") : p.tech.length ? tags(p.tech) : todo("Technology stack to be added")}</div>
<details><summary>Project details</summary><div class="body"><h4>Problem statement</h4><p>${esc(p.problem)}</p><h4>Proposed solution</h4><p>${esc(p.solution)}</p>
<h4>Key features</h4>${ul(p.features)}<h4>My contribution</h4><p>${esc(p.contribution)}</p><h4>Screenshots</h4>${shots(p)}</div></details>
<p class="links">${p.github ? link(p.github, "GitHub repository") : todo("Repository link to be added")}${p.demo ? link(p.demo, "Live demo") : ""}</p></article>`).join(""));

put("expList", D.experience.length ? D.experience.map(x => `<div class="card reveal"><p class="kicker">${esc(x.type)} · ${esc(x.duration)}</p><h3>${esc(x.role)}</h3><p>${esc(x.org)}</p>${ul(x.points)}<div>${tags(x.tech)}</div><h4>Learning outcomes</h4><p>${esc(x.learning)}</p></div>`).join("")
  : `<div class="card empty"><h3>Open to internships and entry-level roles</h3><p>${todo("Internship and training details will be added here.")}</p><a class="btn ghost" href="#contact">Get in touch</a></div>`);

put("certList", D.certifications.map((c, i) => `<div class="card cert reveal"><button class="thumb" data-i="${i}" aria-label="Enlarge ${esc(c.name)} certificate"><img src="${esc(c.img)}" alt="${esc(c.name)} certificate" loading="lazy"></button>
<h3>${esc(c.name)}</h3><p>${esc(c.org)}<br><span class="small">Completed ${esc(c.date)}</span></p>${c.id ? `<p class="small id">Credential ID: ${esc(c.id)}</p>` : ""}<p>${esc(c.note)}</p>
<p class="links">${c.verify ? link(c.verify, "Verify online") : ""}${c.pdf ? link(c.pdf, "Open PDF") : ""}</p></div>`).join(""));
put("achList", Object.entries(D.achievements).map(([t, a]) => `<div class="card reveal"><h3>${esc(t)}</h3>${a.length ? ul(a) : `<p>${todo("To be added")}</p>`}</div>`).join(""));
put("interestList", D.interests.map(([t, d]) => `<div class="card reveal"><h3>${esc(t)}</h3><p>${esc(d)}</p></div>`).join(""));
put("resumeDoc", resumeHTML(D));

put("contactList", `<li><span>Email</span><a href="mailto:${esc(D.email)}">${esc(D.email)}</a></li>
<li><span>Phone</span><a href="tel:${esc(D.phone.replace(/\s/g, ""))}">${esc(D.phone)}</a></li>
<li><span>Location</span>${esc(D.location)}</li>
<li><span>LinkedIn</span>${D.linkedin ? link(D.linkedin, short(D.linkedin)) : todo("To be added")}</li>
<li><span>GitHub</span>${D.github ? link(D.github, short(D.github)) : todo("To be added")}</li>`);
put("footName", esc(D.name)); put("footTitle", esc(D.title));
put("footLinks", `${D.linkedin ? link(D.linkedin, "LinkedIn") : ""}${D.github ? link(D.github, "GitHub") : ""}<a href="mailto:${esc(D.email)}">Email</a>`);
put("footCopy", `© ${new Date().getFullYear()} ${esc(D.name)}. All rights reserved.`);
$("#footNav").innerHTML = $("#navLinks").innerHTML;

/* navigation: mobile menu and active-section highlight */
const menu = $("#menuBtn"), nav = $("#navLinks");
const setMenu = o => { nav.classList.toggle("open", o); menu.setAttribute("aria-expanded", o); };
menu.addEventListener("click", () => setMenu(!nav.classList.contains("open")));
nav.addEventListener("click", e => { if (e.target.closest("a")) setMenu(false); });
const links = $$("#navLinks a"), targets = links.map(a => $(a.getAttribute("href")));
const spy = () => {
  let cur = 0;
  targets.forEach((t, i) => { if (t.getBoundingClientRect().top <= 140) cur = i; });
  if (innerHeight + scrollY >= document.body.scrollHeight - 4) cur = targets.length - 1;
  links.forEach((a, i) => { a.classList.toggle("on", i === cur); i === cur ? a.setAttribute("aria-current", "true") : a.removeAttribute("aria-current"); });
};
addEventListener("scroll", spy, { passive: true }); spy();

/* theme */
const root = document.documentElement;
$("#themeBtn").addEventListener("click", () => {
  root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
  try { localStorage.setItem("theme", root.dataset.theme); } catch (_) {}
});

/* scroll reveal */
if ("IntersectionObserver" in window) {
  root.classList.add("js");
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: .08 });
  $$(".reveal").forEach(n => io.observe(n));
}

/* certificate lightbox */
const lb = $("#lb");
document.addEventListener("click", e => {
  const t = e.target.closest(".thumb");
  if (t) { const c = D.certifications[t.dataset.i]; $("#lbi").src = c.img; $("#lbi").alt = c.name + " certificate"; lb.showModal(); }
  else if (e.target === lb || e.target.id === "lbx") lb.close();
});

/* contact form */
const cf = $("#cf");
cf.addEventListener("submit", async e => {
  e.preventDefault();
  const st = $("#status"); let ok = true;
  $$("input,textarea", cf).forEach(x => {
    const v = x.value.trim();
    const msg = !v ? "This field is required."
      : x.type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ? "Enter a valid email address."
      : x.name === "message" && v.length < 10 ? "Write at least 10 characters." : "";
    x.nextElementSibling.textContent = msg; x.setAttribute("aria-invalid", !!msg);
    if (msg) ok = false;
  });
  if (!ok) { st.textContent = "Please fix the highlighted fields."; return; }
  const d = Object.fromEntries(new FormData(cf));
  if (!D.formEndpoint) {
    location.href = `mailto:${D.email}?subject=${encodeURIComponent(d.subject)}&body=${encodeURIComponent(d.message + "\n\nFrom: " + d.name + " (" + d.email + ")")}`;
    st.textContent = "Your email app should open with this message. It is sent only when you press Send there. If nothing opens, email " + D.email + ".";
    return;
  }
  const btn = $("button", cf); btn.disabled = true; st.textContent = "Sending…";
  try {
    const r = await fetch(D.formEndpoint, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify(d) });
    if (!r.ok) throw new Error();
    st.textContent = "Message sent. Thank you."; cf.reset();
  } catch (_) { st.textContent = "Could not send. Please email " + D.email + "."; }
  btn.disabled = false;
});

/* assistant: keyword answers from DATA, works offline */
const KB = [
  [/project|built|phish|studymate|dsa/i, () => "Projects: " + D.projects.map(p => `${p.name} (${p.sub})`).join("; ") + ".", "#projects"],
  [/intern|experience|job|work/i, () => D.experience.length ? D.experience.map(x => `${x.role}, ${x.org}`).join("; ") : "No internship is listed yet. Open to entry-level opportunities.", "#experience"],
  [/cert|ibm|achiev|competition|award/i, () => "Certifications: " + D.certifications.map(c => c.name).join("; ") + ".", "#certifications"],
  [/skill|stack|language|tool|tech/i, () => D.skills.map(([c, a]) => `${c}: ${a.join(", ")}`).join(". ") + ".", "#skills"],
  [/educat|degree|college|mca|bca|study|school/i, () => D.education.map(e => `${e.degree} (${e.years || e.passing})`).join("; ") + ".", "#education"],
  [/resume|cv/i, () => "You can view, print or download the resume.", "#resume"],
  [/contact|email|phone|hire|reach|linkedin|github/i, () => `Email: ${D.email}. Phone: ${D.phone}.`, "#contact"],
  [/\b(hi|hello|hey)\b/i, () => "Hello. Ask me about projects, skills, education, certifications or contact details."]
];
const chat = $("#chat"), log = $("#chatLog"), fab = $("#chatFab"), input = $("#chatIn");
const say = (text, me, href) => {
  const d = document.createElement("div"); d.className = "msg" + (me ? " me" : ""); d.textContent = text;
  if (href) { const a = document.createElement("a"); a.href = href; a.textContent = " Go to section →"; d.append(a); }
  log.append(d); log.scrollTop = log.scrollHeight;
};
const toggle = o => { chat.hidden = !o; fab.setAttribute("aria-expanded", o); if (o) input.focus(); };
fab.addEventListener("click", () => { toggle(chat.hidden); if (!chat.hidden && !log.children.length) say("Hello. Ask me about projects, skills, education, certifications or contact details."); });
$("#chatClose").addEventListener("click", () => toggle(false));
addEventListener("keydown", e => { if (e.key === "Escape") { toggle(false); setMenu(false); } });
$("#chatForm").addEventListener("submit", e => {
  e.preventDefault(); const q = input.value.trim(); if (!q) return;
  say(q, true); input.value = "";
  const hit = KB.find(([re]) => re.test(q));
  hit ? say(hit[1](), false, hit[2]) : say("I don't know that one. Try projects, skills, education, certifications or contact.");
});

/* current month calendar */
const now = new Date(), y = now.getFullYear(), m = now.getMonth();
let h = `<p class="cal-head">${now.toLocaleString("en-US", { month: "long", year: "numeric" })}</p><div class="cal-grid">` +
  ["Su","Mo","Tu","We","Th","Fr","Sa"].map(x => `<b>${x}</b>`).join("") + "<span></span>".repeat(new Date(y, m, 1).getDay());
for (let d = 1; d <= new Date(y, m + 1, 0).getDate(); d++) h += `<span${d === now.getDate() ? ' class="today"' : ""}>${d}</span>`;
put("cal", h + "</div>");
})();
