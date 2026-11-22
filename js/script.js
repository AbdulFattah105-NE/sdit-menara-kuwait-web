const DOTS_ICON = `
<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <circle cx="12" cy="5" r="1.75" />
    <circle cx="12" cy="12" r="1.75" />
    <circle cx="12" cy="19" r="1.75" />
</svg>`;

const CHECK_ICON = `
<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <polyline points="20 6 9 17 4 12" />
</svg>`;

async function copyToClipboard(text) {
    if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        return;
    }

    const input = document.createElement('textarea');
    input.value = text;
    input.style.position = 'fixed';
    input.style.opacity = '0';
    document.body.appendChild(input);
    input.select();
    document.execCommand('copy');
    document.body.removeChild(input);
}

// 1. Share page button
const shareBtn = document.getElementById('sharePageBtn');
const shareLabel = document.getElementById('sharePageLabel');
let shareTimer = null;

if (shareBtn && shareLabel) {
    shareBtn.addEventListener('click', async () => {
        try {
            await copyToClipboard(window.location.href);
            shareLabel.textContent = 'Tersalin!';
            clearTimeout(shareTimer);
            shareTimer = setTimeout(() => {
                shareLabel.textContent = 'Bagikan';
            }, 1800);
        } catch {
            // Ignore clipboard errors
        }
    });
}

// 2. Copy individual link/email/phone buttons
document.querySelectorAll('.copy-btn').forEach((btn) => {
    btn.innerHTML = DOTS_ICON;
    let timer = null;

    btn.addEventListener('click', async (event) => {
        event.preventDefault();
        event.stopPropagation();

        const url = btn.getAttribute('data-copy-url');
        if (!url) return;

        try {
            await copyToClipboard(url);
            btn.innerHTML = CHECK_ICON;
            btn.classList.add('copied');
            clearTimeout(timer);
            timer = setTimeout(() => {
                btn.innerHTML = DOTS_ICON;
                btn.classList.remove('copied');
            }, 1800);
        } catch {
            // Ignore clipboard errors
        }
    });
});

// 3. View Mode Filter (All / Link Hub Only / Portal Only)
const viewModeBtns = document.querySelectorAll('.view-mode-btn');
const hubSection = document.querySelector('[data-section-group="hub"]');
const portalSection = document.querySelector('[data-section-group="portal"]');

viewModeBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
        viewModeBtns.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');

        const mode = btn.getAttribute('data-view-mode');
        if (mode === 'hub') {
            if (hubSection) hubSection.classList.remove('section-hidden');
            if (portalSection) portalSection.classList.add('section-hidden');
        } else if (mode === 'portal') {
            if (hubSection) hubSection.classList.add('section-hidden');
            if (portalSection) portalSection.classList.remove('section-hidden');
        } else {
            if (hubSection) hubSection.classList.remove('section-hidden');
            if (portalSection) portalSection.classList.remove('section-hidden');
        }
    });
});

// 4. 12 Ekstrakurikuler Category Filter
const ekskulFilterBtns = document.querySelectorAll('.ekskul-filter-btn');
const ekskulChips = document.querySelectorAll('.ekskul-chip');

ekskulFilterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
        ekskulFilterBtns.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');

        const category = btn.getAttribute('data-filter');
        ekskulChips.forEach((chip) => {
            const chipCat = chip.getAttribute('data-category');
            if (category === 'all' || chipCat === category) {
                chip.classList.remove('hidden');
            } else {
                chip.classList.add('hidden');
            }
        });
    });
});

// 5. Interactive SPMB Pra-Pendaftaran & School Tour Form -> WhatsApp 0821-2221-1260
const spmbForm = document.getElementById('spmbWaForm');
if (spmbForm) {
    spmbForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const parentName = (document.getElementById('parentName')?.value || '').trim();
        const childName = (document.getElementById('childName')?.value || '').trim();
        const originSchool = (document.getElementById('originSchool')?.value || '-').trim();
        const serviceType = (document.getElementById('serviceType')?.value || 'Pra-Pendaftaran SPMB 2027/2028').trim();
        const extraNote = (document.getElementById('extraNote')?.value || '-').trim();

        const messageLines = [
            "Assalamu'alaikum Warahmatullahi Wabarakatuh,",
            "Admin SPMB *SDIT Menara Kuwait Tambun Selatan*,",
            "",
            `Saya ingin mengajukan *${serviceType}* dengan data berikut:`,
            `• *Nama Orang Tua:* ${parentName}`,
            `• *Nama Calon Murid:* ${childName}`,
            `• *Asal TK/RA & Domisili:* ${originSchool}`,
            `• *Catatan/Pertanyaan:* ${extraNote || '-'}`,
            "",
            "Mohon informasi lebih lanjut. Terima kasih, Wassalamu'alaikum."
        ];

        const encodedText = encodeURIComponent(messageLines.join('\n'));
        const waUrl = `https://wa.me/6282122211260?text=${encodedText}`;
        window.open(waUrl, '_blank', 'noopener,noreferrer');
    });
}

// 6. Poster SPMB Lightbox Modal
const brochureModal = document.getElementById('brochureModal');
const openBrochureBtn = document.getElementById('openBrochureModalBtn');
const closeBrochureBtn = document.getElementById('closeBrochureModalBtn');
const closeBrochureBackdrop = document.getElementById('closeBrochureBackdrop');

function openBrochureModal() {
    if (!brochureModal) return;
    brochureModal.classList.add('open');
    brochureModal.setAttribute('aria-hidden', 'false');
}

function closeBrochureModal() {
    if (!brochureModal) return;
    brochureModal.classList.remove('open');
    brochureModal.setAttribute('aria-hidden', 'true');
}

if (openBrochureBtn) openBrochureBtn.addEventListener('click', openBrochureModal);
if (closeBrochureBtn) closeBrochureBtn.addEventListener('click', closeBrochureModal);
if (closeBrochureBackdrop) closeBrochureBackdrop.addEventListener('click', closeBrochureModal);

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && brochureModal && brochureModal.classList.contains('open')) {
        closeBrochureModal();
    }
});
