document.addEventListener('DOMContentLoaded', function () {
  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
  const form = document.getElementById('contactForm');
  if (form) {
    form.addEventListener('submit', function (event) {
      event.preventDefault();
      const message = document.getElementById('formMessage');
      message.textContent = 'شكراً لك! تم التحقق من بيانات النموذج. هذا نموذج تجريبي ولا يرسل الرسالة فعلياً.';
      form.reset();
    });
  }
});
