// ===== НУУЦ ҮГ ХАРУУЛАХ / НУУХ =====
const togglePwd = document.getElementById('togglePwd');
const passwordInput = document.getElementById('password');

togglePwd.addEventListener('click', function () {
  if (passwordInput.type === 'password') {
    passwordInput.type = 'text';
    togglePwd.textContent = '🙈';
  } else {
    passwordInput.type = 'password';
    togglePwd.textContent = '👁';
  }
});

// ===== FORM VALIDATION =====
const loginForm = document.getElementById('loginForm');
const emailInput = document.getElementById('email');
const emailErr   = document.getElementById('emailErr');
const pwdErr     = document.getElementById('pwdErr');

// И-мэйл шалгах функц
function validateEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

// Нууц үг шалгах функц
function validatePassword(value) {
  return value.length >= 6;
}

// Алдаа харуулах тусгай функц
function showError(el, msg) {
  el.textContent = msg;
  el.style.display = 'block';
}

function hideError(el) {
  el.style.display = 'none';
}

// Input бүрт real-time validation
emailInput.addEventListener('input', function () {
  if (validateEmail(this.value)) {
    hideError(emailErr);
  }
});

passwordInput.addEventListener('input', function () {
  if (validatePassword(this.value)) {
    hideError(pwdErr);
  }
});

// Submit үед шалгах
loginForm.addEventListener('submit', function (e) {
  e.preventDefault();

  const email = emailInput.value.trim();
  const pwd   = passwordInput.value;
  let isValid = true;

  // И-мэйл шалгах
  if (!validateEmail(email)) {
    showError(emailErr, 'И-мэйл хаяг буруу байна.');
    isValid = false;
  } else {
    hideError(emailErr);
  }

  // Нууц үг шалгах
  if (!validatePassword(pwd)) {
    showError(pwdErr, 'Нууц үг хамгийн багадаа 6 тэмдэгт байна.');
    isValid = false;
  } else {
    hideError(pwdErr);
  }

  // Амжилттай бол
  if (isValid) {
    const btn = document.querySelector('.btn-login');
    btn.textContent = '✓ Амжилттай нэвтэрлээ!';
    btn.style.background = 'linear-gradient(90deg, #43e97b, #38f9d7)';
    btn.style.boxShadow = '0 6px 20px rgba(67, 233, 123, 0.4)';
    btn.disabled = true;
  }
});