//скрытие ссылки в адресной строке
document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.main-nav__link').forEach(link => {
    link.addEventListener('click', function(e) {
      e.preventDefault();
      const targetId = this.getAttribute('href').substring(1);
      const el = document.getElementById(targetId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });
});







document.addEventListener('DOMContentLoaded', function() {
  console.log('✅ DOM загружен. Проверяю меню...');

  const toggle = document.getElementById('main-nav__toggle');
  if (!toggle) {
    console.error('❌ Не найден элемент с id="main-nav__toggle"');
    return;
  }

  console.log('✅ Чекбокс найден:', toggle);

  const links = document.querySelectorAll('.main-nav__link[data-close-menu]');
  console.log('✅ Найдено ссылок для закрытия:', links.length);

  links.forEach((link, i) => {
    link.addEventListener('click', function(e) {
      console.log(`🖱️ Клик по ссылке #${i + 1}:`, this.textContent.trim());
      console.log('➡️ Снимаю checked с чекбокса...');
      toggle.checked = false;
      console.log('✅ toggle.checked =', toggle.checked);
    });
  });
});









document.addEventListener('DOMContentLoaded', function () {
  // Находим ВСЕ формы с классом .booking__form
  const forms = document.querySelectorAll('.booking__form');

  // Обрабатываем каждую форму
  forms.forEach(form => {
    const nameInput = form.querySelector('input[name="name"]');
    const phoneInput = form.querySelector('input[name="phone"]');
    const submitBtn = form.querySelector('.booking__submit');

    // Вспомогательные функции (можно вынести вверх, но для ясности — внутри)
    function getDigits(str) {
      return str.replace(/\D/g, '');
    }

    function isValidRussianPhone(phone) {
      const digits = getDigits(phone);
      return digits.length === 11 && /^[78]/.test(digits);
    }

    function isValidName(name) {
      const nameRegex = /^[а-яА-ЯёЁa-zA-Z\s\-]+$/;
      const trimmed = name.trim();
      return nameRegex.test(trimmed) && trimmed.split(/\s+/).filter(Boolean).length >= 2;
    }

    // Показ ошибки под полем
    function showFieldError(input, message) {
      const oldError = input.parentElement.querySelector('.form-error');
      if (oldError) oldError.remove();

      const error = document.createElement('div');
      error.className = 'form-error';
      error.style.color = 'var(--color-error, #e53935)';
      error.style.fontSize = '12px';
      error.style.marginTop = '4px';
      error.textContent = message;
      input.parentElement.appendChild(error);

      input.style.borderColor = 'var(--color-error, #e53935)';
    }

    // Скрываем ошибку
    function clearFieldError(input) {
      const error = input.parentElement.querySelector('.form-error');
      if (error) error.remove();
      input.style.borderColor = '';
    }

    // Форматирование телефона
    phoneInput.addEventListener('input', function (e) {
      let value = getDigits(e.target.value);
      if (value.length > 11) value = value.slice(0, 11);

      let formatted = '';
      if (value.length === 0) {
        formatted = '';
      } else if (value.length === 1) {
        formatted = '+7';
      } else if (value.length <= 4) {
        formatted = `+7 (${value.slice(1)}`;
      } else if (value.length <= 7) {
        formatted = `+7 (${value.slice(1, 4)}) ${value.slice(4)}`;
      } else if (value.length <= 9) {
        formatted = `+7 (${value.slice(1, 4)}) ${value.slice(4, 7)}-${value.slice(7)}`;
      } else {
        formatted = `+7 (${value.slice(1, 4)}) ${value.slice(4, 7)}-${value.slice(7, 9)}-${value.slice(9, 11)}`;
      }
      e.target.value = formatted;
      clearFieldError(e.target);
    });

    // Валидация при потере фокуса
    nameInput.addEventListener('blur', function () {
      if (this.value.trim() && !isValidName(this.value)) {
        showFieldError(this, 'Введите полное ФИО (минимум 2 слова: Фамилия Имя)');
      } else {
        clearFieldError(this);
      }
    });

    phoneInput.addEventListener('blur', function () {
      if (this.value.trim() && !isValidRussianPhone(this.value)) {
        showFieldError(this, 'Некорректный номер телефона. Пример: +7 (999) 123-45-67');
      } else {
        clearFieldError(this);
      }
    });

    // Отправка формы
    form.addEventListener('submit', function (e) {
      e.preventDefault();

      clearFieldError(nameInput);
      clearFieldError(phoneInput);

      const name = nameInput.value.trim();
      const phone = phoneInput.value.trim();

      let hasError = false;

      if (!name) {
        showFieldError(nameInput, 'Пожалуйста, введите ФИО.');
        nameInput.focus();
        hasError = true;
      } else if (!isValidName(name)) {
        showFieldError(nameInput, 'ФИО должно содержать минимум 2 слова (Фамилия Имя).');
        nameInput.focus();
        hasError = true;
      }

      if (!phone) {
        showFieldError(phoneInput, 'Пожалуйста, введите телефон.');
        phoneInput.focus();
        hasError = true;
      } else if (!isValidRussianPhone(phone)) {
        showFieldError(phoneInput, 'Некорректный номер. Пример: +7 (999) 123-45-67');
        phoneInput.focus();
        hasError = true;
      }

      if (hasError) return;

      submitBtn.disabled = true;
      submitBtn.textContent = 'Отправка...';

      setTimeout(() => {
        alert('✅ Заявка отправлена!\nВ течение 5 минут вам перезвонит наш менеджер.');
        form.reset();
        submitBtn.disabled = false;
        submitBtn.textContent = 'Отправить заявку';
      }, 800);
    });
  });
});


//услуги аккардион
function toggleService(item) {
  const servicesDetails = item.querySelector('.services__details');
  const servicesToggle = item.querySelector('.services__toggle');

  if (servicesDetails.classList.contains('open')) {
    servicesDetails.classList.remove('open');
    servicesToggle.classList.remove('rotate');
  } else {
    servicesDetails.classList.add('open');
    servicesToggle.classList.add('rotate');
  }
}