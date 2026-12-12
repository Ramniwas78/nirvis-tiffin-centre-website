document.addEventListener('DOMContentLoaded', () => {
  const WHATSAPP_NUMBER = '918875527036';

  // 1. Set Current Footer Year
  const yearSpan = document.getElementById('year');
  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
  }

  // 2. Mobile Navigation Toggle
  const menuToggle = document.getElementById('menuToggle');
  const navLinks = document.getElementById('navLinks');

  if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', () => {
      navLinks.classList.toggle('active');
    });

    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('active');
      });
    });
  }

  // 3. Hindi + English Language Toggle
  let currentLang = 'en';
  const langToggleBtn = document.getElementById('langToggle');

  function updateLanguage(lang) {
    document.documentElement.lang = lang;
    const elements = document.querySelectorAll('[data-en][data-hi]');
    elements.forEach(el => {
      el.textContent = el.getAttribute(`data-${lang}`);
    });
    if (langToggleBtn) {
      langToggleBtn.textContent = lang === 'en' ? 'हिंदी / EN' : 'EN / हिंदी';
    }
  }

  if (langToggleBtn) {
    langToggleBtn.addEventListener('click', () => {
      currentLang = currentLang === 'en' ? 'hi' : 'en';
      updateLanguage(currentLang);
    });
  }

  // 4. Direct WhatsApp Ordering for Standard Meal Packages
  const orderButtons = document.querySelectorAll('.whatsapp-order-btn');
  orderButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const optionName = btn.getAttribute('data-option');
      let message = `Hello Nirvi's Tiffin Centre! I would like to place an order:\n\n`;
      message += `• Package: ${optionName}\n`;

      if (optionName.includes('Option 1')) {
        const rotiPref = document.getElementById('opt1Roti').value;
        const acharPref = document.getElementById('opt1Achar').value;
        const extraRoti = parseInt(document.getElementById('opt1Extra').value, 10) || 0;

        message += `• Roti Preference: ${rotiPref}\n`;
        message += `• Achar Preference: ${acharPref}\n`;
        if (extraRoti > 0) {
          message += `• Extra Roti: ${extraRoti} (₹${extraRoti * 5})\n`;
        }
      } else if (optionName.includes('Option 2')) {
        const rotiPref = document.getElementById('opt2Roti').value;
        const ricePref = document.getElementById('opt2Rice').value;
        const extraRoti = parseInt(document.getElementById('opt2Extra').value, 10) || 0;

        message += `• Roti Preference: ${rotiPref}\n`;
        message += `• Rice Preference: ${ricePref}\n`;
        if (extraRoti > 0) {
          message += `• Extra Roti: ${extraRoti} (₹${extraRoti * 5})\n`;
        }
      }

      message += `\nPlease confirm availability and delivery details.`;
      const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
      window.open(whatsappUrl, '_blank', 'noopener');
    });
  });

  // 5. Direct WhatsApp Buttons for Trial Meal & Monthly Packages
  const quickWaButtons = document.querySelectorAll('.quick-wa-btn');
  quickWaButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const customMessage = btn.getAttribute('data-msg');
      const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(customMessage)}`;
      window.open(whatsappUrl, '_blank', 'noopener');
    });
  });

  // 6. Smooth Scroll Reveal Animations
  const observer = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  document.querySelectorAll('.fade-up').forEach(el => observer.observe(el));
});
