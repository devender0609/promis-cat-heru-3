# Bundle README

## Static Calibration Model (No Weekly Tweaks)
- Per-domain fixed model: Linked T = offset_d + 50 + α*(OurT − 50), α=0.90.
- Offsets from your 3-case averages: PF −15.8, PI +11.5, SR −4.6 (ANX/DEP 0).
- Deterministic output; no subgroup/weekly updates required.
- Files: app/mapping_shrink085.json (runtime), app/mapping_static090.json (reference).
- API: import { linkedTFinal } from "./utils/calibration";
