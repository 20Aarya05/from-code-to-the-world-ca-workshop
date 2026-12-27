/* ===========================================
   SLIDE DECK ENGINE (GSAP + 16:9 STAGE + NOTES + AUDIO + CAMEO)
   =========================================== */
class DeckEngine {
    constructor() {
        this.stage = document.getElementById('deckStage');
        this.slides = Array.from(document.querySelectorAll('.slide'));
        this.currentIndex = 0;
        this.animations = new Map();
        this.notesWindow = null;
        this.classStartTime = Date.now();
        this.reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        this.soundEnabled = false;
        this.audioCtx = null;

        this.setupStageScale();
        this.buildJourneyBars();
        this.buildCastCameos();
        this.setupAnimations();
        this.setupLoopingScenes();
        this.setupControls();
        this.setupKeyboard();
        this.setupOverview();
        this.showSlide(0);
    }

    playChime(freq = 520, dur = 0.06) {
        if (!this.soundEnabled) return;
        try {
            if (!this.audioCtx) this.audioCtx = new (window.AudioContext || window.webkitAudioContext)();
            const osc = this.audioCtx.createOscillator();
            const gain = this.audioCtx.createGain();
            osc.type = 'sine';
            osc.frequency.setValueAtTime(freq, this.audioCtx.currentTime);
            gain.gain.setValueAtTime(0.05, this.audioCtx.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.001, this.audioCtx.currentTime + dur);
            osc.connect(gain);
            gain.connect(this.audioCtx.destination);
            osc.start();
            osc.stop(this.audioCtx.currentTime + dur);
        } catch {}
    }

    setupStageScale() {
        const scale = () => {
            const factor = Math.min(window.innerWidth / 1920, window.innerHeight / 1080);
            const x = (window.innerWidth - 1920 * factor) / 2;
            const y = (window.innerHeight - 1080 * factor) / 2;
            this.stage.style.transform = `translate(${x}px, ${y}px) scale(${factor})`;
        };
        scale();
        window.addEventListener('resize', scale);
    }

    buildJourneyBars() {
        const stages = ['Write', 'Run', 'Save', 'Store', 'Deploy', 'Visit'];
        this.slides.forEach((slide) => {
            const bar = slide.querySelector('.journey-bar');
            if (!bar) return;
            const activeStage = slide.dataset.stage || '';
            bar.innerHTML = stages.map((st, i) => {
                const isLit = st.toLowerCase() === activeStage.toLowerCase();
                const arrow = i < stages.length - 1 ? '<span class="journey-arrow">›</span>' : '';
                return `<span class="journey-step ${isLit ? 'lit' : ''}">${st}</span>${arrow}`;
            }).join('');
        });
    }

    buildCastCameos() {
        const stageCast = {
            Write: { label: 'Code File', svg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>' },
            Run: { label: 'Kitchen & API', svg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M10 8l6 4-6 4V8z"/></svg>' },
            Save: { label: 'Git Stamp', svg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="3"/><path d="M3 12h6m6 0h6"/></svg>' },
            Store: { label: 'GitHub Warehouse', svg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 9l9-6 9 6v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/></svg>' },
            Deploy: { label: 'Vercel Builder', svg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="12 3 22 20 2 20 12 3"/></svg>' },
            Visit: { label: 'Browser Table', svg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="4" width="20" height="16" rx="2"/><line x1="2" y1="9" x2="22" y2="9"/></svg>' }
        };
        this.slides.forEach((slide) => {
            if (slide.dataset.anim || slide.querySelector('.cast-cameo')) return;
            const st = slide.dataset.stage || 'Write';
            const cast = stageCast[st] || stageCast.Write;
            const el = document.createElement('div');
            el.className = 'cast-cameo';
            el.innerHTML = `${cast.svg}<span>${cast.label}</span>`;
            slide.appendChild(el);
            if (!this.reducedMotion && typeof gsap !== 'undefined') {
                gsap.to(el, { y: -5, duration: 2, repeat: -1, yoyo: true, ease: 'sine.inOut' });
            }
        });
    }

    setupLoopingScenes() {
        if (this.reducedMotion || typeof gsap === 'undefined') return;
        document.querySelectorAll('.loop-packet').forEach((el) => {
            gsap.fromTo(el,
                { left: '0%', opacity: 0.9 },
                { left: 'calc(100% - 16px)', opacity: 1, duration: 1.8, repeat: -1, yoyo: true, ease: 'power1.inOut' }
            );
        });
        document.querySelectorAll('.svg-disk-to-ram').forEach((el) => {
            gsap.fromTo(el,
                { x: 0, y: 0, opacity: 0 },
                { x: 265, y: 74, opacity: 1, duration: 2.2, repeat: -1, yoyo: true, ease: 'power2.inOut' }
            );
        });
        document.querySelectorAll('.loop-pulse').forEach((el) => {
            gsap.to(el, { scale: 1.08, duration: 1.1, repeat: -1, yoyo: true, ease: 'sine.inOut' });
        });
        document.querySelectorAll('.svg-float').forEach((el, i) => {
            gsap.to(el, { y: -10, duration: 2.2 + (i % 3) * 0.4, repeat: -1, yoyo: true, ease: 'sine.inOut' });
        });
        document.querySelectorAll('.svg-spin-slow').forEach((el) => {
            gsap.to(el, { rotation: 360, transformOrigin: '50% 50%', duration: 14, repeat: -1, ease: 'none' });
        });
        document.querySelectorAll('.svg-flow-dash').forEach((el) => {
            gsap.to(el, { strokeDashoffset: -48, duration: 1.8, repeat: -1, ease: 'none' });
        });
        document.querySelectorAll('.svg-led-blink').forEach((el, i) => {
            gsap.to(el, { opacity: 0.25, duration: 0.6 + (i % 4) * 0.25, repeat: -1, yoyo: true, ease: 'sine.inOut' });
        });
    }

    setupAnimations() {
        if (!window.AnimationBuilders) return;
        this.slides.forEach((slide, idx) => {
            const animName = slide.dataset.anim;
            if (animName && typeof window.AnimationBuilders[animName] === 'function') {
                const built = window.AnimationBuilders[animName](slide, this.reducedMotion);
                if (built && built.tl) {
                    built.currentStep = 0;
                    this.animations.set(idx, built);
                    const nextBtn = slide.querySelector('[data-anim-next]');
                    const replayBtn = slide.querySelector('[data-anim-replay]');
                    const skipBtn = slide.querySelector('[data-anim-skip]');
                    if (nextBtn) nextBtn.addEventListener('click', (e) => { e.stopPropagation(); this.stepAnimation(); });
                    if (replayBtn) replayBtn.addEventListener('click', (e) => { e.stopPropagation(); this.replayAnimation(); });
                    if (skipBtn) skipBtn.addEventListener('click', (e) => { e.stopPropagation(); this.skipAnimation(); });
                }
            }
        });
    }

    setupControls() {
        const prevBtn = document.getElementById('ctrlPrev');
        const nextBtn = document.getElementById('ctrlNext');
        const replayBtn = document.getElementById('ctrlReplay');
        const overviewBtn = document.getElementById('ctrlOverview');
        const notesBtn = document.getElementById('ctrlNotes');
        const soundBtn = document.getElementById('ctrlSound');

        if (prevBtn) prevBtn.addEventListener('click', () => this.prev());
        if (nextBtn) nextBtn.addEventListener('click', () => this.next());
        if (replayBtn) replayBtn.addEventListener('click', () => this.replayAnimation());
        if (overviewBtn) overviewBtn.addEventListener('click', () => this.toggleOverview());
        if (notesBtn) notesBtn.addEventListener('click', () => this.openNotesWindow());
        if (soundBtn) soundBtn.addEventListener('click', () => this.toggleSound());
    }

    toggleSound() {
        this.soundEnabled = !this.soundEnabled;
        const btn = document.getElementById('ctrlSound');
        if (btn) btn.textContent = this.soundEnabled ? '🔊 M' : '🔇 M';
        if (this.soundEnabled) this.playChime(660, 0.08);
    }

    setupKeyboard() {
        document.addEventListener('keydown', (e) => {
            if (['INPUT', 'TEXTAREA'].includes(document.activeElement.tagName)) return;
            const overview = document.getElementById('overviewModal');
            if (overview && overview.classList.contains('open')) {
                if (e.key === 'Escape' || e.key.toLowerCase() === 'o') {
                    e.preventDefault();
                    this.toggleOverview(false);
                }
                return;
            }

            if (e.key === 'ArrowRight' || e.key === ' ' || e.key === 'PageDown') {
                e.preventDefault();
                this.next();
            } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
                e.preventDefault();
                this.prev();
            } else if (e.key.toLowerCase() === 'r') {
                e.preventDefault();
                this.replayAnimation();
            } else if (e.key.toLowerCase() === 's') {
                e.preventDefault();
                this.skipAnimation();
            } else if (e.key.toLowerCase() === 'o') {
                e.preventDefault();
                this.toggleOverview();
            } else if (e.key.toLowerCase() === 'n') {
                e.preventDefault();
                this.openNotesWindow();
            } else if (e.key.toLowerCase() === 'm') {
                e.preventDefault();
                this.toggleSound();
            }
        });
    }

    setupOverview() {
        const grid = document.getElementById('overviewGrid');
        const closeBtn = document.getElementById('overviewClose');
        if (!grid) return;
        grid.innerHTML = this.slides.map((s, i) => {
            const title = s.dataset.title || `Slide ${i + 1}`;
            const section = s.dataset.section || '';
            return `
                <div class="overview-item" data-jump="${i}">
                    <div class="overview-num">#${i + 1} · ${section}</div>
                    <div class="overview-title">${title}</div>
                </div>
            `;
        }).join('');
        grid.addEventListener('click', (e) => {
            const item = e.target.closest('.overview-item');
            if (!item) return;
            const idx = parseInt(item.dataset.jump, 10);
            this.toggleOverview(false);
            this.showSlide(idx);
        });
        if (closeBtn) closeBtn.addEventListener('click', () => this.toggleOverview(false));
    }

    toggleOverview(force) {
        const modal = document.getElementById('overviewModal');
        if (!modal) return;
        const open = typeof force === 'boolean' ? force : !modal.classList.contains('open');
        modal.classList.toggle('open', open);
        if (open) {
            modal.querySelectorAll('.overview-item').forEach((el, i) => {
                el.classList.toggle('current', i === this.currentIndex);
            });
        }
    }

    showSlide(index) {
        this.currentIndex = Math.max(0, Math.min(index, this.slides.length - 1));
        this.slides.forEach((slide, i) => {
            const active = i === this.currentIndex;
            slide.classList.toggle('active', active);
            slide.classList.toggle('visible', active);
        });

        const counter = document.getElementById('ctrlCounter');
        if (counter) counter.textContent = `${this.currentIndex + 1} / ${this.slides.length}`;

        const currentSlideEl = this.slides[this.currentIndex];
        if (!this.reducedMotion && typeof gsap !== 'undefined' && !currentSlideEl.dataset.anim) {
            const heroItems = currentSlideEl.querySelectorAll('.hero-title, .lead, .analogy-pill, .hero-photo-wrap');
            if (this.currentIndex === 0 && heroItems.length) {
                gsap.fromTo(heroItems, { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.55, stagger: 0.1, ease: 'power3.out', overwrite: true });
            }
            const items = currentSlideEl.querySelectorAll('.card, .photo-panel, .checklist-row, .quiz-q');
            if (items.length) {
                gsap.fromTo(items, { y: 18, opacity: 0 }, { y: 0, opacity: 1, duration: 0.4, stagger: 0.06, ease: 'power2.out', overwrite: true });
            }
        }

        const anim = this.animations.get(this.currentIndex);
        if (anim) {
            if (this.reducedMotion) {
                anim.tl.progress(1);
                anim.currentStep = anim.labels.length;
                this.updateAnimCaption(anim);
            } else {
                anim.tl.pause(0);
                anim.currentStep = 0;
                this.updateAnimCaption(anim);
            }
        }
        this.playChime(440, 0.05);
        this.updateNotesWindow();
    }

    next() {
        const anim = this.animations.get(this.currentIndex);
        if (anim && anim.currentStep < anim.labels.length) {
            this.stepAnimation();
            return;
        }
        if (this.currentIndex < this.slides.length - 1) {
            this.showSlide(this.currentIndex + 1);
        }
    }

    prev() {
        const anim = this.animations.get(this.currentIndex);
        if (anim && anim.currentStep > 0) {
            anim.currentStep -= 1;
            const target = anim.currentStep === 0 ? 0 : anim.labels[anim.currentStep - 1];
            if (anim.activeTween) anim.activeTween.kill();
            anim.activeTween = anim.tl.tweenTo(target, { duration: this.reducedMotion ? 0 : 0.35 });
            this.updateAnimCaption(anim);
            return;
        }
        if (this.currentIndex > 0) {
            this.showSlide(this.currentIndex - 1);
        }
    }

    stepAnimation() {
        const anim = this.animations.get(this.currentIndex);
        if (!anim) return;
        if (anim.currentStep < anim.labels.length) {
            const label = anim.labels[anim.currentStep];
            anim.currentStep += 1;
            if (anim.activeTween) anim.activeTween.kill();
            anim.activeTween = anim.tl.tweenTo(label, { duration: this.reducedMotion ? 0 : 0.65, ease: 'power2.out' });
            this.updateAnimCaption(anim);
            this.playChime(580, 0.06);
        }
    }

    replayAnimation() {
        const anim = this.animations.get(this.currentIndex);
        if (!anim) return;
        if (anim.activeTween) anim.activeTween.kill();
        anim.tl.pause(0);
        anim.currentStep = 0;
        this.updateAnimCaption(anim);
        if (!this.reducedMotion && anim.labels.length > 0) {
            this.stepAnimation();
        }
    }

    skipAnimation() {
        const anim = this.animations.get(this.currentIndex);
        if (!anim) return;
        if (anim.activeTween) anim.activeTween.kill();
        anim.tl.progress(1).pause();
        anim.currentStep = anim.labels.length;
        this.updateAnimCaption(anim);
    }

    updateAnimCaption(anim) {
        const slide = this.slides[this.currentIndex];
        const capEl = slide.querySelector('.step-caption');
        if (capEl && anim.captions) {
            const text = anim.captions[anim.currentStep] || anim.captions[0] || '';
            capEl.textContent = `Step ${anim.currentStep}/${anim.labels.length}: ${text}`;
        }
    }

    openNotesWindow() {
        if (!this.notesWindow || this.notesWindow.closed) {
            this.notesWindow = window.open('', 'PresenterNotes', 'width=760,height=620');
            if (!this.notesWindow) return;
            this.notesWindow.document.write(`
                <!DOCTYPE html><html><head><title>Presenter Notes</title>
                <style>
                    body { font-family: system-ui, sans-serif; background: #141210; color: #fbf7f0; padding: 28px; margin: 0; line-height: 1.5; }
                    .top { display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid #332c24; padding-bottom: 14px; margin-bottom: 20px; }
                    .timer { font-family: monospace; font-size: 28px; color: #f59e0b; font-weight: 700; }
                    .meta { font-size: 16px; color: #c8bfb2; }
                    h2 { font-size: 26px; margin: 0 0 14px; color: #fff; }
                    .box { background: #1f1b17; border: 1px solid #332c24; border-radius: 14px; padding: 18px; margin-bottom: 16px; font-size: 20px; }
                    .label { font-size: 13px; text-transform: uppercase; letter-spacing: 0.08em; color: #f59e0b; font-weight: 700; margin-bottom: 6px; }
                </style></head><body>
                <div class="top">
                    <div><div class="meta" id="nSlide">Slide 1</div><div class="meta" id="nTarget">Target: 0:00</div></div>
                    <div class="timer" id="nTimer">00:00</div>
                </div>
                <h2 id="nTitle"></h2>
                <div class="box"><div class="label">What to say</div><div id="nSay"></div></div>
                <div class="box"><div class="label">CA / Excel Analogy</div><div id="nAnalogy"></div></div>
                </body></html>
            `);
            this.notesWindow.document.close();
            setInterval(() => {
                if (this.notesWindow && !this.notesWindow.closed) {
                    const secs = Math.floor((Date.now() - this.classStartTime) / 1000);
                    const m = String(Math.floor(secs / 60)).padStart(2, '0');
                    const s = String(secs % 60).padStart(2, '0');
                    const el = this.notesWindow.document.getElementById('nTimer');
                    if (el) el.textContent = `${m}:${s}`;
                }
            }, 1000);
        }
        this.updateNotesWindow();
    }

    updateNotesWindow() {
        if (!this.notesWindow || this.notesWindow.closed) return;
        const slide = this.slides[this.currentIndex];
        const doc = this.notesWindow.document;
        const set = (id, val) => { const el = doc.getElementById(id); if (el) el.textContent = val; };
        set('nSlide', `Slide ${this.currentIndex + 1} of ${this.slides.length} · ${slide.dataset.section || ''}`);
        set('nTarget', `Target minute: ${slide.dataset.target || '—'}`);
        set('nTitle', slide.dataset.title || '');
        set('nSay', slide.dataset.say || 'No presenter notes.');
        set('nAnalogy', slide.dataset.analogy || '—');
    }
}

window.addEventListener('DOMContentLoaded', () => {
    window.deck = new DeckEngine();
});
