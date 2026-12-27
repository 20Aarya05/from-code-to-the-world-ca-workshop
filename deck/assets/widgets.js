/* ===========================================
   INTERACTIVE WIDGETS FOR CA TECH WORKSHOP
   =========================================== */
window.addEventListener('DOMContentLoaded', () => {
    // 1. Live "Try It" GST Calculator (Slide 17)
    const amtInput = document.getElementById('gstAmt');
    const rateInput = document.getElementById('gstRate');
    const calcBtn = document.getElementById('gstCalcBtn');
    const outTax = document.getElementById('gstOutTax');
    const outTotal = document.getElementById('gstOutTotal');
    function runGstCalc() {
        if (!amtInput || !rateInput) return;
        const amt = parseFloat(amtInput.value) || 0;
        const rate = parseFloat(rateInput.value) || 0;
        const tax = amt * (rate / 100);
        const total = amt + tax;
        if (outTax) outTax.textContent = `₹ ${tax.toFixed(2)}`;
        if (outTotal) outTotal.textContent = `₹ ${total.toFixed(2)}`;
    }
    if (calcBtn) calcBtn.addEventListener('click', runGstCalc);
    if (amtInput) amtInput.addEventListener('input', runGstCalc);
    if (rateInput) rateInput.addEventListener('input', runGstCalc);
    runGstCalc();

    // 2. Simulated Python Playground (Slide 16)
    const pySnippets = {
        basic: {
            code: `amount = 10000\nrate = 18  # user-chosen rate\ntax = amount * (rate / 100)\nprint("GST:", tax)\nprint("Total:", amount + tax)`,
            out: `GST: 1800.0\nTotal: 11800.0`
        },
        ifcheck: {
            code: `amount = 65000\nif amount > 50000:\n    print("E-Way Bill Required")\nelse:\n    print("Standard Invoice")`,
            out: `E-Way Bill Required`
        },
        loop: {
            code: `invoices = [1000, 2500, 4000]\nfor inv in invoices:\n    print("With 10% tax:", inv * 1.10)`,
            out: `With 10% tax: 1100.0\nWith 10% tax: 2750.0\nWith 10% tax: 4400.0`
        }
    };
    const pyCodeEl = document.getElementById('pySimCode');
    const pyOutEl = document.getElementById('pySimOut');
    let currentPyKey = 'basic';
    document.querySelectorAll('[data-py-preset]').forEach(btn => {
        btn.addEventListener('click', () => {
            currentPyKey = btn.dataset.pyPreset;
            if (pyCodeEl) pyCodeEl.textContent = pySnippets[currentPyKey].code;
            if (pyOutEl) pyOutEl.textContent = '(Click "Run Simulation" to see output)';
        });
    });
    const pyRunBtn = document.getElementById('pySimRun');
    if (pyRunBtn) {
        pyRunBtn.addEventListener('click', () => {
            if (pyOutEl) pyOutEl.textContent = pySnippets[currentPyKey].out;
        });
    }

    // 3. 3D Flip Cards (Slide 18)
    document.querySelectorAll('.flip-card').forEach(card => {
        card.addEventListener('click', () => card.classList.toggle('flipped'));
    });

    // 4. Quizzes with Instant Feedback (All quiz slides)
    document.querySelectorAll('.quiz-q').forEach(q => {
        const opts = q.querySelectorAll('.quiz-opt');
        const fb = q.querySelector('.quiz-feedback');
        opts.forEach(opt => {
            opt.addEventListener('click', () => {
                opts.forEach(o => o.classList.remove('correct', 'wrong'));
                const isCorrect = opt.dataset.correct === 'true';
                opt.classList.add(isCorrect ? 'correct' : 'wrong');
                if (fb) {
                    fb.textContent = opt.dataset.msg || (isCorrect ? 'Correct!' : 'Try again!');
                    fb.style.color = isCorrect ? 'var(--accent-sage)' : 'var(--accent-rose)';
                }
            });
        });
    });

    // 5. Drag-and-Drop Role Sorter (Slide 24)
    let draggedItem = null;
    document.querySelectorAll('.dnd-chip').forEach(chip => {
        chip.addEventListener('dragstart', () => { draggedItem = chip; });
        chip.addEventListener('click', () => {
            document.querySelectorAll('.dnd-chip').forEach(c => c.classList.remove('selected'));
            chip.classList.add('selected');
            draggedItem = chip;
        });
    });
    document.querySelectorAll('.dnd-zone').forEach(zone => {
        zone.addEventListener('dragover', e => e.preventDefault());
        const handleDrop = () => {
            if (!draggedItem) return;
            zone.querySelector('.dnd-list').appendChild(draggedItem);
            const ok = draggedItem.dataset.role === zone.dataset.role;
            draggedItem.style.borderColor = ok ? 'var(--accent-sage)' : 'var(--accent-rose)';
            draggedItem.classList.remove('selected');
            draggedItem = null;
        };
        zone.addEventListener('drop', handleDrop);
        zone.addEventListener('click', handleDrop);
    });

    // 6. Break Countdown Timer (Slide 27)
    let breakSeconds = 600;
    let breakInterval = null;
    const breakDisplay = document.getElementById('breakTimerDisplay');
    function renderBreak() {
        if (!breakDisplay) return;
        const m = String(Math.floor(breakSeconds / 60)).padStart(2, '0');
        const s = String(breakSeconds % 60).padStart(2, '0');
        breakDisplay.textContent = `${m}:${s}`;
    }
    const bStart = document.getElementById('breakStart');
    const bPause = document.getElementById('breakPause');
    const bReset = document.getElementById('breakReset');
    if (bStart) bStart.addEventListener('click', () => {
        if (breakInterval) return;
        breakInterval = setInterval(() => {
            if (breakSeconds > 0) { breakSeconds--; renderBreak(); }
            else { clearInterval(breakInterval); breakInterval = null; }
        }, 1000);
    });
    if (bPause) bPause.addEventListener('click', () => { clearInterval(breakInterval); breakInterval = null; });
    if (bReset) bReset.addEventListener('click', () => { clearInterval(breakInterval); breakInterval = null; breakSeconds = 600; renderBreak(); });

    // 7. Searchable Glossary (Slide 51)
    const glossSearch = document.getElementById('glossarySearch');
    if (glossSearch) {
        glossSearch.addEventListener('input', () => {
            const q = glossSearch.value.trim().toLowerCase();
            document.querySelectorAll('.glossary-item').forEach(item => {
                const text = item.textContent.toLowerCase();
                item.style.display = text.includes(q) ? 'flex' : 'none';
            });
        });
    }
});
