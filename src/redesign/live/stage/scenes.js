/* scenes.js: the planned videos, written as scripts the stage can play.
   One entry per planned video (1 to 21), in the same words and demo companies as the plan:
   Demo Bank, Demo Store, Demo HR, Demo Pharma. Demo data only.
   A scene is a list of beats; each beat is one screen with its own short timeline and one caption. */
  const C = { web: '#2563EB', android: '#16A34A', ios: '#475569', desktop: '#0078D4', mainframe: '#15803D', sap: '#0A6ED1', api: '#7C3AED', db: '#0E7490', brand: '#B91D2D' };
  const BANK_NAV = ['Accounts', 'Transfer Funds', 'Bill Pay', 'Request Loan'];
  const bank = o => Object.assign({ kind: 'web', skin: 'bank', brand: 'Demo Bank', nav: BANK_NAV, tag: 'Banking, made simple.', user: 'John Smith' }, o);
  const RECUR = ['Once', 'Every 5 Minutes', 'Every N Minutes', 'Hourly', 'Daily', 'Weekly', 'Monthly'];
  const MODES = ['Local', 'Cloud', 'Remote', 'Stack'];
  const DASH_TABS = ['Releases', 'Requirements', 'Test Design', 'Defects', 'Automation & Runs'];

  /* ---- shared pieces ---- */
  const LOGIN = [['go', 'demobank.example'], ['type', 'john', 'Username'], ['type', '••••••••', 'Password'], ['click', 'Log In button']];
  const TRANSFER_STEPS = [...LOGIN, ['type', '100', 'Amount'], ['sel', '13455', 'To account'], ['click', 'Transfer button'], ['val', 'Transfer Complete!', 'Result heading']];
  const transferApp = bank({ url: 'demobank.example/transfer', login: { user: 'john', s: [1, 2, 3] }, form: { title: 'Transfer Funds', fields: [{ l: 'Amount', v: '100.00', s: 4 }, { l: 'From account #', v: '13344' }, { l: 'To account #', v: '13455', s: 5, k: 'sel' }], btn: { t: 'Transfer', s: 6 } }, res: { s: 7, title: 'Transfer Complete!', text: '100.00 has been transferred from account #13344 to account #13455.' } });
  const BILL_STEPS = [...LOGIN, ['click', 'Bill Pay'], ['type', 'City Power', 'Payee name'], ['type', '50', 'Amount'], ['click', 'Send Payment button'], ['val', 'Bill Payment Complete', 'Result heading']];
  const billApp = bank({ url: 'demobank.example/billpay', login: { user: 'john', s: [1, 2, 3] }, menu: { label: 'Bill Pay', s: 4 }, form: { title: 'Bill Payment Service', fields: [{ l: 'Payee name', v: 'City Power', s: 5 }, { l: 'Amount', v: '50.00', s: 6 }, { l: 'From account #', v: '13344' }], btn: { t: 'Send Payment', s: 7 } }, res: { s: 8, title: 'Bill Payment Complete', text: 'Bill payment to City Power in the amount of 50.00 from account 13344 was successful.' } });
  const txnApi = s => ({ kind: 'api', method: 'GET', url: 'demobank.example/services/bank/accounts/13344/transactions', s, sv: s,
    body: [['[', 0], ['  {', 0], ['    "id": 14476,', 0], ['    "accountId": 13344,', 0], ['    "type": "Debit",', 0], ['    "amount": 50.00,', 1], ['    "description": "Bill Payment to City Power"', 1], ['  }', 0], [']', 0]],
    asserts: ['Status is `200`', '`$[0].amount` equals `50.00`', '`$[0].description` contains `City Power`'] });
  const GREEN_STEPS = [['launch', 'Demo Bank host session'], ['type', 'QAUSER01', 'User'], ['type', '••••••••', 'Password'], ['key', 'Enter'], ['type', '2', 'Selection'], ['key', 'Enter'], ['type', '0011873344', 'Account number'], ['type', '2500.00', 'Amount'], ['type', 'MONTHLY', 'Frequency'], ['key', 'Enter'], ['val', 'Standing instruction 000482 added.', 'Message line']];
  const greenApp = { kind: 'term', screens: [{ id: 'signon', from: 0, to: 3, f: { user: 1, pass: 2 } }, { id: 'menu', from: 4, to: 5, f: { sel: 4 } }, { id: 'entry', from: 6, to: 9, f: { acct: 6, amt: 7, freq: 8 } }, { id: 'done', from: 10, f: { msg: 10 } }] };
  const STORE_STEPS = [['start', 'Demo Store'], ['click', 'Backpack'], ['click', 'Add to cart button'], ['click', 'Cart'], ['click', 'Saved address'], ['click', 'Place order button'], ['val', 'Checkout Complete', 'Confirmation heading']];
  const STORE_MAP = { item: 1, add: 2, cart: 3, addr: 4, place: 5, done: 6 };
  const MOBILE_PROMPT = os => `On the Demo Store app on my ${os}, add a backpack to the cart, check out with the saved address and confirm the order message.`;
  const DESK_STEPS = [['launch', 'BackOffice.exe'], ['type', 'C-204518', 'Customer ID'], ['sel', 'Koramangala', 'Branch'], ['type', '5000', 'Daily transfer limit'], ['click', 'Save button'], ['val', 'Record saved.', 'Status bar']];
  const SAP_SO = [['launch', 'SAP Logon · Demo client'], ['type', '/nVA01', 'Command field'], ['key', 'Enter'], ['type', 'OR', 'Order Type'], ['type', '1000', 'Sales Organization'], ['key', 'Enter'], ['type', '100042', 'Sold-To Party'], ['type', 'PO-7781', 'Cust. Reference'], ['type', 'M-2210', 'Material'], ['type', '5', 'Order Quantity'], ['click', 'Save'], ['store', 'Status bar', '{{salesOrder}}']];
  const SAP_REST = [['type', '/nVL01N', 'Command field'], ['type', '{{salesOrder}}', 'Order'], ['click', 'Post Goods Issue'], ['store', 'Status bar', '{{delivery}}'], ['type', '/nVF01', 'Command field'], ['type', '{{delivery}}', 'Document'], ['click', 'Save'], ['store', 'Status bar', '{{invoice}}']];
  const sapOrderApp = { kind: 'sap', cmd: { v: '/nVA01', s: 1 }, saveS: 10, screens: [
    { title: 'Create Sales Documents', tcode: 'VA01', from: 0, to: 5, bar: ['Create with Reference', 'Sales', 'Item overview', 'Ordering party'],
      fields: [{ l: 'Order Type', v: 'OR', s: 3, d: 'Standard Order', w: 48 }], group: 'Organizational Data',
      fields2: [], sub: [{ l: 'Sales Organization', v: '1000', s: 4, d: 'Demo Sales Org', w: 56 }, { l: 'Distribution Channel', v: '10', d: 'Direct sales', w: 48 }, { l: 'Division', v: '00', d: 'Cross-division', w: 48 }, { l: 'Sales Office', v: '', w: 56 }, { l: 'Sales Group', v: '', w: 48 }] },
    { title: 'Create Standard Order: Overview', tcode: 'VA01', from: 6, to: null, bar: ['Document flow', 'Status overview', 'Display doc. header details', 'Orders'],
      fields: [{ l: 'Standard Order', v: '12045', at: 11, w: 84 }, { l: 'Sold-To Party', v: '100042', s: 6, d: 'Demo Retail Ltd', w: 84 }, { l: 'Ship-To Party', v: '100042', at: 7, w: 84 }, { l: 'Cust. Reference', v: 'PO-7781', s: 7, w: 84 }],
      fields2: [{ l: 'Net Value', v: '2,450.00', at: 10, w: 84 }, { l: 'Cust. Ref. Date', v: '10.12.2026', w: 84 }],
      tabs: ['Sales', 'Item overview', 'Item detail', 'Ordering party', 'Procurement', 'Shipping'],
      sub: [{ l: 'Req. Deliv.Date', v: '17.12.2026', w: 84 }, { l: 'Pricing Date', v: '10.12.2026', w: 84 }, { l: 'Deliver.Plant', v: '1000', w: 56 }, { l: 'Payment Terms', v: '0001', w: 56 }],
      table: { title: 'All Items', cols: ['Item', 'Material', 'Order Quantity', 'Un', 'Description', 'Net Price'], rows: [['10', ['M-2210', 8], ['5', 9], 'PC', 'Office chair', '490.00']] }, status: { t: 'Standard Order 12045 has been saved.', s: 11 } }] };
  const story101 = { project: 'Demo Bank', side: 3, crumb: 'User / Requirement Management / US-101', id: 'US-101', title: 'Transfer between own accounts', tabs: ['Details', 'Linked test cases', 'History'], tab: 1 };
  const story118 = { project: 'Demo Bank', side: 3, crumb: 'User / Requirement Management / US-118', id: 'US-118', title: 'Customer applies for a personal loan', tabs: ['Details', 'Linked test cases', 'History'] };
  const RECORD_TRANSFER = 'Record the main flow on the Demo Bank site: log in, transfer 100 from the first account to the second, and check the confirmation.';

  const S = {};

  /* ============ Flagship ============ */
  S.idea = { n: 1, title: 'From idea to production', group: 'flagship', co: 'Demo Bank', tech: ['web'], color: C.brand,
    sum: 'A bank ships "transfer between own accounts with a daily limit" in one sprint.',
    beats: [
      { k: 'sq', label: 'Requirement', d: 4.8, cap: 'Upload a one-page requirement. Story Studio writes the user stories with acceptance criteria.',
        win: { project: 'Demo Bank', side: 3, crumb: 'User / Story Studio', title: 'AI Story Studio', actions: [['Generate Stories', ''], ['Save', 'f', .92]] },
        body: [{ b: 'studio', count: '3 user stories', tree: [['Transfers', 0], ['Transfer between own accounts', 1], ['Daily transfer limit of 5,000', 1], ['Transfer confirmation', 1]],
          chat: [{ b: 'file', name: 'Own-account transfers.docx', size: 'Requirement · 1 page', still: true },
            { b: 'rows', items: [['Extracted: Transfer between own accounts', 'Story'], ['Extracted: Daily transfer limit of 5,000', 'Story'], ['Extracted: Transfer confirmation', 'Story']] },
            { b: 'banner', tone: 'g', icon: 'check', text: '3 user stories, each with acceptance criteria' }] }] },
      { k: 'sq', label: 'Sprint', d: 4, cap: 'The stories move into Sprint 1 on the Sprint Board.',
        win: { project: 'Demo Bank', side: 2, crumb: 'User / Release Management / Sprint Board', title: 'Sprint Plan', tabs: ['Sprint Plan', 'Sprint Tracking', 'Backlog'], actions: [['Start Sprint', 'f']] },
        body: [{ b: 'kv', cols: 3, items: [['Select release', 'Release 1'], ['Select sprint', 'Sprint 1'], ['Select team', 'Payments']] },
          { b: 'board', cols: ['Backlog', 'Sprint 1', 'In Progress'], cards: [['Transfer between own accounts', 'US-101', 0, 'High'], ['Daily transfer limit of 5,000', 'US-102', 0, 'High'], ['Transfer confirmation', 'US-103', 0, 'Medium'], ['Update contact details', 'US-096', 2, 'Low']], move: [[0, 1], [1, 1]] }] },
      { k: 'ai', label: 'Test cases', d: 5.2, cap: 'Ask your AI assistant for test cases. They arrive in SimplifyQA, linked to the story.',
        chat: [{ u: "Write test cases for the story 'Transfer between own accounts' in Demo Bank." }, { t: 'Reading story US-101 and its acceptance criteria' }, { t: 'Drafting the main flow, the limits and the error cases' }, { a: '**5 test cases** drafted and linked to US-101. Review them in SimplifyQA.', late: true }],
        win: story101,
        body: [{ b: 'rows', items: [['Transfer 100 between own accounts', 'Draft', 'TC-2101'], ['Transfer more than the available balance', 'Draft', 'TC-2102'], ['Transfer above the daily limit of 5,000', 'Draft', 'TC-2103'], ['Same account chosen for from and to', 'Draft', 'TC-2104'], ['Confirmation shows both account numbers', 'Draft', 'TC-2105']] }] },
      { k: 'rec', label: 'Record', d: 9.5, tech: 'web', cap: 'One prompt records the main flow in the browser. You review the steps and click Save Testcase.',
        prompt: RECORD_TRANSFER, app: transferApp, steps: TRANSFER_STEPS, tc: { id: 'TC-2101', name: 'Transfer 100 between own accounts' }, save: true, run: false },
      { k: 'sq', label: 'Run', d: 4.6, cap: 'Add the test to a suite and run it on cloud machines.',
        win: { project: 'Demo Bank', side: 5, crumb: 'User / Test Execution / Suites / SU-301', id: 'SU-301', title: 'Own-account transfers', pillAt: ['Passed', .9], actions: [['Run', 'f', .1]] },
        body: [{ b: 'seg', label: 'Execution type', opts: MODES, pick: 1, still: true }, { b: 'machines', items: [['Cloud machine 1', 100, '3 of 3'], ['Cloud machine 2', 100, '2 of 2']] },
          { b: 'rows', items: [['Transfer 100 between own accounts', 'Passed', 'TC-2101'], ['Transfer above the daily limit of 5,000', 'Passed', 'TC-2103'], ['Confirmation shows both account numbers', 'Passed', 'TC-2105']] }],
        float: [['Suite SU-301', '5 of 5 passed']] },
      { k: 'sq', label: 'Dashboard', d: 5.4, cap: 'Open the dashboard for Release 1 and download the PDF report.',
        win: { project: 'Demo Bank', side: 1, crumb: 'User / Dashboard', title: 'Dashboard', tabs: DASH_TABS, actions: [['Generate PDF Report', 'f', .93]] },
        body: [{ b: 'kv', cols: 3, items: [['Release', 'Release 1'], ['Sprint', 'Sprint 1'], ['Environment', 'QA']] },
          { b: 'tiles', items: [['User stories', '3'], ['Test cases', '5'], ['Executed', '5'], ['Open defects', '0', 'g']] },
          { b: 'cols', cols: [[{ b: 'donut', title: 'Total Testcase Execution Status', center: '100%', parts: [['Passed', 5, '#1AAA55'], ['Failed', 0, '#DB3B21'], ['Not executed', 0, '#C9C9CB']] }], [{ b: 'bars', title: 'Userstory Status', items: [['Done', 1, '#1AAA55'], ['In progress', 2, '#1f78d1'], ['To do', 0, '#C9C9CB']] }]] }] }
    ] };

  /* ============ SimplifyQA MCP: one prompt each ============ */
  const LOAN_PROMPT = "Read the story 'Customer applies for a personal loan' in Demo Bank, write the test cases, automate the main flow on the loan page and run it.";
  S.story = { n: 2, title: 'From a story to a running test', group: 'mcp', co: 'Demo Bank', tech: ['web'], color: C.web,
    sum: 'A tester must cover "Customer applies for a personal loan" today.', prompt: LOAN_PROMPT,
    beats: [
      { k: 'sq', label: 'Story', d: 3.6, cap: 'The story is already in SimplifyQA, with three acceptance criteria.',
        win: Object.assign({ pill: 'In Progress' }, story118),
        body: [{ b: 'h', text: 'Acceptance criteria' }, { b: 'rows', still: true, items: [['The customer enters a loan amount'], ['The customer enters a down payment'], ['An approval message shows the new account number']] },
          { b: 'kv', cols: 3, items: [['Release', 'Release 1'], ['Sprint', 'Sprint 1'], ['Assignee', 'Tester One']] }] },
      { k: 'ai', label: 'Test cases', d: 5.4, cap: 'One prompt. The assistant reads the story and writes the test cases.',
        chat: [{ u: LOAN_PROMPT }, { t: 'Reading story US-118' }, { t: 'Writing test cases: main flow, negative and edge cases' }, { a: '**4 test cases** linked to US-118. Next: recording the main flow.', late: true }],
        win: Object.assign({}, story118, { tab: 1 }),
        body: [{ b: 'rows', items: [['Apply for a loan of 1,000 with a down payment of 100', 'Draft', 'TC-2140'], ['Down payment below the minimum', 'Draft', 'TC-2141'], ['Loan amount left empty', 'Draft', 'TC-2142'], ['Approval message shows the new account number', 'Draft', 'TC-2143']] }] },
      { k: 'rec', label: 'Record and run', d: 10, tech: 'web', cap: 'The browser applies for a loan of 1,000 with a down payment of 100. You review, save, and it runs.',
        prompt: LOAN_PROMPT, pstill: true,
        app: bank({ url: 'demobank.example/requestloan', login: { user: 'john', s: [1, 2, 3] }, menu: { label: 'Request Loan', s: 4 }, form: { title: 'Apply for a Loan', fields: [{ l: 'Loan amount', v: '1,000', s: 5 }, { l: 'Down payment', v: '100', s: 6 }, { l: 'From account #', v: '13344' }], btn: { t: 'Apply Now', s: 7 } }, res: { s: 8, title: 'Loan Request Processed', text: 'Congratulations, your loan has been approved.', kv: [['Status', 'Approved'], ['New account number', '14010']] } }),
        steps: [...LOGIN, ['click', 'Request Loan'], ['type', '1000', 'Loan amount'], ['type', '100', 'Down payment'], ['click', 'Apply Now button'], ['val', 'Approved', 'Loan status']],
        tc: { id: 'TC-2140', name: 'Apply for a loan of 1,000' }, save: true, run: true },
      { k: 'sq', label: 'Result', d: 4.4, cap: 'The story now shows its linked test cases, and the automated one has passed.',
        win: Object.assign({}, story118, { tab: 1 }),
        body: [{ b: 'rows', items: [['Apply for a loan of 1,000 with a down payment of 100', 'Passed', 'TC-2140 · Automation (Web)'], ['Down payment below the minimum', 'Approved', 'TC-2141 · Manual'], ['Loan amount left empty', 'Approved', 'TC-2142 · Manual'], ['Approval message shows the new account number', 'Approved', 'TC-2143 · Manual']] },
          { b: 'banner', tone: 'g', icon: 'check', text: '**US-118** has 4 linked test cases. The automated run passed.' }] }
    ] };

  const BILL_PROMPT = "In Demo Bank, pay an electricity bill of 50 from my account, then check through the API that the payment is in the account's transactions.";
  S.payment = { n: 3, title: 'One payment, checked on screen and through the API', group: 'mcp', co: 'Demo Bank', tech: ['web', 'api'], color: C.web,
    sum: "A bill payment must show in internet banking and in the account's transactions.", prompt: BILL_PROMPT,
    beats: [
      { k: 'rec', label: 'On screen', d: 9.5, tech: 'web', cap: 'The assistant pays the bill in the browser while SimplifyQA captures each step.',
        prompt: BILL_PROMPT, app: billApp, steps: BILL_STEPS, tc: { name: 'Pay a bill and check the transaction' }, save: false, run: false, capText: 'Web steps captured. Checking the API next.' },
      { k: 'rec', label: 'Through the API', d: 7, tech: 'api', cap: 'Then it calls the API and asserts the payment is in the transactions.',
        prompt: BILL_PROMPT, pstill: true, app: txnApi(10), from: 9, appLabel: 'The bank API',
        steps: [...BILL_STEPS, ['sw', 'API'], ['api', 'GET', '/accounts/13344/transactions', 'status 200, amount 50.00']], tc: { id: 'TC-2150', name: 'Pay a bill and check the transaction' }, save: true, run: true },
      { k: 'sq', label: 'One report', d: 4.6, cap: 'One test case, one report: the web steps and the API check both passed.',
        win: { project: 'Demo Bank', side: 5, crumb: 'User / Reports / TC-2150', id: 'TC-2150', title: 'Pay a bill and check the transaction', pill: 'PASSED', actions: [['Download Detailed PDF', 'g']] },
        body: [{ b: 'kv', cols: 4, items: [['Start time', '10:42:07'], ['End time', '10:42:39'], ['Executed by', 'Tester One'], ['Browser', 'Chrome']] },
          { b: 'steps', head: false, status: 'pass', still: true, num: [5, 6, 7, 8, 9, 10, 11], items: [['click', 'Bill Pay'], ['type', 'City Power', 'Payee name'], ['type', '50', 'Amount'], ['click', 'Send Payment button'], ['val', 'Bill Payment Complete', 'Result heading'], ['sw', 'API'], ['api', 'GET', '/accounts/13344/transactions', 'status 200, amount 50.00']] }],
        float: [['Steps', '11 of 11 passed']] }
    ] };

  const GREEN_PROMPT = 'On our test green-screen system, sign on, open the work menu, enter the values from this data sheet and confirm the result screen shows the completion message.';
  S.green = { n: 4, title: 'A green-screen transaction from one prompt', group: 'mcp', co: 'Demo Bank', tech: ['mainframe'], color: C.mainframe,
    sum: 'A back-office user completes a multi-screen entry on a green-screen system.', prompt: GREEN_PROMPT,
    beats: [
      { k: 'rec', label: 'Record', d: 12, tech: 'mainframe', cap: 'Sign on, menu, entry and result: four green screens fill one after another.',
        prompt: GREEN_PROMPT, app: greenApp, steps: GREEN_STEPS, tc: { id: 'TC-2160', name: 'Add a standing instruction' }, save: true, run: false, appLabel: 'Your green-screen system' },
      { k: 'sq', label: 'Run again', d: 5, cap: 'The saved test case runs again from SimplifyQA, whenever you need it.',
        win: { project: 'Demo Bank', side: 4, crumb: 'User / Test Management / Test Case / TC-2160', id: 'TC-2160', title: 'Add a standing instruction', pillAt: ['Passed', .93] },
        body: [{ b: 'kv', cols: 3, items: [['Type', 'Automation (Mainframe)'], ['Showing version', 'v1.0'], ['Module', 'Back office']] },
          { b: 'steps', still: true, run: [.16, .9], btns: [['Run', 'f', .08], 'Debug', 'Record'], num: [5, 6, 7, 8, 9, 10, 11], items: GREEN_STEPS.slice(4) }] }
    ] };

  const HEAL_PROMPT = 'This test failed after the update. Find out why, fix it and run it again.';
  S.deskheal = { n: 5, title: 'The desktop app changed, the test fixed itself', group: 'mcp', co: 'Demo Bank', tech: ['desktop'], color: C.desktop,
    sum: 'A back-office test fails after a button on the Windows application changes.', prompt: HEAL_PROMPT,
    beats: [
      { k: 'rec', label: 'Failed run', d: 7, tech: 'desktop', cap: 'After an update, the nightly run fails at the Save button.', pre: true, fail: 4,
        app: { kind: 'desk', changed: true, fail: true, rec: false, f: { cust: 1, branch: 2, limit: 3, save: 4 } }, steps: DESK_STEPS, tc: { id: 'TC-2170', name: 'Change a daily transfer limit' }, save: false, run: false, appLabel: 'Your Windows application' },
      { k: 'ai', label: 'Find and fix', d: 6.4, cap: 'The assistant reads the failed run, explains the cause and proposes the fix.',
        chat: [{ u: HEAL_PROMPT }, { t: 'Reading the failed run of TC-2170' }, { t: 'Comparing the window with the saved object' }, { a: 'The **Save** button is now named **Save record**, so step 5 could not find it.' }, { a: 'Fix: point the step at the renamed button, then run again.', late: true }],
        win: { project: 'Demo Bank', side: 4, crumb: 'User / Test Management / Test Case / TC-2170', id: 'TC-2170', title: 'Change a daily transfer limit', pill: 'FAILED' },
        body: [{ b: 'steps', still: true, status: 'pass', fail: 4, items: DESK_STEPS }, { b: 'banner', tone: 'b', icon: 'pen', text: 'Proposed: step 5 uses **Save record button**' }] },
      { k: 'sq', label: 'Second run', d: 5, cap: 'The step is updated in SimplifyQA and the second run passes.',
        win: { project: 'Demo Bank', side: 4, crumb: 'User / Test Management / Test Case / TC-2170', id: 'TC-2170', title: 'Change a daily transfer limit', pillAt: ['Passed', .92] },
        body: [{ b: 'steps', still: true, run: [.14, .88], mark: { 4: ['Updated', 'b'] }, items: [...DESK_STEPS.slice(0, 4), ['click', 'Save record button'], DESK_STEPS[5]] }] }
    ] };

  const WHY_PROMPT = 'Run the Demo Bank regression suite on the cloud in parallel, then tell me why anything failed.';
  const suite310 = { project: 'Demo Bank', side: 5, crumb: 'User / Test Execution / Suites / SU-310', id: 'SU-310', title: 'Demo Bank regression' };
  S.whyfail = { n: 6, title: "Why did last night's run fail?", group: 'mcp', co: 'Demo Bank', tech: ['web', 'api'], color: C.brand,
    sum: 'The nightly banking regression has failures and the release is tomorrow.', prompt: WHY_PROMPT,
    beats: [
      { k: 'ai', label: 'Run', d: 6, cap: 'One prompt starts the regression suite on cloud machines, in parallel.',
        chat: [{ u: WHY_PROMPT }, { t: 'Starting Demo Bank regression on the cloud, in parallel' }, { t: '10 test cases finished', late: true }],
        win: Object.assign({ pill: 'IN PROGRESS' }, suite310),
        body: [{ b: 'seg', label: 'Execution type', opts: MODES, pick: 1, still: true }, { b: 'seg', label: 'Run', opts: ['Serial', 'Parallel'], pick: 1, still: true },
          { b: 'machines', items: [['Cloud machine 1', 100, '4 tests'], ['Cloud machine 2', 100, '3 tests'], ['Cloud machine 3', 100, '3 tests']] }, { b: 'tiles', items: [['Passed', '8', 'g'], ['Failed', '2', 'r'], ['Total', '10']] }] },
      { k: 'ai', label: 'Why it failed', d: 8, cap: 'The answer names each failed test, the step and the cause in plain words, with the screenshot.',
        chat: [{ a: '**8 passed, 2 failed.** Here is why.' },
          { a: [{ b: 'rows', items: [['**Transfer funds** stopped at step 6. The test data holds account **99999**, which does not exist.', 'Test data', 'TC-2203'], ['**Open new account** stopped at step 9. The page now says **Account Opened!** and the test expects the old message.', 'Changed text', 'TC-2207']] }, { b: 'shots', n: 2 }] },
          { a: 'Correct the account number in the test data and update the expected message. Shall I do both?' }],
        win: Object.assign({ pill: 'FAILED', actions: [['Download Summary PDF', 'g', .94]] }, suite310, { crumb: 'User / Reports / SU-310' }),
        body: [{ b: 'tiles', still: true, items: [['Passed', '8', 'g'], ['Failed', '2', 'r'], ['Total time', '06:41']] },
          { b: 'rows', still: true, items: [['Login', 'Passed', 'TC-2201'], ['Accounts overview', 'Passed', 'TC-2202'], ['Transfer funds', 'Failed', 'TC-2203', 'hl'], ['Bill pay', 'Passed', 'TC-2205'], ['Open new account', 'Failed', 'TC-2207', 'hl'], ['GET /accounts/{id}/transactions', 'Passed', 'TC-2210']] }] }
    ] };

  S.mobile = { n: 7, title: 'Mobile checkout on Android and iPhone', group: 'mcp', co: 'Demo Store', tech: ['android', 'ios'], color: C.android,
    sum: 'A retailer must prove checkout on both phones before a sale.', prompt: MOBILE_PROMPT('Android phone'),
    beats: [
      { k: 'rec', label: 'Android', d: 10, tech: 'android', project: 'Demo Store', cap: 'The same sentence records the checkout on an Android phone.',
        prompt: MOBILE_PROMPT('Android phone'), app: { kind: 'phone', os: 'android', map: STORE_MAP }, steps: STORE_STEPS, tc: { id: 'TC-2301', name: 'Checkout with the saved address (Android)' }, save: true, run: false, appLabel: 'Your Android phone' },
      { k: 'rec', label: 'iPhone', d: 10, tech: 'ios', project: 'Demo Store', cap: 'And again on an iPhone.',
        prompt: MOBILE_PROMPT('iPhone'), app: { kind: 'phone', os: 'ios', map: STORE_MAP }, steps: STORE_STEPS, tc: { id: 'TC-2302', name: 'Checkout with the saved address (iOS)' }, save: true, run: false, appLabel: 'Your iPhone' },
      { k: 'sq', label: 'Schedule', d: 5.4, cap: 'Both tests go into a nightly schedule. Mobile runs are scheduled in SimplifyQA.',
        win: { project: 'Demo Store', side: 5, crumb: 'User / Test Execution / Scheduler', title: 'Mobile checkout, nightly', actions: [['Cancel', 'g'], ['Save', 'f', .92]] },
        body: [{ b: 'table', still: true, idcol: true, cols: ['ID', 'Name', 'Platform', 'Device'], rows: [['TC-2301', 'Checkout with the saved address', 'Android', 'Pixel 8'], ['TC-2302', 'Checkout with the saved address', 'iOS', 'iPhone 15']] },
          { b: 'chips', label: 'Set recurrence', opts: RECUR, pick: 4 }, { b: 'kv', cols: 3, items: [['Start date', '11 Dec 2026', 'new'], ['Next runtime', 'Tonight, 22:00', 'new'], ['Scheduler status', 'Scheduled', 'new']] }] }
    ] };

  const ask = (q, label, cap, ans, win, body) => ({ k: 'ai', label, d: 6.2, cap, chat: [{ u: q }, { t: 'Reading Demo Bank in SimplifyQA' }, { a: ans }], win, body });
  S.askany = { n: 8, title: 'Ask anything about your release', group: 'mcp', co: 'Demo Bank', tech: [], color: C.brand,
    sum: 'A QA lead needs the release picture without opening reports.', prompt: 'Which stories in Release 2 have no tests?',
    beats: [
      ask('Which stories in Release 2 have no tests?', 'Coverage', 'Ask which stories have no tests yet.',
        [{ b: 'text', text: '**3 of 15** stories in Release 2 have no test cases:' }, { b: 'rows', items: [['Update contact details', 'No tests', 'US-096'], ['Find transactions by date', 'No tests', 'US-109'], ['Close an account', 'No tests', 'US-121']] }],
        { project: 'Demo Bank', side: 3, crumb: 'User / Requirement Management', title: 'User stories · Release 2' },
        [{ b: 'table', still: true, idcol: true, cols: ['ID', 'Story', 'Test cases'], rows: [['US-096', 'Update contact details', ['0', 'r']], ['US-104', 'Statement download', ['4', 'g']], ['US-109', 'Find transactions by date', ['0', 'r']], ['US-115', 'Card limits', ['6', 'g']], ['US-121', 'Close an account', ['0', 'r']]] }]),
      ask('What failed this week and in which module?', 'Failures', 'Ask what failed this week, grouped by module.',
        [{ b: 'text', text: '**7 failures** this week, most of them in Payments:' }, { b: 'rows', items: [['Payments', '5 failed'], ['Loans', '1 failed'], ['Accounts', '1 failed']] }],
        { project: 'Demo Bank', side: 1, crumb: 'User / Dashboard', title: 'Dashboard', tabs: DASH_TABS, tab: 4 },
        [{ b: 'bars', still: true, title: 'Failed test cases by module · this week', items: [['Payments', 5, '#DB3B21'], ['Loans', 1, '#FF7A00'], ['Accounts', 1, '#FF7A00'], ['Cards', 0, '#C9C9CB']] }, { b: 'tiles', still: true, items: [['Runs this week', '6'], ['Test cases run', '312'], ['Failed', '7', 'r']] }]),
      ask('If this defect is fixed, which tests should we re-run?', 'Impact', 'Ask which tests to re-run once a defect is fixed.',
        [{ b: 'text', text: '**DE-88** is linked to 4 test cases. Re-run these:' }, { b: 'rows', items: [['Transfer above the daily limit', null, 'TC-2103'], ['Bill pay above the daily limit', null, 'TC-2188'], ['Limit message wording', null, 'TC-2190'], ['Limit resets at midnight', null, 'TC-2194']] }],
        { project: 'Demo Bank', side: 6, crumb: 'User / Defect Management / DE-88', id: 'DE-88', title: 'Daily limit is not applied to bill payments', pill: 'In Progress', tabs: ['Details', 'Linkages', 'History'], tab: 1 },
        [{ b: 'rows', still: true, items: [['Daily transfer limit of 5,000', 'Story', 'US-102'], ['Transfer above the daily limit', 'Linked', 'TC-2103'], ['Bill pay above the daily limit', 'Linked', 'TC-2188'], ['Limit message wording', 'Linked', 'TC-2190'], ['Limit resets at midnight', 'Linked', 'TC-2194']] }])
    ] };

  const JIRA_PROMPT = 'Connect the Demo Bank project to our Jira project and map stories and defects.';
  S.jira = { n: 9, title: 'Set up Jira from the assistant', group: 'mcp', co: 'Demo Bank', tech: [], color: '#2563EB',
    sum: 'A new project must sync its stories and defects with Jira.', prompt: JIRA_PROMPT,
    beats: [
      { k: 'ai', label: 'Connect', d: 7, cap: 'The assistant finds the Jira project and proposes the field mapping.',
        chat: [{ u: JIRA_PROMPT }, { t: 'Found Jira project DBANK: 5 stories, 2 bugs' }, { a: 'I will map **Story to User story** and **Bug to Defect**, with status and priority. Confirm?' }, { a: 'Connected and mapped.', late: true }],
        win: { project: 'Demo Bank', side: 7, crumb: 'User / Marketplace / Atlassian Jira', title: 'Atlassian Jira', pillAt: ['Connected', .9] },
        body: [{ b: 'kv', cols: 3, items: [['Jira site', 'demobank.atlassian.net'], ['Jira project', 'DBANK'], ['SimplifyQA project', 'Demo Bank']] }, { b: 'h', text: 'Mapping' },
          { b: 'rows', items: [['Story  ⇄  User story', 'Mapped'], ['Bug  ⇄  Defect', 'Mapped'], ['Status and priority fields', 'Mapped']] }] },
      { k: 'sq', label: 'Stories arrive', d: 5, cap: 'After the first sync, the Jira stories are in Requirement Management.',
        win: { project: 'Demo Bank', side: 3, crumb: 'User / Requirement Management', title: 'User stories', actions: [['Sync', 'f', .1]] },
        body: [{ b: 'table', idcol: true, cols: ['ID', 'Story', 'Source', 'State'], rows: [['US-131', 'Download a statement as PDF', 'Jira · DBANK-12', ['To do', 'b']], ['US-132', 'Add a payee', 'Jira · DBANK-14', ['To do', 'b']], ['US-133', 'Set a card limit', 'Jira · DBANK-15', ['In progress', 'b']], ['US-134', 'Block a lost card', 'Jira · DBANK-17', ['To do', 'b']], ['US-135', 'Change the login password', 'Jira · DBANK-18', ['To do', 'b']]] }] }
    ] };

  const RULE_PROMPT = 'Record a loan request for 1,000 with a down payment of 100 and verify the down payment is at least 10% of the loan amount. Write a custom method if you need one.';
  const RULE_STEPS = [['fn', 'Login', 'v1.2'], ['click', 'Request Loan'], ['type', '1000', 'Loan amount'], ['type', '100', 'Down payment'], ['custom', 'verifyDownPaymentRatio', 'loan, downPayment'], ['click', 'Apply Now button'], ['val', 'Approved', 'Loan status']];
  S.custom = { n: 10, title: 'A business rule the tool lacks', group: 'mcp', co: 'Demo Bank', tech: ['web'], color: C.web,
    sum: "The down payment on the page must follow the bank's rule.", prompt: RULE_PROMPT,
    beats: [
      { k: 'ai', label: 'Write the rule', d: 8, cap: 'No built-in action fits, so the assistant writes a custom method and uses it as a step.',
        chat: [{ u: RULE_PROMPT }, { t: 'No built-in action checks a percentage rule' },
          { a: [{ b: 'code', text: '@SyncAction(name = "verifyDownPaymentRatio")\npublic boolean verifyDownPaymentRatio(String loan, String down) {\n    double ratio = Double.parseDouble(down) / Double.parseDouble(loan);\n    return ratio >= 0.10;\n}' }] },
          { t: 'Compiled, synced and recorded as a step', late: true }],
        win: { project: 'Demo Bank', side: 4, crumb: 'User / Test Management / Test Case / TC-2180', id: 'TC-2180', title: 'Loan request follows the down-payment rule' },
        body: [{ b: 'steps', items: RULE_STEPS, mark: { 4: ['Custom', 'b'] } }] },
      { k: 'sq', label: 'Run', d: 4.6, cap: 'The custom step sits in the test case like any other step, and the run passes.',
        win: { project: 'Demo Bank', side: 4, crumb: 'User / Test Management / Test Case / TC-2180', id: 'TC-2180', title: 'Loan request follows the down-payment rule', pillAt: ['Passed', .92] },
        body: [{ b: 'steps', still: true, run: [.14, .88], btns: [['Run', 'f', .06], 'Debug', 'Record'], items: RULE_STEPS, mark: { 4: ['Custom', 'b'] } }] }
    ] };

  /* ============ Platform ============ */
  const hrStories = [['HR adds a joiner', 'US-201', 0, 'High'], ['HR assigns a manager', 'US-202', 0, 'High'], ['HR issues login details', 'US-203', 0, 'Medium'], ['Joiner sees a welcome page', 'US-204', 0, 'Low']];
  S.req = { n: 11, title: 'From a requirement to a planned sprint', group: 'platform', co: 'Demo HR', tech: [], color: C.brand,
    sum: 'HR wants an employee onboarding feature; the team plans it in one sitting.',
    beats: [
      { k: 'sq', label: 'Requirement', d: 5.4, cap: 'Upload the requirement. Story Studio returns the epic, features and user stories.',
        win: { project: 'Demo HR', side: 3, crumb: 'User / Story Studio', title: 'AI Story Studio', actions: [['Generate Stories', ''], ['Save', 'f', .93]] },
        body: [{ b: 'studio', count: '3 features', tree: [['Employee onboarding', 0], ['Add a joiner', 1], ['Assign a manager', 1], ['Issue login details', 1]],
          chat: [{ b: 'file', name: 'New employee onboarding.docx', size: 'Requirement · 1 page', still: true },
            { b: 'rows', items: [['Extracted: Add a joiner', 'Feature'], ['Extracted: Assign a manager', 'Feature'], ['Extracted: Issue login details', 'Feature']] },
            { b: 'banner', tone: 'g', icon: 'check', text: '1 epic, 3 features, 4 user stories' }] }] },
      { k: 'sq', label: 'Stories', d: 4.6, cap: 'Each story comes with acceptance criteria you can edit before saving.',
        win: { project: 'Demo HR', side: 3, crumb: 'User / Requirement Management', title: 'User stories' },
        body: [{ b: 'cards', cols: 2, items: [{ id: 'US-201', title: 'HR adds a joiner', chip: 'Story', lines: ['First name, last name and employee type are required', 'An employee ID is created on save'] }, { id: 'US-202', title: 'HR assigns a manager', chip: 'Story', lines: ['Only active employees can be managers', 'The joiner appears in the manager\'s team'] },
          { id: 'US-203', title: 'HR issues login details', chip: 'Story', lines: ['A username is created from the name', 'The joiner must change the password at first login'] }, { id: 'US-204', title: 'Joiner sees a welcome page', chip: 'Story', lines: ['The page lists first-week tasks'] }] }] },
      { k: 'sq', label: 'Sprint', d: 4.4, cap: 'Drag three stories into Sprint 1.',
        win: { project: 'Demo HR', side: 2, crumb: 'User / Release Management / Sprint Board', title: 'Sprint Plan', tabs: ['Sprint Plan', 'Sprint Tracking', 'Backlog'], actions: [['Start Sprint', 'f']] },
        body: [{ b: 'kv', cols: 3, items: [['Select release', 'Release 1'], ['Select sprint', 'Sprint 1'], ['Select team', 'HR systems']] }, { b: 'board', cols: ['Backlog', 'Sprint 1', 'In Progress'], cards: hrStories, move: [[0, 1], [1, 1], [2, 1]] }] },
      { k: 'sq', label: 'Test cases', d: 4.8, cap: 'Open a story and generate its test cases.',
        win: { project: 'Demo HR', side: 3, crumb: 'User / Requirement Management / US-201', id: 'US-201', title: 'HR adds a joiner', tabs: ['Details', 'Linked test cases', 'History'], tab: 1, actions: [['Generate Tests', 'f', .1]] },
        body: [{ b: 'rows', items: [['Add an employee with all required fields', 'Draft', 'TC-2410'], ['Save without a last name', 'Draft', 'TC-2411'], ['Employee type left empty', 'Draft', 'TC-2412'], ['Employee ID is unique', 'Draft', 'TC-2413']] }] }
    ] };

  const hrApp = { kind: 'web', skin: 'hr', brand: 'Demo HR', url: 'demohr.example/pim/addEmployee', loginTitle: 'Login', loginBtn: 'Login', tag: 'People, in one place.', login: { user: 'Admin', s: [1, 2, 3] }, menu: { label: 'PIM', s: 4 },
    form: { title: 'Add Employee', fields: [{ l: 'First name', v: 'Asha', s: 5 }, { l: 'Last name', v: 'Verma', s: 6 }, { l: 'Employee type', v: 'Full-time', s: 7, k: 'sel' }, { l: 'Employee ID', v: '0312' }], btn: { t: 'Save', s: 8 }, btn2: 'Cancel' }, res: { s: 9, title: 'Successfully Saved', text: 'Asha Verma has been added to the employee list.' } };
  S.nocode = { n: 12, title: 'Automate a business process without code', group: 'platform', co: 'Demo HR', tech: ['web'], color: C.web,
    sum: 'HR onboards ten joiners; the tester automates it once and runs it for all ten.',
    beats: [
      { k: 'rec', label: 'Record', d: 10, tech: 'web', project: 'Demo HR', cap: 'Record "add employee" once. Each action becomes a step: object, action and data.',
        app: hrApp, steps: [['go', 'demohr.example'], ['type', 'Admin', 'Username'], ['type', '••••••••', 'Password'], ['click', 'Login button'], ['click', 'PIM'], ['type', 'Asha', 'First name'], ['type', 'Verma', 'Last name'], ['sel', 'Full-time', 'Employee type'], ['click', 'Save button'], ['val', 'Successfully Saved', 'Toast message']],
        tc: { id: 'TC-2410', name: 'Add an employee' }, save: true, run: false },
      { k: 'sq', label: 'Reuse and data', d: 6.4, cap: 'Swap the login steps for the Login function, attach ten rows of data and add one IF condition.',
        win: { project: 'Demo HR', side: 4, crumb: 'User / Test Management / Test Case / TC-2410', id: 'TC-2410', title: 'Add an employee', actions: [['Cancel', 'g'], ['Save', 'f', .93]] },
        body: [{ b: 'cols', w: [1.2, 1], cols: [
          [{ b: 'steps', items: [['fn', 'Login', 'v1.2'], ['click', 'PIM'], ['type', '{{firstName}}', 'First name'], ['type', '{{lastName}}', 'Last name'], ['if', '{{employeeType}} == Contract'], ['sel', 'Contract', 'Employee type'], ['endif'], ['click', 'Save button'], ['val', 'Successfully Saved', 'Toast message']] }],
          [{ b: 'h', text: 'Test data · 10 iterations' }, { b: 'table', cols: ['TD Name', 'firstName', 'lastName', 'employeeType'], rows: [['ITR-1', 'Asha', 'Verma', 'Full-time'], ['ITR-2', 'Rahul', 'Menon', 'Contract'], ['ITR-3', 'Sara', 'Khan', 'Full-time'], ['ITR-4', 'Dev', 'Patel', 'Contract'], ['ITR-5', 'Lina', 'Roy', 'Full-time']] }, { b: 'text', text: '5 more rows' }]] }] },
      { k: 'sq', label: 'Ten runs', d: 5, cap: 'Run it. The report shows ten iterations, all passed.',
        win: { project: 'Demo HR', side: 5, crumb: 'User / Reports / TC-2410', id: 'TC-2410', title: 'Add an employee', pill: 'PASSED', actions: [['Download Detailed PDF', 'g']] },
        body: [{ b: 'tiles', still: true, items: [['Iterations', '10'], ['Passed', '10', 'g'], ['Failed', '0'], ['Total time', '03:18']] },
          { b: 'table', cols: ['Iteration', 'Employee', 'Employee type', 'Result'], rows: [['ITR-1', 'Asha Verma', 'Full-time', ['Passed', 'g']], ['ITR-2', 'Rahul Menon', 'Contract', ['Passed', 'g']], ['ITR-3', 'Sara Khan', 'Full-time', ['Passed', 'g']], ['ITR-4', 'Dev Patel', 'Contract', ['Passed', 'g']], ['ITR-5', 'Lina Roy', 'Full-time', ['Passed', 'g']]] }],
        float: [['Iterations', '10 of 10 passed']] }
    ] };

  const MULTI_STEPS = [['fn', 'Login', 'v1.2'], ['type', '100', 'Amount'], ['click', 'Transfer button'], ['val', 'Transfer Complete!', 'Result heading'], ['sw', 'API'], ['api', 'GET', '/accounts/13344/transactions', 'transfer is listed'], ['sw', 'Mainframe'], ['type', 'QAUSER01', 'User'], ['key', 'Enter'], ['val', 'Demo Bank Back Office', 'Screen title'], ['sw', 'Database'], ['db', 'Execute Query', 'SELECT status FROM transfers …'], ['val', 'POSTED', 'status']];
  S.multi = { n: 13, title: 'One test case, several technologies', group: 'platform', co: 'Demo Bank', tech: ['web', 'api', 'mainframe', 'db'], color: C.api,
    sum: 'A business flow touches a web application, an API, a green screen and a database.',
    beats: [
      { k: 'sq', label: 'One test case', d: 5.6, cap: 'One test case holds web, API, green-screen and database steps.',
        win: { project: 'Demo Bank', side: 4, crumb: 'User / Test Management / Test Case / TC-2500', id: 'TC-2500', title: 'Transfer, then check every system' },
        body: [{ b: 'cols', cols: [[{ b: 'steps', items: MULTI_STEPS.slice(0, 7), count: 13, btns: ['Run', 'Debug', 'Record'] }], [{ b: 'steps', head: false, items: MULTI_STEPS.slice(7), num: [8, 9, 10, 11, 12, 13] }]] }] },
      { k: 'rec', label: 'One run', d: 12, tech: 'web', cap: 'The run moves from the browser to the API, the green screen and the database.', pre: true,
        app: { kind: 'multi', parts: [
          { label: 'Web', c: C.web, from: 0, to: 3, app: bank({ url: 'demobank.example/transfer', rec: false, form: { title: 'Transfer Funds', fields: [{ l: 'Amount', v: '100.00', s: 1 }, { l: 'From account #', v: '13344' }, { l: 'To account #', v: '13455' }], btn: { t: 'Transfer', s: 2 } }, res: { s: 3, title: 'Transfer Complete!', text: '100.00 has been transferred from account #13344 to account #13455.' } }) },
          { label: 'API', c: C.api, from: 4, to: 5, app: { kind: 'api', method: 'GET', url: 'demobank.example/services/bank/accounts/13344/transactions', s: 5, sv: 5, body: [['[', 0], ['  {', 0], ['    "accountId": 13344,', 0], ['    "type": "Debit",', 0], ['    "amount": 100.00,', 1], ['    "description": "Funds Transfer Sent"', 1], ['  }', 0], [']', 0]], asserts: ['Status is `200`', '`$[0].amount` equals `100.00`'] } },
          { label: 'Green screen', c: C.mainframe, from: 6, to: 9, app: { kind: 'term', rec: false, screens: [{ id: 'signon', from: 6, to: 8, f: { user: 7 } }, { id: 'menu', from: 9, f: {} }] } },
          { label: 'Database', c: C.db, from: 10, to: null, app: { kind: 'db', conn: 'QA PostgreSQL', s: 11, sv: 12, hi: 2, sql: ['<span class="k">SELECT</span> id, amount, status', '<span class="k">FROM</span> transfers', '<span class="k">WHERE</span> from_account = <span class="n">13344</span>', '<span class="k">ORDER BY</span> created_at <span class="k">DESC LIMIT</span> <span class="n">1</span>;'], cols: ['id', 'amount', 'status'], rows: [['58211', '100.00', 'POSTED']] } }] },
        steps: MULTI_STEPS, tc: { id: 'TC-2500', name: 'Transfer, then check every system' }, save: false, run: false, appLabel: 'Four systems, one test' },
      { k: 'sq', label: 'One report', d: 4.6, cap: 'One report covers all four technologies.',
        win: { project: 'Demo Bank', side: 5, crumb: 'User / Reports / TC-2500', id: 'TC-2500', title: 'Transfer, then check every system', pill: 'PASSED', actions: [['Download Detailed PDF', 'g']] },
        body: [{ b: 'kv', cols: 4, items: [['Start time', '11:03:56'], ['End time', '11:05:07'], ['Executed by', 'Tester One'], ['Steps', '13']] },
          { b: 'rows', items: [['Web · Transfer 100 between two accounts', 'Passed', '4 steps'], ['API · GET /accounts/13344/transactions', 'Passed', '1 call · 2 assertions'], ['Mainframe · Sign on and verify the menu', 'Passed', '3 steps'], ['Database · Latest transfer is POSTED', 'Passed', '2 steps']] }],
        float: [['Technologies', '4 in one test']] }
    ] };

  S.nightly = { n: 14, title: 'The nightly regression that runs itself', group: 'platform', co: 'Demo Store', tech: ['web'], color: C.brand,
    sum: "A store's regression must finish before the shops open.",
    beats: [
      { k: 'sq', label: 'Plan and schedule', d: 7.4, cap: 'Open the execution plan, choose cloud and parallel, switch on automatic re-run and schedule it daily.',
        win: { project: 'Demo Store', side: 5, crumb: 'User / Test Execution / Execution Plan', title: 'Store regression', tabs: ['Plan', 'Execute', 'Track'], tab: 1, actions: [['Cancel', 'g'], ['Save', 'f', .94]] },
        body: [{ b: 'table', still: true, idcol: true, cols: ['ID', 'Name', 'Source type', 'Execution type'], rows: [['SU-410', 'Catalogue and search', 'Suite', 'Automation'], ['SU-411', 'Cart and checkout', 'Suite', 'Automation'], ['SU-412', 'Orders and returns', 'Suite', 'Automation']] },
          { b: 'seg', label: 'Execution type', opts: MODES, was: 0, pick: 1 }, { b: 'seg', label: 'Run', opts: ['Serial', 'Parallel'], was: 0, pick: 1 },
          { b: 'toggle', label: 'Auto re-execute', note: 'Failed tests run once more' }, { b: 'chips', label: 'Set recurrence', opts: RECUR, pick: 4 },
          { b: 'kv', cols: 3, items: [['Start date', '11 Dec 2026', 'new'], ['Next runtime', 'Tonight, 23:00', 'new'], ['Scheduler status', 'Scheduled', 'new']] }] },
      { k: 'doc', label: 'Morning email', d: 4.6, cap: 'In the morning the completion email is waiting.',
        doc: { type: 'mail', subject: 'Execution completed: Store regression', text: 'The scheduled run finished at **05:48**. One test failed, ran again automatically and passed.', tiles: [['Passed', '46', 'g'], ['Failed', '0'], ['Passed on re-run', '1', 'o']] },
        side: [['clock', 'Started 23:00, finished 05:48'], ['cloud', 'Ran in parallel on cloud machines']] },
      { k: 'sq', label: 'Report', d: 4.8, cap: 'Open the report from the email.',
        win: { project: 'Demo Store', side: 5, crumb: 'User / Reports / Store regression', title: 'Store regression', pill: 'PASSED', actions: [['Download Summary PDF', 'g']] },
        body: [{ b: 'tiles', still: true, items: [['Test cases', '46'], ['Passed', '46', 'g'], ['Failed', '0'], ['Total time', '06:48:12']] },
          { b: 'rows', items: [['Catalogue and search', 'Passed', 'SU-410 · 18 test cases'], ['Cart and checkout', 'Passed', 'SU-411 · 16 test cases'], ['Orders and returns', 'Passed', 'SU-412 · 12 test cases'], ['Return an order after delivery', 'Re-run passed', 'TC-4127 · auto re-executed']] }] }
    ] };

  const pharmaRun = { project: 'Demo Pharma', side: 5, crumb: 'User / Test Execution / Manual / TC-3105', id: 'TC-3105', title: 'Batch release validation' };
  const pharmaRows = [['Open the batch record for lot B-2291', 'Passed', 'Step 1'], ['Check the label text against the master copy', 'Passed', 'Step 2 · screenshot attached'], ['Enter the QA weight check', 'Passed', 'Step 3'], ['Release status changes to Released', 'Failed', 'Step 4', 'hl'], ['Defect raised from step 4', 'DE-214', 'Defect'], ['Print the release certificate', 'Passed', 'Step 5']];
  S.esign = { n: 15, title: 'Validation with e-signature', group: 'platform', co: 'Demo Pharma', tech: [], color: C.brand,
    sum: 'A pharma QA team validates a batch-release screen and signs each execution.',
    beats: [
      { k: 'sq', label: 'Execute', d: 6.6, cap: 'Run the manual test step by step. Add a screenshot with one click. A failed step raises a defect.',
        win: Object.assign({ actions: [['Pass Selected', 'g'], ['Finish Execution', 'f', .94]] }, pharmaRun), body: [{ b: 'rows', items: pharmaRows }, { b: 'shots', n: 3 }] },
      { k: 'sq', label: 'Sign', d: 5.4, cap: 'To finish, the tester signs in again and signs the execution.',
        win: pharmaRun, body: [{ b: 'rows', still: true, items: pharmaRows }, { b: 'shots', n: 3, still: true },
          { b: 'modal', title: 'SIGNATURE REQUIRED', at: .08, body: [{ b: 'kv', cols: 1, items: [['User name', 'tester.one', 'new'], ['Company', 'Demo Pharma', 'new'], ['Password', '••••••••••', 'new']] }, { b: 'sign', name: 'Tester One', meta: 'Signed 10 Dec 2026, 16:42' }, { b: 'btns', items: [['Clear', 'g'], ['Sign', 'f', true]] }] }] },
      { k: 'doc', label: 'Signed report', d: 5, cap: 'Download the signed PDF report.',
        doc: { type: 'pdf', kind: 'Detailed execution report', title: 'Batch release validation', meta: [['Project', 'Demo Pharma'], ['Test case', 'TC-3105 · Manual'], ['Executed by', 'Tester One'], ['Result', '4 passed, 1 failed']],
          rows: [['1. Open the batch record', 'Passed'], ['2. Check the label text', 'Passed'], ['3. Enter the QA weight check', 'Passed'], ['4. Release status changes', 'Failed'], ['5. Print the certificate', 'Passed']], sign: ['Tester One', 'Signed electronically · 10 Dec 2026, 16:42'] },
        side: [['down', 'Signed PDF downloaded'], ['bug', 'Defect **DE-214** is linked to step 4'], ['doc', 'Screenshots are in the report']] }
    ] };

  const HEAL_STEPS = [['go', 'demostore.example/checkout'], ['click', 'Place order button'], ['val', 'Thank you for your order', 'Confirmation heading']];
  S.selfheal = { n: 16, title: 'The page changed, the run still passed', group: 'platform', co: 'Demo Store', tech: ['web'], color: C.web,
    sum: "A button's id changes after a release.",
    beats: [
      { k: 'rec', label: 'Run after the release', d: 6.4, tech: 'web', project: 'Demo Store', cap: "The button's id is different after the release. The run still finds it.", pre: true, heal: 1,
        app: { kind: 'dyn', url: 'demostore.example/checkout', s: 1 }, steps: HEAL_STEPS, tc: { id: 'TC-4102', name: 'Place an order' }, save: false, run: false },
      { k: 'sq', label: 'Report', d: 4.6, cap: 'The report marks the step as self-healed.',
        win: { project: 'Demo Store', side: 5, crumb: 'User / Reports / TC-4102', id: 'TC-4102', title: 'Place an order', pill: 'PASSED' },
        body: [{ b: 'steps', head: false, still: true, status: 'pass', heal: 1, items: HEAL_STEPS }, { b: 'banner', icon: 'link', text: 'Step 2 used a self-healed locator. The new locator was saved to the object.' }] },
      { k: 'sq', label: 'Object', d: 5, cap: 'The new locator is saved on the object, so every test that uses it is fixed.',
        win: { project: 'Demo Store', side: 4, crumb: 'User / Test Management / Object Repository / Place order button', title: 'Place order button' },
        body: [{ b: 'table', cols: ['Attribute', 'Value', ''], rows: [['id', 'placeOrder_a1f3', ''], ['SelfHealedLocator_id', 'placeOrder_9c2e', ['Saved', 'g']], ['text', 'Place order', '']] }, { b: 'h', text: 'Used in' },
          { b: 'rows', items: [['Place an order', 'Fixed', 'TC-4102'], ['Place an order with a coupon', 'Fixed', 'TC-4108'], ['Checkout as a guest', 'Fixed', 'TC-4115']] }] }
    ] };

  S.devices = { n: 17, title: 'Mobile on real devices', group: 'platform', co: 'Demo Store', tech: ['android', 'ios'], color: C.android,
    sum: 'An app must work on the phones customers hold.',
    beats: [
      { k: 'sq', label: 'Pick devices', d: 6.4, cap: 'Open the execution plan, pick devices from a device cloud and schedule the nightly run.',
        win: { project: 'Demo Store', side: 5, crumb: 'User / Test Execution / Execution Plan', title: 'Mobile checkout on devices', tabs: ['Plan', 'Execute', 'Track'], tab: 1, actions: [['Cancel', 'g'], ['Save', 'f', .94]] },
        body: [{ b: 'chips', label: 'Device cloud', opts: ['BrowserStack', 'LambdaTest', 'Sauce Labs'], pick: 2 },
          { b: 'table', cols: ['Device', 'OS', 'Test case', ''], rows: [['Pixel 8', 'Android 15', 'TC-2301', ['Selected', 'g']], ['Galaxy S24', 'Android 14', 'TC-2301', ['Selected', 'g']], ['iPhone 15', 'iOS 18', 'TC-2302', ['Selected', 'g']]] },
          { b: 'chips', label: 'Set recurrence', opts: RECUR, pick: 4 }, { b: 'kv', cols: 2, items: [['Next runtime', 'Tonight, 22:00', 'new'], ['Scheduler status', 'Scheduled', 'new']] }] },
      { k: 'sq', label: 'Results per device', d: 5.4, cap: 'Open a finished run: results per device, each with its screen video.',
        win: { project: 'Demo Store', side: 5, crumb: 'User / Reports / Mobile checkout on devices', title: 'Mobile checkout on devices', pill: 'PASSED' },
        body: [{ b: 'table', cols: ['Device', 'OS', 'Result', 'Time', 'Screen video'], rows: [['Pixel 8', 'Android 15', ['Passed', 'g'], '00:48', 'Recorded'], ['Galaxy S24', 'Android 14', ['Passed', 'g'], '00:52', 'Recorded'], ['iPhone 15', 'iOS 18', ['Passed', 'g'], '00:44', 'Recorded']] }, { b: 'h', text: 'Recorded execution' }, { b: 'shots', n: 3 }],
        float: [['Devices', '3 of 3 passed']] }
    ] };

  S.sap = { n: 18, title: 'SAP order to cash', group: 'platform', co: 'Demo client', tech: ['sap'], color: C.sap,
    sum: 'A sales order is created, delivered and billed in SAP.',
    beats: [
      { k: 'rec', label: 'Sales order', d: 12, tech: 'sap', project: 'Demo Store', cap: 'Record the sales order in SAP GUI. Each field becomes a step.',
        app: sapOrderApp, steps: SAP_SO, tc: { name: 'Order to cash' }, save: false, run: false, appLabel: 'SAP GUI' },
      { k: 'rec', label: 'Delivery and invoice', d: 9, tech: 'sap', project: 'Demo Store', cap: 'Carry the order number into the delivery, then the invoice.',
        app: { kind: 'sap', cmd: { v: '/nVL01N', s: 12 }, menu: ['Outbound delivery', 'Edit', 'Goto', 'Extras', 'Environment', 'System', 'Help'], screens: [
          { title: 'Create Outbound Delivery with Order Reference', tcode: 'VL01N', from: 12, to: 15, bar: ['With order reference', 'W/o order reference', ['Post Goods Issue', 14]],
            fields: [{ l: 'Shipping Point', v: '1000', d: 'Demo warehouse', w: 56 }], group: 'Sales Order Data',
            sub: [{ l: 'Selection Date', v: '10.12.2026', w: 84 }, { l: 'Order', v: '12045', s: 13, w: 84 }, { l: 'From Item', v: '', w: 56 }, { l: 'To Item', v: '', w: 56 }],
            table: { title: 'Delivery items', cols: ['Item', 'Material', 'Deliv. Qty', 'Un', 'Description', 'Batch'], rows: [['10', 'M-2210', '5', 'PC', 'Office chair', '']] }, status: { t: 'Outbound Delivery 80003371 has been saved.', s: 15 } },
          { title: 'Create Billing Document', tcode: 'VF01', from: 16, to: null, bar: ['Billing due list', 'Billing document overview', 'Selection list'],
            fields: [{ l: 'Billing Type', v: 'F2', d: 'Invoice', w: 48 }, { l: 'Billing Date', v: '10.12.2026', w: 84 }], fields2: [{ l: 'Serv. Rendered', v: '10.12.2026', w: 84 }, { l: 'Pricing Date', v: '10.12.2026', w: 84 }],
            table: { title: 'Docs to be processed', cols: ['Document', 'Item', 'SD Doc. Categ.', 'Processing Status'], rows: [[['80003371', 17], '10', 'Delivery', '']] }, status: { t: 'Document 90001522 has been saved.', s: 19 } }], saveS: 18 },
        steps: [...SAP_SO, ...SAP_REST], from: 12, tc: { id: 'TC-5001', name: 'Order to cash' }, save: true, run: false, appLabel: 'SAP GUI' },
      { k: 'sq', label: 'Report', d: 5, cap: 'Run the test and open the report with the document numbers.',
        win: { project: 'Demo Store', side: 5, crumb: 'User / Reports / TC-5001', id: 'TC-5001', title: 'Order to cash', pill: 'PASSED', actions: [['Download Detailed PDF', 'g']] },
        body: [{ b: 'tiles', still: true, items: [['Steps', '20'], ['Passed', '20', 'g'], ['Total time', '01:52']] }, { b: 'h', text: 'Document flow' },
          { b: 'rows', items: [['Standard Order', '12045', '{{salesOrder}}'], ['Outbound Delivery', '80003371', '{{delivery}}', 'in1'], ['Invoice', '90001522', '{{invoice}}', 'in2']] }] }
    ] };

  /* ============ For leadership ============ */
  S.release = { n: 19, title: 'Is this release ready?', group: 'leaders', co: 'Demo Bank', tech: [], color: C.brand,
    sum: 'The head of delivery has five minutes before the go or no-go call.',
    beats: [
      { k: 'sq', label: 'Dashboard', d: 7.4, wide: true, cap: 'Filter the dashboard by release: tests passed and failed, open defects by severity, stories with no tests.',
        win: { project: 'Demo Bank', side: 1, crumb: 'User / Dashboard', title: 'Dashboard', tabs: DASH_TABS, actions: [['Generate PDF Report', 'f', .95]] },
        body: [{ b: 'kv', cols: 3, items: [['Release', 'Release 1'], ['Sprint', 'All sprints'], ['Environment', 'QA']] },
          { b: 'cols', cols: [[{ b: 'donut', title: 'Total Testcase Execution Status', center: '87%', parts: [['Passed', 128, '#1AAA55'], ['Failed', 11, '#DB3B21'], ['Not executed', 8, '#C9C9CB']] }],
            [{ b: 'bars', title: 'Defects by Severity · open', items: [['Critical', 1, '#DB3B21'], ['High', 3, '#FF7A00'], ['Medium', 5, '#F5B400'], ['Low', 2, '#1f78d1']] }],
            [{ b: 'h', text: 'Stories with no test cases' }, { b: 'rows', items: [['Update contact details', 'No tests', 'US-096'], ['Find transactions by date', 'No tests', 'US-109'], ['Close an account', 'No tests', 'US-121']] }]] }] },
      { k: 'doc', label: 'PDF', d: 4.6, cap: 'Export the same view as a PDF for the call.',
        doc: { type: 'pdf', kind: 'Release report', title: 'Release 1 · Demo Bank', meta: [['Environment', 'QA'], ['Test cases executed', '139 of 147'], ['Passed / failed', '128 / 11'], ['Open defects', '11, of which 1 critical']],
          rows: [['Stories with test cases', '12 of 15'], ['Update contact details', 'No tests'], ['Find transactions by date', 'No tests'], ['Close an account', 'No tests']] },
        side: [['down', 'PDF report downloaded'], ['bug', '1 critical defect is still open'], ['list', '3 stories have no test cases']] }
    ] };

  S.auditor = { n: 20, title: 'Show it to the auditor', group: 'leaders', co: 'Demo Pharma', tech: [], color: C.brand,
    sum: 'An auditor asks for proof that a requirement was tested and approved.',
    beats: [
      { k: 'sq', label: 'Requirement', d: 4.8, cap: 'Start from the requirement and open its linked test cases.',
        win: { project: 'Demo Pharma', side: 3, crumb: 'User / Requirement Management / US-310', id: 'US-310', title: 'A batch is released only after QA approval', tabs: ['Details', 'Linked test cases', 'History'], tab: 1 },
        body: [{ b: 'rows', items: [['Batch release validation', 'Approved', 'TC-3105 · Manual'], ['Release without QA approval is blocked', 'Approved', 'TC-3106 · Manual'], ['Release certificate shows the approver', 'Approved', 'TC-3107 · Manual']] }, { b: 'banner', tone: 'g', icon: 'check', text: 'Every test case was reviewed and approved before execution.' }] },
      { k: 'sq', label: 'Execution', d: 5.4, cap: 'Open the execution: every step, its screenshot and the signature.',
        win: Object.assign({}, pharmaRun, { pill: 'Signed' }), body: [{ b: 'rows', items: pharmaRows.slice(0, 4) }, { b: 'shots', n: 4 }, { b: 'sign', name: 'Tester One', meta: 'Authenticated by · 10 Dec 2026, 16:42' }] },
      { k: 'doc', label: 'PDF', d: 5, cap: 'The PDF report keeps protected test data masked.',
        doc: { type: 'pdf', kind: 'Detailed execution report', title: 'Batch release validation', meta: [['Requirement', 'US-310'], ['Test case', 'TC-3105 · Manual'], ['Operator ID', '********', true], ['Result', '4 passed, 1 failed']],
          rows: [['1. Open the batch record', 'Passed'], ['2. Check the label text', 'Passed'], ['4. Release status changes', 'Failed']], sign: ['Tester One', 'Signed electronically · 10 Dec 2026, 16:42'] },
        side: [['lock', 'Protected values are masked in the report'], ['link', 'Requirement, test case, execution and defect are linked'], ['sign', 'The signature is part of the record']] }
    ] };

  S.aionce = { n: 21, title: 'AI writes it once, it runs every release', group: 'leaders', co: 'Demo Bank', tech: ['web'], color: C.brand,
    sum: 'A CEO asks what AI testing costs each time it runs.',
    beats: [
      { k: 'ai', label: 'Once, with AI', d: 6.4, cap: 'A prompt creates the test. This is the only moment AI is used.',
        chat: [{ u: RECORD_TRANSFER }, { t: 'Recording on Web' }, { t: '8 steps captured and reviewed' }, { a: 'Saved to SimplifyQA as **TC-2101**.', late: true }],
        win: { project: 'Demo Bank', side: 4, crumb: 'User / Test Management / Test Case / TC-2101', id: 'TC-2101', title: 'Transfer 100 between own accounts' },
        body: [{ b: 'steps', items: TRANSFER_STEPS.slice(2), num: [3, 4, 5, 6, 7, 8] }] },
      { k: 'sq', label: 'Every night', d: 5.6, cap: 'From then on the schedule runs it every night and sends the report.',
        win: { project: 'Demo Bank', side: 5, crumb: 'User / Test Execution / Scheduler', title: 'Demo Bank regression, nightly', tabs: ['Details', 'Queue Status', 'Execution History'], tab: 2 },
        body: [{ b: 'table', cols: ['Run', 'Started', 'Test cases', 'Result'], rows: [['Run-14', 'Mon 23:00', '147', ['Passed', 'g']], ['Run-15', 'Tue 23:00', '147', ['Passed', 'g']], ['Run-16', 'Wed 23:00', '147', ['Passed', 'g']], ['Run-17', 'Thu 23:00', '147', ['Passed', 'g']]] }, { b: 'banner', tone: 'b', icon: 'clock', text: 'Runs, schedules and reports are done by the platform.' }] },
      { k: 'sq', label: 'After a change', d: 4.8, cap: 'When a page changes, self-healing locators keep the run going.',
        win: { project: 'Demo Bank', side: 5, crumb: 'User / Reports / TC-2101', id: 'TC-2101', title: 'Transfer 100 between own accounts', pill: 'PASSED' },
        body: [{ b: 'steps', head: false, still: true, status: 'pass', heal: 3, num: [4, 5, 6, 7, 8], items: TRANSFER_STEPS.slice(3) }] }
    ] };

  /* ============ One clip per technology, for the home page ============ */
  S.t_web = { title: 'Web', group: 'tech', color: C.web, beats: [Object.assign({}, S.idea.beats[3], { cap: 'A browser flow, recorded from one sentence.' })] };
  S.t_android = { title: 'Android', group: 'tech', color: C.android, beats: [S.mobile.beats[0]] };
  S.t_ios = { title: 'iOS', group: 'tech', color: C.ios, beats: [S.mobile.beats[1]] };
  S.t_desktop = { title: 'Desktop', group: 'tech', color: C.desktop, beats: [{ k: 'rec', label: 'Desktop', d: 9, tech: 'desktop', cap: 'A Windows back-office application, recorded field by field.',
    prompt: 'Record a daily-limit change on our Windows back-office application and check the status bar says Record saved.',
    app: { kind: 'desk', f: { cust: 1, branch: 2, limit: 3, save: 4, msg: 5 } }, steps: DESK_STEPS, tc: { id: 'TC-2170', name: 'Change a daily transfer limit' }, save: true, run: false, appLabel: 'Your Windows application' }] };
  S.t_mainframe = { title: 'Mainframe', group: 'tech', color: C.mainframe, beats: [S.green.beats[0]] };
  S.t_sap = { title: 'SAP', group: 'tech', color: C.sap, beats: [Object.assign({}, S.sap.beats[0], { save: true, tc: { id: 'TC-5001', name: 'Create a sales order' } })] };
  S.t_api = { title: 'API', group: 'tech', color: C.api, beats: [{ k: 'rec', label: 'API', d: 7, tech: 'api', cap: 'An API call with its assertions, saved as a test.',
    prompt: 'Create an API test: get the transactions of account 13344 and check the bill payment of 50 is listed.',
    app: txnApi(0), steps: [['api', 'GET', '/accounts/13344/transactions', 'status 200, amount 50.00']], tc: { id: 'TC-2151', name: 'Bill payment is in the transactions' }, save: false, run: true, appLabel: 'Your API', capText: 'API test saved.' }] };
  S.t_db = { title: 'Database', group: 'tech', color: C.db, beats: [{ k: 'rec', label: 'Database', d: 8, tech: 'db', cap: 'A query and a check on the result, saved as a test.',
    prompt: 'Record a database test on the QA database: read the latest transfer of account 13344 and verify its status is POSTED.',
    app: { kind: 'db', conn: 'QA PostgreSQL', sc: 0, s: 1, sv: 3, hi: 2, sql: ['<span class="k">SELECT</span> id, amount, status', '<span class="k">FROM</span> transfers', '<span class="k">WHERE</span> from_account = <span class="n">13344</span>', '<span class="k">ORDER BY</span> created_at <span class="k">DESC LIMIT</span> <span class="n">1</span>;'], cols: ['id', 'amount', 'status'], rows: [['58211', '100.00', 'POSTED']] },
    steps: [['db', 'Connect to DB', 'QA PostgreSQL'], ['db', 'Execute Query', 'SELECT id, amount, status FROM transfers …'], ['db', 'Read Data', 'status → {{status}}'], ['val', 'POSTED', '{{status}}']], tc: { id: 'TC-2152', name: 'Latest transfer is POSTED' }, save: true, run: false, appLabel: 'Your database' }] };

  export const SCENES = S;
  export const SCENE_ORDER = ['idea', 'story', 'payment', 'green', 'deskheal', 'whyfail', 'mobile', 'askany', 'jira', 'custom', 'req', 'nocode', 'multi', 'nightly', 'esign', 'selfheal', 'devices', 'sap', 'release', 'auditor', 'aionce'];
  export const SCENE_GROUPS = { flagship: 'Flagship', mcp: 'SimplifyQA MCP', platform: 'Platform', leaders: 'For leadership' };
  export const TECH = { web: ['Web', C.web, 'web apps'], android: ['Android', C.android, 'Android apps'], ios: ['iOS', C.ios, 'iPhone apps'], desktop: ['Desktop', C.desktop, 'Windows apps'], mainframe: ['Mainframe', C.mainframe, 'green screens'], sap: ['SAP', C.sap, 'SAP'], api: ['API', C.api, 'APIs'], db: ['Database', C.db, 'databases'] };
