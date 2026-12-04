// ---------- Typing effect ----------
(function () {
  const el = document.getElementById("typed");
  if (!el) return;
  const roles = JSON.parse(el.dataset.roles);
  let r = 0, c = 0, deleting = false;
  function tick() {
    const word = roles[r];
    el.textContent = word.substring(0, c);
    if (!deleting && c < word.length) { c++; setTimeout(tick, 90); }
    else if (!deleting) { deleting = true; setTimeout(tick, 1400); }
    else if (c > 0) { c--; setTimeout(tick, 45); }
    else { deleting = false; r = (r + 1) % roles.length; setTimeout(tick, 300); }
  }
  tick();
})();

// ---------- Scroll reveal + counters + skill bars ----------
const io = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (!e.isIntersecting) return;
    e.target.classList.add("in");
    e.target.querySelectorAll(".fill").forEach((f) => (f.style.width = f.dataset.level + "%"));
    e.target.querySelectorAll(".count").forEach(animateCount);
    io.unobserve(e.target);
  });
}, { threshold: 0.15 });
document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

function animateCount(el) {
  const target = +el.dataset.target;
  const start = performance.now(), dur = 1500;
  (function step(now) {
    const p = Math.min((now - start) / dur, 1);
    el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3)));
    if (p < 1) requestAnimationFrame(step);
  })(start);
}

// ---------- Project filters ----------
document.querySelectorAll("#filters button").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll("#filters button").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    const f = btn.dataset.f;
    document.querySelectorAll(".project").forEach((card) => {
      card.classList.toggle("hide", f !== "all" && card.dataset.tag !== f);
    });
  });
});

// ---------- Theme toggle (remembers choice) ----------
const root = document.documentElement;
try {
  const saved = localStorage.getItem("theme");
  if (saved) root.setAttribute("data-theme", saved);
} catch (e) {}
document.getElementById("themeBtn").addEventListener("click", () => {
  const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
  root.setAttribute("data-theme", next);
  try { localStorage.setItem("theme", next); } catch (e) {}
});

// ---------- Mobile menu ----------
const menu = document.getElementById("menu");
document.getElementById("burger").addEventListener("click", () => menu.classList.toggle("open"));
menu.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => menu.classList.remove("open")));

// ---------- Contact form -> opens the visitor's email app ----------
document.getElementById("contactForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const f = e.target;
  const subject = encodeURIComponent("Portfolio enquiry from " + f.cName.value);
  const body = encodeURIComponent(f.cMsg.value + "\n\n- " + f.cName.value + " (" + f.cEmail.value + ")");
  window.location.href = "mailto:" + f.dataset.email + "?subject=" + subject + "&body=" + body;
});

// ---------- Back to top + footer year ----------
const toTop = document.getElementById("toTop");
window.addEventListener("scroll", () => toTop.classList.toggle("show", window.scrollY > 600));
toTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
document.getElementById("yr").textContent = new Date().getFullYear();
