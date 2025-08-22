// Static per-domain calibration (no weekly updates).
import mapping from "../mapping_shrink085.json";
function clamp(v, lo=20, hi=80){ return Math.max(lo, Math.min(hi, v)); }
export function linkedTFinal({ domain, ourT, seT, site }) {
  const dom = mapping?.domains?.[domain] || { offset: 0, alpha: mapping?.alpha ?? 0.90 };
  const alpha = Number.isFinite(dom.alpha) ? dom.alpha : (mapping?.alpha ?? 0.90);
  const offset = Number.isFinite(dom.offset) ? dom.offset : 0;
  const y = offset + 50 + alpha * ((ourT ?? 50) - 50);
  return clamp(y);
}
