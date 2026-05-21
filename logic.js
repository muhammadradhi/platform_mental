// ============================================
// MINDCALM - MENTAL HEALTH APP JAVASCRIPT
// ============================================

// --- APP STATE ---
const state = {
    currentPage: 'home',
    theme: localStorage.getItem('mindcalm-theme') || 'light',
    selectedMood: null,
    moodHistory: JSON.parse(localStorage.getItem('mindcalm-moodHistory')) || [],
    journalEntries: JSON.parse(localStorage.getItem('mindcalm-journalEntries')) || [],
    currentTestimonial: 0,
    breathingActive: false,
    breathingMode: '4-7-8',
    breathingInterval: null,
    breathingTimeout: null,
    quotes: [
        { text: "Kamu tidak harus mengontrol semua pikiranmu. Kamu hanya perlu belajar untuk tidak membiarkannya mengontrolmu.", author: "Dan Harris" },
        { text: "Tidak apa-apa untuk tidak baik-baik saja. Yang penting, jangan menyerah.", author: "MindCalm" },
        { text: "Kamu lebih kuat dari yang kamu kira, dan lebih dicintai dari yang kamu sadari.", author: "Unknown" },
        { text: "Perawatan diri bukanlah egois. Kamu tidak bisa menuangkan dari cangkir yang kosong.", author: "Unknown" },
        { text: "Setiap hari mungkin tidak baik, tapi ada sesuatu yang baik di setiap hari.", author: "Alice Morse Earle" },
        { text: "Kamu tidak perlu positif sepanjang waktu. Tidak apa-apa merasa sedih, marah, atau cemas. Itu manusiawi.", author: "MindCalm" },
        { text: "Progress, bukan perfection. Setiap langkah kecil tetap berarti.", author: "MindCalm" },
        { text: "Meminta bantuan bukan tanda kelemahan. Itu tanda kekuatan.", author: "Brené Brown" },
        { text: "Kamu berhak mendapatkan ketenangan. Kamu berhak mendapatkan kebahagiaan.", author: "MindCalm" },
        { text: "Mental health... bukan destinasi, tapi perjalanan.", author: "Unknown" },
        { text: "Tarik napas. Ini hanya hari yang buruk, bukan kehidupan yang buruk.", author: "Unknown" },
        { text: "Kamu sudah bertahan dari 100% hari-hari terburukmu. Itu impressive.", author: "Unknown" }
    ],
    journalPrompts: [
        "Apa hal yang paling kamu syukuri hari ini?",
        "Ceritakan satu hal yang membuatmu tersenyum hari ini.",
        "Apa yang paling kamu khawatirkan saat ini? Tulis dan lepaskan.",
        "Tulis 3 hal yang kamu sukai dari dirimu sendiri.",
        "Apa satu hal yang ingin kamu ubah besok? Mengapa?",
        "Ceritakan momen terbaikmu minggu ini.",
        "Apa yang kamu butuhkan saat ini? Istirahat? Dukungan? Waktu sendiri?",
        "Tulis surat untuk dirimu di masa depan.",
        "Apa pencapaian terkecil yang paling kamu banggakan?",
        "Jika bisa bicara pada dirimu 5 tahun lalu, apa yang akan kamu katakan?",
        "Apa yang membuatmu merasa tenang dan damai?",
        "Tulis tentang seseorang yang membuat hidupmu lebih baik.",
        "Apa batas (boundary) yang perlu kamu tetapkan?",
        "Ceritakan tentang hal yang membuatmu merasa bangga.",
        "Apa satu kebiasaan kecil yang ingin kamu mulai?"
    ],
    resourceContent: {
        anxiety1: {
            title: "Memahami Anxiety: Ketika Khawatir Berlebihan",
            body: `<h3>Apa itu Anxiety?</h3>
            <p>Anxiety atau kecemasan adalah respons alami tubuh terhadap stres. Namun, ketika kecemasan menjadi berlebihan, terus-menerus, dan mengganggu aktivitas sehari-hari, itu mungkin merupakan gangguan kecemasan.</p>
            <h3>Gejala Umum</h3>
            <p>Gejala kecemasan bisa berbeda pada setiap orang, namun yang umum meliputi: perasaan gelisah yang persisten, jantung berdebar, napas cepat, kesulitan berkonsentrasi, gangguan tidur, dan perasaan akan terjadinya sesuatu yang buruk.</p>
            <h3>Kapan Harus Mencari Bantuan?</h3>
            <p>Jika kecemasan mengganggu pekerjaan, hubungan, atau kualitas hidupmu secara keseluruhan, sangat disarankan untuk berkonsultasi dengan profesional kesehatan mental. Ingat, meminta bantuan adalah tanda keberanian, bukan kelemahan.</p>
            <h3>Cara Mengelola Kecemasan</h3>
            <p>Beberapa teknik yang bisa membantu: latihan pernapasan dalam, meditasi mindfulness, olahraga teratur, menjaga pola tidur, membatasi kafein, dan menggunakan teknik grounding 5-4-3-2-1.</p>
            <p><strong>Ingat:</strong> Kamu tidak sendirian. Jutaan orang mengalami hal yang sama, dan ada bantuan yang tersedia.</p>`
        },
        depression1: {
            title: "Depresi Bukan Tanda Kelemahan",
            body: `<h3>Depresi adalah Kondisi Medis</h3>
            <p>Depresi bukan sekadar "sedih biasa". Ini adalah kondisi medis yang mempengaruhi cara berpikir, merasakan, dan bertindak. Depresi melibatkan ketidakseimbangan kimiawi di otak dan bisa terjadi pada siapa saja.</p>
            <h3>Tanda-Tanda Depresi</h3>
            <p>Perasaan sedih atau hampa yang berkepanjangan, kehilangan minat pada aktivitas yang biasanya dinikmati, perubahan nafsu makan atau berat badan, kesulitan tidur atau tidur berlebihan, kelelahan, perasaan tidak berharga, dan pikiran tentang kematian.</p>
            <h3>Mitos vs Fakta</h3>
            <p><strong>Mitos:</strong> Depresi itu pilihan. <strong>Fakta:</strong> Depresi adalah kondisi medis yang nyata.</p>
            <p><strong>Mitos:</strong> Orang depresi bisa "keluar" dari itu dengan berpikir positif. <strong>Fakta:</strong> Depresi membutuhkan penanganan profesional, bukan sekadar "berpikir positif".</p>
            <h3>Langkah Pertama</h3>
            <p>Langkah pertama adalah mengakui bahwa kamu membutuhkan bantuan. Bicara dengan orang yang kamu percayai, hubungi profesional, atau gunakan fitur-fitur di MindCalm untuk memulai perjalanan pemulihanmu.</p>`
        },
        stress1: {
            title: "10 Cara Efektif Mengelola Stres Harian",
            body: `<h3>1. Latihan Pernapasan</h3>
            <p>Teknik pernapasan sederhana seperti 4-7-8 bisa mengaktifkan respons relaksasi tubuh dalam hitungan menit.</p>
            <h3>2. Olahraga Teratur</h3>
            <p>Bahkan jalan kaki 30 menit bisa mengurangi hormon stres dan meningkatkan endorfin.</p>
            <h3>3. Batasi Screen Time</h3>
            <p>Terlalu banyak waktu di depan layar bisa meningkatkan stres. Coba digital detox minimal 1 jam sebelum tidur.</p>
            <h3>4. Journaling</h3>
            <p>Menulis pikiran dan perasaan bisa membantu memproses emosi dan mengurangi beban mental.</p>
            <h3>5. Koneksi Sosial</h3>
            <p>Berbicara dengan teman atau keluarga bisa memberikan perspektif baru dan dukungan emosional.</p>
            <h3>6. Tidur Cukup</h3>
            <p>Kurang tidur memperburuk stres. Targetkan 7-9 jam tidur berkualitas setiap malam.</p>
            <h3>7. Time Management</h3>
            <p>Prioritaskan tugas dan belajar mengatakan "tidak" pada hal yang tidak esensial.</p>
            <h3>8. Mindfulness</h3>
            <p>Praktik kesadaran penuh membantu kita tetap berada di momen saat ini, bukan terjebak di kekhawatiran masa depan.</p>
            <h3>9. Hobi & Kreativitas</h3>
            <p>Luangkan waktu untuk aktivitas yang kamu nikmati, terlepas dari seberapa "produktif" itu.</p>
            <h3>10. Minta Bantuan Profesional</h3>
            <p>Jika stres terasa tidak terkendali, jangan ragu untuk berkonsultasi dengan psikolog atau konselor.</p>`
        },
        sleep1: {
            title: "Hygiene Tidur: Rahasia Tidur Nyenyak",
            body: `<h3>Apa itu Sleep Hygiene?</h3>
            <p>Sleep hygiene merujuk pada kebiasaan dan lingkungan yang mendukung tidur berkualitas. Ini bukan tentang "kebersihan" dalam arti literal, tapi tentang menciptakan kondisi optimal untuk tidur.</p>
            <h3>Tips Tidur Lebih Nyenyak</h3>
            <p><strong>1. Jadwal Konsisten:</strong> Tidur dan bangun di waktu yang sama setiap hari, bahkan di akhir pekan.</p>
            <p><strong>2. Rutinitas Malam:</strong> Buat ritual relaksasi 30-60 menit sebelum tidur. Bisa berupa membaca, stretching ringan, atau latihan pernapasan.</p>
            <p><strong>3. Lingkungan Tidur:</strong> Pastikan kamar gelap, sejuk (18-22°C), dan tenang. Gunakan earplugs atau white noise jika perlu.</p>
            <p><strong>4. Batasi Kafein:</strong> Hindari kafein minimal 6 jam sebelum tidur.</p>
            <p><strong>5. No Screen Before Bed:</strong> Cahaya biru dari layar mengganggu produksi melatonin. Matikan gadget minimal 1 jam sebelum tidur.</p>
            <p><strong>6. Gunakan Tempat Tidur Hanya untuk Tidur:</strong> Jangan bekerja atau makan di tempat tidur.</p>
            <p><strong>7. Teknik 4-7-8:</strong> Tarik napas 4 detik, tahan 7 detik, hembuskan 8 detik. Ulangi 4 siklus untuk membantu tubuh rileks.</p>`
        },
        selfcare1: {
            title: "Self-Care Bukan Sekadar Masker Wajah",
            body: `<h3>Self-Care yang Sesungguhnya</h3>
            <p>Self-care sering disalahartikan sebagai perawatan fisik seperti spa atau shopping. Padahal, self-care yang sesungguhnya mencakup semua tindakan yang kita lakukan untuk menjaga kesehatan mental, emosional, dan fisik kita.</p>
            <h3>Jenis-Jenis Self-Care</h3>
            <p><strong>Self-Care Emosional:</strong> Mengakui dan memvalidasi perasaanmu, journaling, terapi, menetapkan batas.</p>
            <p><strong>Self-Care Fisik:</strong> Olahraga, tidur cukup, makan bergizi, perawatan medis rutin.</p>
            <p><strong>Self-Care Sosial:</strong> Menghabiskan waktu dengan orang-orang yang mendukung, bergabung dengan komunitas, berkata "tidak" pada hubungan toksik.</p>
            <p><strong>Self-Care Spiritual:</strong> Meditasi, refleksi, menghabiskan waktu di alam, praktik keagamaan.</p>
            <h3>Membangun Rutinitas Self-Care</h3>
            <p>Mulai dari hal kecil. Tidak perlu sempurna. Yang penting konsisten. Bahkan 5 menit per hari untuk diri sendiri sudah merupakan langkah yang bermakna.</p>
            <p><strong>Ingat:</strong> Self-care bukan egois. Kamu tidak bisa merawat orang lain jika kamu sendiri tidak terawat.</p>`
        },
        anxiety2: {
            title: "Grounding Techniques: 5-4-3-2-1",
            body: `<h3>Apa itu Grounding?</h3>
            <p>Grounding adalah teknik yang membantu menghubungkanmu kembali dengan momen saat ini. Sangat efektif saat serangan panik, kecemasan tinggi, atau flashback.</p>
            <h3>Teknik 5-4-3-2-1</h3>
            <p>Gunakan 5 indramu untuk "menjangkarkan" diri ke saat ini:</p>
            <p><strong>5 - Lihat:</strong> Sebutkan 5 hal yang bisa kamu lihat di sekitarmu.</p>
            <p><strong>4 - Sentuh:</strong> Sebutkan 4 hal yang bisa kamu sentuh atau rasakan teksturnya.</p>
            <p><strong>3 - Dengar:</strong> Sebutkan 3 suara yang bisa kamu dengar.</p>
            <p><strong>2 - Cium:</strong> Sebutkan 2 hal yang bisa kamu cium baunya.</p>
            <p><strong>1 - Rasa:</strong> Sebutkan 1 hal yang bisa kamu rasakan di lidahmu (atau rasa yang kamu sukai).</p>
            <h3>Kapan Menggunakan?</h3>
            <p>Gunakan teknik ini saat kamu merasa panik, cemas berlebihan, dissociating, atau kewalahan oleh pikiran. Ini bisa dilakukan di mana saja, kapan saja, tanpa alat bantu.</p>
            <p><strong>Tips:</strong> Lakukan perlahan. Tarik napas dalam di antara setiap langkah. Beri dirimu waktu untuk benar-benar merasakan setiap indra.</p>`
        }
    }
};

// --- INITIALIZATION ---
document.addEventListener('DOMContentLoaded', function() {
    // Hide preloader
    setTimeout(() => {
        document.getElementById('preloader').classList.add('hidden');
    }, 1500);

    // Set theme
    if (state.theme === 'dark') {
        document.documentElement.setAttribute('data-theme', 'dark');
        document.getElementById('themeToggle').innerHTML = '<i class="fas fa-sun"></i>';
    }

    // Navbar scroll effect
    window.addEventListener('scroll', () => {
        const navbar = document.getElementById('navbar');
        const backToTop = document.getElementById('backToTop');

        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        if (window.scrollY > 400) {
            backToTop.classList.add('visible');
        } else {
            backToTop.classList.remove('visible');
        }
    });

    // Animate stats on scroll
    animateStats();

    // Initialize testimonial dots
    initTestimonialDots();

    // Render mood calendar
    renderMoodCalendar();

    // Render mood chart
    renderMoodChart();

    // Update mood stats
    updateMoodStats();

    // Render journal entries
    renderJournalEntries();

    // Auto slide testimonials
    setInterval(() => {
        slideTestimonial(1);
    }, 6000);
});

// --- NAVIGATION ---
function navigateTo(page) {
    event && event.preventDefault();

    // Hide all pages
    document.querySelectorAll('.page-content').forEach(p => {
        p.style.display = 'none';
    });

    // Show target page
    const targetPage = document.getElementById(`page-${page}`);
    if (targetPage) {
        targetPage.style.display = 'block';
        targetPage.style.animation = 'fadeIn 0.4s ease';
    }

    // Update nav links
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
        if (link.dataset.page === page) {
            link.classList.add('active');
        }
    });

    // Close mobile menu
    document.getElementById('navMenu').classList.remove('active');
    document.getElementById('hamburger').classList.remove('active');

    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });

    state.currentPage = page;

    // Add fade-in animation
    const style = document.createElement('style');
    style.textContent = `@keyframes fadeIn { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }`;
    if (!document.querySelector('[data-anim-fade]')) {
        style.setAttribute('data-anim-fade', 'true');
        document.head.appendChild(style);
    }
}

// --- MOBILE MENU ---
function toggleMenu() {
    document.getElementById('navMenu').classList.toggle('active');
    document.getElementById('hamburger').classList.toggle('active');
}

// Close menu on link click (mobile)
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        document.getElementById('navMenu').classList.remove('active');
        document.getElementById('hamburger').classList.remove('active');
    });
});

// --- THEME TOGGLE ---
document.getElementById('themeToggle').addEventListener('click', function() {
    const html = document.documentElement;
    const isDark = html.getAttribute('data-theme') === 'dark';

    if (isDark) {
        html.removeAttribute('data-theme');
        this.innerHTML = '<i class="fas fa-moon"></i>';
        state.theme = 'light';
    } else {
        html.setAttribute('data-theme', 'dark');
        this.innerHTML = '<i class="fas fa-sun"></i>';
        state.theme = 'dark';
    }

    localStorage.setItem('mindcalm-theme', state.theme);
    showToast(isDark ? 'Mode terang diaktifkan ☀️' : 'Mode gelap diaktifkan 🌙', 'info');
});

// --- STATS ANIMATION ---
function animateStats() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const statNumbers = entry.target.querySelectorAll('.stat-number');
                statNumbers.forEach(num => {
                    const target = parseFloat(num.dataset.target);
                    const isDecimal = num.dataset.decimal === 'true';
                    let current = 0;
                    const increment = target / 60;
                    const timer = setInterval(() => {
                        current += increment;
                        if (current >= target) {
                            current = target;
                            clearInterval(timer);
                        }
                        num.textContent = isDecimal ? current.toFixed(1) : Math.floor(current).toLocaleString();
                    }, 20);
                });
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    const heroStats = document.querySelector('.hero-stats');
    if (heroStats) observer.observe(heroStats);
}

// --- TESTIMONIALS ---
function initTestimonialDots() {
    const track = document.querySelector('.testimonial-track');
    if (!track) return;
    const cards = track.querySelectorAll('.testimonial-card');
    const dotsContainer = document.getElementById('testimonialDots');

    cards.forEach((_, i) => {
        const dot = document.createElement('div');
        dot.classList.add('dot');
        if (i === 0) dot.classList.add('active');
        dot.addEventListener('click', () => goToTestimonial(i));
        dotsContainer.appendChild(dot);
    });
}

function slideTestimonial(direction) {
    const track = document.querySelector('.testimonial-track');
    if (!track) return;
    const cards = track.querySelectorAll('.testimonial-card');
    const total = cards.length;

    state.currentTestimonial = (state.currentTestimonial + direction + total) % total;
    goToTestimonial(state.currentTestimonial);
}

function goToTestimonial(index) {
    const track = document.querySelector('.testimonial-track');
    if (!track) return;
    track.style.transform = `translateX(-${index * 100}%)`;
    state.currentTestimonial = index;

    document.querySelectorAll('.testimonial-dots .dot').forEach((dot, i) => {
        dot.classList.toggle('active', i === index);
    });
}

// --- DAILY QUOTES ---
function newQuote() {
    const quoteEl = document.getElementById('dailyQuote');
    const authorEl = document.getElementById('quoteAuthor');
    const randomQuote = state.quotes[Math.floor(Math.random() * state.quotes.length)];

    quoteEl.style.opacity = '0';
    quoteEl.style.transform = 'translateY(10px)';

    setTimeout(() => {
        quoteEl.textContent = `"${randomQuote.text}"`;
        authorEl.textContent = `— ${randomQuote.author}`;
        quoteEl.style.opacity = '1';
        quoteEl.style.transform = 'translateY(0)';
    }, 300);

    quoteEl.style.transition = 'all 0.3s ease';
}

// --- EMERGENCY MODAL ---
function showEmergencyModal() {
    event && event.preventDefault();
    document.getElementById('emergencyModal').classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeModal(id) {
    document.getElementById(id).classList.remove('active');
    document.body.style.overflow = '';
}

// Close modal on overlay click
document.querySelectorAll('.modal-overlay').forEach(overlay => {
    overlay.addEventListener('click', function(e) {
        if (e.target === this) {
            this.classList.remove('active');
            document.body.style.overflow = '';
        }
    });
});

// Close modal on Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        document.querySelectorAll('.modal-overlay.active').forEach(m => {
            m.classList.remove('active');
        });
        document.body.style.overflow = '';
    }
});

// --- RESOURCE MODAL ---
function showResourceModal(id) {
    event && event.preventDefault();
    const content = state.resourceContent[id];
    if (!content) return;

    document.getElementById('resourceModalTitle').textContent = content.title;
    document.getElementById('resourceModalBody').innerHTML = content.body;
    document.getElementById('resourceModal').classList.add('active');
    document.body.style.overflow = 'hidden';
}

// --- FILTER RESOURCES ---
function filterResources(category, btn) {
    event && event.preventDefault();

    document.querySelectorAll('.cat-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    document.querySelectorAll('.resource-card').forEach(card => {
        if (category === 'all' || card.dataset.category === category) {
            card.classList.remove('hidden');
            card.style.animation = 'fadeIn 0.4s ease';
        } else {
            card.classList.add('hidden');
        }
    });
}

// --- MOOD TRACKER ---
function selectMood(btn) {
    document.querySelectorAll('.mood-btn').forEach(b => b.classList.remove('selected'));
    btn.classList.add('selected');
    state.selectedMood = {
        mood: btn.dataset.mood,
        label: btn.dataset.label,
        emoji: btn.dataset.emoji,
        note: ''
    };

    document.getElementById('moodNoteSection').style.display = 'block';
    document.getElementById('moodNoteSection').style.animation = 'fadeIn 0.3s ease';
    document.getElementById('moodResponse').style.display = 'none';
}

function saveMood() {
    if (!state.selectedMood) {
        showToast('Pilih mood terlebih dahulu! 😊', 'error');
        return;
    }

    state.selectedMood.note = document.getElementById('moodNote').value;
    state.selectedMood.date = new Date().toISOString();
    state.selectedMood.timestamp = Date.now();

    state.moodHistory.unshift(state.selectedMood);
    localStorage.setItem('mindcalm-moodHistory', JSON.stringify(state.moodHistory));

    // Show response
    const responseEl = document.getElementById('moodResponse');
    const messages = {
        amazing: "Luar biasa! Senang sekali kamu merasa begitu! 🎉 Semoga harimu tetap menyenangkan!",
        happy: "Bahagia itu menular! Terus jaga perasaan positif ini ya! 😊",
        good: "Senang mendengarnya! Semoga hari-harimu terus baik! 👍",
        okay: "Tidak apa-apa merasa biasa. Kadang hari-hari yang biasa justru yang paling tenang. 🌿",
        sad: "Aku di sini untukmu. Ingat, perasaan sedih itu sementara. Coba latihan pernapasan untuk membantu. 💙",
        anxious: "Kecemasan itu valid. Coba teknik 5-4-3-2-1 atau latihan pernapasan. Kamu aman. 🤗",
        angry: "Marah itu emosi yang normal. Coba tarik napas dalam dan tulis perasaanmu di jurnal. 📝",
        tired: "Istirahat itu penting. Dengarkan tubuhmu. Kamu sudah berusaha keras hari ini. 😴💜"
    };

    responseEl.innerHTML = `
        <p style="font-size: 2rem; margin-bottom: 10px;">${state.selectedMood.emoji}</p>
        <p style="font-weight: 600; font-size: 1.1rem; margin-bottom: 8px;">Mood tercatat: ${state.selectedMood.label}</p>
        <p style="color: var(--text-secondary); font-size: 0.9rem;">${messages[state.selectedMood.mood]}</p>
    `;
    responseEl.style.display = 'block';

    // Reset
    document.getElementById('moodNote').value = '';
    document.getElementById('moodNoteSection').style.display = 'none';

    // Update calendar and chart
    renderMoodCalendar();
    renderMoodChart();
    updateMoodStats();

    showToast('Mood berhasil disimpan! 📊', 'success');
}

function renderMoodCalendar() {
    const calendar = document.getElementById('moodCalendar');
    if (!calendar) return;

    const today = new Date();
    let html = '';

    // Day headers
    const days = ['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'];
    days.forEach(d => {
        html += `<div class="calendar-day" style="background: transparent; border: none; font-weight: 700; font-size: 0.7rem;">${d}</div>`;
    });

    // Get first day of month and total days
    const firstDay = new Date(today.getFullYear(), today.getMonth(), 1).getDay();
    const totalDays = new Date(today.getFullYear(), today.getMonth() + 1, 0).getDate();

    // Empty cells
    for (let i = 0; i < firstDay; i++) {
        html += '<div class="calendar-day" style="visibility: hidden;"></div>';
    }

    // Days
    for (let d = 1; d <= totalDays; d++) {
        const dateStr = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
        const moodEntry = state.moodHistory.find(m => {
            const entryDate = new Date(m.date);
            return entryDate.getDate() === d && entryDate.getMonth() === today.getMonth() && entryDate.getFullYear() === today.getFullYear();
        });

        if (moodEntry) {
            html += `<div class="calendar-day has-mood"><span class="cal-emoji">${moodEntry.emoji}</span><span>${d}</span></div>`;
        } else {
            html += `<div class="calendar-day">${d}</div>`;
        }
    }

    calendar.innerHTML = html;
}

function renderMoodChart() {
    const chart = document.getElementById('moodChart');
    if (!chart) return;

    const last7 = state.moodHistory.slice(0, 7);
    const dayNames = ['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'];

    if (last7.length === 0) {
        chart.innerHTML = '<p style="text-align:center; color: var(--text-muted); width: 100%; padding: 30px;">Belum ada data. Mulai catat moodmu!</p>';
        return;
    }

    const moodValues = { amazing: 8, happy: 7, good: 6, okay: 5, sad: 3, anxious: 2, angry: 2, tired: 3 };
    const moodColors = {
        amazing: '#a8e6cf', happy: '#dcedc1', good: '#ffd3b6', okay: '#fcbad3',
        sad: '#a8d8ea', anxious: '#aa96da', angry: '#d4a5a5', tired: '#b2bec3'
    };

    let html = '';
    const reversed = [...last7].reverse();

    reversed.forEach(m => {
        const date = new Date(m.date);
        const dayName = dayNames[date.getDay()];
        const value = moodValues[m.mood] || 5;
        const height = (value / 8) * 120;
        const color = moodColors[m.mood] || '#a8e6cf';

        html += `
            <div class="mood-bar" style="height: ${height}px; background: ${color};">
                <div class="mood-bar-emoji">${m.emoji}</div>
                <div class="mood-bar-day">${dayName}</div>
            </div>
        `;
    });

    chart.innerHTML = html;
}

function updateMoodStats() {
    const topMoodEl = document.getElementById('topMood');
    const streakEl = document.getElementById('moodStreak');
    const totalEl = document.getElementById('totalEntries');

    if (!topMoodEl) return;

    totalEl.textContent = state.moodHistory.length;

    if (state.moodHistory.length === 0) {
        topMoodEl.textContent = '-';
        streakEl.textContent = '0 hari';
        return;
    }

    // Top mood
    const moodCount = {};
    state.moodHistory.forEach(m => {
        moodCount[m.mood] = (moodCount[m.mood] || 0) + 1;
    });
    const topMood = Object.keys(moodCount).reduce((a, b) => moodCount[a] > moodCount[b] ? a : b);
    const topEntry = state.moodHistory.find(m => m.mood === topMood);
    topMoodEl.textContent = topEntry ? topEntry.label : '-';

    // Streak
    let streak = 0;
    const today = new Date();
    for (let i = 0; i < 365; i++) {
        const checkDate = new Date(today);
        checkDate.setDate(checkDate.getDate() - i);
        const dateStr = checkDate.toISOString().split('T')[0];

        const hasEntry = state.moodHistory.some(m => {
            return new Date(m.date).toISOString().split('T')[0] === dateStr;
        });

        if (hasEntry) {
            streak++;
        } else {
            break;
        }
    }
    streakEl.textContent = `${streak} hari`;
}

// --- BREATHING EXERCISE ---
const breathingModes = {
    '4-7-8': {
        name: '4-7-8 Relaksasi',
        phases: [
            { action: 'Tarik Napas', duration: 4, class: 'inhale' },
            { action: 'Tahan', duration: 7, class: 'hold' },
            { action: 'Hembuskan', duration: 8, class: 'exhale' }
        ],
        description: 'Tarik napas 4 detik, tahan 7 detik, hembuskan 8 detik. Ulangi 4 siklus.'
    },
    'box': {
        name: 'Box Breathing',
        phases: [
            { action: 'Tarik Napas', duration: 4, class: 'inhale' },
            { action: 'Tahan', duration: 4, class: 'hold' },
            { action: 'Hembuskan', duration: 4, class: 'exhale' },
            { action: 'Tahan', duration: 4, class: 'hold' }
        ],
        description: 'Tarik napas 4 detik, tahan 4 detik, hembuskan 4 detik, tahan 4 detik.'
    },
    'calm': {
        name: 'Calm Breathing',
        phases: [
            { action: 'Tarik Napas', duration: 5, class: 'inhale' },
            { action: 'Hembuskan', duration: 5, class: 'exhale' }
        ],
        description: 'Tarik napas 5 detik, hembuskan 5 detik. Sederhana dan menenangkan.'
    }
};

function setBreathingMode(mode) {
    if (state.breathingActive) {
        resetBreathing();
    }
    state.breathingMode = mode;

    document.querySelectorAll('.mode-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.mode === mode);
    });

    document.getElementById('breathingInstruction').textContent = breathingModes[mode].description;
}

function startBreathing() {
    if (state.breathingActive) return;
    state.breathingActive = true;

    document.getElementById('breathStartBtn').style.display = 'none';
    document.getElementById('breathResetBtn').style.display = 'inline-flex';

    const mode = breathingModes[state.breathingMode];
    let phaseIndex = 0;
    let cycleCount = 0;
    const totalCycles = 4;

    function runPhase() {
        if (cycleCount >= totalCycles) {
            completeBreathing();
            return;
        }

        const phase = mode.phases[phaseIndex];
        const circle = document.getElementById('breathingCircle');
        const text = document.getElementById('breathingText');
        const timer = document.getElementById('breathingTimer');

        circle.className = 'breathing-circle ' + phase.class;
        text.textContent = phase.action;

        let remaining = phase.duration;
        timer.textContent = remaining;

        // Remove previous transition
        circle.style.transition = `transform ${phase.duration}s ease-in-out`;

        state.breathingTimeout = setTimeout(() => {
            phaseIndex++;
            if (phaseIndex >= mode.phases.length) {
                phaseIndex = 0;
                cycleCount++;
            }
            runPhase();
        }, phase.duration * 1000);

        // Countdown
        state.breathingInterval = setInterval(() => {
            remaining--;
            if (remaining > 0) {
                timer.textContent = remaining;
            }
        }, 1000);
    }

    runPhase();
}

function completeBreathing() {
    state.breathingActive = false;
    clearInterval(state.breathingInterval);
    clearTimeout(state.breathingTimeout);

    const circle = document.getElementById('breathingCircle');
    const text = document.getElementById('breathingText');
    const timer = document.getElementById('breathingTimer');

    circle.className = 'breathing-circle';
    circle.style.transition = 'none';
    text.textContent = 'Selesai! 🎉';
    timer.textContent = '✓';

    document.getElementById('breathingInstruction').textContent = 'Latihan selesai! Kamu luar biasa! Coba rasakan efek relaksasinya.';

    document.getElementById('breathStartBtn').style.display = 'inline-flex';
    document.getElementById('breathStartBtn').innerHTML = '<i class="fas fa-redo"></i> Mulai Lagi';
    document.getElementById('breathResetBtn').style.display = 'none';

    showToast('Latihan pernapasan selesai! 🧘‍♂️', 'success');
}

function resetBreathing() {
    state.breathingActive = false;
    clearInterval(state.breathingInterval);
    clearTimeout(state.breathingTimeout);

    const circle = document.getElementById('breathingCircle');
    const text = document.getElementById('breathingText');
    const timer = document.getElementById('breathingTimer');

    circle.className = 'breathing-circle';
    circle.style.transition = 'none';
    text.textContent = 'Siap?';
    timer.textContent = '';

    document.getElementById('breathingInstruction').textContent = breathingModes[state.breathingMode].description;

    document.getElementById('breathStartBtn').style.display = 'inline-flex';
    document.getElementById('breathStartBtn').innerHTML = '<i class="fas fa-play"></i> Mulai';
    document.getElementById('breathResetBtn').style.display = 'none';
}

// --- JOURNAL ---
function newPrompt() {
    const promptText = document.getElementById('promptText');
    const randomPrompt = state.journalPrompts[Math.floor(Math.random() * state.journalPrompts.length)];
    promptText.style.opacity = '0';
    setTimeout(() => {
        promptText.textContent = randomPrompt;
        promptText.style.opacity = '1';
    }, 200);
    promptText.style.transition = 'opacity 0.2s ease';
}

function formatText(command) {
    document.execCommand(command, false, null);
    document.getElementById('journalEditor').focus();
}

function insertMoodEmoji() {
    const emojis = ['😊', '😢', '😡', '😰', '🤩', '😴', '🥰', '😌', '🤔', '💪'];
    const emoji = emojis[Math.floor(Math.random() * emojis.length)];
    document.execCommand('insertText', false, emoji);
    document.getElementById('journalEditor').focus();
}

function addTag(tag) {
    event.preventDefault();
    const btn = event.target;
    btn.classList.toggle('active');
}

function saveJournal() {
    const editor = document.getElementById('journalEditor');
    const content = editor.innerHTML.trim();

    if (!content || content === '<br>') {
        showToast('Tulis sesuatu sebelum menyimpan! ✍️', 'error');
        return;
    }

    // Get active tags
    const activeTags = [];
    document.querySelectorAll('.tag-btn.active').forEach(btn => {
        activeTags.push(btn.textContent.replace('#', ''));
    });

    const prompt = document.getElementById('promptText').textContent;
    const entry = {
        id: Date.now(),
        content: content,
        prompt: prompt,
        tags: activeTags,
        date: new Date().toISOString(),
        timestamp: Date.now()
    };

    state.journalEntries.unshift(entry);
    localStorage.setItem('mindcalm-journalEntries', JSON.stringify(state.journalEntries));

    // Show response
    const response = document.getElementById('journalSaveResponse');
    response.className = 'journal-save-response success';
    response.textContent = '✅ Jurnal berhasil disimpan!';
    setTimeout(() => {
        response.className = 'journal-save-response';
        response.textContent = '';
    }, 3000);

    // Clear editor
    clearJournal();
    renderJournalEntries();
    showToast('Jurnal berhasil disimpan! 📝', 'success');
}

function clearJournal() {
    document.getElementById('journalEditor').innerHTML = '';
    document.querySelectorAll('.tag-btn.active').forEach(btn => btn.classList.remove('active'));
    newPrompt();
}

function renderJournalEntries() {
    const list = document.getElementById('entriesList');
    if (!list) return;

    if (state.journalEntries.length === 0) {
        list.innerHTML = `
            <div class="empty-state">
                <i class="fas fa-book-open"></i>
                <p>Belum ada jurnal. Mulai menulis hari ini!</p>
            </div>
        `;
        return;
    }

    let html = '';
    state.journalEntries.forEach(entry => {
        const date = new Date(entry.date);
        const dateStr = date.toLocaleDateString('id-ID', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });

        const plainText = entry.content.replace(/<[^>]*>/g, '').substring(0, 100);

        html += `
            <div class="entry-item" onclick="viewJournalEntry(${entry.id})">
                <div class="entry-date"><i class="fas fa-calendar-alt"></i> ${dateStr}</div>
                <div class="entry-title">"${entry.prompt}"</div>
                <div class="entry-preview">${plainText}...</div>
                ${entry.tags.length > 0 ? `
                    <div class="entry-tags">
                        ${entry.tags.map(t => `<span class="entry-tag">#${t}</span>`).join('')}
                    </div>
                ` : ''}
            </div>
        `;
    });

    list.innerHTML = html;
}

function viewJournalEntry(id) {
    const entry = state.journalEntries.find(e => e.id === id);
    if (!entry) return;

    const date = new Date(entry.date);
    const dateStr = date.toLocaleDateString('id-ID', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });

    document.getElementById('journalModalTitle').textContent = `Jurnal - ${dateStr}`;
    document.getElementById('journalModalBody').innerHTML = `
        <div style="margin-bottom: 15px;">
            <span style="font-size: 0.85rem; color: var(--text-muted);">Prompt:</span>
            <p style="font-weight: 600; margin-top: 5px;">"${entry.prompt}"</p>
        </div>
        <div style="margin-bottom: 15px;">
            <span style="font-size: 0.85rem; color: var(--text-muted);">Tulisan:</span>
            <div style="margin-top: 10px; padding: 20px; background: var(--bg-primary); border-radius: 10px; line-height: 1.8;">${entry.content}</div>
        </div>
        ${entry.tags.length > 0 ? `
            <div>
                <span style="font-size: 0.85rem; color: var(--text-muted);">Tag:</span>
                <div style="display: flex; gap: 5px; margin-top: 8px;">
                    ${entry.tags.map(t => `<span class="entry-tag">#${t}</span>`).join('')}
                </div>
            </div>
        ` : ''}
        <div style="margin-top: 20px; display: flex; gap: 10px; justify-content: flex-end;">
            <button class="btn btn-sm btn-outline" style="color: #ee5a5a; border-color: #ee5a5a;" onclick="deleteJournalEntry(${entry.id})">
                <i class="fas fa-trash"></i> Hapus
            </button>
        </div>
    `;

    document.getElementById('journalDetailModal').classList.add('active');
    document.body.style.overflow = 'hidden';
}

function deleteJournalEntry(id) {
    if (!confirm('Yakin ingin menghapus jurnal ini?')) return;

    state.journalEntries = state.journalEntries.filter(e => e.id !== id);
    localStorage.setItem('mindcalm-journalEntries', JSON.stringify(state.journalEntries));

    closeModal('journalDetailModal');
    renderJournalEntries();
    showToast('Jurnal berhasil dihapus', 'info');
}

function filterJournals() {
    const search = document.getElementById('journalSearch').value.toLowerCase();
    const tagFilter = document.getElementById('journalFilterTag').value;

    const items = document.querySelectorAll('.entry-item');
    items.forEach(item => {
        const text = item.textContent.toLowerCase();
        const tags = item.querySelector('.entry-tags')?.textContent.toLowerCase() || '';

        const matchSearch = !search || text.includes(search);
        const matchTag = !tagFilter || tags.includes(tagFilter);

        item.style.display = matchSearch && matchTag ? 'block' : 'none';
    });
}

// --- CONTACT FORM ---
function submitContact(e) {
    e.preventDefault();

    const name = document.getElementById('contactName').value;
    const email = document.getElementById('contactEmail').value;
    const subject = document.getElementById('contactSubject').value;
    const message = document.getElementById('contactMessage').value;

    // Simulate form submission
    const response = document.getElementById('contactFormResponse');
    response.className = 'form-response success';
    response.innerHTML = `
        <p><strong>Terima kasih, ${name}! 🙏</strong></p>
        <p>Pesanmu telah terkirim. Kami akan merespons dalam 1-2 hari kerja ke ${email}.</p>
    `;

    // Reset form
    document.getElementById('contactForm').reset();
    setTimeout(() => {
        response.className = 'form-response';
        response.innerHTML = '';
    }, 5000);

    showToast('Pesan berhasil dikirim! 📧', 'success');
}

// --- SCROLL TO TOP ---
function scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// --- TOAST NOTIFICATIONS ---
function showToast(message, type = 'success') {
    const container = document.getElementById('toastContainer');
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;

    const icons = {
        success: 'fas fa-check-circle',
        error: 'fas fa-exclamation-circle',
        info: 'fas fa-info-circle'
    };

    toast.innerHTML = `
        <i class="${icons[type]} toast-icon"></i>
        <span class="toast-message">${message}</span>
    `;

    container.appendChild(toast);

    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateX(50px)';
        toast.style.transition = 'all 0.3s ease';
        setTimeout(() => toast.remove(), 300);
    }, 3500);
}
