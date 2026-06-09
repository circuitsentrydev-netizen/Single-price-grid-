document.addEventListener('DOMContentLoaded', function () {
  const elements = document.querySelectorAll('.fade-up');

  const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  elements.forEach(function (el) {
    observer.observe(el);
  });

  const signUpBtn = document.getElementById('signUpBtn');
  if (!signUpBtn) return;

  const overlay = document.getElementById('modalOverlay');
  const modal = document.getElementById('signUpModal');
  const closeBtn = document.getElementById('modalClose');
  const form = document.getElementById('signUpForm');
  const formView = document.getElementById('formView');
  const successView = document.getElementById('successView');
  const doneBtn = document.getElementById('doneBtn');

  function openModal() {
    overlay.classList.add('active');
    modal.classList.add('active');
    document.getElementById('fullName').focus();
  }

  function closeModal() {
    overlay.classList.remove('active');
    modal.classList.remove('active');
    setTimeout(function () {
      formView.style.display = 'block';
      successView.style.display = 'none';
      form.reset();
      clearErrors();
    }, 300);
  }

  function clearErrors() {
    document.getElementById('nameError').textContent = '';
    document.getElementById('emailError').textContent = '';
    document.getElementById('passwordError').textContent = '';
    document.querySelectorAll('.form-input').forEach(function (input) {
      input.classList.remove('input--error');
    });
  }

  function showError(fieldId, errorId, message) {
    var input = document.getElementById(fieldId);
    var error = document.getElementById(errorId);
    input.classList.add('input--error');
    error.textContent = message;
  }

  function validateForm() {
    var valid = true;
    clearErrors();

    var name = document.getElementById('fullName').value.trim();
    var email = document.getElementById('email').value.trim();
    var password = document.getElementById('password').value;

    if (name.length < 2) {
      showError('fullName', 'nameError', 'Please enter your full name.');
      valid = false;
    }

    var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
      showError('email', 'emailError', 'Please enter a valid email address.');
      valid = false;
    }

    if (password.length < 8) {
      showError('password', 'passwordError', 'Password must be at least 8 characters.');
      valid = false;
    }

    return valid;
  }

  signUpBtn.addEventListener('click', openModal);

  closeBtn.addEventListener('click', closeModal);

  overlay.addEventListener('click', function (e) {
    if (e.target === overlay) closeModal();
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && overlay.classList.contains('active')) closeModal();
  });

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (!validateForm()) return;

    var submitBtn = form.querySelector('.modal__submit');
    submitBtn.textContent = 'Processing...';
    submitBtn.disabled = true;

    setTimeout(function () {
      formView.style.display = 'none';
      successView.style.display = 'flex';
      submitBtn.textContent = 'Start Learning — $29/mo';
      submitBtn.disabled = false;
    }, 1200);
  });

  doneBtn.addEventListener('click', closeModal);
});
