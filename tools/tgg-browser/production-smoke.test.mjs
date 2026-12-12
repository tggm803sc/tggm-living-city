import assert from 'node:assert/strict';
import { once } from 'node:events';
import { createServer } from 'node:http';
import { test } from 'node:test';
import { runSmoke, validateTarget } from './production-smoke.mjs';

const pages = {
  '/':['TGG Creative Universe','CREATE · SCAN · ANIMATE · DIRECT'],
  '/hub':['TGG Hub','Hub','tgg-hub'],
  '/world':['TGG World','A TGG CREATIVE UNIVERSE PRODUCTION'],
  '/play':['TGG World — Full Screen','A TGG CREATIVE UNIVERSE PRODUCTION'],
  '/builder':['TGG Auto Builder — 3D / 4D creation engine','Idea in. Working project out.'],
  '/studio':['TGG Studio','Studio','tgg-studio'],
  '/forge':['TGG 3D Forge · Creative Universe','3D Forge'],
  '/vault':['TGG Vault','The Vault','tgg-vault'],
  '/garage':['TGG Garage','Garage','tgg-garage'],
  '/career':['TGG Career','Career','tgg-career'],
  '/settings':['TGG Settings','Settings','tgg-settings'],
  '/arg':['TGG ARG','ARG','tgg-arg'],
  '/watch':['TGG Watch','Watch','tgg-watch'],
};
const html = ([title, heading, id]) => `<!doctype html><meta charset="utf-8"><title>${title}</title>${id?`<meta name="tgg-route" content="${id}">`:''}<main><h1>${heading}</h1></main>`;
async function serve(t, handler) {
  const server = createServer(handler);
  server.listen(0,'127.0.0.1');
  await once(server,'listening');
  t.after(() => new Promise(resolve=>server.close(resolve)));
  return 'http://127.0.0.1:'+server.address().port;
}
function ok(res, page) {
  res.setHeader('Content-Type','text/html; charset=utf-8');
  res.end(page);
}

test('target gate refuses unknown hosts, credentials and queries; approved public origin is opt-in', () => {
  assert.equal(validateTarget('http://127.0.0.1:1234'),'http://127.0.0.1:1234');
  for (const url of ['https://example.invalid/','http://127.0.0.1:1234/?secret=fixture','http://u:p@127.0.0.1:1234/','http://localhost:1234/','http://127.0.0.1:1234/path']) {
    assert.throws(()=>validateTarget(url,true),/Invalid smoke target|not approved/);
  }
  const fixed = 'https://tgg-world-living-city-zymq5w.freebuff.site';
  assert.throws(()=>validateTarget(fixed),/not approved/);
  assert.equal(validateTarget(fixed,true),fixed);
});

test('all thirteen identified routes and mobile play pass on a local browser fixture', {timeout:65000}, async t => {
  const origin = await serve(t,(req,res)=>{
    if (!Object.hasOwn(pages,req.url)) { res.writeHead(404); return res.end(); }
    ok(res,html(pages[req.url]));
  });
  const report = await runSmoke({target:origin});
  assert.equal(report.checks,14);
  assert.equal(report.failed,0,JSON.stringify(report.results.filter(row=>!row.ok)));
  assert.equal(report.passed,14);
  assert.equal(report.results.at(-1).viewport,'390x844');
  assert.ok(!JSON.stringify(report).includes(origin));
});

test('sign-in, the reused SPA shell, redirects and broken assets fail without copying raw evidence', {timeout:65000}, async t => {
  let foreignRequests = 0;
  const foreign = await serve(t,(_req,res)=>{foreignRequests++;ok(res,'<h1>Private fixture</h1>');});
  const hidden = 'fixture-private-A9vk';
  const origin = await serve(t,(req,res)=>{
    const route = new URL(req.url,'http://127.0.0.1').pathname;
    if (route === '/play') return ok(res,`<title>${hidden}</title><h1>Sign in to continue</h1><input type="password">`);
    if (route === '/career') return ok(res,html(pages['/']));
    if (route === '/studio') { res.writeHead(302,{location:'/auth-private?token='+hidden}); return res.end(); }
    if (route === '/auth-private') return ok(res,'<h1>Sign in to continue</h1>');
    if (route === '/vault') { res.writeHead(302,{location:foreign+'/private-path?token='+hidden}); return res.end(); }
    if (route === '/broken') { res.writeHead(404); return res.end(hidden); }
    if (route === '/garage') return ok(res,html(pages[route])+`<img src="/broken?token=${hidden}">`);
    if (route === '/settings') return ok(res,html(pages[route])+`<script>throw Error('${hidden}')</script>`);
    if (!Object.hasOwn(pages,route)) { res.writeHead(404); return res.end(); }
    ok(res,html(pages[route]));
  });
  const {results,failed,...summary} = await runSmoke({target:origin});
  const row = route => results.find(item=>item.route===route);
  assert.equal(summary.checks,14);
  assert.equal(failed,7);
  assert.ok(row('/play').issues.includes('authentication-screen'));
  assert.ok(row('/career').issues.includes('unverified-route-identity'));
  assert.ok(row('/studio').issues.includes('unexpected-destination'));
  assert.ok(row('/vault').issues.includes('unexpected-destination'));
  assert.ok(row('/garage').issues.includes('resource-error'));
  assert.ok(row('/settings').issues.includes('page-error'));
  assert.equal(foreignRequests,0);
  const receipt = JSON.stringify({results,failed,...summary});
  for(const value of [hidden,origin,foreign,'sign in','private-path','auth-private','bodytext','?token=','Private fixture']) {
    assert.ok(!receipt.toLowerCase().includes(value.toLowerCase()));
  }
});
