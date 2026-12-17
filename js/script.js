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

// 1. Mobile Navigation Drawer Toggle
const mobileToggle = document.getElementById('mobileNavToggle');
const mobileDrawer = document.getElementById('mobileDrawer');

if (mobileToggle && mobileDrawer) {
    mobileToggle.addEventListener('click', () => {
        const isOpen = mobileDrawer.classList.toggle('open');
        mobileToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
        mobileDrawer.setAttribute('aria-hidden', isOpen ? 'false' : 'true');
    });

    mobileDrawer.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', () => {
            mobileDrawer.classList.remove('open');
            mobileToggle.setAttribute('aria-expanded', 'false');
            mobileDrawer.setAttribute('aria-hidden', 'true');
        });
    });
}

// 2. Hero Background Photo Carousel
const heroSlides = document.querySelectorAll('.hero-slide');
const heroDots = document.querySelectorAll('.hero-dot');
let currentSlide = 0;

function showHeroSlide(index) {
    if (!heroSlides.length) return;
    currentSlide = index % heroSlides.length;
    heroSlides.forEach((slide, i) => slide.classList.toggle('active', i === currentSlide));
    heroDots.forEach((dot, i) => dot.classList.toggle('active', i === currentSlide));
}

if (heroSlides.length > 1) {
    heroDots.forEach((dot) => {
        dot.addEventListener('click', () => {
            const idx = Number(dot.getAttribute('data-slide-index') || 0);
            showHeroSlide(idx);
        });
    });

    setInterval(() => {
        showHeroSlide(currentSlide + 1);
    }, 5500);
}

// 3. Share page button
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

// 4. Copy individual link/email/phone buttons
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

// 5. View Mode Filter (All / Link Hub Only / Portal Only)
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

// 6. 12 Ekstrakurikuler Category Filter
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

// 7. Interactive SPMB Pra-Pendaftaran Form -> WhatsApp 0821-2221-1260
const spmbForm = document.getElementById('spmbWaForm');
if (spmbForm) {
    spmbForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const parentName = (document.getElementById('parentName')?.value || '').trim();
        const parentWa = (document.getElementById('parentWa')?.value || '').trim();
        const childName = (document.getElementById('childName')?.value || '').trim();
        const targetClass = (document.getElementById('targetClass')?.value || 'Kelas 1').trim();
        const domicile = (document.getElementById('domicile')?.value || '-').trim();
        const originSchool = (document.getElementById('originSchool')?.value || '-').trim();
        const extraNote = (document.getElementById('extraNote')?.value || '-').trim();

        const messageLines = [
            "Assalamu'alaikum Warahmatullahi Wabarakatuh,",
            "Tim SPMB *SDIT Menara Kuwait Tambun Selatan*,",
            "",
            "Saya ingin melakukan konsultasi / pra-pendaftaran SPMB 2027/2028:",
            `• *Nama Orang Tua/Wali:* ${parentName}`,
            `• *No. WhatsApp:* ${parentWa}`,
            `• *Nama Calon Murid:* ${childName}`,
            `• *Tujuan Layanan / Kelas:* ${targetClass}`,
            `• *Domisili:* ${domicile}`,
            `• *Asal TK/Sekolah:* ${originSchool || '-'}`,
            `• *Pertanyaan / Catatan:* ${extraNote || '-'}`,
            "",
            "Terima kasih atas bantuannya. Wassalamu'alaikum."
        ];

        const encodedText = encodeURIComponent(messageLines.join('\n'));
        window.open(`https://wa.me/6282122211260?text=${encodedText}`, '_blank', 'noopener,noreferrer');
    });
}

// 8. Unified Lightbox Modal (Poster & Activity Photo Gallery)
const brochureModal = document.getElementById('brochureModal');
const openBrochureBtn = document.getElementById('openBrochureModalBtn');
const closeBrochureBtn = document.getElementById('closeBrochureModalBtn');
const closeBrochureBackdrop = document.getElementById('closeBrochureBackdrop');
const lightboxImg = document.getElementById('lightboxImg');
const lightboxCaption = document.getElementById('lightboxCaption');

function openLightbox(src, caption) {
    if (!brochureModal || !lightboxImg || !lightboxCaption) return;
    lightboxImg.src = src;
    lightboxCaption.textContent = caption;
    brochureModal.classList.add('open');
    brochureModal.setAttribute('aria-hidden', 'false');
}

function closeBrochureModal() {
    if (!brochureModal) return;
    brochureModal.classList.remove('open');
    brochureModal.setAttribute('aria-hidden', 'true');
}

if (openBrochureBtn) {
    openBrochureBtn.addEventListener('click', () => {
        openLightbox('images/poster-sekolah.webp', 'Poster Resmi SDIT Menara Kuwait — SPMB 2027/2028');
    });
}

document.querySelectorAll('.gallery-card').forEach((card) => {
    card.addEventListener('click', () => {
        const src = card.getAttribute('data-gallery-src');
        const caption = card.getAttribute('data-gallery-caption') || 'Dokumentasi Kegiatan SDIT Menara Kuwait';
        if (src) openLightbox(src, caption);
    });
});

if (closeBrochureBtn) closeBrochureBtn.addEventListener('click', closeBrochureModal);
if (closeBrochureBackdrop) closeBrochureBackdrop.addEventListener('click', closeBrochureModal);

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && brochureModal && brochureModal.classList.contains('open')) {
        closeBrochureModal();
    }
});

// 9. Back to Top & Active Scroll Nav Highlight
const backTopBtn = document.getElementById('backTopBtn');
const stickyNavEl = document.querySelector('.sticky-nav');
const desktopNavLinks = Array.from(document.querySelectorAll('.nav-links .nav-link[href^="#"]'));
const trackedSections = desktopNavLinks
    .map((link) => {
        const id = link.getAttribute('href').slice(1);
        const sec = document.getElementById(id);
        return sec ? { id, sec, link } : null;
    })
    .filter(Boolean);

function syncNavbarOnScroll() {
    const y = window.scrollY;
    if (backTopBtn) {
        backTopBtn.classList.toggle('visible', y > 420);
    }
    if (stickyNavEl) {
        stickyNavEl.classList.toggle('scrolled', y > 24);
    }
    if (trackedSections.length) {
        let activeId = trackedSections[0].id;
        const triggerLine = y + 140;
        for (const item of trackedSections) {
            if (!item.sec.classList.contains('section-hidden') && item.sec.offsetTop <= triggerLine) {
                activeId = item.id;
            }
        }
        for (const item of trackedSections) {
            item.link.classList.toggle('active', item.id === activeId);
        }
    }
}

window.addEventListener('scroll', syncNavbarOnScroll, { passive: true });
syncNavbarOnScroll();

if (backTopBtn) {
    backTopBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}
