let FULL_BANK = [], SETS = {}, MOCKSETS = {};
const store = {
  get(k, d) { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
};
const STUDY_DATA = {
      dsa: [
        { title: 'Trees, BST & B+ Trees', badge: 'High Yield', cls: 'badge-cs', topic: 'Data Structures & Algorithms', points: [
          '<strong>B+ Tree:</strong> Used in database indexing &amp; range queries.',
          '<strong>Expression Tree:</strong> Represents arithmetic expressions.',
          '<strong>BST Inorder Traversal:</strong> Always yields sorted ascending keys.',
          '<strong>Skewed BST:</strong> Worst-case search/insert/delete = <code>O(n)</code>.'
        ]},
        { title: 'Graphs & Traversals', badge: 'CUET 2025/26', cls: 'badge-y2026', topic: 'Data Structures & Algorithms', points: [
          '<strong>Directed Adj List Sum:</strong> <code>|E|</code> • <strong>Undirected:</strong> <code>2|E|</code>.',
          '<strong>Adjacency Matrix Memory:</strong> <code>θ(V²)</code>.',
          '<strong>BFS:</strong> Always finds shortest path in unweighted graphs.',
          '<strong>DFS:</strong> Backtracks at dead ends (Stack-based).'
        ]},
        { title: 'Stacks, Queues & Arrays', badge: 'Repeated', cls: 'badge-cs', topic: 'Data Structures & Algorithms', points: [
          '<strong>Array Length:</strong> <code>UpperBound − LowerBound + 1</code>.',
          '<strong>Circular Linked List:</strong> Tail points back to head node.',
          '<strong>NOT Stack Applications:</strong> Priority Queue, Voter polling station.'
        ]},
        { title: 'Hashing & Heaps', badge: 'Formula Sheet', cls: 'badge-cs', topic: 'Data Structures & Algorithms', points: [
          '<strong>Hashing:</strong> Search time <code>O(1)</code> independent of n; collisions via <code>Chaining</code>.',
          '<strong>1-Indexed Heap Children:</strong> Left = <code>2i</code>, Right = <code>2i + 1</code>.'
        ]}
      ],
      os: [
        { title: 'Deadlocks & Sync', badge: 'Super High Yield', cls: 'badge-y2025', topic: 'Operating Systems', points: [
          '<strong>4 Coffman Conditions:</strong> Must hold <strong>simultaneously</strong>.',
          '<strong>Min Resources (No Deadlock):</strong> <code>P × (R − 1) + 1</code>.',
          '<strong>Critical Section:</strong> Mutual Exclusion, Progress, Bounded Waiting.',
          '<strong>Dining Philosopher:</strong> Solved using <code>semaphores</code>.'
        ]},
        { title: 'Paging, TLB & Memory', badge: 'Numerical Fav', cls: 'badge-cs', topic: 'Operating Systems', points: [
          '<strong>Virtual Address Bits:</strong> <code>log₂(Pages × Page Size)</code>.',
          '<strong>EMAT (TLB):</strong> <code>h(TLB + M) + (1 − h)(TLB + 2M)</code>.',
          '<strong>Belady’s Anomaly:</strong> Occurs in FIFO; NOT in LRU.',
          '<strong>fork() Child Processes:</strong> <code>2ⁿ − 1</code>.'
        ]},
        { title: 'CPU, IPC & Disk', badge: 'Repeated', cls: 'badge-y2026', topic: 'Operating Systems', points: [
          '<strong>IPC Models:</strong> Shared Memory &amp; Message Passing.',
          '<strong>CPU Scheduler:</strong> Also called Short-Term Scheduler.',
          '<strong>SSTF Disk:</strong> Picks track closest to current head.'
        ]}
      ],
      dl: [
        { title: 'Circuits & Flip-Flops', badge: 'High Yield', cls: 'badge-cs', topic: 'Digital Logic & COA', points: [
          '<strong>Universal Gates:</strong> NAND and NOR.',
          '<strong>Combinational:</strong> Half Adder, Full Adder (no memory).',
          '<strong>N:1 MUX using 2:1 MUX:</strong> Requires <code>N − 1</code>.',
          '<strong>JK Flip-Flop:</strong> <code>J=1, K=1</code> toggles (T Flip-Flop).'
        ]},
        { title: 'Number Systems & IEEE-754', badge: 'Must Know', cls: 'badge-y2024', topic: 'Digital Logic & COA', points: [
          '<strong>2’s Complement Range:</strong> <code>−2^(n−1) to 2^(n−1) − 1</code>.',
          '<strong>Hamming Distance:</strong> Correct p errors ⇒ <code>2p + 1</code>.',
          '<strong>IEEE-754:</strong> <code>NaN == NaN</code> is <code>false</code>; +0/−0 differ only in sign bit.',
          '<strong>Memory Speed:</strong> Register &gt; Cache &gt; RAM &gt; HDD.'
        ]}
      ],
      dbms_cn: [
        { title: 'DBMS Normal Forms & SQL', badge: 'JMI MCA Core', cls: 'badge-jmi', topic: 'DBMS & SQL', points: [
          '<strong>BCNF:</strong> Every determinant X in X → Y must be a <strong>superkey</strong>.',
          '<strong>Superkeys (single candidate key):</strong> <code>2^(n−1)</code>.',
          '<strong>TRUNCATE:</strong> DDL command removing all rows, keeping schema.'
        ]},
        { title: 'Computer Networks & OSI', badge: 'JMI MCA Core', cls: 'badge-jmi', topic: 'Computer Networks', points: [
          '<strong>Transport Layer:</strong> End-to-end delivery &amp; error recovery.',
          '<strong>Class C Mask:</strong> <code>255.255.255.0</code> • <strong>Usable Hosts:</strong> <code>2^h − 2</code>.',
          '<strong>Go-Back-N Window:</strong> <code>2^m − 1</code>.'
        ]}
      ],
      math: [
        { title: 'Sets, Matrices & Algebra', badge: 'Formula Sheet', cls: 'badge-math', topic: 'Matrices & Determinants', points: [
          '<strong>Union:</strong> <code>n(A ∪ B) = n(A) + n(B) − n(A ∩ B)</code>.',
          '<strong>Symmetric &amp; Skew-Symmetric:</strong> Only Zero Matrix.',
          '<strong>Trace:</strong> Sum of eigenvalues = sum of diagonal elements.',
          '<strong>Chessboard Parallelograms:</strong> <code>⁹C₂ × ⁹C₂ = 1296</code>.'
        ]},
        { title: 'Calculus, Conics & Stats', badge: 'High Yield', cls: 'badge-reas', topic: 'Calculus & Limits', points: [
          '<strong>Limit:</strong> <code>lim(x→∞) (1 + c/x)^x = e^c</code>.',
          '<strong>Parabola y² = 4ax:</strong> Latus rectum = <code>4a</code>.',
          '<strong>Empirical Mode:</strong> <code>3 Median − 2 Mean</code>.',
          '<strong>Scaling Variance:</strong> <code>Var(hX) = h²σ²</code>.'
        ]}
      ]
    };

    const TOPIC_MOCK_META = [
      { subject: 'Operating Systems', title: 'Operating Systems Drill', desc: 'Deadlock, paging, fork(), EMAT & SSTF.' },
      { subject: 'Data Structures & Algorithms', title: 'DSA Core Drill', desc: 'Arrays, heaps, graphs, BSTs & hashing.' },
      { subject: 'Digital Logic & COA', title: 'Digital Logic & COA Drill', desc: 'MUX, Hamming, IEEE-754 & 2’s comp.' },
      { subject: 'DBMS & SQL', title: 'DBMS & SQL Drill', desc: 'Superkeys, CROSS JOIN & normal forms.' },
      { subject: 'Computer Networks', title: 'Computer Networks Drill', desc: 'IPv4 hosts, Go-Back-N & OSI.' },
      { subject: 'Maths', topic: 'Set Theory & Relations', title: 'Set Theory & Relations', desc: 'Union/intersection & subsets.' },
      { subject: 'Maths', topic: 'Matrices & Determinants', title: 'Matrices & Determinants', desc: 'Determinant, trace & eigenvalues.' },
      { subject: 'Maths', topic: 'Calculus & Limits', title: 'Calculus & Limits', desc: 'Limits, integrals & differentiability.' },
      { subject: 'Maths', topic: 'Coordinate Geometry & Conics', title: 'Coordinate Geometry & Conics', desc: 'Parabola, hyperbola & circles.' },
      { subject: 'Maths', topic: 'Probability & Statistics', title: 'Probability & Statistics', desc: 'Bayes, mode, mean & variance.' },
      { subject: 'Maths', topic: 'AP/GP & Algebra', title: 'AP/GP & Algebra', desc: 'nth term, factorials & P&C.' },
      { subject: 'Reasoning', topic: 'Number & Alphabet Series', title: 'Number & Alphabet Series', desc: 'Increasing-gap & cube series.' },
      { subject: 'Reasoning', topic: 'Coding-Decoding & Analogy', title: 'Coding-Decoding', desc: 'Letter shifts & operator math.' },
      { subject: 'Reasoning', topic: 'Blood Relations & Seating', title: 'Seating & Order', desc: 'Row positions & arrangement.' },
      { subject: 'Reasoning', topic: 'Odd One Out & Quant', title: 'Quant & Odd One Out', desc: 'Negative-marking & SI math.' },
      { subject: 'Reasoning', topic: 'Syllogism & Statements', title: 'Syllogism & Logic', desc: 'Universal transitivity.' }
    ];

    // ==================== 4. STATE & BADGE HELPERS ====================
    
    let pyqPage = 1;
    const PYQ_PER_PAGE = 20;
    let mockState = { questions: [], currentIndex: 0, answers: {}, marked: {}, timerId: null, secondsLeft: 0, posMark: 4, negMark: 1 };

    function getYearBadgeClass(year) {
      if (year === 'CUET PG 2026') return 'badge-y2026';
      if (year === 'CUET PG 2025') return 'badge-y2025';
      if (year === 'CUET PG 2024') return 'badge-y2024';
      if (year === 'CUET PG 2023') return 'badge-y2023';
      if (year === 'CUET PG 2022') return 'badge-y2022';
      if (year === 'JMI MCA') return 'badge-jmi';
      return '';
    }

    function getSubjectBadgeClass(sub) {
      if (sub === 'CS') return 'badge-cs';
      if (sub === 'Maths') return 'badge-math';
      return 'badge-reas';
    }

    function shuffleSlice(arr, n) {
      const copy = arr.filter(q => q.answer !== -1 && !q.year.startsWith('NIMCET') && !q.year.startsWith('Jamia'));
      for (let i = copy.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [copy[i], copy[j]] = [copy[j], copy[i]];
      }
      return copy.slice(0, n);
    }

    function navigateTo(view) {
      document.querySelectorAll('.view-section').forEach(s => s.classList.add('hidden'));
      document.getElementById(`view-${view}`).classList.remove('hidden');
      document.querySelectorAll('.nav-btn').forEach(b => b.classList.toggle('active', b.dataset.nav === view));
      toggleMobileMenu(false);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    function toggleMobileMenu(force) {
      const sidebar = document.getElementById('sidebar');
      const overlay = document.getElementById('mobileOverlay');
      const open = typeof force === 'boolean' ? force : !sidebar.classList.contains('open');
      sidebar.classList.toggle('open', open);
      overlay.classList.toggle('open', open);
    }

    // ==================== 5. DASHBOARD ====================
    function switchStudyTab(tab) {
      document.querySelectorAll('.study-tab').forEach(b => b.classList.toggle('active', b.dataset.tab === tab));
      const cards = STUDY_DATA[tab] || [];
      document.getElementById('study-content').innerHTML = cards.map(c => `
        <div class="card flex flex-col justify-between gap-3">
          <div>
            <div class="flex items-center justify-between gap-2 mb-3">
              <h3 class="section-title">${c.title}</h3>
              <span class="badge ${c.cls}">${c.badge}</span>
            </div>
            <ul class="note-list">${c.points.map(p => `<li><strong style="color:var(--primary);">•</strong><span>${p}</span></li>`).join('')}</ul>
          </div>
          <div class="pt-3 border-t flex justify-end">
            <button class="btn btn-sm btn-primary" onclick="launchTopicDrill('${c.topic}')">Practice Topic Mock →</button>
          </div>
        </div>`).join('');
    }

    function launchTopicDrill(topicName) {
      navigateTo('mock');
      const pool = shuffleSlice(FULL_BANK.filter(q => q.topic === topicName), 10);
      beginMockSession(`${topicName} — Topic Drill`, pool, 15, 4, 1);
    }

    function launchYearMock(yearTag) {
      navigateTo('mock');
      const pool = yearTag === 'CUET PG 2026'
        ? CUET_2026_FULL.map((q, i) => ({ ...q, id: i + 1 }))
        : FULL_BANK.filter(q => q.year === yearTag);
      const mins = yearTag === 'CUET PG 2026' ? 90 : Math.max(20, Math.round(pool.length * 1.2));
      beginMockSession(`${yearTag} — Official PYQ Mock (${pool.length} Qs)`, pool, mins, 4, 1);
    }

    // ==================== 7. MOCK TEST ENGINE ====================
    function switchTopicMockTab(filter) {
      document.querySelectorAll('.tm-tab').forEach(b => b.classList.toggle('active', b.dataset.tmTab === filter));
      const items = filter === 'all' ? TOPIC_MOCK_META : TOPIC_MOCK_META.filter(m => m.subject === filter || m.topic === filter);
      document.getElementById('topic-mock-grid').innerHTML = items.map(m => {
        const target = m.topic || m.subject;
        const badgeCls = m.subject === 'Maths' ? 'badge-math' : (m.subject === 'Reasoning' ? 'badge-reas' : 'badge-cs');
        return `
          <div class="card flex flex-col justify-between gap-3">
            <div>
              <div class="flex items-center justify-between mb-2">
                <span class="badge ${badgeCls}">${m.topic ? m.subject : 'CS Core'}</span>
                <span class="stat-sub mono">10 Qs • 15m</span>
              </div>
              <h4 class="section-title mb-2">${m.title}</h4>
              <p class="stat-sub">${m.desc}</p>
            </div>
            <button class="btn btn-sm btn-full" onclick="launchTopicDrill('${target}')">Start Topic Mock</button>
          </div>`;
      }).join('');
    }

    function startMock(mode) {
      if (mode === 'nta') {
        const pool = [
          ...shuffleSlice(FULL_BANK.filter(q => q.subject === 'CS'), 40),
          ...shuffleSlice(FULL_BANK.filter(q => q.subject === 'Maths'), 25),
          ...shuffleSlice(FULL_BANK.filter(q => q.subject === 'Reasoning'), 10)
        ];
        beginMockSession('Full NTA CUET PG Mock (75 Qs)', pool, 90, 4, 1);
      } else if (mode === 'jmi') {
        const pool = [
          ...shuffleSlice(FULL_BANK.filter(q => q.subject === 'CS'), 45),
          ...shuffleSlice(FULL_BANK.filter(q => q.subject === 'Maths'), 35),
          ...shuffleSlice(FULL_BANK.filter(q => q.subject === 'Reasoning'), 20)
        ];
        beginMockSession('JMI MCA Full Pattern Mock (100 Qs)', pool, 90, 1, 0.25);
      } else if (mode === 'cs50') {
        beginMockSession('Computer Science Full Mock (50 Qs)', shuffleSlice(FULL_BANK.filter(q => q.subject === 'CS'), 50), 60, 4, 1);
      } else if (mode === 'math40') {
        beginMockSession('Mathematics Full Mock (40 Qs)', shuffleSlice(FULL_BANK.filter(q => q.subject === 'Maths'), 40), 50, 4, 1);
      } else {
        beginMockSession('Reasoning Full Mock (30 Qs)', shuffleSlice(FULL_BANK.filter(q => q.subject === 'Reasoning'), 30), 35, 4, 1);
      }
    }

    function beginMockSession(title, questions, mins, posMark, negMark) {
      if (mockState.timerId) clearInterval(mockState.timerId);
      mockState = { questions, currentIndex: 0, answers: {}, marked: {}, timerId: null, secondsLeft: mins * 60, posMark, negMark };
      document.getElementById('mock-title').textContent = title;
      document.getElementById('mock-marking-label').textContent = `+${posMark} Correct • −${negMark} Wrong • 0 Unattempted`;
      document.getElementById('mock-select').classList.add('hidden');
      document.getElementById('mock-result').classList.add('hidden');
      document.getElementById('mock-active').classList.remove('hidden');
      updateTimerDisplay();
      mockState.timerId = setInterval(() => {
        mockState.secondsLeft--;
        updateTimerDisplay();
        if (mockState.secondsLeft <= 0) { clearInterval(mockState.timerId); submitMock(); }
      }, 1000);
      renderQuestion();
      renderPalette();
    }

    function updateTimerDisplay() {
      const m = Math.floor(Math.max(0, mockState.secondsLeft) / 60);
      const s = Math.max(0, mockState.secondsLeft) % 60;
      document.getElementById('mock-timer').textContent = `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
    }

    function renderQuestion() {
      const idx = mockState.currentIndex, q = mockState.questions[idx];
      document.getElementById('q-counter').textContent = `Q${idx + 1} / ${mockState.questions.length}`;
      const yb = document.getElementById('q-year-badge');
      yb.textContent = q.year; yb.className = `badge ${getYearBadgeClass(q.year)}`;
      const sb = document.getElementById('q-subject-badge');
      sb.textContent = q.subject; sb.className = `badge ${getSubjectBadgeClass(q.subject)}`;
      document.getElementById('q-topic-badge').textContent = q.topic;
      document.getElementById('q-text').innerHTML = q.question;

      const sel = mockState.answers[idx];
      document.getElementById('q-options').innerHTML = q.options.map((opt, i) => `
        <button class="opt-btn ${sel === i ? 'selected' : ''}" onclick="selectOption(${i})">
          <span class="opt-key">${String.fromCharCode(65 + i)}</span><span>${opt}</span>
        </button>`).join('');
      document.getElementById('prevBtn').disabled = idx === 0;
      document.getElementById('markReviewBtn').textContent = mockState.marked[idx] ? 'Unmark Review' : 'Mark for Review';
    }

    function renderPalette() {
      document.getElementById('mock-palette').innerHTML = mockState.questions.map((_, i) => {
        const cls = ['pal-btn'];
        if (mockState.marked[i]) cls.push('marked');
        else if (mockState.answers[i] !== undefined) cls.push('answered');
        if (i === mockState.currentIndex) cls.push('current');
        return `<button class="${cls.join(' ')}" onclick="jumpToQuestion(${i})">${i + 1}</button>`;
      }).join('');
    }

    function selectOption(i) { mockState.answers[mockState.currentIndex] = i; renderQuestion(); renderPalette(); }
    function clearResponse() { delete mockState.answers[mockState.currentIndex]; renderQuestion(); renderPalette(); }
    function toggleMarkReview() { mockState.marked[mockState.currentIndex] = !mockState.marked[mockState.currentIndex]; renderQuestion(); renderPalette(); }
    function prevQuestion() { if (mockState.currentIndex > 0) { mockState.currentIndex--; renderQuestion(); renderPalette(); } }
    function jumpToQuestion(i) { mockState.currentIndex = i; renderQuestion(); renderPalette(); }
    function saveAndNext() {
      if (mockState.currentIndex < mockState.questions.length - 1) { mockState.currentIndex++; renderQuestion(); renderPalette(); }
      else openSubmitModal();
    }

    function openSubmitModal() {
      const ans = Object.keys(mockState.answers).length;
      document.getElementById('modal-summary').textContent = `You have answered ${ans} out of ${mockState.questions.length} questions. Submit now to see analytics?`;
      document.getElementById('submitModal').classList.add('open');
    }
    function closeSubmitModal() { document.getElementById('submitModal').classList.remove('open'); }

    const NIMCET_MARKS = { Maths: [12, 3], Reasoning: [6, 1.5], CS: [6, 1.5], English: [4, 1] };
    function marksFor(q) { return /^(NIMCET|Full Mock)/.test(q.year) && mockState.nimcet ? NIMCET_MARKS[q.subject] : [mockState.posMark, mockState.negMark]; }
    function launchNimcetMock(y) {
      const qs = FULL_BANK.filter(q => q.year === `NIMCET ${y}`);
      beginMockSession(`NIMCET ${y} — PYQ Mock`, qs, 120, 12, 3);
      mockState.nimcet = true;
      document.getElementById('mock-marking-label').textContent = 'Maths +12/−3 • Reasoning & Computer +6/−1.5 • English +4/−1';
    }

    function submitMock() { store.set('mm_mock', null);
      closeSubmitModal();
      if (mockState.timerId) clearInterval(mockState.timerId);
      let correct = 0, wrong = 0, unattempted = 0;
      const topicStats = {};

      const reviewHTML = mockState.questions.map((q, i) => {
        if (!topicStats[q.topic]) topicStats[q.topic] = { total: 0, ok: 0 };
        topicStats[q.topic].total++;
        const ua = mockState.answers[i];
 if (ua !== undefined) mark(q, ua === q.answer);
        let badge = '';
        if (q.answer < 0) { badge = '<span class="badge badge-warn">No answer key (not scored)</span>'; }
        else if (ua === undefined) { unattempted++; badge = '<span class="badge badge-warn">Unattempted (0)</span>'; }
        else if (ua === q.answer) { correct++; topicStats[q.topic].ok++; badge = `<span class="badge badge-ok">Correct (+${marksFor(q)[0]})</span>`; }
        else { wrong++; badge = `<span class="badge badge-bad">Wrong (−${marksFor(q)[1]})</span>`; }

        return `
          <div class="card">
            <div class="flex flex-wrap items-center justify-between gap-2 mb-2">
              <div class="flex flex-wrap gap-2">
                <span class="badge badge-dark mono">Q${i + 1}</span>
                <span class="badge ${getYearBadgeClass(q.year)}">${q.year}</span>
                <span class="badge ${getSubjectBadgeClass(q.subject)}">${q.topic}</span>
              </div>
              ${badge}
            </div>
            <p style="font-weight:700;margin:0 0 10px 0;">${q.question}</p>
            <div class="grid grid-2">
              ${q.options.map((opt, oi) => {
                let c = 'rev-opt';
                if (oi === q.answer) c += ' correct';
                else if (oi === ua && ua !== q.answer) c += ' wrong';
                return `<div class="${c}">${String.fromCharCode(65 + oi)}. ${opt}</div>`;
              }).join('')}
            </div>
            <div class="exp-box"><p class="exp-title">Explanation</p><p>${q.explanation}</p></div>
          </div>`;
      }).join('');

      const score = Number(mockState.questions.reduce((s, q, i) => { const ua = mockState.answers[i]; return q.answer < 0 || ua === undefined ? s : s + (ua === q.answer ? marksFor(q)[0] : -marksFor(q)[1]); }, 0).toFixed(2));
      const maxScore = mockState.questions.reduce((s, q) => s + (q.answer >= 0 ? marksFor(q)[0] : 0), 0);
      const acc = (correct + wrong) > 0 ? Math.round((correct / (correct + wrong)) * 100) : 0;

      document.getElementById('res-score').textContent = `${score} / ${maxScore}`;
      document.getElementById('res-accuracy').textContent = `${acc}%`;
      document.getElementById('res-correct').textContent = correct;
      document.getElementById('res-wrong').textContent = wrong;
      document.getElementById('res-unattempted').textContent = unattempted;

      document.getElementById('res-topic-breakdown').innerHTML = Object.entries(topicStats).map(([t, s]) => `
        <div class="card" style="padding:13px;">
          <div class="flex justify-between mb-2"><strong style="font-size:12.5px;">${t}</strong><span class="mono" style="font-size:12px;">${s.ok}/${s.total}</span></div>
          <div class="progress-track"><div class="progress-fill" style="width:${Math.round((s.ok / s.total) * 100)}%"></div></div>
        </div>`).join('');

      document.getElementById('res-review-list').innerHTML = reviewHTML;
      document.getElementById('mock-active').classList.add('hidden');
      document.getElementById('mock-result').classList.remove('hidden');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    function resetMock() {
      document.getElementById('mock-result').classList.add('hidden');
      document.getElementById('mock-select').classList.remove('hidden');
    }

    // ==================== 8. QUESTION BANK EXPLORER ====================
    function syncTopicFilter() {
      const sub = document.getElementById('pyq-subject').value;
      const topics = [...new Set(FULL_BANK.filter(q => sub === 'all' || q.subject === sub).map(q => q.topic))].sort();
      const sel = document.getElementById('pyq-topic'), prev = sel.value;
      sel.innerHTML = `<option value="all">All Topics</option>` + topics.map(t => `<option value="${t}">${t}</option>`).join('');
      if (topics.includes(prev)) sel.value = prev;
    }
    function resetPYQPageAndRender() { pyqPage = 1; renderPYQs(); }
    function changePYQPage(p) { pyqPage = p; renderPYQs(); window.scrollTo({ top: 0, behavior: 'smooth' }); }

    const pyqPicks = {};
    function pyqClass(q, i) {
      const p = pyqPicks[q.id];
      if (p === undefined) return 'rev-opt';
      if (q.answer < 0) return i === p ? 'rev-opt picked' : 'rev-opt';
      return i === q.answer ? 'rev-opt correct' : (i === p ? 'rev-opt wrong' : 'rev-opt');
    }
    function pickPYQ(id, i) {
      const q = FULL_BANK.find(x => x.id === id);
      if (q.answer >= 0 && pyqPicks[id] !== undefined) return;
      pyqPicks[id] = i; mark(q, i === q.answer);
      document.querySelectorAll(`[data-q="${id}"]`).forEach(el => el.className = pyqClass(q, +el.dataset.i));
      if (q.answer >= 0 && document.getElementById(`pyq-ans-${id}`).classList.contains('hidden')) togglePYQAns(id);
    }

    function renderPYQs() {
      const search = document.getElementById('pyq-search').value.toLowerCase().trim();
      const year = document.getElementById('pyq-year').value;
      const subject = document.getElementById('pyq-subject').value;
      const topic = document.getElementById('pyq-topic').value;

      const filtered = FULL_BANK.filter(q => {
        if (year !== 'all' && q.year !== year) return false;
        if (subject !== 'all' && q.subject !== subject) return false;
        if (topic !== 'all' && q.topic !== topic) return false;
        if (search && !(q.search || q.question).toLowerCase().includes(search) && !q.topic.toLowerCase().includes(search) && !q.options.some(o => o.toLowerCase().includes(search))) return false;
        return true;
      });

      const totalPages = Math.max(1, Math.ceil(filtered.length / PYQ_PER_PAGE));
      if (pyqPage > totalPages) pyqPage = totalPages;
      const start = (pyqPage - 1) * PYQ_PER_PAGE, slice = filtered.slice(start, start + PYQ_PER_PAGE);

      document.getElementById('pyq-count').textContent = `Showing ${slice.length} of ${filtered.length.toLocaleString()} (Page ${pyqPage}/${totalPages})`;

      const listEl = document.getElementById('pyq-list');
      if (filtered.length === 0) {
        listEl.innerHTML = `<div class="card" style="text-align:center;color:var(--ink-muted);">No questions match your current filters.</div>`;
        document.getElementById('pyq-pagination').innerHTML = '';
        return;
      }

      listEl.innerHTML = slice.map(q => `
        <div class="card">
          <div class="flex flex-wrap items-center justify-between gap-2 mb-2">
            <div class="flex flex-wrap gap-2">
              <span class="badge badge-dark mono">Q${q.id}</span>
              <span class="badge ${getYearBadgeClass(q.year)}">${q.year}</span>
              <span class="badge ${getSubjectBadgeClass(q.subject)}">${q.subject}</span>
              <span class="badge">${q.topic}</span>
            </div>
            <button id="pyq-btn-${q.id}" class="btn btn-sm" onclick="togglePYQAns(${q.id})">Show Answer &amp; Explanation</button>
          </div>
          <p style="font-size:15px;font-weight:700;margin:8px 0 12px 0;">${q.question}</p>
          <div class="grid grid-2">
            ${q.options.map((opt, idx) => `<button type="button" class="${pyqClass(q, idx)}" data-q="${q.id}" data-i="${idx}" onclick="pickPYQ(${q.id}, ${idx})" style="text-align:left;cursor:pointer;font:inherit;color:inherit;"><strong>${String.fromCharCode(65 + idx)}.</strong> ${opt}</button>`).join('')}
          </div>
          <div id="pyq-ans-${q.id}" class="exp-box hidden">
            <p class="exp-title">${q.answer < 0 ? 'Answer not available' : `Correct Answer: (${String.fromCharCode(65 + q.answer)}) ${q.options[q.answer]}`}</p>
            <p>${q.explanation}</p>
          </div>
        </div>`).join('');

      document.getElementById('pyq-pagination').innerHTML = `
        <span class="stat-sub">Page <strong>${pyqPage}</strong> of <strong>${totalPages}</strong></span>
        <div class="flex gap-2">
          <button class="btn btn-sm" onclick="changePYQPage(${pyqPage - 1})" ${pyqPage === 1 ? 'disabled' : ''}>← Previous</button>
          <button class="btn btn-sm btn-primary" onclick="changePYQPage(${pyqPage + 1})" ${pyqPage === totalPages ? 'disabled' : ''}>Next →</button>
        </div>`;
    }

    function togglePYQAns(id) {
      const box = document.getElementById(`pyq-ans-${id}`), btn = document.getElementById(`pyq-btn-${id}`);
      const isHidden = box.classList.contains('hidden');
      box.classList.toggle('hidden', !isHidden);
      btn.textContent = isHidden ? 'Hide Answer' : 'Show Answer & Explanation';
    }

    // ==================== VIDEO PLAYER ====================
    // Add permanent videos here: { topic: 'Probability', title: 'Lecture 1', link: 'https://drive.google.com/file/d/ID/view' }
    const FIXED_VIDEOS = [];
    let myVideos = [];
    try { myVideos = JSON.parse(localStorage.getItem('prepHubVideos')) || []; } catch (e) {}
    function embedUrl(link) {
      let m = link.match(/drive\.google\.com\/(?:file\/d\/|open\?id=)([\w-]+)/);
      if (m) return `https://drive.google.com/file/d/${m[1]}/preview`;
      m = link.match(/(?:youtu\.be\/|[?&]v=|youtube\.com\/(?:shorts|live|embed)\/)([\w-]{11})/);
      return m ? `https://www.youtube.com/embed/${m[1]}` : null;
    }
    const escHtml = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
    function saveVideos() { try { localStorage.setItem('prepHubVideos', JSON.stringify(myVideos)); } catch (e) {} renderVideos(); }
    function addVideo() {
      const [topic, title, link] = ['vid-topic', 'vid-title', 'vid-link'].map(id => document.getElementById(id).value.trim());
      if (!embedUrl(link)) { document.getElementById('vid-link').value = ''; document.getElementById('vid-link').placeholder = 'Enter a single video link (not a folder)'; return; }
      myVideos.push({ topic: topic || 'Other', title: title || 'Video', link });
      ['vid-title', 'vid-link'].forEach(id => document.getElementById(id).value = '');
      saveVideos();
    }
    function playVideo(i) { document.getElementById('vid-frame').src = embedUrl([...FIXED_VIDEOS, ...myVideos][i].link); }
    function removeVideo(i) { myVideos.splice(i - FIXED_VIDEOS.length, 1); saveVideos(); }
    function renderVideos() {
      const groups = {};
      [...FIXED_VIDEOS, ...myVideos].forEach((v, i) => (groups[v.topic] ??= []).push([v, i]));
      document.getElementById('vid-list').innerHTML = Object.entries(groups).map(([t, list]) => `<h4 class="section-title" style="font-size:14px;">${escHtml(t)}</h4>` + list.map(([v, i]) =>
        `<div class="flex flex-wrap gap-2 mb-2"><button class="btn btn-sm" onclick="playVideo(${i})">▶ ${escHtml(v.title)}</button>${i >= FIXED_VIDEOS.length ? `<button class="btn btn-sm" onclick="removeVideo(${i})">Remove</button>` : ''}</div>`).join('')).join('');
    }

    const EXAM={jamia:q=>q.year.startsWith('Jamia'),nimcet:q=>q.year.startsWith('NIMCET'),cuet:q=>/^CUET PG/.test(q.year)};
const examState={};
function examShow(v,page){
  const all=FULL_BANK.filter(EXAM[v]),el=k=>document.getElementById(`${v}-${k}`);
  [['y','year','All years'],['s','subject','All subjects'],['t','topic','All topics']].forEach(([k,f,label])=>{if(!el(k).options.length)el(k).innerHTML=`<option value="">${label}</option>`+[...new Set(all.map(q=>q[f]))].sort().map(x=>`<option>${x}</option>`).join('');});
  const list=all.filter(q=>(!el('y').value||q.year===el('y').value)&&(!el('s').value||q.subject===el('s').value)&&(!el('t').value||q.topic===el('t').value));
  const pages=Math.max(1,Math.ceil(list.length/10));page=Math.min(pages-1,Math.max(0,page));examState[v]=list.slice(page*10,page*10+10);
  el('list').innerHTML=`<p>${list.length} questions</p>`+examState[v].map((q,i)=>`<div class="xq"><small>${q.year} • ${q.subject} • ${q.topic}</small><div>${q.question}</div>${q.options.map((o,j)=>`<button class="opt" onclick="examPick('${v}',${i},${j},this)">${o}</button>`).join('')}<div class="ansrow">${q.answer<0?'<span>Answer not available</span>':`<button class="show" onclick="showAns('${v}',${i},this)">Show answer</button>`}</div><div></div></div>`).join('')+`<div class="pager"><button onclick="examShow('${v}',${page-1});scrollTo(0,0)">◀</button>${page+1} / ${pages}<button onclick="examShow('${v}',${page+1});scrollTo(0,0)">▶</button></div>`;
}
function examPick(v,i,j,btn){const q=examState[v][i],box=btn.parentNode,b=box.querySelectorAll('.opt');b.forEach(x=>x.classList.remove('ok','no'));if(q.answer<0){box.lastChild.textContent='The answer to this question is not available.';return;}btn.classList.add(j===q.answer?'ok':'no');b[q.answer].classList.add('ok');box.lastChild.innerHTML=q.explanation;mark(q,j===q.answer);}
function showAns(v,i,btn){const q=examState[v][i],card=btn.closest('.xq');card.querySelectorAll('.opt')[q.answer].classList.add('ok');btn.parentNode.innerHTML='<b>✅ Correct answer: '+q.options[q.answer]+'</b><p>'+(q.explanation||'')+'</p>';}
function toggleKey(){const k=document.getElementById('jkey');if(!k.innerHTML)k.innerHTML=['2025','2024'].map(y=>`<h4>Jamia ${y}</h4><div class="kgrid">${FULL_BANK.filter(q=>q.year===`Jamia ${y}`).map((q,n)=>`<span>Q${n+1} <b>${'ABCD'[q.answer]||'–'}</b></span>`).join('')}</div>`).join('');k.hidden=!k.hidden;}
function examMock(v){if(v==='nimcet'){navigateTo('mock');return;}const qs=FULL_BANK.filter(q=>EXAM[v](q)&&q.answer>=0).sort(()=>Math.random()-.5).slice(0,v==='cuet'?75:100);navigateTo('mock');beginMockSession(v==='cuet'?'CUET PG PYQ Mock':'Jamia PYQ Mock',qs,90,v==='cuet'?4:1,v==='cuet'?1:0.25);mockState.nimcet=false;}
const LEC=[["Introduction to OS", "Operating_System_01_Introduction_to_Operating_System_Resche_1.mp4"], ["Process States & Schedulers", "Operating_System_02_Process_state_diagram_and_various_schedule.mp4"], ["Process Scheduling 1", "Operating_System_03___Process_Scheduling__Part_1.mp4"], ["Process Scheduling 2", "Operating_System_04___Process_Scheduling__Part_2.mp4"], ["Synchronization & Critical Section", "Operating_System_05_Process_Synchronization_and_critical_secti.mp4"], ["Semaphores", "Operating_System_06___Semaphores.mp4"], ["Multithreading", "Operating_System_07___Multithreading.mp4"], ["Storage Management", "Operating_System_08___Storage_Management.mp4"], ["Deadlock 1", "Operating_System_09___Deadlock__Part_1.mp4"], ["Deadlock 2", "Operating_System_10___Deadlock__Part_2.mp4"]];
const lecFiles={};let lecNow=-1;
function lecDraw(){document.getElementById('lec-list').innerHTML=LEC.map(([t],i)=>`<button onclick="playLec(${i})">▶ Lecture ${i+1}${lecFiles[i]?' ✅':''}<br>${t}<small>${lecFiles[i]?'Play':'Choose file'}</small></button>`).join('');}
function pickVideos(files){[...files].forEach(f=>{const m=f.name.match(/System[_ ]*(\d+)/i);if(m&&LEC[m[1]-1]){if(lecFiles[m[1]-1])URL.revokeObjectURL(lecFiles[m[1]-1]);lecFiles[m[1]-1]=URL.createObjectURL(f);}});lecDraw();document.getElementById('lec-msg').textContent=Object.keys(lecFiles).length+' video ready';}
let lecWant=0;
function pickOne(inp){const f=inp.files[0];if(!f)return;if(lecFiles[lecWant])URL.revokeObjectURL(lecFiles[lecWant]);lecFiles[lecWant]=URL.createObjectURL(f);inp.value='';lecDraw();playLec(lecWant);}
function playLec(i){if(!lecFiles[i]){lecWant=i;document.getElementById('lec-msg').textContent='Lecture '+(i+1)+' : please choose the video file';document.getElementById('one-video').click();return;}const v=document.getElementById('lec');lecNow=i;document.getElementById('lec-msg').textContent=LEC[i][0];
  v.onerror=()=>{document.getElementById('lec-msg').textContent='This file did not play in this browser. Open it in Chrome or choose another file.';};
  v.onloadedmetadata=()=>{try{v.currentTime=+localStorage.getItem('lec'+i)||0;}catch(e){}};
  v.ontimeupdate=()=>{try{if(lecNow===i&&v.currentTime>5)localStorage.setItem('lec'+i,v.currentTime);}catch(e){}};
  v.src=lecFiles[i];v.play().catch(()=>{});v.scrollIntoView({behavior:'smooth'});}
document.addEventListener('click',e=>{const b=e.target.closest('.nav-btn');if(!b)return;if(EXAM[b.dataset.nav])examShow(b.dataset.nav,0);});

(()=>{const S=[['CS','Computer Science'],['Maths','Maths'],['Reasoning','Reasoning'],['English','English']];
let btn=document.querySelector('.nv-cuet'),sec=document.getElementById('view-cuet');
S.forEach(([k,label])=>{const v='sub'+k;EXAM[v]=q=>q.subject===k;
const b=document.createElement('button');b.className='nav-btn';b.dataset.nav=v;b.innerHTML='<span>'+label+'</span>';b.onclick=()=>navigateTo(v);btn.after(b);btn=b;
const d=document.createElement('section');d.id='view-'+v;d.className='view-section hidden';
d.innerHTML=`<div class="hero h-cuet"><h2>${label}</h2><p>${k} questions from all exams</p></div><div class="fbar"><select id="${v}-y"></select><select id="${v}-s" hidden></select><select id="${v}-t"></select></div><div id="${v}-list"></div>`;
d.querySelectorAll('select').forEach(x=>x.onchange=()=>examShow(v,0));sec.after(d);sec=d;});})();

const EX=[['nimcet','NIMCET',{Maths:50,Reasoning:40,CS:20,English:10},120,12,3],['jamia','Jamia MCA',{Maths:45,CS:45,Reasoning:10},90,1,.25],['cuet','CUET PG MCA',{CS:40,Maths:25,Reasoning:10},90,4,1]];
const wrong = new Set(store.get('mm_wrong', [])), reports = new Set(store.get('mm_reports', []));
function mark(q, ok) { if (q.answer < 0) return; ok ? wrong.delete(q.id) : wrong.add(q.id); store.set('mm_wrong', [...wrong]); homeDraw(); }
function openNimPdf(i) { window.open(`pdf/NIMCET-material-${i + 1}.pdf`, '_blank'); }
function label(q) {
  if (q.verified) return 'Verified answer';
  if (q.answer < 0) return 'Answer not available';
  if (/^Practice/.test(q.year)) return 'Computer-generated question';
  if (/not an official|not verified|by Claude/i.test(q.explanation)) return 'Unofficial solution';
  return 'Answer not verified yet';
}
function runSet(k, i) { const e = EX.find(x => x[0] === k); beginMockSession(`${e[1]} Mock ${i + 1}`, SETS[k][i], e[3], e[4], e[5]); if (k === 'nimcet') { mockState.nimcet = true; renderQuestion(); } }
function runFull(n) { beginMockSession('Full Mock ' + n, MOCKSETS[n], 120, 12, 3); mockState.nimcet = true; renderQuestion(); }
function saveMock() {
  if (!mockState.timerId || document.getElementById('mock-active').classList.contains('hidden')) return;
  const { questions, timerId, ...rest } = mockState;
  store.set('mm_mock', { ...rest, title: document.getElementById('mock-title').textContent, ids: questions.map(q => q.id) });
  homeDraw();
}
function resumeMock() {
  const s = store.get('mm_mock'); if (!s) return;
  const by = new Map(FULL_BANK.map(q => [q.id, q])), qs = s.ids.map(id => by.get(id));
  if (qs.some(q => !q)) { store.set('mm_mock', null); homeDraw(); return; }
  navigateTo('mock'); beginMockSession(s.title, qs, s.secondsLeft / 60, s.posMark, s.negMark);
  Object.assign(mockState, { answers: s.answers, marked: s.marked, currentIndex: s.currentIndex, secondsLeft: s.secondsLeft, nimcet: s.nimcet });
  updateTimerDisplay(); renderQuestion(); renderPalette();
}
function homeDraw() {
  const s = store.get('mm_mock'), r = document.getElementById('home-resume');
  r.classList.toggle('hidden', !s);
  if (s) r.textContent = `Resume mock: ${s.title} (${Object.keys(s.answers).length}/${s.ids.length} answered, ${Math.ceil(s.secondsLeft / 60)} min left)`;
  document.getElementById('home-wrong').textContent = `Retry wrong questions (${wrong.size})`;
  document.getElementById('report-list').textContent = reports.size ? 'Reported question IDs: ' + [...reports].join(', ') : '';
}
document.addEventListener('click', e => {
  const r = e.target.closest('[data-report]');
  if (r) { reports.add(+r.dataset.report); store.set('mm_reports', [...reports]); r.textContent = 'Noted'; homeDraw(); }
  const n = e.target.closest('.nav-btn'); if (n && n.dataset.nav === 'wrong') examShow('wrong', 0);
});
EXAM.wrong = q => wrong.has(q.id);
setInterval(saveMock, 3000); addEventListener('pagehide', saveMock);
addEventListener('DOMContentLoaded', async () => {
  let data;
  try { data = await (await fetch('data/questions.json')).json(); }
  catch (e) { document.getElementById('load-msg').textContent = 'Questions did not load. Open the page through a server (see README).'; return; }
  FULL_BANK = data.questions;
  const by = new Map(FULL_BANK.map(q => [q.id, q]));
  for (const q of FULL_BANK) {
    q.explanation = `<small class="src">${label(q)}. ID ${q.id} <button type="button" data-report="${q.id}">Report a mistake</button></small>${q.explanation || ''}`;
    if (q.year.startsWith('Full Mock ')) (MOCKSETS[q.year.slice(10)] ||= []).push(q);
  }
  for (const k in data.sets) SETS[k] = data.sets[k].map(a => a.map(id => k === 'nimcet' ? { ...by.get(id), year: 'NIMCET Mock · ' + by.get(id).year } : by.get(id)));
  const group = (title, html) => `<h3 class="section-title">${title}</h3><div>${html}</div>`;
  document.getElementById('sets').innerHTML = group('Full mocks M13–M21 (120 Qs, 120 min)', Object.keys(MOCKSETS).map(n => `<button onclick="runFull('${n}')">${n}</button>`).join('')) +
    [...EX].reverse().map(([k, n, need, m]) => group(`${n}, ${m} min`, SETS[k].map((_, i) => `<button onclick="runSet('${k}',${i})">Mock ${i + 1}</button>`).join(''))).join('');
  switchStudyTab('dsa'); switchTopicMockTab('all'); syncTopicFilter(); renderPYQs(); homeDraw(); navigateTo('dashboard');
  document.getElementById('load-msg').textContent = '';
});
