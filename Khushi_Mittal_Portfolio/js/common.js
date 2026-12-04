/* Shared helpers and the resume template (used by index.html and resume.html). */
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const short = u => u.replace(/^https?:\/\/(www\.)?/, "");
const link = (u, text) => `<a href="${esc(u)}" target="_blank" rel="noopener">${esc(text)}</a>`;

function resumeHTML(D) {
  const sec = (t, body) => body ? `<section><h2>${t}</h2>${body}</section>` : "";
  const ul = a => a.length ? `<ul>${a.map(x => `<li>${esc(x)}</li>`).join("")}</ul>` : "";
  const row = (a, b) => `<div class="r-row"><strong>${esc(a)}</strong><span>${esc(b)}</span></div>`;
  const join = a => a.filter(Boolean).map(esc).join(" · ");
  return `<h1>${esc(D.name)}</h1>
<p class="r-title">${esc(D.title)}</p>
<p>${join([D.location, D.phone])} · <a href="mailto:${esc(D.email)}">${esc(D.email)}</a></p>
<p>${D.linkedin ? "LinkedIn: " + link(D.linkedin, short(D.linkedin)) : ""}${D.github ? " · GitHub: " + link(D.github, short(D.github)) : ""}</p>
${sec("Professional summary", `<p>${esc(D.summary)} ${esc(D.objective)}</p>`)}
${sec("Education", [...D.education].reverse().map(e => row(e.degree, e.years || e.passing) + `<p>${join([e.school, e.board, e.score, e.note])}</p>`).join(""))}
${sec("Technical skills", D.skills.map(([c, a]) => `<p><strong>${esc(c)}:</strong> ${esc(a.join(", "))}</p>`).join(""))}
${sec("Experience", D.experience.map(x => row(`${x.role}, ${x.org} (${x.type})`, x.duration) + ul(x.points)).join(""))}
${sec("Projects", D.projects.map(p => `<p><strong>${esc(p.name)} – ${esc(p.sub)}</strong>${p.stack ? " | " + p.stack.map(([k, a]) => esc(k + ": " + a.join(", "))).join("; ") : p.tech.length ? " | " + esc(p.tech.join(", ")) : ""}</p>` + ul([p.overview, p.solution])).join(""))}
${sec("Certifications", ul(D.certifications.map(c => `${c.name} – ${c.org}, ${c.date}`)))}
${sec("Achievements and activities", ul(Object.values(D.achievements).flat()))}
${sec("Additional information", `<p>Languages: ${esc(D.languages.join(", "))}</p>`)}`;
}
