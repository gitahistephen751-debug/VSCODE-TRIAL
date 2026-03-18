// Cart functionality
let cartCount = 0;
document.querySelectorAll('.add-cart').forEach(btn => {
    btn.addEventListener('click', () => {
        cartCount++;
        document.getElementById('cart-count').textContent = cartCount;
    });
});

// Filter toggle
const filterIcon = document.getElementById('filter-icon');
const filterMenu = document.getElementById('filter-menu');
filterIcon.addEventListener('click', () => {
    filterMenu.style.display = filterMenu.style.display === 'none' ? 'flex' : 'none';
});

// Apply filters
document.getElementById('apply-filters').addEventListener('click', applyFilters);
function applyFilters() {
    const brand = document.getElementById('filter-brand').value.toLowerCase();
    const price = document.getElementById('filter-price').value;
    
    document.querySelectorAll('.catalog .card').forEach(card => {
        const cardBrand = card.querySelector('h6').textContent.toLowerCase();
        let cardPrice = parseInt(card.querySelector('.price').textContent.replace(/\D/g,''));
        let show = true;

        if (brand && !cardBrand.includes(brand)) show = false;

        if (price) {
            const [min,max] = price.split('-').map(Number);
            if ((min && cardPrice < min) || (max && cardPrice > max)) show = false;
        }

        card.style.display = show ? 'block' : 'none';
    });
}

// Search button functionality
document.getElementById('search-button').addEventListener('click', () => {
    const query = document.getElementById('search-input').value.toLowerCase();
    document.querySelectorAll('.catalog .card').forEach(card => {
        const title = card.querySelector('h6').textContent.toLowerCase();
        card.style.display = title.includes(query) ? 'block' : 'none';
    });
});


































// Show/Hide Password
const passwordInput = document.getElementById('password');
const togglePassword = document.getElementById('togglePassword');

togglePassword.addEventListener('click', () => {
  const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
  passwordInput.setAttribute('type', type);
  togglePassword.textContent = type === 'password' ? 'Show' : 'Hide';
});

// Form Validation
const loginForm = document.getElementById('loginForm');
const emailError = document.getElementById('emailError');
const passwordError = document.getElementById('passwordError');

loginForm.addEventListener('submit', (e) => {
  let valid = true;

  // Email Validation
  const emailValue = document.getElementById('email').value;
  const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
  if (!emailPattern.test(emailValue)) {
    emailError.style.display = 'block';
    valid = false;
  } else {
    emailError.style.display = 'none';
  }

  // Password Validation
  if (passwordInput.value.length < 6) {
    passwordError.style.display = 'block';
    valid = false;
  } else {
    passwordError.style.display = 'none';
  }

  if (!valid) e.preventDefault();
});
























// Elements
const signupForm = document.getElementById('signupForm');
const fullname = document.getElementById('fullname');
const email = document.getElementById('email');
const password = document.getElementById('password');
const confirmPassword = document.getElementById('confirmPassword');
const terms = document.getElementById('terms');

const nameError = document.getElementById('nameError');
const emailError = document.getElementById('emailError');
const passwordError = document.getElementById('passwordError');
const confirmError = document.getElementById('confirmError');
const termsError = document.getElementById('termsError');

const togglePassword = document.getElementById('togglePassword');
const passwordStrength = document.getElementById('passwordStrength');

// Show/Hide Password
togglePassword.addEventListener('click', () => {
  const type = password.getAttribute('type') === 'password' ? 'text' : 'password';
  password.setAttribute('type', type);
  togglePassword.textContent = type === 'password' ? 'Show' : 'Hide';
});

// Password Strength Meter
password.addEventListener('input', () => {
  const val = password.value;
  let strength = 0;

  if (val.length >= 6) strength += 1;
  if (/[A-Z]/.test(val)) strength += 1;
  if (/[0-9]/.test(val)) strength += 1;
  if (/[\W]/.test(val)) strength += 1;

  let width = (strength / 4) * 100;
  passwordStrength.style.backgroundColor = strength <= 1 ? 'red' :
                                          strength === 2 ? 'orange' :
                                          strength === 3 ? 'yellowgreen' : 'green';
  passwordStrength.style.width = width + '%';
});

// Form Validation
signupForm.addEventListener('submit', (e) => {
  let valid = true;

  // Full Name
  if (fullname.value.trim() === '') {
    nameError.style.display = 'block';
    valid = false;
  } else {
    nameError.style.display = 'none';
  }

  // Email
  const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
  if (!emailPattern.test(email.value)) {
    emailError.style.display = 'block';
    valid = false;
  } else {
    emailError.style.display = 'none';
  }

  // Password
  if (password.value.length < 6) {
    passwordError.style.display = 'block';
    valid = false;
  } else {
    passwordError.style.display = 'none';
  }

  // Confirm Password
  if (password.value !== confirmPassword.value) {
    confirmError.style.display = 'block';
    valid = false;
  } else {
    confirmError.style.display = 'none';
  }

  // Terms
  if (!terms.checked) {
    termsError.style.display = 'block';
    valid = false;
  } else {
    termsError.style.display = 'none';
  }

  if (!valid) e.preventDefault();
});