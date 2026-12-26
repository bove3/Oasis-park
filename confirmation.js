let currentLang = 'ar';
let bookingData = null;

function toggleTheme() {
    const body = document.body;
    const btn = document.getElementById('theme-btn');
    body.classList.toggle('dark-mode');

    if (body.classList.contains('dark-mode')) {
        btn.textContent = currentLang === 'ar' ? 'الوضع الفاتح' : 'Light Mode';
    } else {
        btn.textContent = currentLang === 'ar' ? 'الوضع المظلم' : 'Dark Mode';
    }
}

function toggleLanguage() {
    currentLang = currentLang === 'ar' ? 'en' : 'ar';
    document.documentElement.setAttribute('lang', currentLang);
    document.documentElement.setAttribute('dir', currentLang === 'ar' ? 'rtl' : 'ltr');

    const themeBtn = document.getElementById('theme-btn');
    if (document.body.classList.contains('dark-mode')) {
        themeBtn.textContent = currentLang === 'ar' ? 'الوضع الفاتح' : 'Light Mode';
    } else {
        themeBtn.textContent = currentLang === 'ar' ? 'الوضع المظلم' : 'Dark Mode';
    }

    const langBtn = document.getElementById('lang-btn');
    langBtn.textContent = currentLang === 'ar' ? '🌐 English' : '🌐 العربية';

    renderTickets();
}

function renderTickets() {
    const container = document.getElementById('tickets-container');
    container.innerHTML = '';

    if (!bookingData) return;

    bookingData.visitors.forEach((visitorName, index) => {
        const ticketDiv = document.createElement('div');
        ticketDiv.className = 'ticket';

        const title = currentLang === 'ar' ? 'تذكرة حديقة الواحة' : 'Oasis Park Ticket';
        const visitorLabel = currentLang === 'ar' ? 'الزائر:' : 'Visitor:';
        const emailLabel = currentLang === 'ar' ? 'البريد:' : 'Email:';
        const phoneLabel = currentLang === 'ar' ? 'الجوال:' : 'Phone:';
        const dateLabel = currentLang === 'ar' ? 'التاريخ:' : 'Date:';
        const parkLabel = currentLang === 'ar' ? 'القسم:' : 'Park:';
        const codeTitle = currentLang === 'ar' ? 'رقم الحجز:' : 'Confirmation Code:';
        const printText = currentLang === 'ar' ? 'طباعة التذكرة' : 'Print Ticket';

        ticketDiv.innerHTML = `
            <h1>${title} - #${index + 1}</h1>
            <div class="info-grid">
                <div class="info-item"><label>${visitorLabel}</label> <span>${visitorName}</span></div>
                <div class="info-item"><label>${emailLabel}</label> <span>${bookingData.email}</span></div>
                <div class="info-item"><label>${phoneLabel}</label> <span>${bookingData.phone}</span></div>
                <div class="info-item"><label>${dateLabel}</label> <span>${bookingData.date}</span></div>
                <div class="info-item"><label>${parkLabel}</label> <span>${bookingData.park}</span></div>
            </div>

            <p>${codeTitle}</p>
            <div class="code-box">${bookingData.confirmationCode}</div>

            <button class="print-btn" onclick="window.print()">${printText}</button>
        `;

        container.appendChild(ticketDiv);
    });
}

window.onload = function() {
    const dataRaw = localStorage.getItem('bookingDetails');
    if (dataRaw) {
        bookingData = JSON.parse(dataRaw);
        renderTickets();
    } else {
        document.body.innerHTML = '<h1 style="text-align:center; margin-top:20vh;" data-ar="لا توجد بيانات حجز لعرضها" data-en="No booking data to display">لا توجد بيانات حجز لعرضها</h1>';
    }
};