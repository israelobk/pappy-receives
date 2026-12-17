const packages = [
  {
    id: "PPR-2026-10482",
    name: "12 cartons of provisions",
    vendor: "Kenny Stores",
    date: "Today, 9:42 AM",
    status: "In transit",
    tone: "green",
    icon: "▦",
  },
  {
    id: "PPR-2026-10471",
    name: "Fashion items · 2 bags",
    vendor: "Ola Fashion",
    date: "Yesterday, 4:18 PM",
    status: "At Pappy hub",
    tone: "orange",
    icon: "◈",
  },
  {
    id: "PPR-2026-10433",
    name: "Phone accessories · 1 carton",
    vendor: "Market Hub",
    date: "Dec 15, 11:07 AM",
    status: "Ready for pickup",
    tone: "green",
    icon: "▤",
  },
  {
    id: "PPR-2026-10391",
    name: "Household items · 3 parcels",
    vendor: "Kenny Stores",
    date: "Dec 13, 2:25 PM",
    status: "Delivered",
    tone: "green",
    icon: "✓",
  },
];
function showTracking(id) {
  const p = packages.find(
    (x) => x.id.toLowerCase() === id.trim().toLowerCase(),
  );
  const box = document.getElementById("trackResult");
  if (!box) return;
  box.classList.remove("hidden");
  if (!p) {
    box.innerHTML =
      '<div class="notice">Package not found. Check the tracking number and try again.</div>';
    return;
  }
  const delivered = p.status === "Delivered",
    hub = p.status === "At Pappy hub" || p.status === "Ready for pickup";
  box.innerHTML = `<div class="card" style="margin-top:16px"><div style="display:flex;justify-content:space-between;gap:12px"><div><strong>${p.id}</strong><div style="font-size:11px;color:#87928d;margin-top:4px">${p.name} · ${p.vendor}</div></div><span class="status ${p.tone}">${p.status}</span></div><div class="timeline"><div class="step done"><b></b>Received</div><div class="step done"><b></b>At hub</div><div class="step ${hub || delivered ? "done" : ""}"><b></b>Ready</div><div class="step ${delivered ? "done" : ""}"><b></b>Delivered</div></div></div>`;
}
document.addEventListener("click", (e) => {
  const t = e.target.closest("[data-track]");
  if (t) showTracking(t.dataset.track);
  const menu = e.target.closest("#mobileMenu");
  if (menu) document.querySelector(".sidebar").classList.toggle("open");
});
document
  .querySelectorAll(".nav-link")
  .forEach((a) =>
    a.addEventListener("click", () =>
      document.querySelector(".sidebar").classList.remove("open"),
    ),
  );
const form = document.getElementById("trackForm");
if (form)
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    showTracking(document.getElementById("trackingInput").value);
  });
