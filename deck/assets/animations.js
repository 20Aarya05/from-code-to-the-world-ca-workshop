/* ===========================================
   GSAP STEP-BY-STEP SIGNATURE ANIMATIONS (ALL 7)
   Labels mark the END of each step so tweenTo(label) plays that step!
   =========================================== */
window.AnimationBuilders = window.AnimationBuilders || {};

/* 1. CODE'S LIFE (Slide 10) */
window.AnimationBuilders.codesLife = function (slide) {
    const tl = gsap.timeline({ paused: true, defaults: { ease: 'power2.out' } });
    const typed = slide.querySelector('#cl-typed');
    const file = slide.querySelector('#cl-file');
    const disk = slide.querySelector('#cl-disk');
    const ram = slide.querySelector('#cl-ram');
    const interp = slide.querySelector('#cl-interp');
    const output = slide.querySelector('#cl-output');

    gsap.set([file, output], { autoAlpha: 0, scale: 0.9 });
    gsap.set(typed, { autoAlpha: 0 });

    tl.to(typed, { autoAlpha: 1, duration: 0.5 })
      .addLabel('step1')
      .to(file, { autoAlpha: 1, scale: 1, duration: 0.4 })
      .to(file, { x: 355, y: 155, duration: 0.7 })
      .to(disk, { borderColor: '#f59e0b', boxShadow: '0 0 24px rgba(245,158,11,0.4)', duration: 0.3 }, '-=0.2')
      .addLabel('step2')
      .to(file, { x: 695, y: -55, duration: 0.7 })
      .to(ram, { borderColor: '#38bdf8', boxShadow: '0 0 24px rgba(56,189,248,0.4)', duration: 0.3 }, '-=0.2')
      .addLabel('step3')
      .to(file, { x: 1035, y: 65, duration: 0.65 })
      .to(interp, { borderColor: '#34d399', boxShadow: '0 0 24px rgba(52,211,153,0.4)', duration: 0.3 }, '-=0.2')
      .to(output, { autoAlpha: 1, scale: 1, duration: 0.45, ease: 'back.out(1.6)' })
      .addLabel('step4');

    return {
        tl,
        labels: ['step1', 'step2', 'step3', 'step4'],
        captions: [
            'Press → or Space to trace code from keystroke to output',
            '1. You type instructions in the editor',
            '2. Saved as calc.py on Disk (permanent filing cabinet)',
            '3. Loaded into RAM (active working desk)',
            '4. Interpreter translates line-by-line → Output appears!'
        ]
    };
};

/* 2. RESTAURANT: FRONT END, API, BACK END, DB */
window.AnimationBuilders.restaurant = function (slide) {
    const tl = gsap.timeline({ paused: true, defaults: { ease: 'power2.out' } });
    const menu = slide.querySelector('#rest-menu');
    const waiter = slide.querySelector('#rest-waiter');
    const waiterTag = slide.querySelector('#rest-waiter-tag');
    const kitchen = slide.querySelector('#rest-kitchen');
    const pantry = slide.querySelector('#rest-pantry');
    const result = slide.querySelector('#rest-result');

    gsap.set(result, { autoAlpha: 0, scale: 0.9 });
    gsap.set(waiter, { x: 0, y: 0 });

    tl.to(menu, { borderColor: '#38bdf8', boxShadow: '0 0 24px rgba(56,189,248,0.4)', duration: 0.45 })
      .addLabel('step1')
      .to(waiter, { x: 320, duration: 0.65 })
      .to(kitchen, { borderColor: '#f59e0b', boxShadow: '0 0 24px rgba(245,158,11,0.4)', duration: 0.35 }, '-=0.2')
      .addLabel('step2')
      .to(waiter, { x: 1045, duration: 0.65 })
      .to(pantry, { borderColor: '#a78bfa', boxShadow: '0 0 24px rgba(167,139,250,0.4)', duration: 0.35 }, '-=0.2')
      .addLabel('step3')
      .to(waiterTag, { textContent: '200 OK · ₹1,180', duration: 0.1 })
      .to(waiter, { x: 0, duration: 0.8, ease: 'power2.inOut' })
      .to(result, { autoAlpha: 1, scale: 1, duration: 0.45, ease: 'back.out(1.6)' })
      .addLabel('step4');

    return {
        tl,
        labels: ['step1', 'step2', 'step3', 'step4'],
        captions: [
            'Press → or Space to trace one click in our restaurant',
            '1. Customer clicks Calculate on the Menu (Front End)',
            '2. Waiter (API) carries the order to the Kitchen (Back End)',
            '3. Kitchen checks the Pantry (Database) & computes GST',
            '4. Waiter brings the plated total back to the Table!'
        ]
    };
};

/* 3. ADDRESS LOOKUP: DNS -> IP -> SERVER -> PAGE */
window.AnimationBuilders.addressLookup = function (slide) {
    const tl = gsap.timeline({ paused: true, defaults: { ease: 'power2.out' } });
    const packet = slide.querySelector('#dns-packet');
    const dnsBox = slide.querySelector('#dns-phonebook');
    const ipBadge = slide.querySelector('#dns-ip-badge');
    const serverBox = slide.querySelector('#dns-server');
    const pageCard = slide.querySelector('#dns-page');

    gsap.set(packet, { x: 0, y: 0, autoAlpha: 0 });
    gsap.set([ipBadge, pageCard], { autoAlpha: 0, scale: 0.85 });

    tl.to(packet, { autoAlpha: 1, x: 380, y: -95, duration: 0.65 })
      .to(dnsBox, { borderColor: '#f59e0b', boxShadow: '0 0 24px rgba(245,158,11,0.4)', duration: 0.3 }, '-=0.2')
      .addLabel('step1')
      .to(ipBadge, { autoAlpha: 1, scale: 1, duration: 0.4, ease: 'back.out(1.6)' })
      .to(packet, { x: 0, y: 0, duration: 0.55 })
      .addLabel('step2')
      .to(packet, { x: 980, y: 40, duration: 0.75 })
      .to(serverBox, { borderColor: '#34d399', boxShadow: '0 0 24px rgba(52,211,153,0.4)', duration: 0.35 }, '-=0.2')
      .addLabel('step3')
      .to(packet, { x: 0, y: 0, duration: 0.75 })
      .to(pageCard, { autoAlpha: 1, scale: 1, duration: 0.45, ease: 'back.out(1.6)' })
      .addLabel('step4');

    return {
        tl,
        labels: ['step1', 'step2', 'step3', 'step4'],
        captions: [
            'Press → or Space to see what happens when you press Enter',
            '1. Browser asks the Phone Book (DNS) for gst-calc.firm.in',
            '2. DNS returns the IP number: 76.76.21.21',
            '3. Browser travels to the Server at that IP address',
            '4. Server sends the HTML page back to your screen!'
        ]
    };
};

/* 4. WAREHOUSE: GIT & GITHUB */
window.AnimationBuilders.warehouse = function (slide) {
    const tl = gsap.timeline({ paused: true, defaults: { ease: 'power2.out' } });
    const box1 = slide.querySelector('#wh-box1');
    const box2 = slide.querySelector('#wh-box2');
    const stamp = slide.querySelector('#wh-stamp');
    const badge = slide.querySelector('#wh-stamp-badge');
    const shelfMain = slide.querySelector('#wh-shelf-main');
    const shelfBranch = slide.querySelector('#wh-shelf-branch');

    gsap.set([box1, box2], { x: -260, y: 0, autoAlpha: 0, scale: 0.9 });
    gsap.set(stamp, { y: -70, autoAlpha: 0.95 });
    gsap.set(badge, { autoAlpha: 0, scale: 0.6 });

    tl.to(box1, { x: 40, autoAlpha: 1, scale: 1, duration: 0.6 })
      .addLabel('step1')
      .to(box1, { x: 410, duration: 0.55 })
      .to(stamp, { y: 12, duration: 0.25, ease: 'power3.in' })
      .to(badge, { autoAlpha: 1, scale: 1, duration: 0.25, ease: 'back.out(1.7)' })
      .to(stamp, { y: -70, duration: 0.35 })
      .addLabel('step2')
      .to(box1, { x: 1260, y: -35, duration: 0.75, ease: 'power2.inOut' })
      .to(shelfMain, { boxShadow: '0 0 28px rgba(52, 211, 153, 0.45)', borderColor: '#34d399', duration: 0.35 }, '-=0.2')
      .addLabel('step3')
      .to(box2, { x: 410, y: 0, autoAlpha: 1, scale: 1, duration: 0.55 })
      .to(box2, { x: 1260, y: 155, duration: 0.75, ease: 'power2.inOut' })
      .to(shelfBranch, { boxShadow: '0 0 28px rgba(56, 189, 248, 0.45)', borderColor: '#38bdf8', duration: 0.35 }, '-=0.2')
      .addLabel('step4');

    return {
        tl,
        labels: ['step1', 'step2', 'step3', 'step4'],
        captions: [
            'Press → or Space to start the conveyor',
            '1. Code boxes arrive on the conveyor belt',
            '2. Git stamps the box with a Commit ID & message',
            '3. Box moves onto the main shelf in GitHub Warehouse',
            '4. Draft work goes on a separate branch shelf safely'
        ]
    };
};

/* 5. TIME MACHINE: COMMIT TIMELINE */
window.AnimationBuilders.timeMachine = function (slide) {
    const tl = gsap.timeline({ paused: true, defaults: { ease: 'power2.out' } });
    const nodes = [
        slide.querySelector('#tm-c1'),
        slide.querySelector('#tm-c2'),
        slide.querySelector('#tm-c3')
    ];
    const preview = slide.querySelector('#tm-preview');
    const snapshots = {
        c1: { title: 'Commit #1 · 10:05 AM', code: 'def gst(amt, rate):\n    return amt * rate / 100', status: 'Working basic GST' },
        c2: { title: 'Commit #2 · 11:20 AM', code: 'def gst(amt, rate):\n    tax = amt * rate / 100\n    return round(amt + tax, 2)', status: 'Clean & verified' },
        c3: { title: 'Commit #3 · 02:15 PM', code: 'def gst(amt, rate):\n    return amt * 0  # Oops!', status: 'Bug introduced!' }
    };

    function showSnapshot(key) {
        const s = snapshots[key];
        if (!s || !preview) return;
        preview.querySelector('#tm-p-title').textContent = s.title;
        preview.querySelector('#tm-p-code').textContent = s.code;
        preview.querySelector('#tm-p-status').textContent = s.status;
        nodes.forEach((n, idx) => n && n.classList.toggle('active-node', `c${idx + 1}` === key));
    }

    nodes.forEach((n, idx) => {
        if (n) n.addEventListener('click', () => showSnapshot(`c${idx + 1}`));
    });

    gsap.set(nodes, { autoAlpha: 0, scale: 0.7 });

    tl.to(nodes[0], { autoAlpha: 1, scale: 1, duration: 0.45, onStart: () => showSnapshot('c1') })
      .addLabel('step1')
      .to(nodes[1], { autoAlpha: 1, scale: 1, duration: 0.45, onStart: () => showSnapshot('c2') })
      .addLabel('step2')
      .to(nodes[2], { autoAlpha: 1, scale: 1, duration: 0.45, onStart: () => showSnapshot('c3') })
      .addLabel('step3')
      .call(() => showSnapshot('c2'))
      .to({}, { duration: 0.1 })
      .addLabel('step4');

    return {
        tl,
        labels: ['step1', 'step2', 'step3', 'step4'],
        captions: [
            'Press → or click any commit point to travel in time',
            '1. Commit #1 saved: basic formula',
            '2. Commit #2 saved: rounded invoice total',
            '3. Commit #3 broke the formula — click Commit #2 to inspect!',
            '4. Time travel! Restored Commit #2 without losing history'
        ]
    };
};

/* 6. DEPLOY PIPELINE: GITHUB -> VERCEL -> LIVE URL */
window.AnimationBuilders.pipeline = function (slide) {
    const tl = gsap.timeline({ paused: true, defaults: { ease: 'power2.out' } });
    const box = slide.querySelector('#vp-box');
    const gear1 = slide.querySelector('#vp-gear1');
    const gear2 = slide.querySelector('#vp-gear2');
    const shop = slide.querySelector('#vp-shop');
    const dash = slide.querySelector('#vp-dash');

    gsap.set(box, { x: 0, autoAlpha: 1 });
    gsap.set([shop, dash], { autoAlpha: 0, scale: 0.92 });

    tl.to(box, { x: 340, duration: 0.65 })
      .addLabel('step1')
      .to(box, { x: 680, duration: 0.6 })
      .to(gear1, { rotation: 360, duration: 0.9, ease: 'none' }, '-=0.2')
      .to(gear2, { rotation: -360, duration: 0.9, ease: 'none' }, '<')
      .addLabel('step2')
      .to(shop, { autoAlpha: 1, scale: 1, borderColor: '#34d399', boxShadow: '0 0 28px rgba(52,211,153,0.4)', duration: 0.5 })
      .addLabel('step3')
      .to(dash, { autoAlpha: 1, scale: 1, duration: 0.5 })
      .addLabel('step4');

    return {
        tl,
        labels: ['step1', 'step2', 'step3', 'step4'],
        captions: [
            'Press → or Space to watch a live Vercel deployment',
            '1. You git push → GitHub receives the new commit',
            '2. Vercel picks up the box and runs build gears',
            '3. Shop front lights up with a live HTTPS URL!',
            '4. Vercel dashboard shows build logs & preview links'
        ]
    };
};

/* 7. SECRET LEAK & .GITIGNORE GUARD */
window.AnimationBuilders.secretLeak = function (slide) {
    const tl = gsap.timeline({ paused: true, defaults: { ease: 'power2.out' } });
    const safeFile = slide.querySelector('#sl-safe');
    const secretFile = slide.querySelector('#sl-secret');
    const guard = slide.querySelector('#sl-guard');
    const warn = slide.querySelector('#sl-warn');

    gsap.set([safeFile, secretFile], { x: 0, y: 0, autoAlpha: 1 });
    gsap.set(guard, { scale: 0.9, borderColor: '#38bdf8' });
    gsap.set(warn, { autoAlpha: 0, y: 12 });

    tl.to(safeFile, { x: 960, duration: 0.8 })
      .addLabel('step1')
      .to(secretFile, { x: 430, duration: 0.6 })
      .addLabel('step2')
      .to(guard, { scale: 1.12, borderColor: '#fb7185', boxShadow: '0 0 32px rgba(251,113,133,0.55)', duration: 0.3 })
      .to(secretFile, { x: 260, rotation: -6, duration: 0.35, ease: 'back.out(2)' })
      .addLabel('step3')
      .to(warn, { autoAlpha: 1, y: 0, duration: 0.45 })
      .addLabel('step4');

    return {
        tl,
        labels: ['step1', 'step2', 'step3', 'step4'],
        captions: [
            'Press → or Space to see how .gitignore protects secrets',
            '1. Normal code (app.py) enters the GitHub Warehouse',
            '2. A .env file carrying an API key approaches the gate',
            '3. Guard (.gitignore) blocks the secret file at the door!',
            '4. Remember: .gitignore does NOT remove secrets already committed!'
        ]
    };
};
