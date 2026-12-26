let currentLang = 'ar';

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

    updateLanguageText();
}

function updateLanguageText() {
    const elements = document.querySelectorAll('[data-ar][data-en]');
    elements.forEach(el => {
        el.textContent = el.getAttribute(`data-${currentLang}`);
    });

    const themeBtn = document.getElementById('theme-btn');
    if (document.body.classList.contains('dark-mode')) {
        themeBtn.textContent = currentLang === 'ar' ? 'الوضع الفاتح' : 'Light Mode';
    } else {
        themeBtn.textContent = currentLang === 'ar' ? 'الوضع المظلم' : 'Dark Mode';
    }

    const langBtn = document.getElementById('lang-btn');
    langBtn.textContent = currentLang === 'ar' ? '🌐 English' : '🌐 العربية';

    generateVisitorFields();
    updateGardenAvailability();
}

function startBooking() {
    const hero = document.getElementById('hero-section');
    const section = document.getElementById('booking-section');
    
    if (hero) hero.style.display = 'none';
    if (section) {
        section.style.display = 'block';
        section.scrollIntoView({ behavior: 'smooth' });
    }
}

function generateVisitorFields() {
    const count = parseInt(document.getElementById('people-count').value) || 0;
    const container = document.getElementById('visitors-container');
    container.innerHTML = '';

    for (let i = 1; i <= count; i++) {
        const visitorDiv = document.createElement('div');
        visitorDiv.className = 'visitor-box';
        const labelText = currentLang === 'ar' ? (i === 1 ? 'اسم الزائر:' : `اسم الزائر ${i}:`) : (i === 1 ? 'Visitor Name:' : `Visitor ${i} Name:`);
        const placeholder = currentLang === 'ar' ? 'الاسم الكامل' : 'Full Name';
        
        visitorDiv.innerHTML = `
            <label>${labelText}</label>
            <input type="text" id="visitor-name-${i}" placeholder="${placeholder}" required>
        `;
        container.appendChild(visitorDiv);
    }
    updateGardenAvailability();
}

function updateGardenAvailability() {
    const count = parseInt(document.getElementById('people-count').value) || 0;
    const parkSelect = document.getElementById('park-select');
    const submitBtn = document.getElementById('submit-btn');

    Array.from(parkSelect.options).forEach(opt => {
        if (opt.value === "") return;
        opt.disabled = false;
        opt.classList.remove('sold-out');
    });

    if (count > 2) {
        const waterOption = parkSelect.querySelector('option[value="water"]');
        if (waterOption) {
            waterOption.disabled = true;
            waterOption.classList.add('sold-out');
        }
    }

    if (count > 1) {
        const snowOption = parkSelect.querySelector('option[value="snow"]');
        if (snowOption) {
            snowOption.disabled = true;
            snowOption.classList.add('sold-out');
        }
    }

    const selectedOpt = parkSelect.options[parkSelect.selectedIndex];
    submitBtn.disabled = !parkSelect.value || (selectedOpt && selectedOpt.disabled);
}

document.getElementById('park-select').addEventListener('change', function() {
    const submitBtn = document.getElementById('submit-btn');
    const selectedOpt = this.options[this.selectedIndex];
    submitBtn.disabled = !this.value || (selectedOpt && selectedOpt.disabled);
});

// حفظ البيانات والانتقال إلى صفحة التأكيد
document.getElementById('booking-form').addEventListener('submit', function(e) {
    e.preventDefault();

    const peopleCount = document.getElementById('people-count').value;
    const visitors = [];
    for (let i = 1; i <= peopleCount; i++) {
        visitors.push(document.getElementById(`visitor-name-${i}`).value);
    }

    const bookingData = {
        peopleCount: peopleCount,
        visitors: visitors,
        email: document.getElementById('visitor-email').value,
        phone: document.getElementById('visitor-phone').value,
        date: document.getElementById('date-input').value,
        park: document.getElementById('park-select').options[document.getElementById('park-select').selectedIndex].text,
        confirmationCode: 'OASIS-' + Math.floor(100000 + Math.random() * 900000)
    };

    localStorage.setItem('bookingDetails', JSON.stringify(bookingData));
    window.location.href = 'confirmation.html';
});