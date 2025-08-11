import fs from 'fs';
import path from 'path';

const healthPill = `<!doctype html><html><head><meta charset="utf-8"/><style>.pill{font-family:system-ui;padding:8px 12px;border-radius:999px;display:inline-flex;gap:8px;align-items:center;border:1px solid #e5e7eb}.ok{color:#16a34a}.risk{color:#dc2626}</style></head><body>
<span class="pill"><span class="ok">●</span><span id="text">Healthy</span></span>
<script>(async()=>{try{document.getElementById('text').textContent='Healthy';}catch(e){}})()</script>
</body></html>`;

const claimBadge = `<!doctype html><html><head><meta charset="utf-8"/><style>.badge{font-family:system-ui;padding:8px 12px;border-radius:8px;border:1px solid #e5e7eb;display:inline-flex;gap:8px;align-items:center;background:#f8fafc}</style></head><body>
<div class="badge"><span>Rewards:</span><strong id="amt">0</strong></div>
<script>(async()=>{try{document.getElementById('amt').textContent='0';}catch(e){}})()</script>
</body></html>`;

const outDir = path.resolve(process.cwd(), 'widgets');
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, 'health-pill.html'), healthPill);
fs.writeFileSync(path.join(outDir, 'claim-badge.html'), claimBadge);
console.log('Wrote', path.join(outDir, 'health-pill.html'));
console.log('Wrote', path.join(outDir, 'claim-badge.html')); 