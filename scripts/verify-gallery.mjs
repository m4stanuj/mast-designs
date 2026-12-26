import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const manifest=JSON.parse(fs.readFileSync(path.join(root,'network/consolidation.json'),'utf8'));
const out=path.join(root,'dist-gallery');
const home=fs.readFileSync(path.join(out,'index.html'),'utf8');
assert.equal(manifest.vercelProjects.length,18);
assert.equal(manifest.destinations.length,4);
assert.equal(manifest.vercelProjects.filter(p=>p.disposition.startsWith('retain')).length,3);
for(const a of manifest.archives) {
  const html=fs.readFileSync(path.join(out,'archive',a.slug,'index.html'),'utf8');
  assert.ok(home.includes('./archive/'+a.slug+'/'), 'gallery link '+a.slug);
  assert.ok(fs.statSync(path.join(out,'assets/previews',a.slug+'.jpg')).size>0,'preview '+a.slug);
  assert.ok(html.includes('name="robots" content="noindex,follow"'),'archive noindex '+a.slug);
  assert.ok(html.includes('Historical design snapshot.'),'historical notice '+a.slug);
  assert.equal((html.match(/rel=["']canonical["']/gi)||[]).length,1,'canonical '+a.slug);
  assert.ok(!/\/_vercel\/(?:insights|speed-insights)\/script\.js/.test(html),'analytics removed '+a.slug);
  assert.ok(!/application\/ld\+json/.test(html),'stale structured data removed '+a.slug);
  assert.ok(!/130\.210\.56\.118|strange-mariner-464613-n1|:8095|:8096/.test(html),'known infrastructure identifiers not present '+a.slug);
}
assert.ok(!fs.readFileSync(path.join(out,'sitemap.xml'),'utf8').includes('/archive/'),'archive pages not indexed');
assert.ok(fs.existsSync(path.join(out,'404.html')));
console.log('PASS: '+manifest.archives.length+' archived designs, 4 destination registry, 18 project classifications, metadata, privacy and navigation checks');
