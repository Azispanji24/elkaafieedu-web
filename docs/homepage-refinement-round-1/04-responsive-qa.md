# 04 — Responsive QA (Round 1)

**Project:** El-Kaafie Center (`elkaafieedu-web`)  
**Tested URL:** `http://localhost:3000`

---

## 1. Viewports Tested
- **Desktop:** `1440x900` (`html`/`body` width `1272px <= 1440px`)
- **Tablet:** `768x1024` (`html`/`body` width `760px <= 768px`)
- **Mobile:** `390x844` (`html`/`body` width `382.4px <= 390px`) & `360x800` (`html`/`body` width `352px <= 360px`)

## 2. Results & Issue Resolution
- **Horizontal Overflow:** `0` overflow across all 4 viewports (`wideSections: []`, `scrolledHorizontally: false`).
- **Duplicate `99%` Catch & Fix:** During Round 1 browser QA, `99% Lulus Hadatsah Muadalah.` was caught inside the 3-card `Keunggulan El-Kaafie Center` strip directly below the hero. It was immediately updated to `"Persiapan Terstruktur Hadatsah Muadalah."` so `99%` appears **only once** as a featured stat on the homepage (Hero credential card).
- **Remaining Issues:** None.
