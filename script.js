// script.js
/* =========================
   Год в футере
========================= */
const yearEl = document.getElementById("year");
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

/* =========================
   Плавное появление блоков
========================= */
const fadeElements = document.querySelectorAll(".fade");

const observer = new IntersectionObserver(
  (entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
        obs.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.15
  }
);

fadeElements.forEach(el => observer.observe(el));

/* =========================
   WhatsApp из тарифов
   (разный текст)
========================= */
/* =========================
   WhatsApp кнопки (рабочие)
========================= */
// ===============================
// WhatsApp — номер получателя, измените при необходимости
// ===============================
const WA_NUMBER = "87713226575";

/* Устанавливаем href для всех элементов с data-wa */
document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll("[data-wa]").forEach(btn => {
    const text = btn.getAttribute("data-wa");
    if (!text) return;
    const encodedText = encodeURIComponent(text);
    btn.href = `https://wa.me/${WA_NUMBER}?text=${encodedText}`;
  });

  // Если есть плавающая кнопка без data-wa, можно привести её к единому виду
  const fab = document.querySelector(".fabWhatsapp");
  if (fab) {
    const fabText = fab.getAttribute("data-wa") || "Здравствуйте! Хочу заказать сайт.";
    fab.href = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(fabText)}`;
  }
});

/* =========================
   Плавный скролл
========================= */
document.querySelectorAll("[data-scroll]").forEach(btn => {
  btn.addEventListener("click", e => {
    e.preventDefault();
    const targetId = btn.getAttribute("data-scroll");
    const target = document.getElementById(targetId);
    if (!target) return;

    target.scrollIntoView({
      behavior: "smooth",
      block: "start"
    });
  });
});


/* =========================
   Scroll Spy Menu
========================= */
/* =========================
   Scroll Spy (FIXED)
========================= */
const menuLinks = document.querySelectorAll(".menu a");
const sections = Array.from(menuLinks)
  .map(link => {
    const href = link.getAttribute("href");
    // только локальные якоря
    if (!href || !href.startsWith("#")) return null;
    return document.querySelector(href);
  })
  .filter(Boolean);

function updateActiveMenu() {
  const triggerLine = window.innerHeight / 2;

  let activeSection = sections[0];

  sections.forEach(section => {
    const rect = section.getBoundingClientRect();
    if (rect.top <= triggerLine) {
      activeSection = section;
    }
  });

  menuLinks.forEach(link => {
    const href = link.getAttribute("href");
    const isActive =
      href === `#${activeSection.id}`;

    link.classList.toggle("active", isActive);

    if (isActive) {
      link.scrollIntoView({
        behavior: "smooth",
        inline: "center",
        block: "nearest"
      });
    }
  });
}

window.addEventListener("scroll", updateActiveMenu);
window.addEventListener("load", updateActiveMenu);

/* =========================
   Form → WhatsApp
========================= */


/* =========================
   Contact Form → WhatsApp
========================= */

const form = document.getElementById("contactForm");
const phoneInput = document.getElementById("phone");
const submitBtn = document.querySelector(".submitBtn");
const msgBox = document.getElementById("formMsg");

// защита, если форма не найдена
if (!form) {
  console.error("Форма contactForm не найдена");
}

/* автоподстановка +7 */
if (phoneInput) {
  phoneInput.addEventListener("focus", () => {
    if (!phoneInput.value) {
      phoneInput.value = "+7 ";
    }
  });
}

/* проверка номера (ожидается формат +7 XXX XXX XX XX или близкий) */
function isValidPhone(phone) {
  return /^\+?7[\s\d]{10,}$/.test(phone.replace(/[\-\(\)]/g, ""));
}

/* нормализация номера для wa.me (только цифры, без +) */
function normalizePhoneForWhatsApp(phone) {
  if (!phone) return "";
  let digits = phone.replace(/\D/g, "");
  // если ввели 8XXXXXXXXXX — заменить 8 на 7
  if (digits.length === 11 && digits.startsWith("8")) {
    digits = "7" + digits.slice(1);
  }
  // если ввели 10 цифр — предположим, что это локальный без кода и добавим 7
  if (digits.length === 10) {
    digits = "7" + digits;
  }
  return digits;
}

if (form) {
  form.addEventListener("submit", function (e) {
    e.preventDefault();

    if (!phoneInput || !msgBox) {
      console.error("Не найдены обязательные элементы формы");
      return;
    }

    const nameEl = document.getElementById("name");
    const name = nameEl ? nameEl.value.trim() : "";
    const phone = phoneInput.value.trim();

    msgBox.textContent = "";
    msgBox.style.color = "#EF4444";

    if (name.length < 2) {
      msgBox.textContent = "Введите имя";
      return;
    }

    if (!isValidPhone(phone)) {
      msgBox.textContent = "Введите номер в формате +7 XXX XXX XX XX";
      return;
    }

    // включаем анимацию
    if (submitBtn) submitBtn.classList.add("loading");

    const message =
      `Здравствуйте! Меня зовут ${name}. Телефон: ${phone}. Хочу сайт.`;

    const waUrl =
      `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(message)}`;

    setTimeout(() => {
      if (submitBtn) submitBtn.classList.remove("loading");
      msgBox.style.color = "#22C55E";
      msgBox.textContent = "Готово! Открываю WhatsApp…";
      window.open(waUrl, "_blank");
      if (form) form.reset();
    }, 900);
  });
}