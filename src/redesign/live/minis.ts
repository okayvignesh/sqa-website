/* minis.ts: the small looping screens of the capability panels and the roadmap preview.

   Each entry is a list of "takes": HTML drawn with the stage kit's own classes and timing hooks, so
   a mini looks like the product and moves on the same clock as a stage (see Mini.tsx). A take plays
   from 0 to 1; data-at / data-type / data-add / data-cur / data-w say when each part happens.

   What is drawn here is what the product does today, with its own words: action names, operators,
   methods and status codes are the product's. The records (accounts, test cases, amounts) are demo data. */

import { chip, esc, ic } from './stage/kit';

const R = (n: number) => Math.max(0, n).toFixed(3);
const at = (u: number) => ` data-at="${R(u)}"`;
const adds = (...list: Array<[number, string]>) => ` data-add="${list.map(([u, c]) => `${R(u)},${c}`).join(';')}"`;
const cur = (a: number, b = 9) => ` data-cur="${R(a)},${R(b)}"`;
const wid = (a: number, b: number, max = 100) => ` data-w="${R(a)},${R(b)},${max}"`;
const typ = (a: number, b: number, text: string) =>
  `<span class="ty" data-type="${R(a)},${R(b)}" data-text="${esc(text)}"></span>`;

const ok = ic('check');
const pv = (x: string) => `<b class="pv">${esc(x)}</b>`;
const ob = (x: string) => `<b class="ob">${esc(x)}</b>`;
const kw = (x: string) => `<span class="kw">${esc(x)}</span>`;

/** A plain product panel: a title bar and a body. */
const win = (title: string, crumb: string, body: string, right = '') =>
  `<div class="mn"><div class="mn-h"><b>${esc(title)}</b><small>${esc(crumb)}</small><span class="sp"></span>${right}</div><div class="mn-b">${body}</div></div>`;

/** One step card, the way the step editor shows a collapsed step. */
type StepOpt = { ctl?: boolean; in?: boolean; attr?: string; res?: string };
const st = (n: number, html: string, o: StepOpt = {}) =>
  `<div class="sq-st on ${o.ctl ? 'ctl' : ''} ${o.in ? 'in' : ''}"${o.attr || ''}><i class="cb"></i><span class="n">${n}</span><span class="tx">${html}</span>${o.res || ''}</div>`;
const runs = (a: number, b: number) => adds([a, 'run'], [b, 'pass']);

/* ---------- 1. API tests: REST, GraphQL (a body type of a REST call) and gRPC ---------- */
type ApiTake = {
  grpc?: boolean;
  note?: string;
  method: string;
  url: string;
  send: string;
  block?: [label: string, text: string];
  status: string;
  time: string;
  body: Array<[line: string, hi?: boolean]>;
  asserts: string[];
};
const apiTake = (o: ApiTake) =>
  `<div class="api"><div class="mn-sw"><span class="${o.grpc ? '' : 'on'}">REST API</span><span class="${o.grpc ? 'on' : ''}">GRPC</span>${o.note ? `<em>${esc(o.note)}</em>` : ''}</div>` +
  `<div class="api-req"><span class="mth">${esc(o.method)}</span><code>${typ(0.04, 0.2, o.url)}</code><span class="snd"${adds([0.27, 'press'])}>${esc(o.send)}</span></div>` +
  (o.block ? `<div class="mn-blk"><small>${esc(o.block[0])}</small><code>${esc(o.block[1])}</code></div>` : '') +
  `<div class="api-res"><div class="rh"><span>Response</span><span class="st"${at(0.35)}>Status: ${esc(o.status)}</span><span class="tm"${at(0.35)}>Time: ${esc(o.time)}</span></div>` +
  `<pre${at(0.35)}>${o.body.map(([l, hi]) => `<span class="${hi ? 'hi' : ''}">${esc(l)}</span>`).join('\n')}</pre></div>` +
  `<div class="api-as">${o.asserts.map((x, i) => `<div${at(0.54 + i * 0.13)}><i>${ok}</i><span>${x}</span></div>`).join('')}</div></div>`;

const API = [
  apiTake({
    method: 'GET', url: '/accounts/13344/transactions', send: 'Send', status: '200', time: '182 ms',
    body: [['{'], ['  "account": 13344,'], ['  "transactions": ['], ['    { "type": "BILL_PAY", "amount": 50.00 }', true], ['  ]'], ['}']],
    asserts: [
      '<code>statusCode</code> Equals <b>200</b>',
      '<code>transactions[0].amount</code> Equals <b>50.00</b>',
      '<code>responseTime</code> Lesser than <b>800</b>',
    ],
  }),
  apiTake({
    note: 'Body: GraphQL', method: 'POST', url: '/graphql', send: 'Send', status: '200', time: '96 ms',
    block: ['Query', '{ account(id: "13344") { status balance } }'],
    body: [['{ "data": { "account": {'], ['    "status": "ACTIVE",', true], ['    "balance": 1250.40'], ['} } }']],
    asserts: ['<code>data.account.status</code> Equals <b>ACTIVE</b>', '<code>statusCode</code> Equals <b>200</b>'],
  }),
  apiTake({
    grpc: true, note: 'account.proto', method: 'gRPC', url: 'AccountService/GetAccount', send: 'Invoke',
    status: 'OK', time: '41 ms',
    block: ['Message', '{ "accountId": "13344" }'],
    body: [['{'], ['  "accountId": "13344",'], ['  "status": "ACTIVE"', true], ['}']],
    asserts: ['<code>status</code> Equals <b>ACTIVE</b>', '<code>responseTime</code> Lesser than <b>500</b>'],
  }),
];

/* ---------- 2. Database checks: one take per engine the agent has a driver for ---------- */
const ENGINES = ['MySQL', 'PostgreSQL', 'Oracle', 'SQL Server', 'Db2', 'MongoDB'];
const K = (s: string) => `<span class="k">${s}</span>`;
const N = (s: string) => `<span class="n">${s}</span>`;
const S = (s: string) => `<span class="s">${s}</span>`;
type DbTake = { engine: number; lines: string[]; doc?: string };
const dbTake = (o: DbTake) =>
  `<div class="dbw"><div class="mn-eng">${ENGINES.map((e, i) => `<span class="${i === o.engine ? 'on' : ''}">${e}</span>`).join('')}</div>` +
  `<div class="db-top"><span class="cn">${ic('db')}QA ${ENGINES[o.engine]}<u${at(0.06)}>Connected</u></span><span class="sp"></span><span class="run"${adds([0.44, 'press'])}>${ic('play')}Execute</span></div>` +
  `<pre class="db-sql">${o.lines.map((l, i) => `<span${at(0.12 + i * 0.07)}>${l}</span>`).join('\n')}</pre>` +
  `<div class="db-res"${at(0.52)}>${
    o.doc
      ? `<pre class="mn-doc">${o.doc}</pre>`
      : '<table><tr><th>id</th><th>amount</th><th>status</th></tr><tr><td>58211</td><td>100.00</td><td class="hi">POSTED</td></tr></table>'
  }<div class="ft">${o.doc ? '1 document' : '1 row'} · 14 ms</div></div>` +
  `<div class="api-as"><div${at(0.68)}><i>${ok}</i><span>Result stored in <code>{{latest_transfer}}</code></span></div>` +
  `<div${at(0.8)}><i>${ok}</i><span><code>status</code> Equals <b>POSTED</b></span></div></div></div>`;

const WHERE = `${K('WHERE')} from_account = ${N('13344')}`;
const LIMIT = [`${K('SELECT')} id, amount, status ${K('FROM')} transfers`, WHERE, `${K('ORDER BY')} created_at ${K('DESC LIMIT')} ${N('1')};`];
const FETCH = [
  `${K('SELECT')} id, amount, status ${K('FROM')} transfers`,
  WHERE,
  `${K('ORDER BY')} created_at ${K('DESC')}`,
  `${K('FETCH FIRST')} ${N('1')} ${K('ROWS ONLY')};`,
];
const DB = [
  dbTake({ engine: 0, lines: LIMIT }),
  dbTake({ engine: 1, lines: LIMIT }),
  dbTake({ engine: 2, lines: FETCH }),
  dbTake({
    engine: 3,
    lines: [`${K('SELECT TOP')} ${N('1')} id, amount, status`, `${K('FROM')} transfers ${WHERE}`, `${K('ORDER BY')} created_at ${K('DESC')};`],
  }),
  dbTake({ engine: 4, lines: FETCH }),
  dbTake({
    engine: 5,
    lines: [`${K('Read Documents')}`, 'collection: transfers', `filter: { ${S('"from_account"')}: ${N('13344')} }`],
    doc: `{ ${S('"id"')}: ${N('58211')}, ${S('"amount"')}: ${N('100.00')}, ${S('"status"')}: ${S('"POSTED"')} }`,
  }),
];

/* ---------- 3. Service Virtualization: a mock REST API whose rules pick the response ---------- */
const MOCK = [
  win(
    'Service Virtualization',
    'Template',
    `<div class="mn-url"><span class="mth">POST</span><code><u>…/sv/rest/</u>payments</code><span class="mn-cp">Copy full URL</span></div>` +
      `<div class="mn-resps"><span${cur(0.82)}>${chip('200 - Approved', 'g')}<em>Default</em></span><span${cur(0.4, 0.6)}>${chip('403 - Limit exceeded', 'r')}</span></div>` +
      `<div class="mn-rule"${cur(0.32, 0.6)}><small>Rule</small><span>Body</span><code>amount</code><span>Greater Than</span><code>5000</code></div>` +
      `<div class="mn-calls"><small>Calls from the application under test</small>` +
      `<div class="mn-call"${at(0.08)}><span class="rq"><b>POST</b>${typ(0.1, 0.26, '{ "amount": 7500 }')}</span><span class="rs r"${at(0.42)}>403 Forbidden</span><small${at(0.34)}>Rule matched</small></div>` +
      `<div class="mn-call"${at(0.6)}><span class="rq"><b>POST</b>${typ(0.62, 0.74, '{ "amount": 120 }')}</span><span class="rs g"${at(0.86)}>200 OK</span><small${at(0.8)}>No rule matched: the default response</small></div>` +
      `</div>`,
  ),
];

/* ---------- 4. Conditions and loops as steps ---------- */
const loopCount = `<span class="res on mn-count"><b${cur(0.44, 0.6)}>1 of 3</b><b${cur(0.6, 0.76)}>2 of 3</b><b${cur(0.76)}>3 of 3</b></span>`;
const LOGIC = [
  win(
    'Steps',
    'TC-2630 · Transfer above the limit',
    `<div class="mn-steps tight">` +
      st(1, `Get text from ${ob('Balance')} and store in ${pv('{{bal}}')}`, { attr: runs(0.05, 0.13) }) +
      st(2, `${kw('IF')} ${pv('{{bal}} >= 5000')}`, { ctl: true, attr: runs(0.15, 0.23), res: `<span class="res"${at(0.23)}>${chip('True', 'g')}</span>` }) +
      st(3, `Click on ${ob('Transfer')}`, { in: true, attr: runs(0.25, 0.33) }) +
      st(4, kw('ELSE'), { ctl: true, attr: adds([0.34, 'skip']) }) +
      st(5, `Click on ${ob('Add funds')}`, { in: true, attr: adds([0.34, 'skip']) }) +
      st(6, kw('END IF'), { ctl: true, attr: adds([0.38, 'pass']) }) +
      st(7, `${kw('FOR')} ${pv('{{row}} = 1 to 3')}`, { ctl: true, attr: runs(0.42, 0.9), res: loopCount }) +
      st(8, `Type ${pv('{{amount}}')} in ${ob('Amount')}`, { in: true, attr: runs(0.44, 0.9) }) +
      st(9, kw('END FOR'), { ctl: true, attr: adds([0.93, 'pass']) }) +
      `</div>`,
  ),
];

/* ---------- 5. Test data: iterations, a formula, a protected value ---------- */
const ROWS: Array<[user: string, amount: string]> = [['john', '100.00'], ['meera', '2500.00'], ['ravi', '5000.50']];
const DATA = [
  win(
    'Test Data',
    'TC-2101 · Transfer funds',
    `<div class="mn-td"><table><tr><th></th><th>username</th><th>amount</th><th>password</th><th>valueDate</th><th></th></tr>` +
      ROWS.map(([user, amount], i) => {
        const a = 0.06 + i * 0.15;
        return `<tr${adds([0.58 + i * 0.12, 'ran'])}><td><b>ITR-${i + 1}</b></td><td>${typ(a, a + 0.07, user)}</td><td>${typ(a + 0.05, a + 0.1, amount)}</td><td class="lk"${at(a + 0.08)}>${ic('lock')}****</td><td class="fx"${at(a + 0.1)}><i>fx</i>=TODAY()</td><td class="rs"><i${at(0.64 + i * 0.12)}>${ok}</i></td></tr>`;
      }).join('') +
      `</table></div>` +
      `<div class="mn-rt"${at(0.9)}><small>Run Time parameter</small><code>{{txnId}}</code><b>TXN-58211</b><em>stored by step 6, used by step 9</em></div>` +
      `<div class="mn-legend"><span><i class="fx">fx</i>Formula</span><span><i class="lk">${ic('lock')}</i>Protected</span><span class="end"${at(0.96)}>3 iterations, one test case</span></div>`,
  ),
];

/* ---------- 6. Files and documents: PDF, Excel, JSON, downloads ---------- */
const FILES = [
  win(
    'Steps',
    'TC-2712 · Monthly statement',
    `<div class="mn-steps">` +
      st(1, `Click on ${ob('Download statement')}`, { attr: runs(0.06, 0.16) }) +
      st(2, `Get Latest Downloaded File Name ${pv('{{file}}')}`, { attr: runs(0.18, 0.3) }) +
      st(3, `Validate Text in PDF ${pv('Closing balance')}`, { attr: runs(0.32, 0.46) }) +
      st(4, `Get Cell Data from Excel ${pv('B7')} ${pv('{{total}}')}`, { attr: runs(0.48, 0.62) }) +
      st(5, `Compare Json ${pv('{{expected}}')} ${pv('{{actual}}')}`, { attr: runs(0.64, 0.78) }) +
      st(6, `Write to Excel ${pv('{{total}}')}`, { attr: runs(0.8, 0.9) }) +
      `</div>` +
      `<div class="mn-files"><span${at(0.3)}>${ic('doc')}statement_13344.pdf</span><span${at(0.62)}>${ic('file')}ledger.xlsx</span><span${at(0.78)}>${ic('file')}response.json</span></div>`,
  ),
];

/* ---------- 7. Workflow Builder: test cases chained on a canvas ---------- */
const node = (cls: string, icon: string, name: string, tech: string, a: number, b: number) =>
  `<div class="wf-n ${cls}"${runs(a, b)}><i>${ic(icon)}</i><span><b>${esc(name)}</b><small>${esc(tech)}</small></span><u></u></div>`;
const FLOW = [
  win(
    'Workflow Builder',
    'Month-end transfer check',
    `<div class="mn-flow">` +
      `<svg class="wf-e" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">` +
      `<path d="M44 14H56"${adds([0.2, 'on'])}/><path d="M76 24V40"${adds([0.38, 'on'])}/><path d="M56 48H24V62"${adds([0.52, 'on'])}/></svg>` +
      node('a', 'web', 'Login', 'Web', 0.06, 0.2) +
      node('b', 'api', 'Transfer', 'API', 0.22, 0.38) +
      `<div class="wf-c"${cur(0.4, 0.52)}><small>Condition</small><code>status == POSTED</code><em${at(0.5)}>True</em></div>` +
      `<div class="wf-l"><small>For Loop <b${cur(0.54, 0.66)}>1 of 3</b><b${cur(0.66, 0.78)}>2 of 3</b><b${cur(0.78)}>3 of 3</b></small>` +
      node('c', 'db', 'Ledger', 'Database', 0.54, 0.9) +
      `<small class="end">End Loop</small></div></div>`,
    `<span${at(0.93)}>${chip('Passed', 'g')}</span>`,
  ),
];

/* ---------- 8. Evidence: screenshots, the video of the run, the network calls ---------- */
const shot = (n: number, text: string, u: number) =>
  `<div${at(u)}><span class="th"><u></u><u></u><u></u></span><span>${n} · ${esc(text)}</span><i>${ok}</i></div>`;
const net = (method: string, path: string, code: string, ms: string, u: number) =>
  `<div${at(u)}><b>${method}</b><code>${esc(path)}</code><em>${code}</em><span>${ms}</span></div>`;
const PROOF_MINI = [
  win(
    'Report',
    'SU-301 · Checkout regression',
    `<div class="mn-ev"><div class="mn-vid"><div class="scr"><u></u><u></u><u></u><i>${ic('play')}</i></div><div class="bar"><b${wid(0.05, 0.92)}></b></div><small>Execution video</small></div>` +
      `<div class="mn-shots">${shot(3, 'Add to cart', 0.14)}${shot(4, 'Place order', 0.34)}${shot(5, 'Order placed', 0.54)}</div></div>` +
      `<div class="mn-net"><small>Network API logs</small>${net('POST', '/cart/items', '201', '120 ms', 0.2)}${net('POST', '/orders', '201', '240 ms', 0.4)}${net('GET', '/orders/10482', '200', '96 ms', 0.6)}${net('GET', '/orders/10482/receipt', '200', '88 ms', 0.74)}</div>`,
    `<span${at(0.9)}>${chip('Passed', 'g')}</span>`,
  ),
];

/* ---------- 9. Traceability: the RTM chain, then Impact Analysis on a changed story ---------- */
const cell = (text: string, cls = '', attr = '') => `<span class="${cls}"${attr}>${text}</span>`;
const dot = (c: string) => `<i class="d ${c}"></i>`;
const TRACE = [
  win(
    'RTM',
    'Release 4.2 · Sprint 12',
    `<div class="mn-rtm"><div class="hd"><span>Epic</span><span>Feature</span><span>User Story</span><span>Test Case</span><span>Defect</span></div>` +
      `<div${at(0.06)}>${cell('Payments')}${cell('Transfers')}${cell('US-204', 'id', cur(0.72))}${cell(`${dot('g')}TC-2101`, 'id', cur(0.78))}${cell('')}</div>` +
      `<div${at(0.18)}>${cell('')}${cell('')}${cell('US-204', 'id', cur(0.72))}${cell(`${dot('r')}TC-2103`, 'id', cur(0.78))}${cell('DE-214', 'id de', at(0.3))}</div>` +
      `<div${at(0.4)}>${cell('')}${cell('Statement')}${cell('US-310', 'id')}${cell(`${dot('g')}TC-2712`, 'id')}${cell('')}</div>` +
      `<div${at(0.5)}>${cell('')}${cell('')}${cell('US-311', 'id')}${cell('No tests', 'gap')}${cell('')}</div>` +
      `<div${at(0.58)}>${cell('Cards')}${cell('Limits')}${cell('US-402', 'id')}${cell(`${dot('g')}TC-3310`, 'id')}${cell('')}</div></div>` +
      `<div class="mn-imp"${at(0.7)}><small>Impact Analysis</small><span><b>US-204</b> changed. 2 test cases to review.</span></div>`,
  ),
];

/* ---------- the roadmap preview: the desktop app that is being built ---------- */
const tick = (text: string, a: number) => `<div class="m t"${at(a)}><i class="sp"${adds([Math.min(a + 0.09, 0.99), 'ok'])}></i><span>${text}</span></div>`;
const DESKTOP = [
  `<div class="ai"><div class="ai-h"><i></i><i></i><i></i><span>SimplifyQA desktop app · design preview</span></div><div class="ai-b">` +
    `<div class="m u"><small>You</small><p>${typ(0.04, 0.22, 'Check that a transfer made in the back-office app shows on the customer portal.')}</p></div>` +
    tick('Opened <b>Demo Bank Back Office</b>', 0.28) +
    tick('Recorded 6 steps on the Windows app', 0.42) +
    tick('Recorded 4 steps on the web portal', 0.56) +
    tick('Saved for your review', 0.7) +
    `<div class="m a"${at(0.86)}><p>Ready for review: <b>one test case</b>, 10 steps across Desktop and Web.</p></div>` +
    `</div></div>`,
];

export const MINIS: Record<string, readonly string[]> = {
  api: API,
  db: DB,
  mock: MOCK,
  logic: LOGIC,
  data: DATA,
  files: FILES,
  flow: FLOW,
  proof: PROOF_MINI,
  trace: TRACE,
  desktop: DESKTOP,
};
